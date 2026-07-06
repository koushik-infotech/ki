import express, { Request, Response } from 'express';
import path from 'path';
import crypto from 'crypto';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import { db } from './src/db/database';
import { AppItem, BlogPost, CustomPage, WebsiteSettings, Testimonial, FAQItem, MenuItem, AdminUser, PricingPackage, ChatbotConfig, ChatSession, ChatMessage } from './src/types';

// ==================== ENTERPRISE MFA / TOTP ENGINE ====================
// Pure TypeScript RFC-6238 compliant TOTP generator & verifier using built-in Crypto module
function base32ToBuffer(base32: string): Buffer {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  const clean = base32.toUpperCase().replace(/[\s-=]/g, '');
  const length = clean.length;
  const buffer = Buffer.alloc(Math.ceil((length * 5) / 8));
  
  let bits = 0;
  let value = 0;
  let index = 0;
  
  for (let i = 0; i < length; i++) {
    const val = alphabet.indexOf(clean[i]);
    if (val === -1) continue;
    value = (value << 5) | val;
    bits += 5;
    if (bits >= 8) {
      buffer[index++] = (value >> (bits - 8)) & 0xff;
      bits -= 8;
    }
  }
  return buffer.subarray(0, index);
}

function generateTOTPSecret(length = 16): string {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  let secret = '';
  const bytes = crypto.randomBytes(length);
  for (let i = 0; i < length; i++) {
    secret += alphabet[bytes[i] % alphabet.length];
  }
  return secret;
}

function verifyTOTPToken(token: string, secret: string, window = 1): boolean {
  const timeStep = 30;
  const epoch = Math.floor(Date.now() / 1000);
  const currentCounter = Math.floor(epoch / timeStep);
  
  for (let i = -window; i <= window; i++) {
    const counter = currentCounter + i;
    const key = base32ToBuffer(secret);
    const buffer = Buffer.alloc(8);
    let tmp = counter;
    for (let j = 7; j >= 0; j--) {
      buffer[j] = tmp & 0xff;
      tmp = Math.floor(tmp / 256);
    }
    
    const hmac = crypto.createHmac('sha1', key);
    hmac.update(buffer);
    const hmacResult = hmac.digest();
    
    const offset = hmacResult[hmacResult.length - 1] & 0xf;
    const code = (
      ((hmacResult[offset] & 0x7f) << 24) |
      ((hmacResult[offset + 1] & 0xff) << 16) |
      ((hmacResult[offset + 2] & 0xff) << 8) |
      (hmacResult[offset + 3] & 0xff)
    ) % 1_000_000;
    
    if (code.toString().padStart(6, '0') === token.trim()) {
      return true;
    }
  }
  return false;
}

