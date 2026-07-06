export interface AppStoreLinks {
  googlePlay?: string;
  appStore?: string;
  galaxyStore?: string;
  huaweiStore?: string;
  amazonStore?: string;
  apkUrl?: string;
  website?: string;
}

export interface SEOMetadata {
  title: string;
  description: string;
  keywords: string;
  canonicalUrl?: string;
  ogImage?: string;
}

export interface AppItem {
  id: string;
  name: string;
  slug: string;
  icon: string;
  banner: string;
  gallery: string[];
  category: string;
  platform: 'android' | 'ios' | 'both' | 'web';
  shortDescription: string;
  longDescription: string;
  version: string;
  developer: string;
  publishDate: string;
  lastUpdated: string;
  downloads: string;
  rating: number;
  storeLinks: AppStoreLinks;
  featured: boolean;
  popular: boolean;
  status: 'published' | 'draft';
  seo: SEOMetadata;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  featuredImage: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  category: string;
  tags: string[];
  status: 'published' | 'draft';
  publishDate: string;
  seo: SEOMetadata;
  comments: BlogComment[];
}

export interface BlogComment {
  id: string;
  authorName: string;
  authorEmail: string;
  content: string;
  date: string;
  approved: boolean;
}

export interface CustomPage {
  id: string;
  title: string;
  slug: string;
  content: string;
  featuredImage?: string;
  seo: SEOMetadata;
  customCss?: string;
  customJs?: string;
  status: 'published' | 'draft';
  publishDate: string;
  template: 'default' | 'fullwidth' | 'landing';
}

export interface MenuItem {
  id: string;
  label: string;
  path: string;
  parentId?: string;
  order: number;
  children?: MenuItem[];
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  date: string;
  status: 'unread' | 'read' | 'replied';
}

export interface CompanyDetails {
  name: string;
  logo: string;
  favicon: string;
  email: string;
  phone: string;
  whatsapp?: string;
  address: string;
  workingHours: string;
  socials: {
    facebook?: string;
    twitter?: string;
    linkedin?: string;
    github?: string;
    youtube?: string;
  };
}

export interface WebsiteSettings {
  company: CompanyDetails;
  theme: 'light' | 'dark' | 'enterprise';
  tracking: {
    googleAnalyticsId?: string;
    clarityId?: string;
    tagManagerId?: string;
    facebookPixelId?: string;
  };
  smtp: {
    host?: string;
    port?: number;
    user?: string;
    secure?: boolean;
  };
  maintenanceMode: boolean;
  robotsTxt: string;
  appAdsTxt: string;
  adsTxt: string;
  seo?: {
    googleVerification?: string;
    bingVerification?: string;
    yandexVerification?: string;
    baiduVerification?: string;
    indexNowKey?: string;
    googleServiceAccountJson?: string;
  };
  footerCustomization?: FooterCustomization;
  pageCustomizations?: PageCustomizations;
}

export interface FooterCustomization {
  brandBio?: string;
  column2Title?: string;
  column3Title?: string;
  showCloudflareSecureBadge?: boolean;
  cloudflareBadgeTitle?: string;
  cloudflareBadgeDesc?: string;
  copyrightText?: string;
}

export interface PageCustomizations {
  home?: {
    heroTagline?: string;
    heroTitle?: string;
    heroSubheading?: string;
    showStats?: boolean;
    processTitle?: string;
    processSubheading?: string;
  };
  about?: {
    tagline?: string;
    title?: string;
    subheading?: string;
    storyTitle?: string;
    storyContent?: string;
    badge1Title?: string;
    badge1Desc?: string;
    badge2Title?: string;
    badge2Desc?: string;
  };
  services?: {
    tagline?: string;
    title?: string;
    subheading?: string;
    service1Title?: string;
    service1Desc?: string;
    service2Title?: string;
    service2Desc?: string;
    service3Title?: string;
    service3Desc?: string;
    service4Title?: string;
    service4Desc?: string;
  };
  appShowcase?: {
    tagline?: string;
    title?: string;
    subheading?: string;
  };
  blog?: {
    tagline?: string;
    title?: string;
    subheading?: string;
  };
  contact?: {
    tagline?: string;
    title?: string;
    subheading?: string;
    formTitle?: string;
    successMessage?: string;
  };
}

export interface Testimonial {
  id: string;
  clientName: string;
  designation: string;
  company: string;
  comment: string;
  rating: number;
  avatar: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface AuditLog {
  id: string;
  action: string;
  user: string;
  timestamp: string;
  ipAddress: string;
  details: string;
}

export interface AdminUser {
  id: string;
  username: string;
  email: string;
  role: 'super_admin' | 'admin' | 'editor' | 'author' | 'support' | 'viewer';
  lastLogin?: string;
  password?: string;
  totpSecret?: string;
  totpEnabled?: boolean;
}

export interface PricingPackage {
  id: string;
  name: string;
  price: string;
  billingPeriod: string; // e.g., "One-time", "Monthly", "Per project"
  platform: 'web' | 'ios' | 'android';
  features: string[];
  description: string;
  popular?: boolean;
}

export interface ChatbotConfig {
  enabled: boolean;
  botName: string;
  botAvatar: string;
  welcomeMessage: string;
  systemPrompt: string;
  transferKeywords: string[];
  tone: 'professional' | 'friendly' | 'playful' | 'technical' | 'sales';
  autoReplyDelay: number; // in milliseconds
  themeColor: string; // e.g. '#2563eb'
  offlineMessage: string;
  suggestedQuestions: string[];
}

export interface ChatSession {
  id: string;
  clientName: string;
  clientEmail: string;
  clientWhatsapp?: string;
  status: 'active_bot' | 'waiting_for_agent' | 'chatting_with_agent' | 'resolved';
  createdAt: string;
  lastMessageAt: string;
  unreadCount: number;
}

export interface ChatMessage {
  id: string;
  sessionId: string;
  sender: 'client' | 'bot' | 'admin';
  text: string;
  timestamp: string;
}


