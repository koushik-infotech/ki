import fs from 'fs';
import path from 'path';
import { 
  AppItem, 
  BlogPost, 
  CustomPage, 
  MenuItem, 
  ContactSubmission, 
  WebsiteSettings, 
  Testimonial, 
  FAQItem, 
  AuditLog, 
  AdminUser,
  PricingPackage,
  ChatbotConfig,
  ChatSession,
  ChatMessage
} from '../types';

const DB_FILE = path.join(process.cwd(), 'src', 'db', 'data.json');

export interface DatabaseSchema {
  apps: AppItem[];
  blogs: BlogPost[];
  pages: CustomPage[];
  menus: MenuItem[];
  contacts: ContactSubmission[];
  settings: WebsiteSettings;
  testimonials: Testimonial[];
  faqs: FAQItem[];
  logs: AuditLog[];
  users: AdminUser[];
  packages?: PricingPackage[];
  chatbotConfig?: ChatbotConfig;
  chatSessions?: ChatSession[];
  chatMessages?: ChatMessage[];
}

const DEFAULT_SETTINGS: WebsiteSettings = {
  company: {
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
  },
  theme: "dark",
  tracking: {
    googleAnalyticsId: "G-KOU123XYZ",
    clarityId: "clarity-koushik",
    tagManagerId: "GTM-KOU789",
    facebookPixelId: "fb-pixel-123"
  },
  smtp: {
    host: "smtp.mailgun.org",
    port: 587,
    user: "postmaster@koushikinfotech.com",
    secure: true
  },
  maintenanceMode: false,
  robotsTxt: "User-agent: *\nAllow: /\nSitemap: https://koushikinfotech.com/sitemap.xml",
  appAdsTxt: "google.com, pub-1029384756102938, DIRECT, f08c47fec0942fa0\namazon.com, a-1b2c3d4e5f, DIRECT, c3f947adcb0239fa",
  adsTxt: "google.com, pub-9081726354123456, DIRECT, f08c47fec0942fa0\n# Custom ads.txt rules for advertising networks",
  seo: {
    googleVerification: "google-site-verification=g_verification_token_koushik_123",
    bingVerification: "msvalidate.01=bing_verification_token_koushik_456",
    yandexVerification: "yandex-verification-koushik-789",
    baiduVerification: "baidu-site-verification=baidu_token_abc",
    indexNowKey: "e302be438590c6817290a6042df6b1e2",
    googleServiceAccountJson: "{\n  \"type\": \"service_account\",\n  \"project_id\": \"koushik-soft-cms\",\n  \"private_key_id\": \"ab12cd34ef56\",\n  \"private_key\": \"-----BEGIN PRIVATE KEY-----\\nMIIEvgIBADANBgkqhkiG9w0BAQEFAASCBKgwggSkAgEAAoIBAQDhS...\\n-----END PRIVATE KEY-----\\n\",\n  \"client_email\": \"google-indexing@koushik-soft-cms.iam.gserviceaccount.com\"\n}"
  }
};

