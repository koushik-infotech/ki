import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, 
  ShieldCheck,
  Terminal, 
  LogIn, 
  MapPin, 
  Mail, 
  Phone, 
  Calendar, 
  Star, 
  Send, 
  Check, 
  Clock, 
  ArrowRight,
  Info,
  Award,
  Users,
  Smartphone,
  ChevronRight,
  HelpCircle,
  Search,
  Globe,
  Laptop
} from 'lucide-react';

import PublicHeader from './components/PublicHeader';
import PublicFooter from './components/PublicFooter';
import HomeSections from './components/HomeSections';
import CustomerChatWidget from './components/CustomerChatWidget';
import AppShowcase from './components/AppShowcase';
import PricingShowcase from './components/PricingShowcase';
import AppDetail from './components/AppDetail';
import BlogShowcase from './components/BlogShowcase';
import BlogDetail from './components/BlogDetail';
import AdminDashboard from './components/AdminDashboard';
import { AppItem, BlogPost, CustomPage, MenuItem, ContactSubmission, WebsiteSettings, FAQItem, Testimonial, AuditLog, AdminUser, BlogComment, PricingPackage } from './types';

// Default Fallback Seed State (synchronized with server)
const INITIAL_COMPANY = {
  name: "Koushik Infotech",
  logo: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=120&q=80",
  favicon: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=32&q=80",
  email: "contact@koushikinfotech.com",
  phone: "+1 (555) 349-2091",
  whatsapp: "+15553492091",
  address: "Suite 400, Tech Park Avenue, San Francisco, CA 94107",
  workingHours: "Monday - Friday: 9:00 AM - 6:00 PM EST",
  socials: {
    facebook: "https://facebook.com/koushikinfotech",
    twitter: "https://twitter.com/koushikinfotech",
    linkedin: "https://linkedin.com/company/koushikinfotech",
    github: "https://github.com/koushikinfotech",
    youtube: "https://youtube.com/koushikinfotech"
  }
};