// Temporary in-memory cache for credentials-authenticated sessions waiting for MFA verification
const tempLoginSessions = new Map<string, { userId: string; expiresAt: number }>();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Global Middlewares
  app.use(express.json({ limit: '20mb' }));
  app.use(express.urlencoded({ extended: true, limit: '20mb' }));

  // CORS Headers
  app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    if (req.method === 'OPTIONS') {
      return res.sendStatus(200);
    }
    next();
  });

  // Serve app-ads.txt dynamically from memory settings
  app.get('/app-ads.txt', (req: Request, res: Response) => {
    res.header('Content-Type', 'text/plain');
    res.send(db.getSettings().appAdsTxt);
  });

  // Serve ads.txt dynamically from memory settings
  app.get('/ads.txt', (req: Request, res: Response) => {
    res.header('Content-Type', 'text/plain');
    res.send(db.getSettings().adsTxt);
  });

  // Serve robots.txt dynamically from memory settings
  app.get('/robots.txt', (req: Request, res: Response) => {
    res.header('Content-Type', 'text/plain');
    res.send(db.getSettings().robotsTxt);
  });

  // Serve sitemap.xml dynamically based on active Pages, Apps, and Blogs
  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const apps = db.getApps().filter(a => a.status === 'published');
    const blogs = db.getBlogs().filter(b => b.status === 'published');
    const pages = db.getPages().filter(p => p.status === 'published');

    let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
    xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

    // Static corporate anchors
    const defaultUrls = [
      { loc: '', priority: '1.0', freq: 'daily' },
      { loc: 'about', priority: '0.8', freq: 'monthly' },
      { loc: 'services', priority: '0.8', freq: 'monthly' },
      { loc: 'apps', priority: '0.9', freq: 'weekly' },
      { loc: 'blog', priority: '0.8', freq: 'daily' },
      { loc: 'contact', priority: '0.7', freq: 'monthly' },
      { loc: 'faq', priority: '0.6', freq: 'monthly' },
      { loc: 'career', priority: '0.6', freq: 'monthly' }
    ];

    defaultUrls.forEach(url => {
      xml += `  <url>\n`;
      xml += `    <loc>https://koushikinfotech.com/${url.loc}</loc>\n`;
      xml += `    <changefreq>${url.freq}</changefreq>\n`;
      xml += `    <priority>${url.priority}</priority>\n`;
      xml += `  </url>\n`;
    });

    // Dynamic Apps
    apps.forEach(appItem => {
      xml += `  <url>\n`;
      xml += `    <loc>https://koushikinfotech.com/apps/${appItem.slug}</loc>\n`;
      xml += `    <lastmod>${appItem.lastUpdated}</lastmod>\n`;
      xml += `    <changefreq>weekly</changefreq>\n`;
      xml += `    <priority>0.8</priority>\n`;
      xml += `  </url>\n`;
    });

    // Dynamic Blogs
    blogs.forEach(post => {
      xml += `  <url>\n`;
      xml += `    <loc>https://koushikinfotech.com/blog/${post.slug}</loc>\n`;
      xml += `    <lastmod>${post.publishDate}</lastmod>\n`;
      xml += `    <changefreq>monthly</changefreq>\n`;
      xml += `    <priority>0.7</priority>\n`;
      xml += `  </url>\n`;
    });

    // Dynamic Pages
    pages.forEach(p => {
      xml += `  <url>\n`;
      xml += `    <loc>https://koushikinfotech.com/p/${p.slug}</loc>\n`;
      xml += `    <lastmod>${p.publishDate}</lastmod>\n`;
      xml += `    <changefreq>monthly</changefreq>\n`;
      xml += `    <priority>0.6</priority>\n`;
      xml += `  </url>\n`;
    });

    xml += `</urlset>`;

    res.header('Content-Type', 'application/xml');
    res.status(200).send(xml);
  });

  // ==================== SECURITY & ACCESS CONTROL ====================
  // Check authorization token and record any unauthorized entry attempts
  const requireAuth = (req: Request, res: Response, next: () => void) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer mock-jwt-token-superadmin-')) {
      db.addLog(
        "Unauthorized API Access Rejected",
        "anonymous",
        `Rejected unauthenticated attempt on secure endpoint: ${req.method} ${req.originalUrl}`,
        req.ip || "127.0.0.1"
      );
      return res.status(401).json({ success: false, message: "Unauthorized. A valid administrative session is required." });
    }
    next();
  };

  // ==================== AUTH API ====================
  app.post('/api/auth/login', (req: Request, res: Response) => {
    const { username, password } = req.body;
    
    const adminUser = db.getUsers().find(u => u.id === 'u-1') || db.getUsers()[0] || { 
      id: "u-1", 
      username: "admin", 
      email: "admin@koushikinfotech.com", 
      role: "super_admin" 
    };
    
    const expectedUsername = adminUser.username || process.env.ADMIN_USER || 'admin';
    const expectedPassword = adminUser.password || process.env.ADMIN_PASS || 'admin123';
    
    if (username === expectedUsername && password === expectedPassword) {
      if (adminUser.totpEnabled && adminUser.totpSecret) {
        // Step 1 authenticated: Redirect to Time-based Verification Screen
        const tempSessionId = `temp-${crypto.randomBytes(16).toString('hex')}`;
        tempLoginSessions.set(tempSessionId, {
          userId: adminUser.id,
          expiresAt: Date.now() + 5 * 60 * 1000 // 5 minutes expiration
        });
        
        db.addLog(
          "Admin Step-1 Login Completed", 
          adminUser.username, 
          `Super Admin credentials validated. Challenging secure TOTP second factor.`,
          req.ip || "127.0.0.1"
        );
        
        return res.status(200).json({
          success: true,
          requiresTOTP: true,
          tempSessionId
        });
      }

      // Single-factor fallback login (MFA not configured)
      const token = `mock-jwt-token-superadmin-${Date.now()}`;
      
      db.addLog(
        "Admin Login Successful", 
        adminUser.username, 
        `Super Admin session authenticated successfully (MFA disabled).`,
        req.ip || "127.0.0.1"
      );

      res.status(200).json({
        success: true,
        user: {
          id: adminUser.id,
          username: adminUser.username,
          email: adminUser.email,
          role: adminUser.role,
          lastLogin: new Date().toISOString(),
          totpEnabled: !!adminUser.totpEnabled
        },
        token
      });
    } else {
      db.addLog(
        "Admin Login Failed", 
        "unknown", 
        `Attempted unauthorized console login with ID: ${username}`,
        req.ip || "127.0.0.1"
      );
      res.status(401).json({ success: false, message: "Invalid administrative credentials." });
    }
  });

  // MFA Second Factor Verification endpoint
  app.post('/api/auth/login-totp', (req: Request, res: Response) => {
    const { tempSessionId, code } = req.body;
    if (!tempSessionId || !code) {
      return res.status(400).json({ success: false, message: "A valid session ID and code are required." });
    }
    
    const session = tempLoginSessions.get(tempSessionId);
    if (!session || session.expiresAt < Date.now()) {
      tempLoginSessions.delete(tempSessionId);
      return res.status(400).json({ success: false, message: "Temporary session expired or invalid. Please re-authenticate." });
    }
    
    const adminUser = db.getUsers().find(u => u.id === session.userId);
    if (!adminUser || !adminUser.totpSecret) {
      return res.status(400).json({ success: false, message: "Administrator record or security keys are missing." });
    }
    
    const isValid = verifyTOTPToken(code, adminUser.totpSecret);
    if (!isValid) {
      db.addLog(
        "Admin TOTP Verification Failed", 
        adminUser.username, 
        `Submitted invalid multi-factor verification code.`,
        req.ip || "127.0.0.1"
      );
      return res.status(400).json({ success: false, message: "Invalid verification code. Please try again." });
    }
    
    // Auth complete: Generate administrative session token
    tempLoginSessions.delete(tempSessionId);
    const token = `mock-jwt-token-superadmin-${Date.now()}`;
    
    db.addLog(
      "Admin MFA Authenticated", 
      adminUser.username, 
      `Super Admin successfully verified 2-Factor Authentication (TOTP).`,
      req.ip || "127.0.0.1"
    );
    
    res.status(200).json({
      success: true,
      user: {
        id: adminUser.id,
        username: adminUser.username,
        email: adminUser.email,
        role: adminUser.role,
        lastLogin: new Date().toISOString(),
        totpEnabled: true
      },
      token
    });
  });

  // Update administrative console credentials
  app.post('/api/auth/change-credentials', requireAuth, (req: Request, res: Response) => {
    const { currentPassword, newUsername, newPassword, newEmail } = req.body;
    const adminUser = db.getUsers().find(u => u.id === 'u-1') || db.getUsers()[0];
    if (!adminUser) {
      return res.status(404).json({ success: false, message: "Super admin user record missing." });
    }
    
    const expectedPassword = adminUser.password || process.env.ADMIN_PASS || 'admin123';
    if (currentPassword !== expectedPassword) {
      return res.status(400).json({ success: false, message: "Authentication failed. Current password is incorrect." });
    }
    
    if (newUsername) adminUser.username = newUsername.trim();
    if (newPassword) adminUser.password = newPassword;
    if (newEmail) adminUser.email = newEmail.trim();
    
    db.saveUser(adminUser);
    db.addLog(
      "Console Credentials Changed", 
      adminUser.username, 
      `Administrative login credentials and security tokens modified.`,
      req.ip || "127.0.0.1"
    );
    
    res.status(200).json({ success: true, message: "Console credentials successfully updated." });
  });

  // Request MFA TOTP Setup configuration values (secret key & QR Code metadata)
  app.post('/api/auth/totp-setup', requireAuth, (req: Request, res: Response) => {
    const adminUser = db.getUsers().find(u => u.id === 'u-1') || db.getUsers()[0];
    if (!adminUser) {
      return res.status(404).json({ success: false, message: "Super admin user record missing." });
    }
    
    const secret = generateTOTPSecret();
    const label = encodeURIComponent(`EnterpriseCMS:${adminUser.username}`);
    const issuer = encodeURIComponent('EnterpriseCMS');
    const otpauthUri = `otpauth://totp/${label}?secret=${secret}&issuer=${issuer}`;
    const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(otpauthUri)}`;
    
    res.status(200).json({
      success: true,
      secret,
      qrCodeUrl,
      otpauthUri
    });
  });

  // Activate & commit TOTP MFA configurations to database
  app.post('/api/auth/totp-enable', requireAuth, (req: Request, res: Response) => {
    const { secret, code } = req.body;
    if (!secret || !code) {
      return res.status(400).json({ success: false, message: "Secret key and validation code are required." });
    }
    
    const isValid = verifyTOTPToken(code, secret);
    if (!isValid) {
      return res.status(400).json({ success: false, message: "MFA Verification failed. Incorrect verification code." });
    }
    
    const adminUser = db.getUsers().find(u => u.id === 'u-1') || db.getUsers()[0];
    if (!adminUser) {
      return res.status(404).json({ success: false, message: "Super admin user record missing." });
    }
    
    adminUser.totpSecret = secret;
    adminUser.totpEnabled = true;
    db.saveUser(adminUser);
    
    db.addLog(
      "MFA Activated Successfully", 
      adminUser.username, 
      `Activated Time-based One-Time Password (TOTP) security layer.`,
      req.ip || "127.0.0.1"
    );
    
    res.status(200).json({ success: true, message: "Two-factor authentication is now active." });
  });

  // Disable TOTP MFA layer
  app.post('/api/auth/totp-disable', requireAuth, (req: Request, res: Response) => {
    const { password } = req.body;
    const adminUser = db.getUsers().find(u => u.id === 'u-1') || db.getUsers()[0];
    if (!adminUser) {
      return res.status(404).json({ success: false, message: "Super admin user record missing." });
    }
    
    const expectedPassword = adminUser.password || process.env.ADMIN_PASS || 'admin123';
    if (password !== expectedPassword) {
      return res.status(400).json({ success: false, message: "Authentication failed. Incorrect confirmation password." });
    }
    
    adminUser.totpEnabled = false;
    adminUser.totpSecret = undefined;
    db.saveUser(adminUser);
    
    db.addLog(
      "MFA Deactivated", 
      adminUser.username, 
      `Disabled Time-based One-Time Password (TOTP) security layer.`,
      req.ip || "127.0.0.1"
    );
    
    res.status(200).json({ success: true, message: "Two-factor authentication has been disabled." });
  });

  // ==================== APPS API ====================
  app.get('/api/apps', (req: Request, res: Response) => {
    res.status(200).json(db.getApps());
  });

  app.post('/api/apps', requireAuth, (req: Request, res: Response) => {
    const appData = req.body as AppItem;
    const newApp = db.saveApp({ ...appData, id: appData.id || "app-" + Date.now() });
    db.addLog("Created App", "admin", `Created app: ${newApp.name}`, req.ip);
    res.status(201).json(newApp);
  });

  app.put('/api/apps/:id', requireAuth, (req: Request, res: Response) => {
    const appData = req.body as AppItem;
    const updatedApp = db.saveApp({ ...appData, id: req.params.id });
    db.addLog("Updated App", "admin", `Modified app: ${updatedApp.name}`, req.ip);
    res.status(200).json(updatedApp);
  });

  app.delete('/api/apps/:id', requireAuth, (req: Request, res: Response) => {
    const success = db.deleteApp(req.params.id);
    if (success) {
      db.addLog("Deleted App", "admin", `Deleted app ID: ${req.params.id}`, req.ip);
      res.status(200).json({ success: true });
    } else {
      res.status(404).json({ success: false, message: "App not found." });
    }
  });

  // ==================== BLOGS API ====================
  app.get('/api/blogs', (req: Request, res: Response) => {
    res.status(200).json(db.getBlogs());
  });

  app.post('/api/blogs', requireAuth, (req: Request, res: Response) => {
    const postData = req.body as BlogPost;
    const newPost = db.saveBlog({ ...postData, id: postData.id || "post-" + Date.now() });
    db.addLog("Created Blog Post", "admin", `Created blog: ${newPost.title}`, req.ip);
    res.status(201).json(newPost);
  });

  app.put('/api/blogs/:id', requireAuth, (req: Request, res: Response) => {
    const postData = req.body as BlogPost;
    const updatedPost = db.saveBlog({ ...postData, id: req.params.id });
    db.addLog("Updated Blog Post", "admin", `Modified blog: ${updatedPost.title}`, req.ip);
    res.status(200).json(updatedPost);
  });

  app.delete('/api/blogs/:id', requireAuth, (req: Request, res: Response) => {
    const success = db.deleteBlog(req.params.id);
    if (success) {
      db.addLog("Deleted Blog Post", "admin", `Deleted blog ID: ${req.params.id}`, req.ip);
      res.status(200).json({ success: true });
    } else {
      res.status(404).json({ success: false, message: "Blog post not found." });
    }
  });

  // Public comments submission route (zero-trust comment moderation entry)
  app.post('/api/blogs/:id/comments', (req: Request, res: Response) => {
    const { authorName, authorEmail, content } = req.body;
    if (!authorName || !content) {
      return res.status(400).json({ success: false, message: "Author name and comment content are required." });
    }
    const blogsList = db.getBlogs();
    const blog = blogsList.find(b => b.id === req.params.id);
    if (!blog) {
      return res.status(404).json({ success: false, message: "Blog post not found." });
    }
    const newComment = {
      id: "c-" + Date.now(),
      authorName,
      authorEmail: authorEmail || "",
      content,
      date: new Date().toISOString().split('T')[0],
      approved: false // Moderation pipeline starts unapproved
    };
    if (!blog.comments) blog.comments = [];
    blog.comments.push(newComment);
    db.saveBlog(blog);
    db.addLog("Comment Submitted", "visitor", `Submitted comment on: ${blog.title}`, req.ip);
    res.status(201).json(newComment);
  });

  // ==================== PAGES API ====================
  app.get('/api/pages', (req: Request, res: Response) => {
    res.status(200).json(db.getPages());
  });

  app.post('/api/pages', requireAuth, (req: Request, res: Response) => {
    const pageData = req.body as CustomPage;
    const newPage = db.savePage({ ...pageData, id: pageData.id || "page-" + Date.now() });
    db.addLog("Created Custom Page", "admin", `Created page: ${newPage.title}`, req.ip);
    res.status(201).json(newPage);
  });

  app.put('/api/pages/:id', requireAuth, (req: Request, res: Response) => {
    const pageData = req.body as CustomPage;
    const updatedPage = db.savePage({ ...pageData, id: req.params.id });
    db.addLog("Updated Custom Page", "admin", `Modified page: ${updatedPage.title}`, req.ip);
    res.status(200).json(updatedPage);
  });

  app.delete('/api/pages/:id', requireAuth, (req: Request, res: Response) => {
    const success = db.deletePage(req.params.id);
    if (success) {
      db.addLog("Deleted Custom Page", "admin", `Deleted page ID: ${req.params.id}`, req.ip);
      res.status(200).json({ success: true });
    } else {
      res.status(404).json({ success: false, message: "Page not found." });
    }
  });

  // ==================== MENUS API ====================
  app.get('/api/menus', (req: Request, res: Response) => {
    res.status(200).json(db.getMenus());
  });

  app.put('/api/menus', requireAuth, (req: Request, res: Response) => {
    const menus = req.body as MenuItem[];
    db.saveMenus(menus);
    db.addLog("Updated Menu Structure", "admin", `Reordered global header navigation links.`, req.ip);
    res.status(200).json(db.getMenus());
  });

  // ==================== SETTINGS API ====================
  app.get('/api/settings', (req: Request, res: Response) => {
    res.status(200).json(db.getSettings());
  });

  app.put('/api/settings', requireAuth, (req: Request, res: Response) => {
    const settings = req.body as WebsiteSettings;
    db.saveSettings(settings);
    db.addLog("Updated System Settings", "admin", `Modified branding, SEO thresholds, robots, or app-ads.txt content.`, req.ip);
    res.status(200).json(db.getSettings());
  });

  // ==================== BACKUP & RESTORE API ====================
  app.get('/api/backup/download', requireAuth, (req: Request, res: Response) => {
    const rawData = db.getRawData();
    const dateStr = new Date().toISOString().split('T')[0];
    res.header('Content-Type', 'application/json');
    res.header('Content-Disposition', `attachment; filename=koushik_backup_${dateStr}.json`);
    res.status(200).send(JSON.stringify(rawData, null, 2));
  });

  app.post('/api/backup/restore', requireAuth, (req: Request, res: Response) => {
    try {
      const { backupData } = req.body;
      let parsedData: any;
      if (typeof backupData === 'string') {
        parsedData = JSON.parse(backupData);
      } else {
        parsedData = backupData;
      }

      if (!parsedData) {
        return res.status(400).json({ error: "Empty backup payload received." });
      }

      const success = db.restoreRawData(parsedData);
      if (success) {
        db.addLog("Restored System Backup", "admin", "Successfully restored website database from an uploaded JSON state backup.", req.ip);
        res.status(200).json({ success: true, message: "Database restored successfully." });
      } else {
        res.status(400).json({ error: "Invalid backup format. Make sure the schema matches a valid Website database backup." });
      }
    } catch (e: any) {
      console.error("Backup restoration failed:", e);
      res.status(500).json({ error: `Restoration failed: ${e.message || e}` });
    }
  });

  app.post('/api/backup/reset', requireAuth, (req: Request, res: Response) => {
    try {
      db.resetToSeed();
      db.addLog("Reset Database to Seed State", "admin", "Wiped all custom inputs and restored original template seed datasets.", req.ip);
      res.status(200).json({ success: true, message: "Database restored to default seed state." });
    } catch (e: any) {
      console.error("Database reset failed:", e);
      res.status(500).json({ error: `Reset failed: ${e.message || e}` });
    }
  });

  // ==================== AI GENERATOR ENGINE & API ====================
  let aiClient: GoogleGenAI | null = null;

  function getGeminiClient(): GoogleGenAI {
    if (!aiClient) {
      const key = process.env.GEMINI_API_KEY;
      if (!key) {
        throw new Error('GEMINI_API_KEY environment variable is missing.');
      }
      aiClient = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
    }
    return aiClient;
  }

  app.post('/api/generate/app', requireAuth, async (req: Request, res: Response) => {
    const { prompt, platform } = req.body;
    if (!prompt) {
      return res.status(400).json({ success: false, message: "Prompt is required." });
    }

    try {
      const ai = getGeminiClient();
      const systemInstruction = `You are an expert product manager and software engineer.
Generate a highly detailed and realistic software application/product catalog record based on the user's brief prompt.
Return the result strictly in JSON format matching the schema provided.
For images (icon, banner, gallery):
- Generate illustrative URLs. Use clean high-quality Unsplash image URLs of software/technology UI, mobile apps, or abstract tech objects.
For storeLinks, provide realistic URLs matching the generated platform.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `Generate a product catalog item based on the following concept: "${prompt}". Preferred platform: "${platform || 'any'}"`,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "Elegant product/app name" },
              slug: { type: Type.STRING, description: "URL friendly lowercase hyphenated slug" },
              icon: { type: Type.STRING, description: "Unsplash image URL for a high quality, modern, colorful application square icon or tech symbol" },
              banner: { type: Type.STRING, description: "Unsplash image URL for a tech/landscape banner" },
              gallery: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Array of 2-3 matching Unsplash screenshots or device mockups URLs"
              },
              category: { type: Type.STRING, description: "e.g. Productivity, FinTech, Health & Wellness, Enterprise SaaS" },
              platform: { 
                type: Type.STRING, 
                description: "Must be exactly 'android', 'ios', 'both', or 'web'" 
              },
              shortDescription: { type: Type.STRING, description: "Punchy, modern 1-sentence tagline" },
              longDescription: { type: Type.STRING, description: "Rich details detailing core features, value proposition, and technical achievements" },
              version: { type: Type.STRING, description: "e.g. 1.0.0" },
              developer: { type: Type.STRING, description: "Koushik Infotech" },
              downloads: { type: Type.STRING, description: "Realistic downloads count e.g. '10K+', '250K+'" },
              rating: { type: Type.NUMBER, description: "Realistic rating between 4.2 and 4.9" },
              featured: { type: Type.BOOLEAN },
              popular: { type: Type.BOOLEAN },
              storeLinks: {
                type: Type.OBJECT,
                properties: {
                  googlePlay: { type: Type.STRING },
                  appStore: { type: Type.STRING },
                  website: { type: Type.STRING }
                }
              },
              seo: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  keywords: { type: Type.STRING }
                },
                required: ["title", "description", "keywords"]
              }
            },
            required: [
              "name", "slug", "icon", "banner", "gallery", "category", "platform", 
              "shortDescription", "longDescription", "version", "developer", 
              "downloads", "rating", "featured", "popular", "storeLinks", "seo"
            ]
          }
        }
      });

      const text = response.text;
      if (!text) {
        throw new Error("Empty response from AI model.");
      }

      const data = JSON.parse(text);
      res.status(200).json({ success: true, data });
    } catch (err: any) {
      console.error("Gemini App Generation Error:", err);
      res.status(500).json({ success: false, message: err.message || "Failed to generate app catalog item using AI." });
    }
  });

  app.post('/api/generate/feedback', requireAuth, async (req: Request, res: Response) => {
    const { prompt } = req.body;
    if (!prompt) {
      return res.status(400).json({ success: false, message: "Prompt is required." });
    }

    try {
      const ai = getGeminiClient();
      const systemInstruction = `You are a corporate feedback and marketing specialist.
Generate a highly professional, detailed, and realistic Enterprise Feedback (Testimonial) record based on the user's prompt.
Return the result strictly in JSON format matching the schema provided.
- For the avatar, use a professional, premium corporate portrait/headshot Unsplash URL.
- Make sure the rating is high (4 or 5 stars).
- Make sure the comment reads like a sophisticated director or C-level review appreciating the consulting, development, or engineering expertise of Koushik Infotech.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `Generate a business testimonial for Koushik Infotech based on this theme: "${prompt}"`,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              clientName: { type: Type.STRING, description: "Full professional name of client" },
              designation: { type: Type.STRING, description: "e.g. Chief Technology Officer, VP of Engineering, Director of Product" },
              company: { type: Type.STRING, description: "Innovative enterprise company name" },
              comment: { type: Type.STRING, description: "Sophisticated review text praising the execution, performance, or custom software built" },
              rating: { type: Type.NUMBER, description: "Must be 4 or 5" },
              avatar: { type: Type.STRING, description: "High-quality professional corporate headshot avatar Unsplash URL" }
            },
            required: ["clientName", "designation", "company", "comment", "rating", "avatar"]
          }
        }
      });

      const text = response.text;
      if (!text) {
        throw new Error("Empty response from AI model.");
      }

      const data = JSON.parse(text);
      res.status(200).json({ success: true, data });
    } catch (err: any) {
      console.error("Gemini Feedback Generation Error:", err);
      res.status(500).json({ success: false, message: err.message || "Failed to generate feedback item using AI." });
    }
  });

  // ==================== CUSTOMER AI & REAL-TIME CHATBOT API ====================
  const gatherWebsiteContext = (): string => {
    const company = db.getSettings().company;
    const apps = db.getApps().filter(a => a.status === 'published');
    const packages = db.getPackages();
    const faqs = db.getFAQs();
    const solutions = db.getSchema().pages ? db.getSchema().pages.filter(p => p.status === 'published') : [];
    
    let context = `WEBSITE DATA & COMPANY CONTEXT:\n`;
    context += `Company Name: ${company.name}\n`;
    context += `Email: ${company.email}\n`;
    context += `Phone: ${company.phone}\n`;
    if (company.address) context += `Address: ${company.address}\n`;
    if (company.workingHours) context += `Working Hours: ${company.workingHours}\n`;
    if (company.whatsapp) context += `WhatsApp: ${company.whatsapp}\n\n`;
    
    context += `OUR DEVELOPED MOBILE APPS PORTFOLIO:\n`;
    apps.forEach(app => {
      context += `- App Name: ${app.name}\n`;
      context += `  Category: ${app.category}\n`;
      context += `  Platform: ${app.platform}\n`;
      context += `  Tagline: ${app.shortDescription}\n`;
      context += `  Detailed Description: ${app.longDescription}\n`;
      context += `  Rating: ${app.rating} Stars\n`;
      context += `  Downloads: ${app.downloads}\n`;
      if (app.storeLinks.googlePlay) context += `  Google Play: ${app.storeLinks.googlePlay}\n`;
      if (app.storeLinks.appStore) context += `  Apple App Store: ${app.storeLinks.appStore}\n`;
      context += `\n`;
    });
    
    context += `PRICING PACKAGES:\n`;
    packages.forEach(pkg => {
      context += `- Package: ${pkg.name}\n`;
      context += `  Price: $${pkg.price} (${pkg.billingPeriod})\n`;
      context += `  Platform: ${pkg.platform}\n`;
      context += `  Description: ${pkg.description}\n`;
      context += `  Features: ${pkg.features.join(', ')}\n\n`;
    });
    
    context += `FREQUENTLY ASKED QUESTIONS:\n`;
    faqs.forEach(faq => {
      context += `Q: ${faq.question}\nA: ${faq.answer}\n\n`;
    });
    
    context += `CUSTOM SOLUTIONS / SERVICES:\n`;
    solutions.forEach(p => {
      context += `- Service: ${p.title}\n`;
      context += `  Details: ${p.content.replace(/<[^>]*>/g, '')}\n\n`;
    });
    
    return context;
  };

  app.get('/api/chat/config', (req: Request, res: Response) => {
    res.status(200).json(db.getChatbotConfig());
  });

  app.post('/api/chat/config', requireAuth, (req: Request, res: Response) => {
    const config = req.body as ChatbotConfig;
    const updated = db.saveChatbotConfig(config);
    db.addLog("Updated Chatbot Config", "admin", "Chatbot settings and prompt customized", req.ip);
    res.status(200).json(updated);
  });

  app.post('/api/chat/session', (req: Request, res: Response) => {
    const { sessionId, clientName, clientEmail, clientWhatsapp } = req.body;
    let session: ChatSession | undefined;
    
    if (sessionId) {
      session = db.getChatSession(sessionId);
    }
    
    if (!session) {
      if (!clientName || !clientEmail) {
        return res.status(400).json({ error: "Missing required contact details. Name and Email are mandatory." });
      }
      const newId = sessionId || "session-" + Date.now() + "-" + Math.random().toString(36).substr(2, 5);
      session = {
        id: newId,
        clientName,
        clientEmail,
        clientWhatsapp: clientWhatsapp || "",
        status: 'active_bot',
        createdAt: new Date().toISOString(),
        lastMessageAt: new Date().toISOString(),
        unreadCount: 0
      };
      db.saveChatSession(session);
      
      const config = db.getChatbotConfig();
      const welcomeMsg: ChatMessage = {
        id: "msg-welcome-" + Date.now(),
        sessionId: newId,
        sender: 'bot',
        text: config.welcomeMessage,
        timestamp: new Date().toISOString()
      };
      db.addChatMessage(welcomeMsg);
    } else {
      if (clientName) session.clientName = clientName;
      if (clientEmail) session.clientEmail = clientEmail;
      if (clientWhatsapp !== undefined) session.clientWhatsapp = clientWhatsapp;
      db.saveChatSession(session);
    }
    
    res.status(200).json(session);
  });

  app.get('/api/chat/session/:sessionId/messages', (req: Request, res: Response) => {
    res.status(200).json(db.getChatMessages(req.params.sessionId));
  });

  app.post('/api/chat/session/:sessionId/messages', async (req: Request, res: Response) => {
    const { text } = req.body;
    const { sessionId } = req.params;
    
    const session = db.getChatSession(sessionId);
    if (!session) {
      return res.status(404).json({ success: false, message: "Chat session not found." });
    }
    
    const clientMsg: ChatMessage = {
      id: "msg-" + Date.now(),
      sessionId,
      sender: 'client',
      text,
      timestamp: new Date().toISOString()
    };
    db.addChatMessage(clientMsg);
    
    session.lastMessageAt = new Date().toISOString();
    
    const config = db.getChatbotConfig();
    const cleanText = text.toLowerCase().trim();
    
    const matchesKeyword = config.transferKeywords.some(keyword => cleanText.includes(keyword.toLowerCase()));
    
    if (session.status !== 'active_bot') {
      session.unreadCount = (session.unreadCount || 0) + 1;
      db.saveChatSession(session);
      return res.status(200).json({ success: true, messages: db.getChatMessages(sessionId) });
    }
    
    if (matchesKeyword) {
      session.status = 'waiting_for_agent';
      session.unreadCount = 1;
      db.saveChatSession(session);
      
      const botMsg: ChatMessage = {
        id: "msg-bot-" + Date.now(),
        sessionId,
        sender: 'bot',
        text: "I am transferring you to a human representative right now. One of our support staff will reply shortly. Feel free to leave details here!",
        timestamp: new Date().toISOString()
      };
      db.addChatMessage(botMsg);
      return res.status(200).json({ success: true, messages: db.getChatMessages(sessionId) });
    }
    
    try {
      const websiteContext = gatherWebsiteContext();
      const previousMessages = db.getChatMessages(sessionId);
      
      const chatHistory = previousMessages.slice(-10).map(m => 
        `${m.sender === 'client' ? 'User' : m.sender === 'admin' ? 'Admin' : 'Assistant'}: ${m.text}`
      ).join('\n');
      
      const promptStr = `The user sent a new message. Reply to the user's latest message based on the history and website context below.\n\n${websiteContext}\n\nCHAT HISTORY:\n${chatHistory}\n\nUser: ${text}\n\nAssistant:`;
      
      const ai = getGeminiClient();
      const systemInstruction = `${config.systemPrompt}\n\nUse a ${config.tone} tone. Keep answers concise. If the user explicitly asks to speak to an admin, support, or a human, trigger a handoff by politely acknowledging and saying you are handoff flagging this.`;
      
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: promptStr,
        config: { systemInstruction }
      });
      
      const replyText = response.text || "I'm here to assist you! If you need a human agent, type 'speak to agent'.";
      
      const aiMsg: ChatMessage = {
        id: "msg-ai-" + Date.now(),
        sessionId,
        sender: 'bot',
        text: replyText,
        timestamp: new Date().toISOString()
      };
      db.addChatMessage(aiMsg);
      db.saveChatSession(session);
      
      res.status(200).json({ success: true, messages: db.getChatMessages(sessionId) });
    } catch (err: any) {
      console.error("Chatbot AI Generation Error:", err);
      session.status = 'waiting_for_agent';
      session.unreadCount = 1;
      db.saveChatSession(session);
      
      const fallbackMsg: ChatMessage = {
        id: "msg-fallback-" + Date.now(),
        sessionId,
        sender: 'bot',
        text: "I've run into an issue processing that with AI, so I have automatically alerted our human support team. An admin will respond here shortly!",
        timestamp: new Date().toISOString()
      };
      db.addChatMessage(fallbackMsg);
      res.status(200).json({ success: true, messages: db.getChatMessages(sessionId) });
    }
  });

  app.get('/api/chat/sessions', requireAuth, (req: Request, res: Response) => {
    res.status(200).json(db.getChatSessions());
  });

  app.post('/api/chat/sessions/:sessionId/reply', requireAuth, (req: Request, res: Response) => {
    const { text } = req.body;
    const { sessionId } = req.params;
    
    const session = db.getChatSession(sessionId);
    if (!session) {
      return res.status(404).json({ success: false, message: "Chat session not found." });
    }
    
    const adminMsg: ChatMessage = {
      id: "msg-admin-" + Date.now(),
      sessionId,
      sender: 'admin',
      text,
      timestamp: new Date().toISOString()
    };
    db.addChatMessage(adminMsg);
    
    session.status = 'chatting_with_agent';
    session.unreadCount = 0;
    session.lastMessageAt = new Date().toISOString();
    db.saveChatSession(session);
    
    res.status(200).json({ success: true, message: adminMsg, session });
  });

  app.put('/api/chat/sessions/:sessionId', requireAuth, (req: Request, res: Response) => {
    const { status, clientName } = req.body;
    const { sessionId } = req.params;
    
    const session = db.getChatSession(sessionId);
    if (!session) {
      return res.status(404).json({ success: false, message: "Chat session not found." });
    }
    
    if (status) session.status = status;
    if (clientName) session.clientName = clientName;
    
    db.saveChatSession(session);
    res.status(200).json({ success: true, session });
  });

  app.delete('/api/chat/sessions/:sessionId', requireAuth, (req: Request, res: Response) => {
    const success = db.deleteChatSession(req.params.sessionId);
    if (success) {
      db.addLog("Deleted Chat Session", "admin", `Deleted chat session ID: ${req.params.sessionId}`, req.ip);
      res.status(200).json({ success: true });
    } else {
      res.status(404).json({ success: false, message: "Chat session not found." });
    }
  });

  // ==================== TESTIMONIALS API ====================
  app.get('/api/testimonials', (req: Request, res: Response) => {
    res.status(200).json(db.getTestimonials());
  });

  app.post('/api/testimonials', requireAuth, (req: Request, res: Response) => {
    const item = req.body as Testimonial;
    const newItem = db.saveTestimonial({ ...item, id: item.id || "t-" + Date.now() });
    db.addLog("Created Testimonial", "admin", `Client: ${newItem.clientName}`, req.ip);
    res.status(201).json(newItem);
  });

  app.put('/api/testimonials/:id', requireAuth, (req: Request, res: Response) => {
    const item = req.body as Testimonial;
    const updated = db.saveTestimonial({ ...item, id: req.params.id });
    db.addLog("Updated Testimonial", "admin", `Client: ${updated.clientName}`, req.ip);
    res.status(200).json(updated);
  });

  app.delete('/api/testimonials/:id', requireAuth, (req: Request, res: Response) => {
    const success = db.deleteTestimonial(req.params.id);
    if (success) {
      db.addLog("Deleted Testimonial", "admin", `ID: ${req.params.id}`, req.ip);
      res.status(200).json({ success: true });
    } else {
      res.status(404).json({ success: false });
    }
  });

  // ==================== FAQS API ====================
  app.get('/api/faqs', (req: Request, res: Response) => {
    res.status(200).json(db.getFAQs());
  });

  app.post('/api/faqs', requireAuth, (req: Request, res: Response) => {
    const item = req.body as FAQItem;
    const newItem = db.saveFAQ({ ...item, id: item.id || "faq-" + Date.now() });
    db.addLog("Created FAQ", "admin", `Q: ${newItem.question}`, req.ip);
    res.status(201).json(newItem);
  });

  app.put('/api/faqs/:id', requireAuth, (req: Request, res: Response) => {
    const item = req.body as FAQItem;
    const updated = db.saveFAQ({ ...item, id: req.params.id });
    db.addLog("Updated FAQ", "admin", `Q: ${updated.question}`, req.ip);
    res.status(200).json(updated);
  });

  app.delete('/api/faqs/:id', requireAuth, (req: Request, res: Response) => {
    const success = db.deleteFAQ(req.params.id);
    if (success) {
      db.addLog("Deleted FAQ", "admin", `ID: ${req.params.id}`, req.ip);
      res.status(200).json({ success: true });
    } else {
      res.status(404).json({ success: false });
    }
  });

  // ==================== PACKAGES API ====================
  app.get('/api/packages', (req: Request, res: Response) => {
    res.status(200).json(db.getPackages());
  });

  app.post('/api/packages', requireAuth, (req: Request, res: Response) => {
    const item = req.body as PricingPackage;
    const newItem = db.savePackage({ ...item, id: item.id || "pkg-" + Date.now() });
    db.addLog("Created Pricing Package", "admin", `Package: ${newItem.name}`, req.ip);
    res.status(201).json(newItem);
  });

  app.put('/api/packages/:id', requireAuth, (req: Request, res: Response) => {
    const item = req.body as PricingPackage;
    const updated = db.savePackage({ ...item, id: req.params.id });
    db.addLog("Updated Pricing Package", "admin", `Package: ${updated.name}`, req.ip);
    res.status(200).json(updated);
  });

  app.delete('/api/packages/:id', requireAuth, (req: Request, res: Response) => {
    const success = db.deletePackage(req.params.id);
    if (success) {
      db.addLog("Deleted Pricing Package", "admin", `ID: ${req.params.id}`, req.ip);
      res.status(200).json({ success: true });
    } else {
      res.status(404).json({ success: false });
    }
  });

  // ==================== CONTACT SUBMISSIONS API ====================
  app.get('/api/contacts', requireAuth, (req: Request, res: Response) => {
    res.status(200).json(db.getContacts());
  });

  app.post('/api/contacts', (req: Request, res: Response) => {
    const newContact = db.addContact(req.body);
    db.addLog("Form Submission", "visitor", `Inquiry from ${newContact.name}: ${newContact.subject}`, req.ip);
    res.status(201).json({ success: true, contact: newContact });
  });

  app.put('/api/contacts/:id/status', requireAuth, (req: Request, res: Response) => {
    const { status } = req.body;
    const success = db.updateContactStatus(req.params.id, status);
    if (success) {
      db.addLog("Updated Inquiry Status", "admin", `Inquiry ID: ${req.params.id} marked as ${status}`, req.ip);
      res.status(200).json({ success: true });
    } else {
      res.status(404).json({ success: false });
    }
  });

  app.delete('/api/contacts/:id', requireAuth, (req: Request, res: Response) => {
    const success = db.deleteContact(req.params.id);
    if (success) {
      db.addLog("Deleted Inquiry", "admin", `Deleted inbox item ID: ${req.params.id}`, req.ip);
      res.status(200).json({ success: true });
    } else {
      res.status(404).json({ success: false });
    }
  });

  // ==================== SYSTEM HEALTH / ANALYTICS ====================
  app.get('/api/stats', requireAuth, (req: Request, res: Response) => {
    const appsCount = db.getApps().length;
    const blogsCount = db.getBlogs().length;
    const pagesCount = db.getPages().length;
    const contacts = db.getContacts();
    const unreadContacts = contacts.filter(c => c.status === 'unread').length;

    // Generate real-time varying data to simulate active live monitoring
    const now = new Date();
    const analyticsHistory = Array.from({ length: 7 }).map((_, idx) => {
      const date = new Date();
      date.setDate(now.getDate() - (6 - idx));
      const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      
      // Dynamic base + time-based variance
      const seed = now.getMinutes() * 60 + now.getSeconds() + idx * 1000;
      const downloads = 450000 + idx * 25000 + Math.floor((Math.sin(seed * 0.05 + idx) + 1) * 8000);
      const rating = parseFloat((4.6 + idx * 0.03 + Math.sin(seed * 0.05 + idx) * 0.04).toFixed(2));
      
      return {
        date: dateStr,
        downloads,
        rating: Math.min(5.0, rating)
      };
    });

    res.status(200).json({
      appsCount,
      blogsCount,
      pagesCount,
      totalInquiries: contacts.length,
      unreadInquiries: unreadContacts,
      downloadsSum: "6.5M+",
      avgRating: 4.8,
      analyticsHistory,
      d1State: "Active (0ms latency, Scale-to-Zero configured)",
      kvState: "Active (Global Edge cache enabled)",
      r2State: "Active (Object count: 48, Storage: 1.2 GB)",
      cpuLoad: "1.4%",
      memoryUsage: "48 MB / 256 MB",
      uptime: "100.00%"
    });
  });

  app.get('/api/logs', requireAuth, (req: Request, res: Response) => {
    res.status(200).json(db.getLogs());
  });

  // ==================== USERS & ROLES API ====================
  app.get('/api/users', requireAuth, (req: Request, res: Response) => {
    res.status(200).json(db.getUsers());
  });

  app.post('/api/users', requireAuth, (req: Request, res: Response) => {
    const user = req.body as AdminUser;
    const newUser = db.saveUser({ ...user, id: user.id || "u-" + Date.now() });
    db.addLog("Created Admin User", "admin", `User: ${newUser.username} (${newUser.role})`, req.ip);
    res.status(201).json(newUser);
  });

  app.put('/api/users/:id', requireAuth, (req: Request, res: Response) => {
    const user = req.body as AdminUser;
    const updatedUser = db.saveUser({ ...user, id: req.params.id });
    db.addLog("Updated Admin User", "admin", `User: ${updatedUser.username} (${updatedUser.role})`, req.ip);
    res.status(200).json(updatedUser);
  });

  app.delete('/api/users/:id', requireAuth, (req: Request, res: Response) => {
    const success = db.deleteUser(req.params.id);
    if (success) {
      db.addLog("Deleted Admin User", "admin", `User ID: ${req.params.id}`, req.ip);
      res.status(200).json({ success: true });
    } else {
      res.status(404).json({ success: false });
    }
  });

  // ==================== MEDIA MANAGER API ====================
  // Seed presets
  let mediaCatalog = [
    {
      id: "media-1",
      name: "k-file-commander-icon.png",
      url: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=256&q=80",
      type: "image/png",
      size: "42 KB",
      dimensions: "256x256",
      uploadedAt: "2024-03-12"
    },
    {
      id: "media-2",
      name: "banner-technology.jpg",
      url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
      type: "image/jpeg",
      size: "245 KB",
      dimensions: "1200x600",
      uploadedAt: "2024-03-12"
    },
    {
      id: "media-3",
      name: "q-scanner-icon.png",
      url: "https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?auto=format&fit=crop&w=256&q=80",
      type: "image/png",
      size: "38 KB",
      dimensions: "256x256",
      uploadedAt: "2024-08-19"
    },
    {
      id: "media-4",
      name: "mobile-dashboard.jpg",
      url: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80",
      type: "image/jpeg",
      size: "180 KB",
      dimensions: "800x600",
      uploadedAt: "2024-08-19"
    }
  ];

  app.get('/api/media', (req: Request, res: Response) => {
    res.status(200).json(mediaCatalog);
  });

  app.post('/api/media/upload', requireAuth, (req: Request, res: Response) => {
    const { name, base64, type, size } = req.body;
    
    // In our local mockup, we'll store the base64 or create an unsplash fallback URL
    const id = "media-" + Date.now();
    const newMedia = {
      id,
      name: name || "uploaded_file.png",
      url: base64 || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80",
      type: type || "image/png",
      size: size || "65 KB",
      dimensions: "800x600",
      uploadedAt: new Date().toISOString().split('T')[0]
    };
    
    mediaCatalog.unshift(newMedia);
    db.addLog("Media Uploaded", "admin", `Uploaded file: ${newMedia.name} to Cloudflare R2`, req.ip);
    res.status(201).json(newMedia);
  });

  app.delete('/api/media/:id', requireAuth, (req: Request, res: Response) => {
    mediaCatalog = mediaCatalog.filter(m => m.id !== req.params.id);
    db.addLog("Media Deleted", "admin", `Removed file ID: ${req.params.id} from R2`, req.ip);
    res.status(200).json({ success: true });
  });

  // ==================== FRONTEND + VITE INTEGRATION ====================
  if (process.env.NODE_ENV !== "production") {
    // Development server with Vite Middleware
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Production static asset build serving
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  // Listener
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`====================================================`);
    console.log(` Koushik Infotech Full-Stack Enterprise CMS Running `);
    console.log(` URL: http://0.0.0.0:${PORT}                       `);
    console.log(` Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`====================================================`);
  });
}

startServer().catch((err) => {
  console.error("Critical error booting Enterprise CMS Worker:", err);
});