const SEED_DATA: DatabaseSchema = {
  apps: [
    {
      id: "app-1",
      name: "K-File Commander Pro",
      slug: "k-file-commander-pro",
      icon: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=256&h=256&q=80",
      banner: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&h=600&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80"
      ],
      category: "Utility & System",
      platform: "android",
      shortDescription: "A powerful, intuitive, and highly-secure local file manager with integrated cloud storage, AES-256 encryption, and built-in text editor.",
      longDescription: "Take complete command of your Android device storage with K-File Commander Pro. Designed with enterprise-grade material design principles, it delivers blazing-fast navigation, robust file search, and secure cloud storage syncing (Google Drive, Dropbox, OneDrive). Highlights include secure folder encryption (AES-256), a comprehensive root explorer for advanced developers, app manager with custom APK export, FTP server connectivity, and a beautiful sleek dark-mode layout.",
      version: "3.4.1",
      developer: "Koushik Infotech",
      publishDate: "2024-03-12",
      lastUpdated: "2026-06-20",
      downloads: "5,000,000+",
      rating: 4.8,
      storeLinks: {
        googlePlay: "https://play.google.com/store/apps/details?id=com.koushik.filecommander",
        apkUrl: "/api/media/downloads/k-file-commander-v3.apk",
        website: "https://koushikinfotech.com/apps/k-file-commander"
      },
      featured: true,
      popular: true,
      status: "published",
      seo: {
        title: "K-File Commander Pro - Android File Manager App",
        description: "Download K-File Commander Pro, the ultimate Android file organizer featuring secure local encryption, root access, cloud synchronization, and beautiful sleek material design.",
        keywords: "android file manager, secure file explorer, APK manager, root explorer, AES-256 vault, koushik soft"
      }
    },
    {
      id: "app-2",
      name: "Q-Scanner Pro: QR & PDF Creator",
      slug: "q-scanner-pro",
      icon: "https://images.unsplash.com/photo-1614741118887-7a4ee193a5fa?auto=format&fit=crop&w=256&h=256&q=80",
      banner: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&h=600&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80"
      ],
      category: "Productivity & Business",
      platform: "both",
      shortDescription: "An all-in-one scanning companion that turns your phone into a portable high-resolution PDF document scanner and custom QR code generator.",
      longDescription: "Q-Scanner Pro is a highly optimized document scanning suite available for iOS and Android. Using advanced Edge Detection AI, it automatically crops, deskews, and filters documents into professional, high-definition PDFs. It supports OCR (Optical Character Recognition) in 15 languages, enabling text extraction in seconds. The built-in QR module supports generating and reading customized QR codes (Wi-Fi, URL, business card details) and features standard batch processing for rapid operations.",
      version: "2.1.0",
      developer: "Koushik Infotech",
      publishDate: "2024-08-19",
      lastUpdated: "2026-05-15",
      downloads: "1,200,000+",
      rating: 4.7,
      storeLinks: {
        googlePlay: "https://play.google.com/store/apps/details?id=com.koushik.qscanner",
        appStore: "https://apps.apple.com/app/q-scanner-pro-ocr/id129038201",
        apkUrl: "/api/media/downloads/q-scanner-v2.apk"
      },
      featured: true,
      popular: false,
      status: "published",
      seo: {
        title: "Q-Scanner Pro - Premium Mobile PDF OCR Scanner",
        description: "Transform your Android or iOS smartphone into a portable AI document scanner. Includes real-time edge detection, QR generation, batch OCR, and secure cloud sharing.",
        keywords: "pdf scanner, mobile scan app, QR creator, OCR document text extractor, koushik infotech"
      }
    },
    {
      id: "app-3",
      name: "SecureNotes Crypt-Vault",
      slug: "securenotes-crypt-vault",
      icon: "https://images.unsplash.com/photo-1618005198143-d3668fde34e7?auto=format&fit=crop&w=256&h=256&q=80",
      banner: "https://images.unsplash.com/photo-1510519138101-570d1dca3d66?auto=format&fit=crop&w=1200&h=600&q=80",
      gallery: [
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80"
      ],
      category: "Security & Utilities",
      platform: "ios",
      shortDescription: "Secure, zero-knowledge end-to-end encrypted notepad utilizing Apple biometric authentication and cloud syncing.",
      longDescription: "SecureNotes Crypt-Vault is designed with a core focus on ultimate user privacy. Your passwords, journals, credentials, and thoughts are protected with military-grade AES-GCM 256-bit client-side encryption. The encryption keys never leave your Apple device, ensuring a true zero-knowledge privacy policy. Features FaceID/TouchID locks, rich text markdown editing, customizable visual notes tags, private PDF export, and dynamic search options.",
      version: "1.8.2",
      developer: "Koushik Infotech",
      publishDate: "2025-01-10",
      lastUpdated: "2026-06-01",
      downloads: "350,000+",
      rating: 4.9,
      storeLinks: {
        appStore: "https://apps.apple.com/app/securenotes-crypt-vault/id19284712"
      },
      featured: false,
      popular: true,
      status: "published",
      seo: {
        title: "SecureNotes Crypt-Vault - Zero-Knowledge Notepad iOS",
        description: "The most secure note-taking application for iOS. End-to-end client-side encryption, biometric authentication, markdown support, and complete user privacy.",
        keywords: "encrypted notepad, secure journal iOS, private notes, FaceID notes, zero knowledge note app"
      }
    }
  ],
  blogs: [
    {
      id: "post-1",
      title: "The Future of Enterprise Mobile Architecture: Choosing Kotlin Multiplatform over Native",
      slug: "future-enterprise-mobile-architecture-kotlin-multiplatform",
      content: "As mobile app ecosystems continue to mature, enterprise companies face the classic dilemma: how to ship high-quality apps to both Android and iOS platforms efficiently without compromising on performance, UI polish, or developer velocity. While hybrid frameworks like Flutter and React Native remain popular choices, Kotlin Multiplatform (KMP) has emerged as the true titan of shared-logic development.\n\n### Why Sharing Code, Not UI, Is a Game Changer\n\nTraditional hybrid frameworks render UI using custom rendering engines (Flutter) or web views/bridges (React Native). This often leads to subtle styling discrepancies, navigation lags, and increased bundle size. Kotlin Multiplatform takes a completely different approach. It shares the *business logic* (networking layer, database queries, state machines, math algorithms, validations) while allowing designers and developers to construct 100% native user interfaces using modern native UI frameworks:\n- **Jetpack Compose** on Android\n- **SwiftUI** on iOS\n\nThis guarantees that users experience native responsiveness, smooth scroll, support for OS-specific APIs, and fluid transitions.\n\n### The KMP Architecture Stack at Koushik Infotech\n\nAt Koushik Infotech, we have adopted KMP for major enterprise applications. Our robust tech stack comprises:\n1. **Ktor**: For cross-platform network client requests with automatic serialization.\n2. **SQLDelight**: For local caching and persistent SQLite storage that generates native platform code.\n3. **Decompose/Voyager**: For structured business logic components and navigation management.\n\nBy leveraging this architecture, we have achieved up to **75% code reuse**, cut regression test cycles by half, and preserved the native quality that discerning customers expect.",
      featuredImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
      author: {
        name: "Koushik Sen",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80",
        role: "Chief Software Architect"
      },
      category: "Mobile Architecture",
      tags: ["Kotlin Multiplatform", "Android", "iOS", "Enterprise", "Cross-Platform"],
      status: "published",
      publishDate: "2026-06-15",
      seo: {
        title: "Enterprise Kotlin Multiplatform Architecture - Koushik Infotech",
        description: "Understand why Kotlin Multiplatform is outpacing Flutter and React Native for enterprise-grade mobile app architectures. Read our comprehensive analysis.",
        keywords: "KMP, Kotlin Multiplatform, SwiftUI, Jetpack Compose, enterprise mobile architecture"
      },
      comments: [
        {
          id: "c1",
          authorName: "John Doe",
          authorEmail: "john@techcorp.com",
          content: "Excellent writeup! We are planning to transition our core logistics app to KMP next quarter and this confirms our architecture decisions.",
          date: "2026-06-16",
          approved: true
        }
      ]
    },
    {
      id: "post-2",
      title: "Mastering App Store Optimization (ASO) in 2026: Driving Millions of Organic Installs",
      slug: "mastering-app-store-optimization-aso-2026",
      content: "Having an incredibly coded app is only 10% of the battle. The other 90% is discovery. With over 3.5 million apps on Google Play and 2.2 million on the iOS App Store, stand-out visibility is key. App Store Optimization (ASO) is the organic growth motor that drives continuous downloads without draining marketing budgets.\n\n### The Key Pillars of Modern ASO\n\n1. **Semantic Search & Keyword Extraction**\nStore algorithms have evolved. Today, keyword packing will get you penalized. Instead, focus on contextual keyword integration in your title, subtitle (iOS), and short/long descriptions (Android). Use long-tail phrases that align with natural human speech or voice search queries.\n\n2. **Conversion Rate Optimization (CRO) with Interactive Visuals**\nOnce a user lands on your store listing, you have 3 seconds to convert them. High-conversion assets include:\n- **Custom App Icons**: Keep it clean and metaphorical. Avoid busy imagery.\n- **Interactive Banners & App Previews**: High-resolution video previews demonstrating core operations and premium UI layouts.\n- **Annotated Screenshots**: Focus on one key benefit per screenshot. Use bold typography and device frame models.\n\n3. **Localized Playstore Metadata**\nTranslating your app's store assets and metadata into top languages (Spanish, Japanese, Portuguese, Hindi) can multiply impressions by up to 300%. Ensure translations are done by human localization specialists rather than simple automated translation scripts to preserve local idioms.",
      featuredImage: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      author: {
        name: "Priyanka Roy",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80",
        role: "Director of Digital Marketing"
      },
      category: "App Marketing",
      tags: ["ASO", "Play Store", "App Store", "Growth Marketing", "Downloads"],
      status: "published",
      publishDate: "2026-05-28",
      seo: {
        title: "ASO Strategy 2026: Mobile App Optimization Guide",
        description: "Learn actionable store listing strategy to boost impressions and organic conversion rates across Apple App Store and Google Play.",
        keywords: "app store optimization, keyword search mobile, app conversion rate, store visual asset design"
      },
      comments: []
    }
  ],
  pages: [
    {
      id: "page-1",
      title: "High-Performance App Development Solutions",
      slug: "solutions",
      content: "<h2>Custom Mobile Solutions Crafted for Scale</h2><p>At Koushik Infotech, we conceptualize, build, and deploy digital assets that redefine operations. We work with Fortune 500 partners and pioneering startups to deliver native iOS, Android, and cross-platform applications.</p><h3>Our Strategic Domains</h3><ul><li><strong>IoT & Connected Devices:</strong> Advanced bluetooth hardware protocols, embedded telemetry, and real-time controller dashboards.</li><li><strong>Enterprise FinTech:</strong> PCI-DSS compliant secure vaults, payment processor hubs, ledger integrations, and digital mobile banking.</li><li><strong>E-Commerce & Retail:</strong> AR product visualization, fast cart checkouts, custom delivery dispatch APIs, and dynamic loyalty managers.</li></ul>",
      seo: {
        title: "Enterprise Mobile Solutions - Koushik Infotech",
        description: "Explore our specialized app solutions spanning FinTech, IoT, and high-performance cross-platform architectures.",
        keywords: "enterprise app development, fintech mobile app, IoT connectivity, custom iOS developers"
      },
      status: "published",
      publishDate: "2026-01-01",
      template: "default"
    }
  ],
  menus: [
    { id: "m-1", label: "Home", path: "/", order: 1 },
    { id: "m-2", label: "About Us", path: "/about", order: 2 },
    { id: "m-3", label: "Our Services", path: "/services", order: 3 },
    { id: "m-4", label: "Web & App Showcase", path: "/apps", order: 4 },
    { id: "m-5", label: "Pricing Packages", path: "/pricing", order: 5 },
    { id: "m-6", label: "Blog", path: "/blog", order: 6 },
    { id: "m-7", label: "Contact Us", path: "/contact", order: 7 }
  ],
  contacts: [
    {
      id: "contact-1",
      name: "Marcus Aurelius",
      email: "marcus@rome.org",
      phone: "+1-202-555-0143",
      subject: "Custom Enterprise App Project Inquiry",
      message: "We are looking to develop a highly secure internal portal for our field operations team. It requires support for offline data collection, maps GIS, and biometric logins. We would like to schedule a consulting call with Koushik Infotech.",
      date: "2026-07-01",
      status: "unread"
    }
  ],
  settings: DEFAULT_SETTINGS,
  testimonials: [
    {
      id: "t-1",
      clientName: "David Henderson",
      designation: "VP of Product Engineering",
      company: "Apex Healthcare Corp",
      comment: "Koushik Infotech completely revolutionized our clinical companion app. Their command over zero-knowledge local database structures and sleek iOS/Android native development is unrivaled. They delivered a HIPAA-compliant app ahead of schedule.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80"
    },
    {
      id: "t-2",
      clientName: "Yuki Tanaka",
      designation: "Founder & CTO",
      company: "OmniScribe Japan",
      comment: "The edge scanner SDK and AI engine integrated by Koushik Infotech are phenomenal. Q-Scanner Pro handles low-light scanning flawlessly. Their team is communicative, agile, and technically superior.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80"
    }
  ],
  faqs: [
    {
      id: "faq-1",
      question: "Which mobile development stack do you recommend for enterprise projects?",
      answer: "We strongly recommend Kotlin Multiplatform (KMP) or Native Swift/Kotlin depending on the specific operational performance requirements. KMP is perfect for code-logic reuse while maintaining beautiful Native UIs, whereas pure Swift/Kotlin is ideal for deep system hardware/IoT integration.",
      category: "Technology"
    },
    {
      id: "faq-2",
      question: "What is your process for secure app publishing and compliance?",
      answer: "We oversee the entire store checklist: setting up Google Play Console & Apple Developer Accounts, compliance reviews (HIPAA, GDPR, CCPA, COPPA), setting up app-ads.txt to authorize ad channels, integrating Google Play App Signing, and designing store visual optimization listings.",
      category: "Publishing"
    },
    {
      id: "faq-3",
      question: "Do you provide post-deployment maintenance services?",
      answer: "Absolutely. We offer complete SLA plans covering routine iOS/Android OS version upgrades, security patches, third-party library maintenance, server API scaling, and immediate crash reporting response.",
      category: "Support"
    }
  ],
  logs: [
    {
      id: "log-1",
      action: "System Initialized",
      user: "System Daemon",
      timestamp: "2026-07-03 00:00:00",
      ipAddress: "127.0.0.1",
      details: "SaaS CMS Framework launched successfully on Edge Worker Engine."
    }
  ],
  users: [
    {
      id: "u-1",
      username: "admin",
      email: "admin@koushikinfotech.com",
      role: "super_admin",
      lastLogin: "2026-07-03 06:12:00"
    }
  ],
  packages: [
    {
      id: "pkg-web-1",
      name: "Essential Web Portal",
      price: "2,500",
      billingPeriod: "One-time",
      platform: "web",
      description: "Perfect for lightweight marketing showcases or high-converting product landers.",
      features: [
        "Fully Custom Responsive Layout",
        "SEO Optimization & Metadata Setup",
        "Contact Form & Database Storage",
        "3 Months SLA Platform Maintenance"
      ]
    },
    {
      id: "pkg-web-2",
      name: "Advanced Full-Stack App",
      price: "5,500",
      billingPeriod: "One-time",
      platform: "web",
      description: "Designed for full-scale SaaS launchers and robust, database-connected enterprise tools.",
      features: [
        "Custom Schema (Users, Auth, Roles)",
        "Stripe or PayPal Payment Gateway",
        "Dynamic Administrative Dashboard",
        "Full API Integration & Analytics",
        "12 Months Maintenance Support"
      ],
      popular: true
    },
    {
      id: "pkg-ios-1",
      name: "Native iOS Utility",
      price: "3,500",
      billingPeriod: "One-time",
      platform: "ios",
      description: "Elegant single-purpose utility app designed exclusively using Swift & SwiftUI.",
      features: [
        "Pure SwiftUI Interface Flow",
        "Offline-First Key-Value Syncing",
        "Apple MapKit & Local Settings",
        "App Store Publishing Review"
      ]
    },
    {
      id: "pkg-ios-2",
      name: "Premium iOS App Suite",
      price: "6,000",
      billingPeriod: "One-time",
      platform: "ios",
      description: "Complete database-backed system with complex background processes and widgets.",
      features: [
        "CoreData Local Storage Suite",
        "Background Task Engine & Push Sync",
        "Apple Biometric Lock Security",
        "Interactive iOS Home Widgets",
        "Full Submission & Store Compliance Auditing"
      ],
      popular: true
    },
    {
      id: "pkg-android-1",
      name: "Native Android Core",
      price: "3,200",
      billingPeriod: "One-time",
      platform: "android",
      description: "Robust utility built directly with Jetpack Compose & Kotlin.",
      features: [
        "Jetpack Compose Responsive UI",
        "Room SQL Database Persistence",
        "Google Play Console Setup Guidance",
        "Local AES-256 Vault Modules"
      ]
    },
    {
      id: "pkg-android-2",
      name: "Enterprise Android App",
      price: "5,800",
      billingPeriod: "One-time",
      platform: "android",
      description: "Scaleable, hardware-connected systems tailored for Android Enterprise deployment.",
      features: [
        "Bluetooth or Hardware Serial Comm",
        "Background Synchronization Daemon",
        "Google Pay & Subscription Billing",
        "Multi-Role Local Security Architecture",
        "Automated Sandbox Testing & Logs"
      ],
      popular: true
    }
  ]
};