export default function App() {
  const [currentPath, setCurrentPath] = useState('/');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [adminUsername, setAdminUsername] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [mfaRequired, setMfaRequired] = useState(false);
  const [mfaTempSessionId, setMfaTempSessionId] = useState('');
  const [mfaCode, setMfaCode] = useState('');

  // Loaded DB Core State
  const [apps, setApps] = useState<AppItem[]>([]);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [pages, setPages] = useState<CustomPage[]>([]);
  const [menus, setMenus] = useState<MenuItem[]>([]);
  const [packages, setPackages] = useState<PricingPackage[]>([]);
  const [contacts, setContacts] = useState<ContactSubmission[]>([]);
  const [settings, setSettings] = useState<WebsiteSettings>({
    company: INITIAL_COMPANY,
    theme: 'dark',
    tracking: {},
    smtp: {},
    maintenanceMode: false,
    robotsTxt: '',
    appAdsTxt: ''
  });
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [users, setUsers] = useState<AdminUser[]>([]);

  // Contact page state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactPhone, setContactPhone] = useState('');
  const [contactCompany, setContactCompany] = useState('');

  // Consultation Type
  const [consultationType, setConsultationType] = useState<'app' | 'website'>('app');

  // App Specific Form States
  const [appName, setAppName] = useState('');
  const [appCategory, setAppCategory] = useState('');
  const [appPlatform, setAppPlatform] = useState('both');
  const [appFeatures, setAppFeatures] = useState<string[]>([]);
  const [appTheme, setAppTheme] = useState('');
  const [appColorPalette, setAppColorPalette] = useState('');

  // Website Specific Form States
  const [webType, setWebType] = useState('landing');
  const [webCompany, setWebCompany] = useState('');
  const [webPages, setWebPages] = useState('');
  const [webFeatures, setWebFeatures] = useState<string[]>([]);
  const [webAesthetic, setWebAesthetic] = useState('');
  const [webColorPalette, setWebColorPalette] = useState('');

  // Search page state
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');
  const [globalSearchResults, setGlobalSearchResults] = useState<{ type: string; title: string; desc: string; path: string }[]>([]);

  // Track browser history navigation
  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(window.location.hash ? window.location.hash.substring(1) : '/');
    };
    window.addEventListener('hashchange', handleLocationChange);
    // Initialize
    if (window.location.hash) {
      setCurrentPath(window.location.hash.substring(1));
    }
    return () => window.removeEventListener('hashchange', handleLocationChange);
  }, []);

  const navigateTo = (path: string) => {
    window.location.hash = path;
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Synchronize dynamic DB state on launch with proper token headers
  const refreshDatabase = async (loggedIn: boolean = isLoggedIn) => {
    try {
      // 1. Fetch public collections first (authorized for all visitors)
      const [rApps, rBlogs, rPages, rMenus, rSettings, rTestimonials, rFaqs, rPackages] = await Promise.all([
        fetch('/api/apps').then(r => r.json()),
        fetch('/api/blogs').then(r => r.json()),
        fetch('/api/pages').then(r => r.json()),
        fetch('/api/menus').then(r => r.json()),
        fetch('/api/settings').then(r => r.json()),
        fetch('/api/testimonials').then(r => r.json()),
        fetch('/api/faqs').then(r => r.json()),
        fetch('/api/packages').then(r => r.ok ? r.json() : [])
      ]);

      setApps(rApps);
      setBlogs(rBlogs);
      setPages(rPages);
      setMenus(rMenus);
      setSettings(rSettings);
      setTestimonials(rTestimonials);
      setFaqs(rFaqs);
      setPackages(rPackages);

      // 2. Fetch admin-only collections if session token exists
      if (loggedIn) {
        const token = sessionStorage.getItem('adminToken');
        const headers = token ? { 'Authorization': `Bearer ${token}` } : {};
        
        const [rContacts, rLogs, rUsers] = await Promise.all([
          fetch('/api/contacts', { headers }).then(r => r.ok ? r.json() : []),
          fetch('/api/logs', { headers }).then(r => r.ok ? r.json() : []),
          fetch('/api/users', { headers }).then(r => r.ok ? r.json() : [])
        ]);

        setContacts(rContacts);
        setLogs(rLogs);
        setUsers(rUsers);
      }
    } catch (e) {
      console.warn("Express backend sync offline or building. Initializing dummy fallback states for client display.", e);
    }
  };

  // Helper to generate authorized API headers
  const getAuthHeaders = (contentType = 'application/json') => {
    const token = sessionStorage.getItem('adminToken');
    const headers: Record<string, string> = {};
    if (contentType) headers['Content-Type'] = contentType;
    if (token) headers['Authorization'] = `Bearer ${token}`;
    return headers;
  };

  useEffect(() => {
    const token = sessionStorage.getItem('adminToken');
    if (token) {
      setIsLoggedIn(true);
      refreshDatabase(true);
    } else {
      refreshDatabase(false);
    }
  }, []);

  // API Mutator actions with robust security authorization headers
  const handleSaveApp = async (app: AppItem) => {
    const method = app.id ? 'PUT' : 'POST';
    const url = app.id ? `/api/apps/${app.id}` : '/api/apps';
    const res = await fetch(url, {
      method,
      headers: getAuthHeaders(),
      body: JSON.stringify(app)
    });
    if (res.ok) refreshDatabase(true);
  };

  const handleDeleteApp = async (id: string) => {
    if (!confirm("Are you sure you want to delete this app profile?")) return;
    const res = await fetch(`/api/apps/${id}`, { 
      method: 'DELETE',
      headers: getAuthHeaders('')
    });
    if (res.ok) refreshDatabase(true);
  };

  const handleSavePackage = async (pkg: PricingPackage) => {
    const method = pkg.id ? 'PUT' : 'POST';
    const url = pkg.id ? `/api/packages/${pkg.id}` : '/api/packages';
    const res = await fetch(url, {
      method,
      headers: getAuthHeaders(),
      body: JSON.stringify(pkg)
    });
    if (res.ok) refreshDatabase(true);
  };

  const handleDeletePackage = async (id: string) => {
    const res = await fetch(`/api/packages/${id}`, { 
      method: 'DELETE',
      headers: getAuthHeaders('')
    });
    if (res.ok) refreshDatabase(true);
  };

  const handleSaveTestimonial = async (testimonial: Testimonial) => {
    const method = testimonial.id ? 'PUT' : 'POST';
    const url = testimonial.id ? `/api/testimonials/${testimonial.id}` : '/api/testimonials';
    const res = await fetch(url, {
      method,
      headers: getAuthHeaders(),
      body: JSON.stringify(testimonial)
    });
    if (res.ok) refreshDatabase(true);
  };

  const handleDeleteTestimonial = async (id: string) => {
    const res = await fetch(`/api/testimonials/${id}`, { 
      method: 'DELETE',
      headers: getAuthHeaders('')
    });
    if (res.ok) refreshDatabase(true);
  };

  const handleSaveBlog = async (blog: BlogPost) => {
    const method = blog.id ? 'PUT' : 'POST';
    const url = blog.id ? `/api/blogs/${blog.id}` : '/api/blogs';
    const res = await fetch(url, {
      method,
      headers: getAuthHeaders(),
      body: JSON.stringify(blog)
    });
    if (res.ok) refreshDatabase(true);
  };

  const handleDeleteBlog = async (id: string) => {
    if (!confirm("Are you sure you want to purge this article?")) return;
    const res = await fetch(`/api/blogs/${id}`, { 
      method: 'DELETE',
      headers: getAuthHeaders('')
    });
    if (res.ok) refreshDatabase(true);
  };

  const handleSavePage = async (page: CustomPage) => {
    const method = page.id ? 'PUT' : 'POST';
    const url = page.id ? `/api/pages/${page.id}` : '/api/pages';
    const res = await fetch(url, {
      method,
      headers: getAuthHeaders(),
      body: JSON.stringify(page)
    });
    if (res.ok) refreshDatabase(true);
  };

  const handleDeletePage = async (id: string) => {
    if (!confirm("Are you sure you want to purge this custom page builder element?")) return;
    const res = await fetch(`/api/pages/${id}`, { 
      method: 'DELETE',
      headers: getAuthHeaders('')
    });
    if (res.ok) refreshDatabase(true);
  };

  const handleSaveMenus = async (updatedMenus: MenuItem[]) => {
    const res = await fetch('/api/menus', {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(updatedMenus)
    });
    if (res.ok) refreshDatabase(true);
  };

  const handleSaveSettings = async (updatedSettings: WebsiteSettings) => {
    const res = await fetch('/api/settings', {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(updatedSettings)
    });
    if (res.ok) refreshDatabase(true);
  };

  const handleUpdateContactStatus = async (id: string, status: 'read' | 'unread' | 'replied') => {
    const res = await fetch(`/api/contacts/${id}/status`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ status })
    });
    if (res.ok) refreshDatabase(true);
  };

  const handleDeleteContact = async (id: string) => {
    if (!confirm("Purge inquiry from inbox ledger?")) return;
    const res = await fetch(`/api/contacts/${id}`, { 
      method: 'DELETE',
      headers: getAuthHeaders('')
    });
    if (res.ok) refreshDatabase(true);
  };

  // Submit blog comment to dedicated public comment route (zero-trust security validation)
  const handleAddComment = async (postId: string, comment: Omit<BlogComment, 'id' | 'date' | 'approved'>) => {
    const res = await fetch(`/api/blogs/${postId}/comments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(comment)
    });
    if (res.ok) {
      refreshDatabase(false);
    }
  };

  const handleApproveComment = async (postId: string, commentId: string) => {
    const post = blogs.find(b => b.id === postId);
    if (!post) return;
    const updatedComments = post.comments.map(c => c.id === commentId ? { ...c, approved: true } : c);
    
    const res = await fetch(`/api/blogs/${postId}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ ...post, comments: updatedComments })
    });
    if (res.ok) refreshDatabase(true);
  };

  const handleDeleteComment = async (postId: string, commentId: string) => {
    const post = blogs.find(b => b.id === postId);
    if (!post) return;
    const updatedComments = post.comments.filter(c => c.id !== commentId);
    
    const res = await fetch(`/api/blogs/${postId}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ ...post, comments: updatedComments })
    });
    if (res.ok) refreshDatabase(true);
  };

  // Submit contact inquiry form (Public Endpoint)
  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactEmail) return;

    let compiledSubject = "";
    let compiledMessage = "";

    if (consultationType === 'app') {
      compiledSubject = `[App Consultation] - ${appName || 'Untitled App'}`;
      compiledMessage = `Customer Contact Details:
-------------------------
Name: ${contactName}
Email: ${contactEmail}
Phone: ${contactPhone || 'N/A'}
Company/Org: ${contactCompany || 'N/A'}

App Consultation Specifications:
--------------------------------
App Name/Idea: ${appName || 'N/A'}
Category/Niche: ${appCategory || 'N/A'}
Target Platforms: ${appPlatform === 'both' ? 'iOS & Android' : appPlatform === 'ios' ? 'iOS' : 'Android'}
Design Aesthetic: ${appTheme || 'N/A'}
Preferred Color Palette: ${appColorPalette || 'N/A'}
Core Features Required: ${appFeatures.length > 0 ? appFeatures.join(', ') : 'None selected'}

Additional Customer Message/Requirements:
-----------------------------------------
${contactMessage || 'No extra notes provided.'}`;
    } else {
      compiledSubject = `[Website Consultation] - ${webCompany || 'Untitled Project'}`;
      compiledMessage = `Customer Contact Details:
-------------------------
Name: ${contactName}
Email: ${contactEmail}
Phone: ${contactPhone || 'N/A'}
Company/Org: ${contactCompany || 'N/A'}

Website Consultation Specifications:
------------------------------------
Website Type: ${webType || 'N/A'}
Company/Industry Name: ${webCompany || 'N/A'}
Pages & Sections Requested: ${webPages || 'N/A'}
Visual Aesthetic: ${webAesthetic || 'N/A'}
Preferred Color Palette: ${webColorPalette || 'N/A'}
Interactive Features Requested: ${webFeatures.length > 0 ? webFeatures.join(', ') : 'None selected'}

Additional Customer Message/Requirements:
-----------------------------------------
${contactMessage || 'No extra notes provided.'}`;
    }

    const res = await fetch('/api/contacts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: contactName,
        email: contactEmail,
        subject: compiledSubject,
        message: compiledMessage
      })
    });

    if (res.ok) {
      setContactName('');
      setContactEmail('');
      setContactSubject('');
      setContactMessage('');
      setContactPhone('');
      setContactCompany('');
      setAppName('');
      setAppCategory('');
      setAppPlatform('both');
      setAppFeatures([]);
      setAppTheme('');
      setAppColorPalette('');
      setWebType('landing');
      setWebCompany('');
      setWebPages('');
      setWebFeatures([]);
      setWebAesthetic('');
      setWebColorPalette('');
      setContactSubmitted(true);
      refreshDatabase(false);
      setTimeout(() => setContactSubmitted(false), 5000);
    }
  };

  // Admin login request - caches session tokens locally
  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    setMfaRequired(false);
    setMfaTempSessionId('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: adminUsername, password: adminPassword })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        if (data.requiresTOTP) {
          setMfaRequired(true);
          setMfaTempSessionId(data.tempSessionId);
          setMfaCode('');
        } else {
          sessionStorage.setItem('adminToken', data.token);
          setIsLoggedIn(true);
          setAdminPassword('');
          navigateTo('/admin');
          refreshDatabase(true);
        }
      } else {
        setLoginError(data.message || "Invalid logins provided.");
      }
    } catch (err) {
      setLoginError("Could not connect to full-stack authentication endpoint.");
    }
  };

  // Submit TOTP verification token
  const handleAdminMfaVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    if (!mfaCode) return;
    try {
      const res = await fetch('/api/auth/login-totp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tempSessionId: mfaTempSessionId, code: mfaCode })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        sessionStorage.setItem('adminToken', data.token);
        setIsLoggedIn(true);
        setAdminPassword('');
        setAdminUsername('');
        setMfaRequired(false);
        setMfaTempSessionId('');
        setMfaCode('');
        navigateTo('/admin');
        refreshDatabase(true);
      } else {
        setLoginError(data.message || "Invalid verification code.");
      }
    } catch (err) {
      setLoginError("Could not verify multi-factor authentication code.");
    }
  };

  // Handle global search
  const handleGlobalSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!globalSearchQuery) return;

    const results: any[] = [];
    
    // Search Apps
    apps.filter(a => a.status === 'published').forEach(a => {
      if (a.name.toLowerCase().includes(globalSearchQuery.toLowerCase()) || a.shortDescription.toLowerCase().includes(globalSearchQuery.toLowerCase())) {
        results.push({
          type: 'App Product',
          title: a.name,
          desc: a.shortDescription,
          path: `/apps/${a.slug}`
        });
      }
    });

    // Search Blogs
    blogs.filter(b => b.status === 'published').forEach(b => {
      if (b.title.toLowerCase().includes(globalSearchQuery.toLowerCase()) || b.content.toLowerCase().includes(globalSearchQuery.toLowerCase())) {
        results.push({
          type: 'Engineering Insight',
          title: b.title,
          desc: b.content.replace(/<[^>]*>/g, '').substring(0, 150) + "...",
          path: `/blog/${b.slug}`
        });
      }
    });

    // Search Custom Pages
    pages.filter(p => p.status === 'published').forEach(p => {
      if (p.title.toLowerCase().includes(globalSearchQuery.toLowerCase()) || p.content.toLowerCase().includes(globalSearchQuery.toLowerCase())) {
        results.push({
          type: 'Corporate Page',
          title: p.title,
          desc: p.content.replace(/<[^>]*>/g, '').substring(0, 150) + "...",
          path: `/p/${p.slug}`
        });
      }
    });

    // Search FAQs
    faqs.forEach(f => {
      if (f.question.toLowerCase().includes(globalSearchQuery.toLowerCase()) || f.answer.toLowerCase().includes(globalSearchQuery.toLowerCase())) {
        results.push({
          type: 'Frequently Asked Question',
          title: f.question,
          desc: f.answer,
          path: `/faq`
        });
      }
    });

    setGlobalSearchResults(results);
    navigateTo('/search-results');
  };

  // Safe parameters extraction
  const company = settings.company || INITIAL_COMPANY;

  // Active custom pages renderer
  const isCustomPage = currentPath.startsWith('/p/');
  const customPageSlug = isCustomPage ? currentPath.substring(3) : '';
  const activeCustomPage = pages.find(p => p.slug === customPageSlug && p.status === 'published');

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col justify-between text-[#ededed] antialiased font-sans relative">
      {/* Background Glow Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none"></div>
      
      {/* HEADER BAR (hidden in full administrative dashboard mode) */}
      {currentPath !== '/admin' && (
        <PublicHeader 
          currentPath={currentPath}
          onNavigate={navigateTo}
          menus={menus}
          onAdminClick={() => navigateTo('/admin-login')}
          isLoggedIn={isLoggedIn}
          company={company}
        />
      )}

      {/* CORE ROUTING WORKSPACE */}
      <main className="flex-grow">
        
        {/* Route: HOME GREETINGS SECTION */}
        {currentPath === '/' && (
          <HomeSections 
            onNavigate={navigateTo}
            featuredApps={apps.filter(a => a.featured)}
            latestApps={apps}
            testimonials={testimonials}
            faqs={faqs}
            latestBlogs={blogs}
            settings={settings}
          />
        )}

        {/* Route: SERVICES PAGE */}
        {currentPath === '/services' && (
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 text-left space-y-16">
            <div className="text-center max-w-3xl mx-auto">
              <span className="px-3 py-1 border border-blue-500/30 bg-blue-500/5 text-blue-400 text-[10px] uppercase tracking-widest rounded-full mb-4 inline-block font-semibold">
                {settings?.pageCustomizations?.services?.tagline || "Corporate Competence"}
              </span>
              <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
                {settings?.pageCustomizations?.services?.title || "Our Services Spectrum"}
              </h1>
              <p className="mt-4 text-base text-gray-400">
                {settings?.pageCustomizations?.services?.subheading || "Architecting and delivering reliable, offline-first mobile products optimized for global play stores."}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="rounded-xl border border-white/10 bg-[#0a0a0a] p-6 space-y-4 shadow-xl shadow-black/50">
                <Smartphone className="h-10 w-10 text-sky-400" />
                <h3 className="text-lg font-bold text-white tracking-tight">
                  {settings?.pageCustomizations?.services?.service1Title || "Native iOS Development"}
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed">
                  {settings?.pageCustomizations?.services?.service1Desc || "Developing pure Swift and SwiftUI systems featuring local caching, background sync loops, Apple Health, MapKit, and dynamic widget frames."}
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#0a0a0a] p-6 space-y-4 shadow-xl shadow-black/50">
                <Smartphone className="h-10 w-10 text-green-400" />
                <h3 className="text-lg font-bold text-white tracking-tight">
                  {settings?.pageCustomizations?.services?.service2Title || "Native Android Core"}
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed">
                  {settings?.pageCustomizations?.services?.service2Desc || "Structuring lightweight Jetpack Compose modules paired with Room local databases and direct Bluetooth / IoT serial communication layers."}
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#0a0a0a] p-6 space-y-4 shadow-xl shadow-black/50">
                <Terminal className="h-10 w-10 text-indigo-400" />
                <h3 className="text-lg font-bold text-white tracking-tight">
                  {settings?.pageCustomizations?.services?.service3Title || "Kotlin Multiplatform (KMP)"}
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed">
                  {settings?.pageCustomizations?.services?.service3Desc || "Reusing up to 80% logic models while producing separate, responsive Swift and Kotlin layout elements for zero user-experience compromise."}
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#0a0a0a] p-6 space-y-4 shadow-xl shadow-black/50">
                <Globe className="h-10 w-10 text-amber-400" />
                <h3 className="text-lg font-bold text-white tracking-tight">
                  {settings?.pageCustomizations?.services?.service4Title || "Website Development"}
                </h3>
                <p className="text-xs text-gray-400 leading-relaxed">
                  Designing and deploying fully custom, secure coded websites: high-converting landing pages, interactive portfolios, enterprise-ready admin consoles/CMS, complex full-stack web applications, e-commerce storefronts, and robust SaaS products.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Route: ABOUT US STORY & TIMELINE */}
        {currentPath === '/about' && (
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 text-left space-y-16">
            <div className="text-center max-w-3xl mx-auto">
              <span className="px-3 py-1 border border-blue-500/30 bg-blue-500/5 text-blue-400 text-[10px] uppercase tracking-widest rounded-full mb-4 inline-block font-semibold">
                {settings?.pageCustomizations?.about?.tagline || "Corporate Mission"}
              </span>
              <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
                {settings?.pageCustomizations?.about?.title || "Our Story & Mission"}
              </h1>
              <p className="mt-4 text-base text-gray-400">
                {settings?.pageCustomizations?.about?.subheading || "Established to bridge secure offline capabilities with responsive native layouts."}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-white tracking-tight">
                  {settings?.pageCustomizations?.about?.storyTitle || "Pioneering Zero-Knowledge App Vaults"}
                </h3>
                <div className="text-sm text-gray-400 leading-relaxed space-y-4 whitespace-pre-line">
                  {settings?.pageCustomizations?.about?.storyContent || 
                    `Founded by custom system developers in 2024, ${company.name} set out to answer the critical operational challenge: how to run secure enterprise tools safely when completely disconnected.

Today, we maintain high-fidelity utility tools utilized by millions globally, certifying every binary via automated sandboxes.`}
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 bg-[#0a0a0a]/60 backdrop-blur-md p-8 space-y-4 shadow-xl shadow-black/50">
                <div className="flex gap-4">
                  <Award className="h-8 w-8 text-sky-400 shrink-0" />
                  <div>
                    <h4 className="font-bold text-white">
                      {settings?.pageCustomizations?.about?.badge1Title || "ISO 27001 Certified Security"}
                    </h4>
                    <p className="text-xs text-gray-500 mt-1">
                      {settings?.pageCustomizations?.about?.badge1Desc || "Our development workflows, key vaults storage management, and direct APK builds comply with world security mandates."}
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Users className="h-8 w-8 text-indigo-400 shrink-0" />
                  <div>
                    <h4 className="font-bold text-white">
                      {settings?.pageCustomizations?.about?.badge2Title || "Dedicated Staff Architectures"}
                    </h4>
                    <p className="text-xs text-gray-500 mt-1">
                      {settings?.pageCustomizations?.about?.badge2Desc || "Every app profile, blog publication, and custom build route is maintained by senior certified staff specialists."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Route: APP SHOWCASE INDEX */}
        {currentPath === '/apps' && (
          <AppShowcase 
            apps={apps}
            onNavigate={navigateTo}
            settings={settings}
          />
        )}

        {/* Route: PRICING SHOWCASE */}
        {currentPath === '/pricing' && (
          <PricingShowcase 
            packages={packages}
            onNavigate={navigateTo}
            onSelectPackage={(pkg) => {
              setContactSubject(`Inquiry: ${pkg.name} (${pkg.platform.toUpperCase()})`);
              setContactMessage(`Hello, I am interested in the ${pkg.name} package for ${pkg.platform.toUpperCase()} priced at $${pkg.price}. Please provide more details.`);
              setConsultationType(pkg.platform === 'web' ? 'website' : 'app');
              if (pkg.platform === 'web') {
                setWebType('portal');
              } else {
                setAppPlatform(pkg.platform);
              }
              navigateTo('/contact');
            }}
          />
        )}

        {/* Route: APP SHOWCASE DETAIL PORTAL */}
        {currentPath.startsWith('/apps/') && (
          (() => {
            const slug = currentPath.substring(6);
            const app = apps.find(a => a.slug === slug);
            return app ? (
              <AppDetail 
                app={app}
                allApps={apps}
                onNavigate={navigateTo}
              />
            ) : (
              <div className="py-24 text-center">
                <h2 className="text-xl font-bold text-white">App Specification Profile Not Found</h2>
                <button onClick={() => navigateTo('/apps')} className="mt-4 text-xs font-semibold text-sky-400">Return to Showcase</button>
              </div>
            );
          })()
        )}

        {/* Route: BLOG INSIGHTS INDEX */}
        {currentPath === '/blog' && (
          <BlogShowcase 
            blogs={blogs}
            onNavigate={navigateTo}
            settings={settings}
          />
        )}

        {/* Route: BLOG INSIGHT DETAIL */}
        {currentPath.startsWith('/blog/') && (
          (() => {
            const slug = currentPath.substring(6);
            const post = blogs.find(b => b.slug === slug);
            return post ? (
              <BlogDetail 
                post={post}
                onNavigate={navigateTo}
                onAddComment={handleAddComment}
              />
            ) : (
              <div className="py-24 text-center">
                <h2 className="text-xl font-bold text-white">Article Not Found</h2>
                <button onClick={() => navigateTo('/blog')} className="mt-4 text-xs font-semibold text-sky-400 font-mono">Return to Feed</button>
              </div>
            );
          })()
        )}

        {/* Route: CONTACT FORM PORTAL */}
        {currentPath === '/contact' && (
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 text-left">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact metadata */}
              <div className="space-y-8">
                <div className="space-y-4">
                  <span className="rounded bg-sky-500/10 px-2.5 py-0.5 text-[10px] font-bold text-sky-400 uppercase tracking-widest">
                    {consultationType === 'app' ? 'App Consultation' : 'Website Consultation'}
                  </span>
                  <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
                    {consultationType === 'app' ? 'Request an App Consultation' : 'Request a Website Consultation'}
                  </h1>
                  <p className="text-sm text-neutral-400 leading-relaxed">
                    {consultationType === 'app' 
                      ? 'We oversee App Store and Play Store compliance audits, multiplatform memory cost analysis, Bluetooth/hardware integration, and secure offline storage architectures.'
                      : 'We design high-performance responsive web portals, secure admin/CMS consoles, robust database-connected SPAs, e-commerce checkouts, and custom full-stack solutions.'
                    }
                  </p>
                </div>

                <ul className="space-y-4 text-xs sm:text-sm">
                  <li className="flex items-center gap-3">
                    <MapPin className="h-5 w-5 text-sky-400" />
                    <span>{company.address}</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-sky-400" />
                    <a href={`mailto:${company.email}`} className="text-sky-300 hover:text-white transition">{company.email}</a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-sky-400" />
                    <a href={`tel:${company.phone}`} className="text-sky-300 hover:text-white transition">{company.phone}</a>
                  </li>
                </ul>
              </div>

              {/* Form Submission */}
              <form onSubmit={handleContactSubmit} className="rounded-2xl border border-neutral-900 bg-[#0a0a0a] p-6 sm:p-8 space-y-6">
                
                {/* 1. Selector Tab */}
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-widest font-mono">Select Project Type</label>
                  <div className="flex rounded-lg bg-neutral-950 p-1 border border-neutral-800">
                    <button
                      type="button"
                      onClick={() => setConsultationType('app')}
                      className={`flex-1 py-2 text-[11px] font-bold rounded-md transition-all cursor-pointer ${
                        consultationType === 'app' ? 'bg-sky-500 text-white shadow' : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      Mobile App Development
                    </button>
                    <button
                      type="button"
                      onClick={() => setConsultationType('website')}
                      className={`flex-1 py-2 text-[11px] font-bold rounded-md transition-all cursor-pointer ${
                        consultationType === 'website' ? 'bg-[#ff9900] text-black shadow' : 'text-neutral-400 hover:text-white'
                      }`}
                    >
                      Website Development
                    </button>
                  </div>
                </div>

                {/* 2. Contact Details & Preferences */}
                <div className="space-y-4 pt-2 border-t border-neutral-900">
                  <h4 className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest font-mono">Customer Contact Details</h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-neutral-500 uppercase tracking-wide mb-1.5">Full Name</label>
                      <input 
                        id="contact-name"
                        type="text" required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="Marcus Aurelius"
                        className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-sky-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-neutral-500 uppercase tracking-wide mb-1.5">Corporate Email</label>
                      <input 
                        id="contact-email"
                        type="email" required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="marcus@rome.org"
                        className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-sky-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-neutral-500 uppercase tracking-wide mb-1.5">Contact Phone Number</label>
                      <input 
                        id="contact-phone"
                        type="tel" required
                        value={contactPhone}
                        onChange={(e) => setContactPhone(e.target.value)}
                        placeholder="+1 (555) 019-2831"
                        className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-sky-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-neutral-500 uppercase tracking-wide mb-1.5">Company Name (Optional)</label>
                      <input 
                        id="contact-company"
                        type="text"
                        value={contactCompany}
                        onChange={(e) => setContactCompany(e.target.value)}
                        placeholder="Roman Senate"
                        className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-sky-500 transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* 3. Conditional Custom Questionnaires */}
                {consultationType === 'app' ? (
                  <div className="space-y-4 pt-4 border-t border-neutral-900 animate-in fade-in duration-200">
                    <h4 className="text-[10px] font-bold text-sky-400 uppercase tracking-widest font-mono">App Project Specifications</h4>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-neutral-500 uppercase tracking-wide mb-1.5">App Name or Idea Name</label>
                        <input 
                          type="text" required
                          value={appName}
                          onChange={(e) => setAppName(e.target.value)}
                          placeholder="e.g. FitSync Pro"
                          className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-sky-500 transition-colors"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-[10px] font-bold text-neutral-500 uppercase tracking-wide mb-1.5">App Niche & Category</label>
                        <select 
                          value={appCategory}
                          onChange={(e) => setAppCategory(e.target.value)}
                          className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-sky-500 transition-colors font-sans"
                        >
                          <option value="">-- Select Category --</option>
                          <option value="E-Commerce">E-Commerce Storefront</option>
                          <option value="Productivity">Productivity & SaaS</option>
                          <option value="Social">Social Media & Community</option>
                          <option value="Health">Health, Wellness & Fitness</option>
                          <option value="Utilities">Utilities & Core Hardware</option>
                          <option value="IoT">Custom IoT & Connected Devices</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-neutral-500 uppercase tracking-wide mb-1.5">Target OS Platform</label>
                        <select 
                          value={appPlatform}
                          onChange={(e) => setAppPlatform(e.target.value)}
                          className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-sky-500 transition-colors"
                        >
                          <option value="both">Both (iOS & Android)</option>
                          <option value="ios">iOS Only</option>
                          <option value="android">Android Only</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-neutral-500 uppercase tracking-wide mb-1.5">Visual Design Style</label>
                        <select 
                          value={appTheme}
                          onChange={(e) => setAppTheme(e.target.value)}
                          className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-sky-500 transition-colors"
                        >
                          <option value="">-- Select Design Style --</option>
                          <option value="Modern Minimalist">Modern Minimalist</option>
                          <option value="Dark & Futuristic">Dark & Futuristic</option>
                          <option value="Corporate & Professional">Corporate & Professional</option>
                          <option value="Bold & High-Contrast">Bold & High-Contrast</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-neutral-500 uppercase tracking-wide mb-1.5">Preferred Brand Color Palette Accent</label>
                      <input 
                        type="text"
                        value={appColorPalette}
                        onChange={(e) => setAppColorPalette(e.target.value)}
                        placeholder="e.g. Slate background with Neon Blue accent"
                        className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-sky-500 transition-colors"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="block text-[10px] font-bold text-neutral-500 uppercase tracking-wide mb-1">Select Core Features Needed</label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          "User Authentication & Roles",
                          "In-App Payments & Subscriptions",
                          "Real-Time Messaging & Chat",
                          "Geolocation & Map Integrations",
                          "Offline Mode & Local Storage",
                          "Custom Push Notifications"
                        ].map((feat) => (
                          <label key={feat} className="flex items-center gap-2 rounded bg-neutral-950 border border-neutral-900 p-2 text-[11px] text-neutral-300 cursor-pointer hover:border-neutral-800">
                            <input 
                              type="checkbox"
                              checked={appFeatures.includes(feat)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setAppFeatures([...appFeatures, feat]);
                                } else {
                                  setAppFeatures(appFeatures.filter(f => f !== feat));
                                }
                              }}
                              className="rounded border-neutral-800 bg-neutral-950 text-sky-500 focus:ring-0 focus:ring-offset-0 h-3.5 w-3.5 cursor-pointer"
                            />
                            <span>{feat}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4 pt-4 border-t border-neutral-900 animate-in fade-in duration-200">
                    <h4 className="text-[10px] font-bold text-amber-500 uppercase tracking-widest font-mono">Website Project Specifications</h4>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-neutral-500 uppercase tracking-wide mb-1.5">Website Type / Layout</label>
                        <select 
                          value={webType}
                          onChange={(e) => setWebType(e.target.value)}
                          className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-sky-500 transition-colors"
                        >
                          <option value="landing">Single-Page Landing / Promo</option>
                          <option value="portfolio">Interactive Portfolio / Showroom</option>
                          <option value="fullstack">Full-Stack Application / Web Portal</option>
                          <option value="dashboard">Admin Dashboard / CRM / CMS Portal</option>
                          <option value="ecommerce">E-Commerce Storefront</option>
                          <option value="saas">SaaS Product MVP / Dashboard</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-neutral-500 uppercase tracking-wide mb-1.5">Business or Company Name</label>
                        <input 
                          type="text" required
                          value={webCompany}
                          onChange={(e) => setWebCompany(e.target.value)}
                          placeholder="e.g. Apex Consulting Inc"
                          className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-sky-500 transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-neutral-500 uppercase tracking-wide mb-1.5">Core Pages & Sections Requested</label>
                      <input 
                        type="text" required
                        value={webPages}
                        onChange={(e) => setWebPages(e.target.value)}
                        placeholder="e.g. Home, Features, About, Contact, Pricing, Dashboard"
                        className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-sky-500 transition-colors"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-neutral-500 uppercase tracking-wide mb-1.5">Visual Aesthetic Tone</label>
                        <select 
                          value={webAesthetic}
                          onChange={(e) => setWebAesthetic(e.target.value)}
                          className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-sky-500 transition-colors"
                        >
                          <option value="">-- Select Visual Theme --</option>
                          <option value="Swiss Modernist">Swiss Modernist (Clean, high contrast)</option>
                          <option value="Tech Mono">Tech Mono (Terminal-styled, monospace)</option>
                          <option value="Editorial Serif">Editorial Serif (Classy, sophisticated)</option>
                          <option value="Creative Brutalist">Creative Brutalist (Raw, bold, heavy borders)</option>
                          <option value="Minimalist Slate">Minimalist Slate (Sleek, dark, subtle glows)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-neutral-500 uppercase tracking-wide mb-1.5">Brand Colors Preference</label>
                        <input 
                          type="text"
                          value={webColorPalette}
                          onChange={(e) => setWebColorPalette(e.target.value)}
                          placeholder="e.g. Charcoal background, Orange highlights"
                          className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-sky-500 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-[10px] font-bold text-neutral-500 uppercase tracking-wide mb-1">Select Interactive Functionalities</label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          "Interactive Data Visualizer Charts",
                          "Contact & Custom Lead Capture Forms",
                          "Dynamic Product Search & Filter",
                          "Integrated Shopping Cart & Stripe Checkout",
                          "User Accounts, Profiles & Dashboards",
                          "Real-Time Messaging & Notifications"
                        ].map((feat) => (
                          <label key={feat} className="flex items-center gap-2 rounded bg-neutral-950 border border-neutral-900 p-2 text-[11px] text-neutral-300 cursor-pointer hover:border-neutral-800">
                            <input 
                              type="checkbox"
                              checked={webFeatures.includes(feat)}
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setWebFeatures([...webFeatures, feat]);
                                } else {
                                  setWebFeatures(webFeatures.filter(f => f !== feat));
                                }
                              }}
                              className="rounded border-neutral-800 bg-neutral-950 text-sky-500 focus:ring-0 focus:ring-offset-0 h-3.5 w-3.5 cursor-pointer"
                            />
                            <span>{feat}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* 4. Common Consultation Requirements message */}
                <div className="pt-4 border-t border-neutral-900">
                  <label className="block text-[10px] font-bold text-neutral-500 uppercase tracking-wide mb-1.5">Additional Consultation Notes / Custom Requirements</label>
                  <textarea 
                    id="contact-message"
                    rows={4}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Provide any specific requirements, integrations, third-party services, APIs, design inspirations, or project timelines..."
                    className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2.5 px-3.5 text-xs text-white focus:outline-none focus:border-sky-500 transition-colors resize-none"
                  />
                </div>

                <button
                  id="btn-contact-submit"
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 py-3 text-xs font-semibold text-white cursor-pointer transition-colors"
                >
                  <Send className="h-4 w-4" />
                  Submit Consultation Request
                </button>

                {contactSubmitted && (
                  <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-3.5 flex items-center gap-2 text-emerald-400 text-xs">
                    <Check className="h-4 w-4 shrink-0" />
                    Inbound consultation packet submitted successfully. Our team will review your requirements and follow up with a proposal!
                  </div>
                )}
              </form>
            </div>
          </div>
        )}

        {/* Route: FREQUENTLY ASKED QUESTIONS */}
        {currentPath === '/faq' && (
          <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 text-left space-y-12">
            <div className="text-center max-w-2xl mx-auto">
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">Technical FAQ</h1>
              <p className="mt-4 text-xs sm:text-sm text-neutral-400">Discover direct answers regarding store configurations, HIPAA compilations, and post-launch maintenance SLA pipelines.</p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq) => (
                <div key={faq.id} className="rounded-xl border border-neutral-900 bg-neutral-900/15 p-5">
                  <h4 className="text-xs sm:text-sm font-bold text-white flex items-center gap-2">
                    <HelpCircle className="h-4 w-4 text-sky-400" />
                    {faq.question}
                  </h4>
                  <p className="text-neutral-400 text-xs mt-2 leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Route: CUSTOM PAGE DYNAMIC RENDERING */}
        {isCustomPage && (
          activeCustomPage ? (
            <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 text-left space-y-8">
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">{activeCustomPage.title}</h1>
              <div 
                className="prose prose-invert max-w-none text-xs sm:text-sm text-neutral-400 leading-relaxed space-y-4"
                dangerouslySetInnerHTML={{ __html: activeCustomPage.content }}
              />
            </div>
          ) : (
            <div className="py-24 text-center">
              <h2 className="text-xl font-bold text-white">Requested custom page builder node not found.</h2>
              <button onClick={() => navigateTo('/')} className="mt-4 text-xs font-semibold text-sky-400">Return Home</button>
            </div>
          )
        )}

        {/* Route: GLOBAL SEARCH RESULTS VIEW */}
        {currentPath === '/search-results' && (
          <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 text-left space-y-8">
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white">Search Results</h1>
            
            <form onSubmit={handleGlobalSearch} className="relative max-w-md">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-500">
                <Search className="h-4 w-4" />
              </span>
              <input 
                id="search-box-query"
                type="text" 
                value={globalSearchQuery}
                onChange={(e) => setGlobalSearchQuery(e.target.value)}
                placeholder="Type query to find apps or blogs..."
                className="w-full rounded-xl border border-neutral-800 bg-neutral-900 py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none"
              />
            </form>

            <div className="space-y-4">
              {globalSearchResults.length > 0 ? (
                globalSearchResults.map((res, idx) => (
                  <div 
                    id={`search-res-${idx}`}
                    key={idx}
                    onClick={() => navigateTo(res.path)}
                    className="rounded-xl border border-neutral-900 bg-neutral-900/10 p-5 cursor-pointer hover:border-neutral-800 transition"
                  >
                    <span className="text-[10px] font-bold text-sky-400 uppercase font-mono tracking-widest">{res.type}</span>
                    <h3 className="text-sm font-bold text-white mt-1">{res.title}</h3>
                    <p className="text-xs text-neutral-500 mt-1 leading-relaxed">{res.desc}</p>
                  </div>
                ))
              ) : (
                <p className="text-xs text-neutral-500 italic">No assets or journals match your search term.</p>
              )}
            </div>
          </div>
        )}

        {/* Route: ADMIN PORTAL SECURITY LOGIN FORM */}
        {currentPath === '/admin-login' && (
          <div className="mx-auto max-w-md px-4 py-24">
            <div className="rounded-2xl border border-neutral-900 bg-neutral-900/20 p-8 space-y-6 text-center">
              
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 shadow-lg shadow-sky-500/15 mx-auto">
                <Terminal className="h-5.5 w-5.5 text-white" />
              </div>

              <div>
                <h1 className="text-xl font-bold text-white tracking-tight">Administrative Console Access</h1>
                <p className="text-[11px] text-neutral-500 mt-1">Authenticate credentials to manage play store profiles, blogs, sitemaps, app-ads.txt, and custom pages.</p>
              </div>

              {loginError && (
                <div className="rounded-lg bg-red-500/10 border border-red-500/20 p-3 flex items-center gap-2 text-red-400 text-xs text-left">
                  <ShieldAlert className="h-4.5 w-4.5 shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}

              {mfaRequired ? (
                <form onSubmit={handleAdminMfaVerify} className="space-y-4 text-left animate-fade-in">
                  <div className="rounded-lg bg-sky-500/10 border border-sky-500/20 p-3.5 text-center text-xs text-sky-400">
                    <strong>Two-Factor Authentication Active</strong>
                    <p className="text-[10px] text-neutral-400 mt-1">Please enter the 6-digit verification code from your TOTP authenticator app (e.g. Google Authenticator).</p>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Verification Code</label>
                    <input 
                      id="mfa-code"
                      type="text" required
                      maxLength={6}
                      pattern="[0-9]{6}"
                      value={mfaCode}
                      onChange={(e) => setMfaCode(e.target.value.replace(/\D/g, ''))}
                      placeholder="000000"
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2.5 px-3 text-center text-base tracking-widest font-mono text-white focus:outline-none focus:border-sky-500"
                    />
                  </div>

                  <button
                    id="btn-mfa-submit"
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-sky-500 hover:bg-sky-400 py-2.5 text-xs font-semibold text-white cursor-pointer transition-colors"
                  >
                    <ShieldCheck className="h-4.5 w-4.5" />
                    Verify & Authenticate
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => { setMfaRequired(false); setLoginError(''); }}
                    className="w-full text-center text-[10px] font-semibold text-neutral-500 hover:text-white cursor-pointer mt-1"
                  >
                    Back to Username/Password
                  </button>
                </form>
              ) : (
                <form onSubmit={handleAdminLogin} className="space-y-4 text-left">
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Admin Username</label>
                    <input 
                      id="login-username"
                      type="text" required
                      value={adminUsername}
                      onChange={(e) => setAdminUsername(e.target.value)}
                      placeholder="Username"
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2.5 px-3 text-xs text-white focus:outline-none focus:border-sky-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Console Password</label>
                    <input 
                      id="login-password"
                      type="password" required
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2.5 px-3 text-xs text-white focus:outline-none focus:border-sky-500"
                    />
                  </div>

                  <button
                    id="btn-login-submit"
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-sky-500 hover:bg-sky-400 py-2.5 text-xs font-semibold text-white cursor-pointer transition-colors"
                  >
                    <LogIn className="h-4.5 w-4.5" />
                    Authenticate Console Access
                  </button>
                </form>
              )}

            </div>
          </div>
        )}

        {/* Route: ENTERPRISE CMS CONTROL DASHBOARD */}
        {currentPath === '/admin' && (
          isLoggedIn ? (
            <AdminDashboard 
              onLogout={() => { sessionStorage.removeItem('adminToken'); setIsLoggedIn(false); navigateTo('/'); }}
              apps={apps}
              blogs={blogs}
              pages={pages}
              menus={menus}
              packages={packages}
              contacts={contacts}
              settings={settings}
              logs={logs}
              users={users}
              onSaveApp={handleSaveApp}
              onDeleteApp={handleDeleteApp}
              onSaveBlog={handleSaveBlog}
              onDeleteBlog={handleDeleteBlog}
              onSavePage={handleSavePage}
              onDeletePage={handleDeletePage}
              onSaveMenus={handleSaveMenus}
              onSaveSettings={handleSaveSettings}
              onUpdateContactStatus={handleUpdateContactStatus}
              onDeleteContact={handleDeleteContact}
              onApproveComment={handleApproveComment}
              onDeleteComment={handleDeleteComment}
              onSavePackage={handleSavePackage}
              onDeletePackage={handleDeletePackage}
              testimonials={testimonials}
              onSaveTestimonial={handleSaveTestimonial}
              onDeleteTestimonial={handleDeleteTestimonial}
            />
          ) : (
            <div className="py-24 text-center space-y-4">
              <ShieldAlert className="h-10 w-10 text-red-500 mx-auto" />
              <h2 className="text-lg font-bold text-white">Unauthorized Administrative Attempt</h2>
              <p className="text-xs text-neutral-500">You must establish security handshake protocols before modifying live CMS entities.</p>
              <button onClick={() => navigateTo('/admin-login')} className="rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-white">Login page</button>
            </div>
          )
        )}

        {/* Standard Policy Routes: Fallbacks / High-fidelity placeholders */}
        {currentPath === '/privacy' && (
          <div className="mx-auto max-w-3xl px-4 py-16 text-left space-y-6">
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white">Privacy Policy</h1>
            <p className="text-xs text-neutral-500 font-mono">Last modified: July 3, 2026</p>
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
              {company.name} Software Solutions, and its subsidiary file commander, scan, and notepad utilities, is dedicated to protecting visitor and customer privacy. Our core applications operate on zero-knowledge encryption models, meaning that your local file contents, custom notes, security vaults, and decrypted document extractions are never transmitted, viewed, or saved on external servers.
            </p>
            <h3 className="text-md font-bold text-white pt-3">1. Information Collection</h3>
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
              We do not require user accounts or register personal identifiers to run our utilities. Standard crash-reporting telemetry is aggregated anonymously purely to diagnose runtime bugs.
            </p>
          </div>
        )}

        {currentPath === '/terms' && (
          <div className="mx-auto max-w-3xl px-4 py-16 text-left space-y-6">
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white">Terms & Conditions</h1>
            <p className="text-xs text-neutral-500 font-mono">Effective date: July 3, 2026</p>
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
              By installing our Android APK packages, deploying iOS binary modules, or utilizing the {company.name} CMS interface, you acknowledge and agree to comply with standard utilization rules.
            </p>
            <h3 className="text-md font-bold text-white pt-3">1. Grant of License</h3>
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
              We grant you a non-exclusive, non-transferable, revocable single-device license to deploy our file commanders and scanner products strictly for personal or internal enterprise compliance.
            </p>
          </div>
        )}

        {currentPath === '/cookies' && (
          <div className="mx-auto max-w-3xl px-4 py-16 text-left space-y-6">
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white">Cookie Policy</h1>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Our website uses small technical cookie packets strictly to preserve administrative console session login handshakes. We do not place targeting or tracking marketing cookies on user environments.
            </p>
          </div>
        )}

        {currentPath === '/disclaimer' && (
          <div className="mx-auto max-w-3xl px-4 py-16 text-left space-y-6">
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white">Disclaimer</h1>
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-mono">
              The utility applications and file system tools are provided "AS IS" without express warranty. Users are responsible for maintaining complete off-device copies of critical personal archives and server databases.
            </p>
          </div>
        )}

        {currentPath === '/refund' && (
          <div className="mx-auto max-w-3xl px-4 py-16 text-left space-y-6">
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white">Refund Policy</h1>
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
              Purchases of professional or ad-free premium versions of K-File Commander or Q-Scanner are handled securely through Google Play and Apple App Store in-app billing engines, and adhere strictly to standard merchant refund cycles.
            </p>
          </div>
        )}

        {currentPath === '/support' && (
          <div className="mx-auto max-w-3xl px-4 py-16 text-left space-y-6">
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white">Technical Support Desk</h1>
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
              Need technical assistance with a binary install or license sync? Email our support coordinates directly at <a href={`mailto:${company.email}`} className="text-sky-400 hover:underline">{company.email}</a>.
            </p>
          </div>
        )}

      </main>

      {/* FOOTER BAR (hidden in full administrative dashboard mode) */}
      {currentPath !== '/admin' && (
        <>
          <PublicFooter 
            company={company}
            onNavigate={navigateTo}
            settings={settings}
          />
          <CustomerChatWidget />
        </>
      )}

    </div>
  );
}