class LocalDB {
  private data: DatabaseSchema;

  constructor() {
    this.data = { ...SEED_DATA };
    this.load();
  }

  public forceReload() {
    this.load();
  }

  public getRawData(): DatabaseSchema {
    return this.data;
  }

  public restoreRawData(rawData: any): boolean {
    if (!rawData || typeof rawData !== 'object') return false;
    // Basic structural verification
    if (!rawData.settings || !Array.isArray(rawData.apps) || !Array.isArray(rawData.blogs) || !Array.isArray(rawData.pages)) {
      return false;
    }
    this.data = rawData as DatabaseSchema;
    this.save();
    return true;
  }

  public resetToSeed(): void {
    // Deep copy SEED_DATA to restore brand new default state
    this.data = JSON.parse(JSON.stringify(SEED_DATA));
    this.save();
  }

  private load() {
    try {
      if (fs.existsSync(DB_FILE)) {
        const fileContent = fs.readFileSync(DB_FILE, 'utf-8');
        this.data = JSON.parse(fileContent);
        console.log("Local database file loaded successfully.");
      } else {
        this.save();
        console.log("No local database file found. Created default seed database.");
      }

      // Initialize defaults for chatbot
      if (!this.data.chatbotConfig) {
        this.data.chatbotConfig = {
          enabled: true,
          botName: "Koushik AI Assistant",
          botAvatar: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=120&q=80",
          welcomeMessage: "Hi there! I am your AI Assistant. How can we help you today with Koushik Infotech's apps and solutions?",
          systemPrompt: "You are a friendly, highly professional customer support AI assistant for Koushik Infotech, an elite full-stack mobile and web development agency. Answer questions about our apps, pricing packages, services, and company. Be direct, accurate, and concise. If you cannot answer based on the website context provided, politely suggest asking to speak to an admin by saying 'I can transfer you to a human representative if you'd like.' or matching terms.",
          transferKeywords: ["human", "admin", "agent", "person", "representative", "support", "speak to a person", "talk to admin"],
          tone: "friendly",
          autoReplyDelay: 1000,
          themeColor: "#2563eb",
          offlineMessage: "All of our administrative representatives are currently offline. Please leave your message and contact details, and we will follow up shortly via email or WhatsApp!",
          suggestedQuestions: [
            "What apps have you built?",
            "Tell me about pricing packages",
            "Do you build Android/iOS apps?",
            "How do I start a project?"
          ]
        };
      } else {
        // Handle backwards compatibility for new fields
        if (this.data.chatbotConfig.themeColor === undefined) {
          this.data.chatbotConfig.themeColor = "#2563eb";
        }
        if (this.data.chatbotConfig.offlineMessage === undefined) {
          this.data.chatbotConfig.offlineMessage = "All of our administrative representatives are currently offline. Please leave your message and contact details, and we will follow up shortly via email or WhatsApp!";
        }
        if (this.data.chatbotConfig.suggestedQuestions === undefined) {
          this.data.chatbotConfig.suggestedQuestions = [
            "What apps have you built?",
            "Tell me about pricing packages",
            "Do you build Android/iOS apps?",
            "How do I start a project?"
          ];
        }
      }
      if (!this.data.chatSessions) {
        this.data.chatSessions = [];
      }
      if (!this.data.chatMessages) {
        this.data.chatMessages = [];
      }
    } catch (e) {
      console.error("Failed to load local database, falling back to in-memory store:", e);
    }
  }

  private save() {
    try {
      const dir = path.dirname(DB_FILE);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(DB_FILE, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (e) {
      console.error("Failed to write to local database file:", e);
    }
  }

  getSchema(): DatabaseSchema {
    return this.data;
  }

  // Apps
  getApps(): AppItem[] {
    return this.data.apps;
  }

  getAppBySlug(slug: string): AppItem | undefined {
    return this.data.apps.find(a => a.slug === slug);
  }

  saveApp(app: AppItem): AppItem {
    const idx = this.data.apps.findIndex(a => a.id === app.id);
    if (idx > -1) {
      this.data.apps[idx] = app;
    } else {
      this.data.apps.push(app);
    }
    this.save();
    return app;
  }

  deleteApp(id: string): boolean {
    const originalLength = this.data.apps.length;
    this.data.apps = this.data.apps.filter(a => a.id !== id);
    this.save();
    return this.data.apps.length < originalLength;
  }

  // Blogs
  getBlogs(): BlogPost[] {
    return this.data.blogs;
  }

  getBlogBySlug(slug: string): BlogPost | undefined {
    return this.data.blogs.find(b => b.slug === slug);
  }

  saveBlog(blog: BlogPost): BlogPost {
    const idx = this.data.blogs.findIndex(b => b.id === blog.id);
    if (idx > -1) {
      this.data.blogs[idx] = blog;
    } else {
      this.data.blogs.push(blog);
    }
    this.save();
    return blog;
  }

  deleteBlog(id: string): boolean {
    const originalLength = this.data.blogs.length;
    this.data.blogs = this.data.blogs.filter(b => b.id !== id);
    this.save();
    return this.data.blogs.length < originalLength;
  }

  // Pages
  getPages(): CustomPage[] {
    return this.data.pages;
  }

  getPageBySlug(slug: string): CustomPage | undefined {
    return this.data.pages.find(p => p.slug === slug);
  }

  savePage(page: CustomPage): CustomPage {
    const idx = this.data.pages.findIndex(p => p.id === page.id);
    if (idx > -1) {
      this.data.pages[idx] = page;
    } else {
      this.data.pages.push(page);
    }
    this.save();
    return page;
  }

  deletePage(id: string): boolean {
    const originalLength = this.data.pages.length;
    this.data.pages = this.data.pages.filter(p => p.id !== id);
    this.save();
    return this.data.pages.length < originalLength;
  }

  // Menus
  getMenus(): MenuItem[] {
    return this.data.menus;
  }

  saveMenus(menus: MenuItem[]) {
    this.data.menus = menus;
    this.save();
  }

  // Contacts
  getContacts(): ContactSubmission[] {
    return this.data.contacts;
  }

  addContact(contact: Omit<ContactSubmission, 'id' | 'date' | 'status'>): ContactSubmission {
    const newContact: ContactSubmission = {
      ...contact,
      id: "contact-" + Date.now(),
      date: new Date().toISOString().split('T')[0],
      status: 'unread'
    };
    this.data.contacts.unshift(newContact);
    this.save();
    return newContact;
  }

  updateContactStatus(id: string, status: 'read' | 'unread' | 'replied'): boolean {
    const contact = this.data.contacts.find(c => c.id === id);
    if (contact) {
      contact.status = status;
      this.save();
      return true;
    }
    return false;
  }

  deleteContact(id: string): boolean {
    const len = this.data.contacts.length;
    this.data.contacts = this.data.contacts.filter(c => c.id !== id);
    this.save();
    return this.data.contacts.length < len;
  }

  // Settings
  getSettings(): WebsiteSettings {
    if (this.data.settings && this.data.settings.adsTxt === undefined) {
      this.data.settings.adsTxt = "google.com, pub-9081726354123456, DIRECT, f08c47fec0942fa0\n# Custom ads.txt rules for advertising networks";
      this.save();
    }
    return this.data.settings;
  }

  saveSettings(settings: WebsiteSettings) {
    this.data.settings = settings;
    this.save();
  }

  // Testimonials
  getTestimonials(): Testimonial[] {
    return this.data.testimonials;
  }

  saveTestimonial(testimonial: Testimonial): Testimonial {
    const idx = this.data.testimonials.findIndex(t => t.id === testimonial.id);
    if (idx > -1) {
      this.data.testimonials[idx] = testimonial;
    } else {
      this.data.testimonials.push(testimonial);
    }
    this.save();
    return testimonial;
  }

  deleteTestimonial(id: string): boolean {
    const len = this.data.testimonials.length;
    this.data.testimonials = this.data.testimonials.filter(t => t.id !== id);
    this.save();
    return this.data.testimonials.length < len;
  }

  // FAQs
  getFAQs(): FAQItem[] {
    return this.data.faqs;
  }

  saveFAQ(faq: FAQItem): FAQItem {
    const idx = this.data.faqs.findIndex(f => f.id === faq.id);
    if (idx > -1) {
      this.data.faqs[idx] = faq;
    } else {
      this.data.faqs.push(faq);
    }
    this.save();
    return faq;
  }

  deleteFAQ(id: string): boolean {
    const len = this.data.faqs.length;
    this.data.faqs = this.data.faqs.filter(f => f.id !== id);
    this.save();
    return this.data.faqs.length < len;
  }

  // Logs
  getLogs(): AuditLog[] {
    return this.data.logs;
  }

  addLog(action: string, user: string, details: string, ip: string = "127.0.0.1") {
    const newLog: AuditLog = {
      id: "log-" + Date.now(),
      action,
      user,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      ipAddress: ip,
      details
    };
    this.data.logs.unshift(newLog);
    this.save();
  }

  // Users
  getUsers(): AdminUser[] {
    return this.data.users;
  }

  saveUser(user: AdminUser): AdminUser {
    const idx = this.data.users.findIndex(u => u.id === user.id);
    if (idx > -1) {
      this.data.users[idx] = user;
    } else {
      this.data.users.push(user);
    }
    this.save();
    return user;
  }

  deleteUser(id: string): boolean {
    const len = this.data.users.length;
    this.data.users = this.data.users.filter(u => u.id !== id);
    this.save();
    return this.data.users.length < len;
  }

  // Packages
  getPackages(): PricingPackage[] {
    return this.data.packages || [];
  }

  savePackage(pkg: PricingPackage): PricingPackage {
    if (!this.data.packages) {
      this.data.packages = [];
    }
    const idx = this.data.packages.findIndex(p => p.id === pkg.id);
    if (idx > -1) {
      this.data.packages[idx] = pkg;
    } else {
      this.data.packages.push(pkg);
    }
    this.save();
    return pkg;
  }

  deletePackage(id: string): boolean {
    if (!this.data.packages) return false;
    const len = this.data.packages.length;
    this.data.packages = this.data.packages.filter(p => p.id !== id);
    this.save();
    return this.data.packages.length < len;
  }

  // Chatbot Config
  getChatbotConfig(): ChatbotConfig {
    if (!this.data.chatbotConfig) {
      this.data.chatbotConfig = {
        enabled: true,
        botName: "Koushik AI Assistant",
        botAvatar: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=120&q=80",
        welcomeMessage: "Hi there! I am your AI Assistant. How can we help you today with Koushik Infotech's apps and solutions?",
        systemPrompt: "You are a friendly, highly professional customer support AI assistant for Koushik Infotech, an elite full-stack mobile and web development agency. Answer questions about our apps, pricing packages, services, and company. Be direct, accurate, and concise. If you cannot answer based on the website context provided, politely suggest asking to speak to an admin by saying 'I can transfer you to a human representative if you'd like.' or matching terms.",
        transferKeywords: ["human", "admin", "agent", "person", "representative", "support", "speak to a person", "talk to admin"],
        tone: "friendly",
        autoReplyDelay: 1000,
        themeColor: "#2563eb",
        offlineMessage: "All of our administrative representatives are currently offline. Please leave your message and contact details, and we will follow up shortly via email or WhatsApp!",
        suggestedQuestions: [
          "What apps have you built?",
          "Tell me about pricing packages",
          "Do you build Android/iOS apps?",
          "How do I start a project?"
        ]
      };
      this.save();
    } else {
      let updated = false;
      if (this.data.chatbotConfig.themeColor === undefined) {
        this.data.chatbotConfig.themeColor = "#2563eb";
        updated = true;
      }
      if (this.data.chatbotConfig.offlineMessage === undefined) {
        this.data.chatbotConfig.offlineMessage = "All of our administrative representatives are currently offline. Please leave your message and contact details, and we will follow up shortly via email or WhatsApp!";
        updated = true;
      }
      if (this.data.chatbotConfig.suggestedQuestions === undefined) {
        this.data.chatbotConfig.suggestedQuestions = [
          "What apps have you built?",
          "Tell me about pricing packages",
          "Do you build Android/iOS apps?",
          "How do I start a project?"
        ];
        updated = true;
      }
      if (updated) {
        this.save();
      }
    }
    return this.data.chatbotConfig;
  }

  saveChatbotConfig(config: ChatbotConfig): ChatbotConfig {
    this.data.chatbotConfig = config;
    this.save();
    return config;
  }

  // Chat Sessions
  getChatSessions(): ChatSession[] {
    return this.data.chatSessions || [];
  }

  getChatSession(id: string): ChatSession | undefined {
    return (this.data.chatSessions || []).find(s => s.id === id);
  }

  saveChatSession(session: ChatSession): ChatSession {
    if (!this.data.chatSessions) this.data.chatSessions = [];
    const idx = this.data.chatSessions.findIndex(s => s.id === session.id);
    if (idx > -1) {
      this.data.chatSessions[idx] = session;
    } else {
      this.data.chatSessions.push(session);
    }
    this.save();
    return session;
  }

  deleteChatSession(id: string): boolean {
    if (!this.data.chatSessions) return false;
    const len = this.data.chatSessions.length;
    this.data.chatSessions = this.data.chatSessions.filter(s => s.id !== id);
    if (this.data.chatMessages) {
      this.data.chatMessages = this.data.chatMessages.filter(m => m.sessionId !== id);
    }
    this.save();
    return this.data.chatSessions.length < len;
  }

  // Chat Messages
  getChatMessages(sessionId: string): ChatMessage[] {
    return (this.data.chatMessages || []).filter(m => m.sessionId === sessionId);
  }

  addChatMessage(msg: ChatMessage): ChatMessage {
    if (!this.data.chatMessages) this.data.chatMessages = [];
    this.data.chatMessages.push(msg);
    this.save();
    return msg;
  }
}

export const db = new LocalDB();
