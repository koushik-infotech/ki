import React, { useState, useEffect } from 'react';
import { 
  Terminal, 
  Layers, 
  FileCode, 
  FileText, 
  Image, 
  Menu as MenuIcon, 
  Mail, 
  Settings as SettingsIcon, 
  ShieldAlert, 
  ShieldCheck,
  LogOut, 
  Plus, 
  Edit, 
  Trash2, 
  Check, 
  X, 
  Download, 
  Upload, 
  Search, 
  Star, 
  TrendingUp, 
  Cpu, 
  Database, 
  FileSpreadsheet, 
  Sliders, 
  Eye, 
  RefreshCw,
  Clock,
  User,
  Activity,
  Globe,
  Share2,
  BookOpen,
  Copy,
  DollarSign,
  Tag,
  MessageSquare,
  Wand2,
  Bot,
  Sparkles,
  HelpCircle,
  Send
} from 'lucide-react';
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
  BlogComment,
  PricingPackage,
  ChatSession,
  ChatMessage,
  ChatbotConfig
} from '../types';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend
} from 'recharts';

interface DashboardProps {
  onLogout: () => void;
  apps: AppItem[];
  blogs: BlogPost[];
  pages: CustomPage[];
  menus: MenuItem[];
  packages: PricingPackage[];
  contacts: ContactSubmission[];
  settings: WebsiteSettings;
  logs: AuditLog[];
  users: AdminUser[];
  testimonials: Testimonial[];
  onSaveApp: (app: AppItem) => void;
  onDeleteApp: (id: string) => void;
  onSaveBlog: (blog: BlogPost) => void;
  onDeleteBlog: (id: string) => void;
  onSavePage: (page: CustomPage) => void;
  onDeletePage: (id: string) => void;
  onSaveMenus: (menus: MenuItem[]) => void;
  onSaveSettings: (settings: WebsiteSettings) => void;
  onUpdateContactStatus: (id: string, status: 'read' | 'unread' | 'replied') => void;
  onDeleteContact: (id: string) => void;
  onApproveComment: (postId: string, commentId: string) => void;
  onDeleteComment: (postId: string, commentId: string) => void;
  onSavePackage: (pkg: PricingPackage) => void;
  onDeletePackage: (id: string) => void;
  onSaveTestimonial: (testimonial: Testimonial) => void;
  onDeleteTestimonial: (id: string) => void;
}

type AdminTab = 'overview' | 'pages' | 'apps' | 'blogs' | 'media' | 'menus' | 'contacts' | 'seo' | 'settings' | 'security' | 'logs' | 'docs' | 'packages' | 'testimonials' | 'chatbot';

export default function AdminDashboard({
  onLogout,
  apps,
  blogs,
  pages,
  menus,
  packages,
  contacts,
  settings,
  logs,
  users,
  onSaveApp,
  onDeleteApp,
  onSaveBlog,
  onDeleteBlog,
  onSavePage,
  onDeletePage,
  onSaveMenus,
  onSaveSettings,
  onUpdateContactStatus,
  onDeleteContact,
  onApproveComment,
  onDeleteComment,
  onSavePackage,
  onDeletePackage,
  testimonials,
  onSaveTestimonial,
  onDeleteTestimonial
}: DashboardProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [stats, setStats] = useState<any>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [docSubTab, setDocSubTab] = useState<'install' | 'deploy' | 'backup' | 'maintenance' | 'free_hosting'>('install');
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [seoSubTab, setSeoSubTab] = useState<'files' | 'consoles'>('consoles');
  const [settingsSubTab, setSettingsSubTab] = useState<'branding' | 'footer' | 'pages' | 'backup'>('branding');
  const [activeCustomPage, setActiveCustomPage] = useState<'home' | 'about' | 'services' | 'showcase' | 'blog' | 'contact'>('home');
  const [indexUrl, setIndexUrl] = useState('https://koushikinfotech.com/apps/k-file-commander-pro');
  const [indexingEngine, setIndexingEngine] = useState<'google' | 'bing_indexnow'>('google');
  const [indexAction, setIndexAction] = useState<'publish' | 'remove' | 'status'>('publish');
  const [indexingLogs, setIndexingLogs] = useState<string[]>([]);
  const [isIndexingSimulating, setIsIndexingSimulating] = useState(false);
  const [sitemapPingLogs, setSitemapPingLogs] = useState<string[]>([]);
  const [isSitemapSimulating, setIsSitemapSimulating] = useState(false);

  // Pricing Packages States
  const [editingPackage, setEditingPackage] = useState<PricingPackage | null>(null);
  const [pkgFormName, setPkgFormName] = useState('');
  const [pkgFormPrice, setPkgFormPrice] = useState('');
  const [pkgFormBilling, setPkgFormBilling] = useState('One-time');
  const [pkgFormPlatform, setPkgFormPlatform] = useState<'web' | 'ios' | 'android'>('web');
  const [pkgFormDescription, setPkgFormDescription] = useState('');
  const [pkgFormFeatures, setPkgFormFeatures] = useState<string[]>([]);
  const [pkgFormNewFeature, setPkgFormNewFeature] = useState('');
  const [pkgFormPopular, setPkgFormPopular] = useState(false);

  // Enterprise Feedbacks (Testimonials) States
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);
  const [testFormClientName, setTestFormClientName] = useState('');
  const [testFormDesignation, setTestFormDesignation] = useState('');
  const [testFormCompany, setTestFormCompany] = useState('');
  const [testFormComment, setTestFormComment] = useState('');
  const [testFormRating, setTestFormRating] = useState(5);
  const [testFormAvatar, setTestFormAvatar] = useState('');

  // AI Generator States
  const [appAiPrompt, setAppAiPrompt] = useState('');
  const [appAiLoading, setAppAiLoading] = useState(false);
  const [appAiError, setAppAiError] = useState('');

  const [feedbackAiPrompt, setFeedbackAiPrompt] = useState('');
  const [feedbackAiLoading, setFeedbackAiLoading] = useState(false);
  const [feedbackAiError, setFeedbackAiError] = useState('');

  // Backup & Restore States
  const [backupLoading, setBackupLoading] = useState(false);
  const [backupError, setBackupError] = useState('');
  const [backupSuccessMsg, setBackupSuccessMsg] = useState('');
  const [backupFileName, setBackupFileName] = useState('');
  const [backupFileContent, setBackupFileContent] = useState<string | null>(null);

  // Chatbot Support States
  const [chatSessions, setChatSessions] = useState<ChatSession[]>([]);
  const [activeChatSessionId, setActiveChatSessionId] = useState<string | null>(null);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatbotConfig, setChatbotConfig] = useState<ChatbotConfig | null>(null);
  const [adminReplyText, setAdminReplyText] = useState('');
  const [chatbotActiveTab, setChatbotActiveTab] = useState<'inbox' | 'customization'>('inbox');
  const [isSavingConfig, setIsSavingConfig] = useState(false);
  const [chatSearchText, setChatSearchText] = useState('');

  // Chatbot polling effect
  useEffect(() => {
    let interval: any;
    const token = sessionStorage.getItem('adminToken');
    
    fetch('/api/chat/config')
      .then(r => r.json())
      .then(data => setChatbotConfig(data))
      .catch(e => console.error("Error loading chat config", e));

    if (activeTab === 'chatbot') {
      const fetchSessions = async () => {
        try {
          const res = await fetch('/api/chat/sessions', {
            headers: { 'Authorization': `Bearer ${token}` }
          });
          if (res.ok) {
            const data = await res.json();
            setChatSessions(data);
          }
        } catch (e) {
          console.error("Error fetching sessions", e);
        }
      };

      fetchSessions();
      interval = setInterval(fetchSessions, 4000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [activeTab]);

  // Load active session messages when selected or periodically
  useEffect(() => {
    let msgInterval: any;
    if (activeTab === 'chatbot' && activeChatSessionId) {
      const loadMessages = async () => {
        try {
          const res = await fetch(`/api/chat/session/${activeChatSessionId}/messages`);
          if (res.ok) {
            const data = await res.json();
            setChatMessages(data);
          }
        } catch (e) {
          console.error("Error fetching session messages", e);
        }
      };

      loadMessages();
      msgInterval = setInterval(loadMessages, 3000);
    }

    return () => {
      if (msgInterval) clearInterval(msgInterval);
    };
  }, [activeTab, activeChatSessionId]);

  const handleSaveChatbotConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatbotConfig) return;
    setIsSavingConfig(true);
    try {
      const token = sessionStorage.getItem('adminToken');
      const res = await fetch('/api/chat/config', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(chatbotConfig)
      });
      if (res.ok) {
        const data = await res.json();
        setChatbotConfig(data);
        alert("Chatbot configuration updated successfully!");
      }
    } catch (e) {
      console.error(e);
      alert("Failed to save chatbot configuration.");
    } finally {
      setIsSavingConfig(false);
    }
  };

  const handleDownloadBackup = async () => {
    setBackupLoading(true);
    setBackupError('');
    setBackupSuccessMsg('');
    try {
      const token = sessionStorage.getItem('adminToken');
      const res = await fetch('/api/backup/download', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (!res.ok) {
        throw new Error('Could not download system backup.');
      }
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      const dateStr = new Date().toISOString().split('T')[0];
      a.download = `koushik_backup_${dateStr}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
      setBackupSuccessMsg('Website state backup archive downloaded successfully!');
    } catch (err: any) {
      setBackupError(err.message || 'Failed to download backup.');
    } finally {
      setBackupLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const text = event.target?.result as string;
        // Verify it is JSON
        JSON.parse(text);
        setBackupFileContent(text);
        setBackupFileName(file.name);
        setBackupError('');
        setBackupSuccessMsg('Backup file verified and ready to restore.');
      } catch (err) {
        setBackupError('Invalid JSON file. Please upload a valid .json backup file.');
        setBackupFileContent(null);
        setBackupFileName('');
      }
    };
    reader.readAsText(file);
  };

  const handleRestoreBackup = async () => {
    if (!backupFileContent) {
      setBackupError('Please upload and verify a backup file first.');
      return;
    }
    if (!window.confirm("WARNING: Are you sure you want to restore this backup? This will completely replace your current database and all customizations!")) {
      return;
    }
    setBackupLoading(true);
    setBackupError('');
    setBackupSuccessMsg('');
    try {
      const token = sessionStorage.getItem('adminToken');
      const res = await fetch('/api/backup/restore', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ backupData: backupFileContent })
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to restore website database.');
      }
      setBackupSuccessMsg('Website database restored successfully! Page will reload in 2 seconds...');
      setBackupFileContent(null);
      setBackupFileName('');
      setTimeout(() => {
        window.location.reload();
      }, 2000);
    } catch (err: any) {
      setBackupError(err.message || 'Failed to restore database.');
    } finally {
      setBackupLoading(false);
    }
  };

  const handleResetToSeed = async () => {
    if (!window.confirm("WARNING: Are you sure you want to reset the website to default seed state? This will wipe all current customizations, blog posts, and pages, and restore original template datasets!")) {
      return;
    }
    setBackupLoading(true);
    setBackupError('');
    setBackupSuccessMsg('');
    try {
      const token = sessionStorage.getItem('adminToken');
      const res = await fetch('/api/backup/reset', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to reset website database.');
      }
      setBackupSuccessMsg('Database wiped and reset to seed state successfully! Reloading...');
      setTimeout(() => {
        window.location.reload();
      }, 2000);
    } catch (err: any) {
      setBackupError(err.message || 'Failed to reset database.');
    } finally {
      setBackupLoading(false);
    }
  };

  const handleAdminSendReply = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!adminReplyText.trim() || !activeChatSessionId) return;
    
    const textToSend = adminReplyText;
    setAdminReplyText('');
    
    try {
      const token = sessionStorage.getItem('adminToken');
      const res = await fetch(`/api/chat/sessions/${activeChatSessionId}/reply`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ text: textToSend })
      });
      if (res.ok) {
        const data = await res.json();
        setChatMessages(prev => [...prev, data.message]);
        setChatSessions(prev => prev.map(s => s.id === activeChatSessionId ? data.session : s));
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleUpdateSessionStatus = async (sessionId: string, newStatus: string) => {
    try {
      const token = sessionStorage.getItem('adminToken');
      const res = await fetch(`/api/chat/sessions/${sessionId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        const data = await res.json();
        setChatSessions(prev => prev.map(s => s.id === sessionId ? data.session : s));
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteSession = async (sessionId: string) => {
    if (!confirm("Are you sure you want to permanently delete this chat session and all messages?")) return;
    try {
      const token = sessionStorage.getItem('adminToken');
      const res = await fetch(`/api/chat/sessions/${sessionId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        setChatSessions(prev => prev.filter(s => s.id !== sessionId));
        if (activeChatSessionId === sessionId) {
          setActiveChatSessionId(null);
          setChatMessages([]);
        }
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleAiGenerateApp = async () => {
    if (!appAiPrompt.trim()) return;
    setAppAiLoading(true);
    setAppAiError('');
    try {
      const token = sessionStorage.getItem('adminToken');
      const res = await fetch('/api/generate/app', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ prompt: appAiPrompt })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        const generated = data.data;
        setEditingApp({
          id: "",
          name: generated.name || "",
          slug: generated.slug || "",
          icon: generated.icon || "",
          banner: generated.banner || "",
          gallery: generated.gallery || [],
          category: generated.category || "Utility & System",
          platform: generated.platform || "android",
          shortDescription: generated.shortDescription || "",
          longDescription: generated.longDescription || "",
          version: generated.version || "1.0.0",
          developer: generated.developer || "Koushik Infotech",
          publishDate: new Date().toISOString().split('T')[0],
          lastUpdated: new Date().toISOString().split('T')[0],
          downloads: generated.downloads || "1,000+",
          rating: generated.rating || 5.0,
          storeLinks: {
            googlePlay: generated.storeLinks?.googlePlay || "",
            appStore: generated.storeLinks?.appStore || "",
            apkUrl: ""
          },
          featured: generated.featured || false,
          popular: generated.popular || false,
          status: "draft",
          seo: {
            title: generated.seo?.title || "",
            description: generated.seo?.description || "",
            keywords: generated.seo?.keywords || ""
          }
        });
        setAppAiPrompt('');
      } else {
        setAppAiError(data.message || "Failed to generate app catalog item using AI.");
      }
    } catch (err: any) {
      console.error(err);
      setAppAiError("Network error or server error occurred during AI generation.");
    } finally {
      setAppAiLoading(false);
    }
  };

  const handleAiGenerateFeedback = async () => {
    if (!feedbackAiPrompt.trim()) return;
    setFeedbackAiLoading(true);
    setFeedbackAiError('');
    try {
      const token = sessionStorage.getItem('adminToken');
      const res = await fetch('/api/generate/feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ prompt: feedbackAiPrompt })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        const generated = data.data;
        setEditingTestimonial({
          id: '',
          clientName: generated.clientName || '',
          designation: generated.designation || '',
          company: generated.company || '',
          comment: generated.comment || '',
          rating: generated.rating || 5,
          avatar: generated.avatar || ''
        });
        setTestFormClientName(generated.clientName || '');
        setTestFormDesignation(generated.designation || '');
        setTestFormCompany(generated.company || '');
        setTestFormComment(generated.comment || '');
        setTestFormRating(generated.rating || 5);
        setTestFormAvatar(generated.avatar || '');
        setFeedbackAiPrompt('');
      } else {
        setFeedbackAiError(data.message || "Failed to generate testimonial using AI.");
      }
    } catch (err: any) {
      console.error(err);
      setFeedbackAiError("Network error or server error occurred during AI generation.");
    } finally {
      setFeedbackAiLoading(false);
    }
  };

  // Console Security State Variables
  const [currentPassword, setCurrentPassword] = useState('');
  const [newUsername, setNewUsername] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [securityMessage, setSecurityMessage] = useState({ text: '', type: 'success' });
  
  // TOTP Configuration States
  const [isTotpConfiguring, setIsTotpConfiguring] = useState(false);
  const [totpSetupData, setTotpSetupData] = useState<{ secret: string; qrCodeUrl: string; otpauthUri: string } | null>(null);
  const [totpVerifyCode, setTotpVerifyCode] = useState('');
  const [totpDisablePassword, setTotpDisablePassword] = useState('');
  const [isTotpEnabled, setIsTotpEnabled] = useState(false);

  // Auto-resolve current TOTP status of superadmin on mount or activeTab changes
  useEffect(() => {
    if (activeTab === 'security') {
      const fetchMfaStatus = async () => {
        try {
          const token = sessionStorage.getItem('adminToken');
          const res = await fetch('/api/users', {
            headers: {
              'Authorization': `Bearer ${token}`
            }
          });
          if (res.ok) {
            const usersList = await res.json();
            const admin = usersList.find((u: any) => u.id === 'u-1');
            if (admin) {
              setIsTotpEnabled(!!admin.totpEnabled);
            }
          }
        } catch (e) {
          // Silent fallback
        }
      };
      fetchMfaStatus();
    }
  }, [activeTab]);

  const handleCredentialChangeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSecurityMessage({ text: '', type: 'success' });
    if (!currentPassword) return;
    
    try {
      const token = sessionStorage.getItem('adminToken');
      const res = await fetch('/api/auth/change-credentials', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          currentPassword,
          newUsername: newUsername || undefined,
          newEmail: newEmail || undefined,
          newPassword: newPassword || undefined
        })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSecurityMessage({ text: 'Administrative console credentials successfully updated!', type: 'success' });
        setCurrentPassword('');
        setNewUsername('');
        setNewEmail('');
        setNewPassword('');
      } else {
        setSecurityMessage({ text: data.message || 'Failed to update administrative credentials.', type: 'error' });
      }
    } catch (err) {
      setSecurityMessage({ text: 'Could not connect to credential update service.', type: 'error' });
    }
  };

  const handleInitiateTotp = async () => {
    setSecurityMessage({ text: '', type: 'success' });
    try {
      const token = sessionStorage.getItem('adminToken');
      const res = await fetch('/api/auth/totp-setup', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setTotpSetupData({
          secret: data.secret,
          qrCodeUrl: data.qrCodeUrl,
          otpauthUri: data.otpauthUri
        });
        setIsTotpConfiguring(true);
        setTotpVerifyCode('');
      } else {
        setSecurityMessage({ text: data.message || 'Failed to initiate MFA configuration.', type: 'error' });
      }
    } catch (err) {
      setSecurityMessage({ text: 'Could not connect to MFA initialization service.', type: 'error' });
    }
  };

  const handleVerifyAndEnableTotp = async (e: React.FormEvent) => {
    e.preventDefault();
    setSecurityMessage({ text: '', type: 'success' });
    if (!totpSetupData || !totpVerifyCode) return;
    
    try {
      const token = sessionStorage.getItem('adminToken');
      const res = await fetch('/api/auth/totp-enable', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          secret: totpSetupData.secret,
          code: totpVerifyCode
        })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setIsTotpEnabled(true);
        setIsTotpConfiguring(false);
        setTotpSetupData(null);
        setSecurityMessage({ text: 'Time-based One-Time Password (TOTP) two-factor authentication is now active on this account!', type: 'success' });
      } else {
        setSecurityMessage({ text: data.message || 'MFA validation failed. Incorrect code entered.', type: 'error' });
      }
    } catch (err) {
      setSecurityMessage({ text: 'Could not verify MFA token with server.', type: 'error' });
    }
  };

  const handleDisableTotp = async (e: React.FormEvent) => {
    e.preventDefault();
    setSecurityMessage({ text: '', type: 'success' });
    if (!totpDisablePassword) return;
    
    try {
      const token = sessionStorage.getItem('adminToken');
      const res = await fetch('/api/auth/totp-disable', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          password: totpDisablePassword
        })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setIsTotpEnabled(false);
        setTotpDisablePassword('');
        setSecurityMessage({ text: 'Two-factor authentication has been disabled. Your account is now single-factor only.', type: 'success' });
      } else {
        setSecurityMessage({ text: data.message || 'Deactivation failed. Incorrect confirmation password.', type: 'error' });
      }
    } catch (err) {
      setSecurityMessage({ text: 'Could not communicate with MFA deactivation service.', type: 'error' });
    }
  };

  const defaultAnalyticsHistory = [
    { date: 'Jul 1', downloads: 450000, rating: 4.6 },
    { date: 'Jul 2', downloads: 475000, rating: 4.65 },
    { date: 'Jul 3', downloads: 500000, rating: 4.7 },
    { date: 'Jul 4', downloads: 525000, rating: 4.72 },
    { date: 'Jul 5', downloads: 550000, rating: 4.75 },
    { date: 'Jul 6', downloads: 575000, rating: 4.78 },
    { date: 'Jul 7', downloads: 600000, rating: 4.8 },
  ];
  
  const chartData = stats.analyticsHistory || defaultAnalyticsHistory;
  
  // Media State connected to persistent API
  const [mediaList, setMediaList] = useState<any[]>([]);
  const [newMediaName, setNewMediaName] = useState('');
  const [newMediaUrl, setNewMediaUrl] = useState('');

  // Editing Modals / Form States
  const [editingApp, setEditingApp] = useState<AppItem | null>(null);
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
  const [editingPage, setEditingPage] = useState<CustomPage | null>(null);

  // Helper to generate authorized API headers
  const getHeaders = (contentType = 'application/json') => {
    const token = sessionStorage.getItem('adminToken');
    const headers: Record<string, string> = {};
    if (contentType) headers['Content-Type'] = contentType;
    if (token) headers['Authorization'] = `Bearer ${token}`;
    return headers;
  };

  // Fetch media from R2 bucket
  const fetchMedia = async () => {
    try {
      const res = await fetch('/api/media', {
        headers: getHeaders('')
      });
      if (res.ok) {
        const data = await res.json();
        setMediaList(data);
      }
    } catch (e) {
      console.warn("Could not retrieve media assets catalog from cloud.", e);
    }
  };

  // Load Admin Stats from API
  const fetchStats = async () => {
    try {
      const res = await fetch('/api/stats', {
        headers: getHeaders('')
      });
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (e) {
      console.warn("Could not load real-time analytics stats, fallback to metrics mock.", e);
    }
  };

  useEffect(() => {
    fetchStats();
    fetchMedia();
    const interval = setInterval(fetchStats, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(id);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const handleMediaUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMediaName || !newMediaUrl) return;
    try {
      const res = await fetch('/api/media/upload', {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify({
          name: newMediaName,
          base64: newMediaUrl,
          type: "image/jpeg",
          size: "82 KB"
        })
      });
      if (res.ok) {
        setNewMediaName('');
        setNewMediaUrl('');
        fetchMedia();
      }
    } catch (err) {
      console.error("Could not upload object to media bucket.", err);
    }
  };

  const handleMediaDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/media/${id}`, {
        method: 'DELETE',
        headers: getHeaders('')
      });
      if (res.ok) {
        fetchMedia();
      }
    } catch (err) {
      console.error("Could not delete object from storage bucket.", err);
    }
  };

  const triggerUrlIndexingSimulation = () => {
    if (isIndexingSimulating) return;
    setIsIndexingSimulating(true);
    setIndexingLogs([]);
    
    const addLog = (text: string, delay: number) => {
      setTimeout(() => {
        setIndexingLogs(prev => [...prev, text]);
      }, delay);
    };

    if (indexingEngine === 'google') {
      addLog(`[GSC] Initiating URL verification request for ${indexUrl}...`, 100);
      addLog(`[GSC] Parsing Google service account credentials...`, 600);
      addLog(`[GSC] Found Client Email: google-indexing@koushik-soft-cms.iam.gserviceaccount.com`, 1100);
      addLog(`[GSC] Requesting Google Indexing OAuth 2.0 access token (scope: https://www.googleapis.com/auth/indexing)...`, 1700);
      addLog(`[GSC] Auth Success! Token generated (expiring in 3600 seconds)`, 2200);
      
      if (indexAction === 'publish') {
        addLog(`[GSC] Sending payload [POST] https://indexing.googleapis.com/v3/urlNotifications:publish`, 2800);
        addLog(`[GSC] Payload: { "url": "${indexUrl}", "type": "URL_UPDATED" }`, 3300);
        addLog(`[GSC] Success HTTP 200 OK - Google Search Console indexed queue updated successfully!`, 4000);
        addLog(`[GSC] Googlebot has been notified to prioritize crawling. Expect results in 2-24 hours.`, 4500);
      } else if (indexAction === 'remove') {
        addLog(`[GSC] Sending payload [POST] https://indexing.googleapis.com/v3/urlNotifications:publish`, 2800);
        addLog(`[GSC] Payload: { "url": "${indexUrl}", "type": "URL_DELETED" }`, 3300);
        addLog(`[GSC] Success HTTP 200 OK - Google notified to remove URL from search index.`, 4000);
      } else {
        addLog(`[GSC] Fetching URL metadata [GET] https://indexing.googleapis.com/v3/urlNotifications/metadata?url=${encodeURIComponent(indexUrl)}`, 2800);
        addLog(`[GSC] Response: {\n  "latestUpdate": {\n    "url": "${indexUrl}",\n    "type": "URL_UPDATED",\n    "notifyTime": "${new Date().toISOString()}"\n  }\n}`, 3500);
        addLog(`[GSC] Crawl Status: SUCCESS (Googlebot crawled this URL successfully in the last 24h)`, 4100);
      }
    } else {
      addLog(`[IndexNow] Initiating Instant Indexing request via IndexNow API...`, 100);
      addLog(`[IndexNow] Verifying IndexNow local API key: ${settings.seo?.indexNowKey || 'e302be438590c6817290a6042df6b1e2'}`, 700);
      addLog(`[IndexNow] Preparing IndexNow payload for host: koushikinfotech.com`, 1300);
      addLog(`[IndexNow] Target Endpoint: POST https://api.indexnow.org/indexnow`, 1900);
      addLog(`[IndexNow] Request Headers: Content-Type: application/json`, 2400);
      addLog(`[IndexNow] Request Body: {\n  "host": "koushikinfotech.com",\n  "key": "${settings.seo?.indexNowKey || 'e302be438590c6817290a6042df6b1e2'}",\n  "keyLocation": "https://koushikinfotech.com/${settings.seo?.indexNowKey || 'e302be438590c6817290a6042df6b1e2'}.txt",\n  "urlList": ["${indexUrl}"]\n}`, 3000);
      addLog(`[IndexNow] Connection established with API endpoint. Transmitting data...`, 3600);
      addLog(`[IndexNow] Success HTTP 200 OK - Bing, Yandex, and Seznam successfully notified!`, 4200);
      addLog(`[IndexNow] Engines will immediately pull this URL. Verification file is active.`, 4700);
    }

    setTimeout(() => {
      setIsIndexingSimulating(false);
    }, 5000);
  };

  const triggerSitemapPingSimulation = () => {
    if (isSitemapSimulating) return;
    setIsSitemapSimulating(true);
    setSitemapPingLogs([]);

    const addLog = (text: string, delay: number) => {
      setTimeout(() => {
        setSitemapPingLogs(prev => [...prev, text]);
      }, delay);
    };

    addLog(`[Sitemap] Starting XML Sitemap Ping request for: https://koushikinfotech.com/sitemap.xml`, 100);
    addLog(`[Sitemap] Pinging Google crawler: GET https://www.google.com/ping?sitemap=https://koushikinfotech.com/sitemap.xml`, 700);
    addLog(`[Sitemap] Google Response: HTTP 200 OK - Sitemap notification received.`, 1300);
    addLog(`[Sitemap] Pinging Bing crawler: GET https://www.bing.com/ping?sitemap=https://koushikinfotech.com/sitemap.xml`, 2000);
    addLog(`[Sitemap] Bing Response: HTTP 200 OK - Bing Webmaster Services updated sitemap feed.`, 2600);
    addLog(`[Sitemap] Pinging Yandex crawler: GET https://blogs.yandex.ru/pings?sitemap=https://koushikinfotech.com/sitemap.xml`, 3300);
    addLog(`[Sitemap] Yandex Response: HTTP 200 OK - Sitemap successfully registered.`, 3900);
    addLog(`[Sitemap] All main search engine crawlers successfully pinged. New blogs and app updates will be scanned immediately.`, 4500);

    setTimeout(() => {
      setIsSitemapSimulating(false);
    }, 4800);
  };

  return (
    <div id="admin-panel-root" className="flex min-h-screen bg-[#050505] text-gray-200 font-sans">
      
      {/* 1. SIDEBAR NAVIGATION */}
      <aside className="w-64 border-r border-white/10 bg-[#050505] flex flex-col justify-between shrink-0">
        <div>
          {/* Sidebar Brand Header */}
          <div className="h-16 border-b border-white/10 flex items-center gap-3 px-6">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-700 shadow-md shadow-blue-500/10">
              <Terminal className="h-4.5 w-4.5 text-white" />
            </div>
            <div>
              <span className="block text-sm font-bold text-white tracking-tight leading-none">CMS Console</span>
              <span className="text-[10px] text-blue-400 font-mono tracking-widest uppercase">Koushik Soft</span>
            </div>
          </div>

          {/* User profile widget */}
          <div className="px-6 py-4 border-b border-white/5 bg-white/[0.01] flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-full bg-indigo-500/10 border border-white/10 flex items-center justify-center font-mono font-bold text-xs text-indigo-400">
              SA
            </div>
            <div>
              <span className="block text-xs font-bold text-gray-200 leading-none">Administrator</span>
              <span className="text-[9px] text-gray-500 leading-none">Super Admin</span>
            </div>
          </div>

          {/* Nav Items */}
          <nav className="p-4 space-y-1">
            <button
              id="sidebar-overview"
              onClick={() => { setActiveTab('overview'); setSearchQuery(''); }}
              className={`flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-xs font-semibold tracking-wide transition ${
                activeTab === 'overview' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25' : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Activity className="h-4 w-4" />
              Console Dashboard
            </button>

            <button
              id="sidebar-pages"
              onClick={() => { setActiveTab('pages'); setSearchQuery(''); }}
              className={`flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-xs font-semibold tracking-wide transition ${
                activeTab === 'pages' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25' : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <FileCode className="h-4 w-4" />
              Custom Page Builder
            </button>

            <button
              id="sidebar-apps"
              onClick={() => { setActiveTab('apps'); setSearchQuery(''); }}
              className={`flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-xs font-semibold tracking-wide transition ${
                activeTab === 'apps' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25' : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Layers className="h-4 w-4" />
              Apps Catalog Manager
            </button>

            <button
              id="sidebar-blogs"
              onClick={() => { setActiveTab('blogs'); setSearchQuery(''); }}
              className={`flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-xs font-semibold tracking-wide transition ${
                activeTab === 'blogs' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25' : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <FileText className="h-4 w-4" />
              Blog Publisher
            </button>

            <button
              id="sidebar-media"
              onClick={() => { setActiveTab('media'); setSearchQuery(''); }}
              className={`flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-xs font-semibold tracking-wide transition ${
                activeTab === 'media' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25' : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Image className="h-4 w-4" />
              Cloudflare R2 Media
            </button>

            <button
              id="sidebar-menus"
              onClick={() => { setActiveTab('menus'); setSearchQuery(''); }}
              className={`flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-xs font-semibold tracking-wide transition ${
                activeTab === 'menus' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25' : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <MenuIcon className="h-4 w-4" />
              Menu Navigation
            </button>

            <button
              id="sidebar-packages"
              onClick={() => { setActiveTab('packages'); setSearchQuery(''); }}
              className={`flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-xs font-semibold tracking-wide transition ${
                activeTab === 'packages' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25' : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <DollarSign className="h-4 w-4" />
              Pricing Packages
            </button>

            <button
              id="sidebar-testimonials"
              onClick={() => { setActiveTab('testimonials'); setSearchQuery(''); }}
              className={`flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-xs font-semibold tracking-wide transition ${
                activeTab === 'testimonials' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25' : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <MessageSquare className="h-4 w-4" />
              Enterprise Feedbacks
            </button>

            <button
              id="sidebar-chatbot"
              onClick={() => { setActiveTab('chatbot'); setSearchQuery(''); }}
              className={`flex w-full items-center justify-between gap-3 rounded-lg px-4 py-2.5 text-xs font-semibold tracking-wide transition ${
                activeTab === 'chatbot' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25' : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <MessageSquare className="h-4 w-4" />
                <span>AI Chatbot Desk</span>
              </div>
              {chatSessions.filter(s => s.status === 'waiting_for_agent' || s.unreadCount > 0).length > 0 && (
                <span className="rounded-full bg-blue-500 px-2 py-0.5 text-[10px] font-bold text-white leading-none animate-pulse">
                  {chatSessions.filter(s => s.status === 'waiting_for_agent' || s.unreadCount > 0).length}
                </span>
              )}
            </button>

            <button
              id="sidebar-contacts"
              onClick={() => { setActiveTab('contacts'); setSearchQuery(''); }}
              className={`flex w-full items-center justify-between gap-3 rounded-lg px-4 py-2.5 text-xs font-semibold tracking-wide transition ${
                activeTab === 'contacts' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25' : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4" />
                <span>Contact Inquiries</span>
              </div>
              {contacts.filter(c => c.status === 'unread').length > 0 && (
                <span className="rounded-full bg-red-500 px-2 py-0.5 text-[10px] font-bold text-white leading-none">
                  {contacts.filter(c => c.status === 'unread').length}
                </span>
              )}
            </button>

            <button
              id="sidebar-seo"
              onClick={() => { setActiveTab('seo'); setSearchQuery(''); }}
              className={`flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-xs font-semibold tracking-wide transition ${
                activeTab === 'seo' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25' : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <Globe className="h-4 w-4" />
              SEO & app-ads / robots
            </button>

            <button
              id="sidebar-settings"
              onClick={() => { setActiveTab('settings'); setSearchQuery(''); }}
              className={`flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-xs font-semibold tracking-wide transition ${
                activeTab === 'settings' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25' : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <SettingsIcon className="h-4 w-4" />
              General Settings
            </button>

            <button
              id="sidebar-security"
              onClick={() => { setActiveTab('security'); setSearchQuery(''); }}
              className={`flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-xs font-semibold tracking-wide transition ${
                activeTab === 'security' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25' : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <ShieldCheck className="h-4 w-4" />
              Console Security (MFA)
            </button>

            <button
              id="sidebar-logs"
              onClick={() => { setActiveTab('logs'); setSearchQuery(''); }}
              className={`flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-xs font-semibold tracking-wide transition ${
                activeTab === 'logs' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25' : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <ShieldAlert className="h-4 w-4" />
              Security Audit Logs
            </button>

            <button
              id="sidebar-docs"
              onClick={() => { setActiveTab('docs'); setSearchQuery(''); }}
              className={`flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-xs font-semibold tracking-wide transition ${
                activeTab === 'docs' ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25' : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <BookOpen className="h-4 w-4" />
              System Documentation
            </button>
          </nav>
        </div>

        {/* Sidebar Footer Logout */}
        <div className="p-4 border-t border-white/10">
          <button
            id="btn-admin-logout"
            onClick={onLogout}
            className="flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-xs font-bold text-red-400 hover:bg-red-500/5 hover:text-red-300 transition cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            Terminate Console
          </button>
        </div>
      </aside>

      {/* 2. CORE WORKSPACE CONTENT AREA */}
      <main className="flex-1 overflow-y-auto px-8 py-8">
        
        {/* Top Console Title Row */}
        <div className="flex justify-between items-center border-b border-white/10 pb-5 mb-8">
          <div>
            <h1 className="text-xl font-extrabold text-white uppercase tracking-wider font-mono">
              {activeTab === 'overview' && "Console Overview"}
              {activeTab === 'pages' && "Custom Dynamic Page Builder"}
              {activeTab === 'apps' && "App Portfolio Catalog Manager"}
              {activeTab === 'blogs' && "Engineering Blog Publisher"}
              {activeTab === 'media' && "Cloudflare R2 Object Store"}
              {activeTab === 'menus' && "Global Navigation Configurator"}
              {activeTab === 'contacts' && "Inbound Submission Mailbox"}
              {activeTab === 'seo' && "Metadata, app-ads.txt & Robots"}
              {activeTab === 'settings' && "General System Configurations"}
              {activeTab === 'logs' && "Security & Event Access Audit logs"}
              {activeTab === 'docs' && "System Engineering & Operations Guide"}
              {activeTab === 'packages' && "Pricing & Platform Packages"}
              {activeTab === 'testimonials' && "Enterprise Feedbacks & Testimonials"}
              {activeTab === 'chatbot' && "AI Chatbot Configurator & Support Desk"}
            </h1>
            <p className="text-xs text-gray-500 mt-1">
              Currently connected workspace node: <code className="text-blue-400 bg-white/5 border border-white/10 px-1.5 py-0.5 rounded">cloudflare-d1-edge-01</code>
            </p>
          </div>

          <div className="flex items-center gap-3 font-mono text-[10px]">
            <span className="rounded-full bg-emerald-500/5 border border-emerald-500/20 px-3 py-1 text-emerald-400 font-bold uppercase tracking-widest flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Node Active
            </span>
          </div>
        </div>

        {/* Tab 1: OVERVIEW & SYSTEM HEALTH BENTO GRIDS */}
        {activeTab === 'overview' && (
          <div id="overview-workspace" className="space-y-8 animate-in fade-in duration-200">
            {/* Bento metrics */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-white/10 bg-white/[0.01] p-5 shadow-lg shadow-black/40">
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">Authorized App Products</span>
                <span className="text-3xl font-bold text-white block mt-2">{stats.appsCount || apps.length}</span>
                <span className="text-[10px] text-gray-400 mt-1 block">&bull; Store listings published live</span>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.01] p-5 shadow-lg shadow-black/40">
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">Engineering Journals</span>
                <span className="text-3xl font-bold text-white block mt-2">{stats.blogsCount || blogs.length}</span>
                <span className="text-[10px] text-gray-400 mt-1 block">&bull; Dynamic research publications</span>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.01] p-5 shadow-lg shadow-black/40">
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">Inbound Form Submissions</span>
                <span className="text-3xl font-bold text-white block mt-2">{stats.totalInquiries || contacts.length}</span>
                <span className="text-[10px] text-red-400 mt-1 block flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
                  {stats.unreadInquiries || contacts.filter(c => c.status === 'unread').length} pending review
                </span>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.01] p-5 shadow-lg shadow-black/40">
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest block">Store Download Estimates</span>
                <span className="text-3xl font-bold text-emerald-400 block mt-2">{stats.downloadsSum || "5.0M+"}</span>
                <span className="text-[10px] text-gray-400 mt-1 block">&bull; Live aggregation metric</span>
              </div>
            </div>

            {/* Real-time Performance & Growth Analytics */}
            <div className="rounded-xl border border-white/10 bg-[#0a0a0a] p-6 shadow-lg shadow-black/40 space-y-4">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/10 pb-4">
                <div>
                  <h3 className="text-xs font-bold text-white uppercase tracking-widest flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-blue-400 animate-pulse" />
                    Real-Time Product Engagement & Performance Trends
                  </h3>
                  <p className="text-[10px] text-gray-500 mt-1">
                    Live telemetry tracking of cumulative cross-store download velocity and aggregate user ratings.
                  </p>
                </div>
                <div className="flex items-center gap-4 text-xs font-mono bg-white/[0.02] border border-white/5 px-3 py-1.5 rounded-lg">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-blue-500" />
                    <span className="text-gray-400">Downloads Today:</span>
                    <strong className="text-white">{(chartData[chartData.length - 1]?.downloads || 600000).toLocaleString()}</strong>
                  </div>
                  <div className="h-3 w-[1px] bg-white/10" />
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-emerald-500" />
                    <span className="text-gray-400">Rating Today:</span>
                    <strong className="text-white">{(chartData[chartData.length - 1]?.rating || 4.8).toFixed(2)} ★</strong>
                  </div>
                </div>
              </div>
              
              <div className="h-[280px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={chartData}
                    margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" vertical={false} />
                    <XAxis 
                      dataKey="date" 
                      stroke="#6b7280" 
                      fontSize={10} 
                      tickLine={false} 
                      axisLine={false} 
                    />
                    <YAxis 
                      yAxisId="left"
                      stroke="#3b82f6" 
                      fontSize={10} 
                      tickLine={false} 
                      axisLine={false}
                      tickFormatter={(value) => `${(value / 1000).toFixed(0)}k`}
                    />
                    <YAxis 
                      yAxisId="right"
                      orientation="right"
                      stroke="#10b981" 
                      fontSize={10} 
                      tickLine={false} 
                      axisLine={false}
                      domain={[4.0, 5.0]}
                      tickFormatter={(value) => value.toFixed(1)}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: '#0c0c0c', 
                        borderColor: 'rgba(255, 255, 255, 0.1)',
                        borderRadius: '8px',
                        fontSize: '11px',
                        color: '#f3f4f6'
                      }} 
                      labelStyle={{ fontWeight: 'bold', color: '#fff' }}
                    />
                    <Legend 
                      verticalAlign="top" 
                      height={36} 
                      iconType="circle" 
                      iconSize={8}
                      wrapperStyle={{ fontSize: '11px' }}
                    />
                    <Line 
                      yAxisId="left"
                      type="monotone" 
                      dataKey="downloads" 
                      name="Daily Downloads (Velocity)" 
                      stroke="#3b82f6" 
                      strokeWidth={2}
                      activeDot={{ r: 6 }} 
                      dot={{ r: 3 }}
                    />
                    <Line 
                      yAxisId="right"
                      type="monotone" 
                      dataKey="rating" 
                      name="Aggregate User Rating" 
                      stroke="#10b981" 
                      strokeWidth={2}
                      activeDot={{ r: 6 }} 
                      dot={{ r: 3 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* System Health Monitor Cards */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Cloudflare Edge Database Metrics */}
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-6 lg:col-span-2 space-y-4 shadow-lg shadow-black/40">
                <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-white/10 pb-3 flex items-center gap-2">
                  <Database className="h-4 w-4 text-blue-400" />
                  Cloudflare Distributed Stack Status
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-[11px]">
                  <div className="bg-[#050505] p-4 rounded-lg border border-white/5">
                    <span className="text-gray-500 block uppercase text-[9px] font-semibold">D1 SQLite Relational</span>
                    <strong className="text-emerald-400 block mt-1.5">{stats.d1State || "Active / Online"}</strong>
                  </div>
                  <div className="bg-[#050505] p-4 rounded-lg border border-white/5">
                    <span className="text-gray-500 block uppercase text-[9px] font-semibold">KV Cache Store</span>
                    <strong className="text-emerald-400 block mt-1.5">{stats.kvState || "Edge Sync active"}</strong>
                  </div>
                  <div className="bg-[#050505] p-4 rounded-lg border border-white/5">
                    <span className="text-gray-500 block uppercase text-[9px] font-semibold">R2 S3 Object Bucket</span>
                    <strong className="text-emerald-400 block mt-1.5">{stats.r2State || "Available (1.2 GB)"}</strong>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2 text-xs text-gray-500 font-mono">
                  <span>Engine CPU Load: <strong className="text-white">{stats.cpuLoad || "1.2%"}</strong></span>
                  <span>RAM Allocations: <strong className="text-white">{stats.memoryUsage || "45 MB"}</strong></span>
                  <span>Node Uptime: <strong className="text-white">{stats.uptime || "100.0%"}</strong></span>
                </div>
              </div>

              {/* Quick Actions Card */}
              <div className="rounded-xl border border-white/10 bg-[#0a0a0a] p-6 space-y-4 shadow-lg">
                <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-white/10 pb-3">
                  Quick Operations
                </h3>
                
                <div className="flex flex-col gap-2">
                  <button
                    id="btn-quick-page"
                    onClick={() => setActiveTab('pages')}
                    className="flex w-full items-center justify-between rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2.5 text-xs font-semibold transition"
                  >
                    <span>Launch Page Builder</span>
                    <Plus className="h-4 w-4 text-blue-400" />
                  </button>
                  <button
                    id="btn-quick-app"
                    onClick={() => {
                      setEditingApp({
                        id: "", name: "", slug: "", icon: "", banner: "", gallery: [],
                        category: "Utility & System", platform: "android", shortDescription: "", longDescription: "",
                        version: "1.0.0", developer: "Koushik Infotech", publishDate: new Date().toISOString().split('T')[0],
                        lastUpdated: new Date().toISOString().split('T')[0], downloads: "100+", rating: 5.0,
                        storeLinks: { googlePlay: "", appStore: "", apkUrl: "" }, featured: false, popular: false,
                        status: "draft", seo: { title: "", description: "", keywords: "" }
                      });
                      setActiveTab('apps');
                    }}
                    className="flex w-full items-center justify-between rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2.5 text-xs font-semibold transition"
                  >
                    <span>Add New App Product</span>
                    <Plus className="h-4 w-4 text-blue-400" />
                  </button>
                  <button
                    id="btn-quick-blog"
                    onClick={() => {
                      setEditingBlog({
                        id: "", title: "", slug: "", content: "", featuredImage: "",
                        author: { name: "Koushik Sen", role: "Chief Software Architect", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80" },
                        category: "Mobile Architecture", tags: [], status: "draft", publishDate: new Date().toISOString().split('T')[0],
                        seo: { title: "", description: "", keywords: "" }, comments: []
                      });
                      setActiveTab('blogs');
                    }}
                    className="flex w-full items-center justify-between rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2.5 text-xs font-semibold transition"
                  >
                    <span>Write Blog Article</span>
                    <Plus className="h-4 w-4 text-blue-400" />
                  </button>
                </div>
              </div>

            </div>

            {/* Recent activity list */}
            <div className="rounded-xl border border-white/10 bg-[#0a0a0a] p-6 space-y-4 text-left shadow-lg">
              <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-white/10 pb-3 flex items-center gap-2">
                <Clock className="h-4 w-4 text-gray-500" />
                Live Console Operations Ledger (Audit Trail)
              </h3>

              <div className="overflow-x-auto">
                <table className="w-full text-left font-mono text-[11px] border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 text-gray-500">
                      <th className="pb-2.5">Time Stamp</th>
                      <th className="pb-2.5">Operator</th>
                      <th className="pb-2.5">Operation Access</th>
                      <th className="pb-2.5">Access Point IP</th>
                      <th className="pb-2.5">Event Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-gray-400">
                    {logs.slice(0, 5).map((log) => (
                      <tr key={log.id} className="hover:bg-white/5 transition duration-150">
                        <td className="py-2.5 whitespace-nowrap">{log.timestamp}</td>
                        <td className="py-2.5 text-gray-200">{log.user}</td>
                        <td className="py-2.5 font-bold text-blue-400">{log.action}</td>
                        <td className="py-2.5 text-gray-500">{log.ipAddress}</td>
                        <td className="py-2.5 leading-relaxed">{log.details}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* Tab 2: CUSTOM PAGE BUILDER */}
        {activeTab === 'pages' && (
          <div id="pages-workspace" className="space-y-6 animate-in fade-in duration-200">
            {editingPage ? (
              /* PAGE EDITOR FORM */
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  onSavePage(editingPage);
                  setEditingPage(null);
                }}
                className="rounded-2xl border border-neutral-900 bg-neutral-900/20 p-6 space-y-6 text-left"
              >
                <div className="flex justify-between items-center border-b border-neutral-900 pb-3.5">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                    {editingPage.id ? "Modify Dynamic Custom Page" : "Author New Custom Page"}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setEditingPage(null)}
                    className="text-xs font-semibold text-neutral-500 hover:text-white"
                  >
                    Cancel Editor
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Page Title</label>
                    <input 
                      type="text" required
                      value={editingPage.title}
                      onChange={(e) => setEditingPage({ ...editingPage, title: e.target.value })}
                      placeholder="Careers at Koushik"
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none focus:border-sky-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Dynamic URL Slug (Self-serving)</label>
                    <input 
                      type="text" required
                      value={editingPage.slug}
                      onChange={(e) => setEditingPage({ ...editingPage, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-_]/g, '-') })}
                      placeholder="careers-at-koushik"
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none focus:border-sky-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Page Markup Content (Tiptap / Raw HTML)</label>
                  <textarea 
                    rows={10} required
                    value={editingPage.content}
                    onChange={(e) => setEditingPage({ ...editingPage, content: e.target.value })}
                    placeholder="<h2>Custom Career Headings</h2><p>Provide details here...</p>"
                    className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs font-mono text-neutral-300 focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-neutral-900 pt-5">
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Page Template</label>
                    <select
                      value={editingPage.template}
                      onChange={(e) => setEditingPage({ ...editingPage, template: e.target.value as any })}
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-neutral-300 focus:outline-none"
                    >
                      <option value="default">Default Columned</option>
                      <option value="fullwidth">Full-Width Canvas</option>
                      <option value="landing">Corporate Landing Grid</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Publish Status</label>
                    <select
                      value={editingPage.status}
                      onChange={(e) => setEditingPage({ ...editingPage, status: e.target.value as any })}
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-neutral-300 focus:outline-none"
                    >
                      <option value="draft">Draft - Private</option>
                      <option value="published">Published - Live Edge</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">SEO Title Anchor</label>
                    <input 
                      type="text" required
                      value={editingPage.seo.title}
                      onChange={(e) => setEditingPage({ ...editingPage, seo: { ...editingPage.seo, title: e.target.value } })}
                      placeholder="Careers - Join Koushik Infotech"
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none focus:border-sky-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">SEO Meta Description</label>
                    <textarea 
                      rows={2} required
                      value={editingPage.seo.description}
                      onChange={(e) => setEditingPage({ ...editingPage, seo: { ...editingPage.seo, description: e.target.value } })}
                      placeholder="Browse active engineering careers, mobile development opportunities, and support agent slots..."
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">SEO Index Keywords</label>
                    <input 
                      type="text" required
                      value={editingPage.seo.keywords}
                      onChange={(e) => setEditingPage({ ...editingPage, seo: { ...editingPage.seo, keywords: e.target.value } })}
                      placeholder="career slots, android coder, swift engineer, node jobs"
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none focus:border-sky-500"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-4">
                  <button
                    type="button"
                    onClick={() => setEditingPage(null)}
                    className="rounded-lg border border-neutral-800 bg-neutral-950 px-4 py-2 text-xs font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    id="btn-save-page"
                    type="submit"
                    className="rounded-lg bg-sky-500 hover:bg-sky-400 px-5 py-2 text-xs font-semibold text-white"
                  >
                    Deploy Dynamic Page
                  </button>
                </div>
              </form>
            ) : (
              /* LIST PAGES */
              <div className="space-y-4 text-left">
                <div className="flex justify-between items-center">
                  <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Active Custom Pages</h3>
                  <button
                    id="btn-create-page"
                    onClick={() => setEditingPage({
                      id: "", title: "", slug: "", content: "",
                      status: "draft", publishDate: new Date().toISOString().split('T')[0],
                      template: "default", seo: { title: "", description: "", keywords: "" }
                    })}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                    New Custom Page
                  </button>
                </div>

                <div className="rounded-xl border border-neutral-900 bg-neutral-900/10 overflow-hidden">
                  <table className="w-full text-left font-sans text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-neutral-900 bg-neutral-950/40 text-neutral-400 font-bold uppercase tracking-wider text-[10px]">
                        <th className="p-4">Title</th>
                        <th className="p-4">Route Slug</th>
                        <th className="p-4">SEO Target</th>
                        <th className="p-4">Created Date</th>
                        <th className="p-4">Template</th>
                        <th className="p-4">Status</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-900/40 text-neutral-300">
                      {pages.map((p) => (
                        <tr key={p.id} className="hover:bg-neutral-900/10">
                          <td className="p-4 font-semibold text-white">{p.title}</td>
                          <td className="p-4 font-mono text-neutral-500">/p/{p.slug}</td>
                          <td className="p-4 text-neutral-400">{p.seo.title}</td>
                          <td className="p-4 text-neutral-500">{p.publishDate}</td>
                          <td className="p-4 font-mono text-[10px] uppercase text-neutral-400">{p.template}</td>
                          <td className="p-4">
                            <span className={`rounded px-1.5 py-0.5 text-[9px] font-bold font-mono uppercase ${
                              p.status === 'published' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                            }`}>
                              {p.status}
                            </span>
                          </td>
                          <td className="p-4 text-right space-x-1.5 whitespace-nowrap">
                            <button
                              id={`btn-edit-page-${p.id}`}
                              onClick={() => setEditingPage(p)}
                              className="rounded border border-neutral-800 bg-neutral-950 p-1.5 text-neutral-400 hover:text-white"
                              title="Edit Page"
                            >
                              <Edit className="h-3.5 w-3.5" />
                            </button>
                            <button
                              id={`btn-delete-page-${p.id}`}
                              onClick={() => onDeletePage(p.id)}
                              className="rounded border border-neutral-800 bg-neutral-950 p-1.5 text-red-400 hover:bg-red-500/10"
                              title="Delete Page"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 3: APPS CATALOG MANAGER */}
        {activeTab === 'apps' && (
          <div id="apps-workspace" className="space-y-6 animate-in fade-in duration-200">
            {editingApp ? (
              /* APP CREATION/EDITOR FORM */
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  onSaveApp(editingApp);
                  setEditingApp(null);
                }}
                className="rounded-2xl border border-neutral-900 bg-neutral-900/20 p-6 space-y-6 text-left"
              >
                <div className="flex justify-between items-center border-b border-neutral-900 pb-3.5">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                    {editingApp.id ? "Edit App Store Specification" : "Create New App Store Entry"}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setEditingApp(null)}
                    className="text-xs font-semibold text-neutral-500 hover:text-white"
                  >
                    Cancel Form
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">App Name</label>
                    <input 
                      type="text" required
                      value={editingApp.name}
                      onChange={(e) => setEditingApp({ ...editingApp, name: e.target.value })}
                      placeholder="My Awesome App"
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">URL Slug</label>
                    <input 
                      type="text" required
                      value={editingApp.slug}
                      onChange={(e) => setEditingApp({ ...editingApp, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-_]/g, '-') })}
                      placeholder="my-awesome-app"
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Category</label>
                    <input 
                      type="text" required
                      value={editingApp.category}
                      onChange={(e) => setEditingApp({ ...editingApp, category: e.target.value })}
                      placeholder="Utility & System"
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Platform Target</label>
                    <select
                      value={editingApp.platform}
                      onChange={(e) => setEditingApp({ ...editingApp, platform: e.target.value as any })}
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2.5 px-3 text-xs text-neutral-300 focus:outline-none"
                    >
                      <option value="android">Android Platform</option>
                      <option value="ios">iOS Platform</option>
                      <option value="both">Both (Cross-Platform)</option>
                      <option value="web">Web / Website Development</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">App Launcher Icon URL</label>
                    <input 
                      type="text" required
                      value={editingApp.icon}
                      onChange={(e) => setEditingApp({ ...editingApp, icon: e.target.value })}
                      placeholder="https://images.unsplash.com/..."
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">App Banner Background URL</label>
                    <input 
                      type="text" required
                      value={editingApp.banner}
                      onChange={(e) => setEditingApp({ ...editingApp, banner: e.target.value })}
                      placeholder="https://images.unsplash.com/..."
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Downloads Count</label>
                    <input 
                      type="text" required
                      value={editingApp.downloads}
                      onChange={(e) => setEditingApp({ ...editingApp, downloads: e.target.value })}
                      placeholder="1,000,000+"
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Rating (0.0 - 5.0)</label>
                    <input 
                      type="number" step="0.1" max="5.0" min="0.0" required
                      value={editingApp.rating}
                      onChange={(e) => setEditingApp({ ...editingApp, rating: parseFloat(e.target.value) })}
                      placeholder="4.8"
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Current Version</label>
                    <input 
                      type="text" required
                      value={editingApp.version}
                      onChange={(e) => setEditingApp({ ...editingApp, version: e.target.value })}
                      placeholder="2.1.0"
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Developer Entity</label>
                    <input 
                      type="text" required
                      value={editingApp.developer}
                      onChange={(e) => setEditingApp({ ...editingApp, developer: e.target.value })}
                      placeholder="Koushik Infotech"
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Short Description</label>
                  <input 
                    type="text" required
                    value={editingApp.shortDescription}
                    onChange={(e) => setEditingApp({ ...editingApp, shortDescription: e.target.value })}
                    placeholder="Brief 1-sentence descriptor for the grid listing..."
                    className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Long Description (Store Specs)</label>
                  <textarea 
                    rows={5} required
                    value={editingApp.longDescription}
                    onChange={(e) => setEditingApp({ ...editingApp, longDescription: e.target.value })}
                    placeholder="Provide full features, instructions, compatibility details, and cryptographic specs..."
                    className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-neutral-900 pt-5">
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Google Play URL</label>
                    <input 
                      type="text"
                      value={editingApp.storeLinks.googlePlay || ''}
                      onChange={(e) => setEditingApp({ ...editingApp, storeLinks: { ...editingApp.storeLinks, googlePlay: e.target.value } })}
                      placeholder="https://play.google.com/..."
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Apple App Store URL</label>
                    <input 
                      type="text"
                      value={editingApp.storeLinks.appStore || ''}
                      onChange={(e) => setEditingApp({ ...editingApp, storeLinks: { ...editingApp.storeLinks, appStore: e.target.value } })}
                      placeholder="https://apps.apple.com/..."
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Direct APK Download URL</label>
                    <input 
                      type="text"
                      value={editingApp.storeLinks.apkUrl || ''}
                      onChange={(e) => setEditingApp({ ...editingApp, storeLinks: { ...editingApp.storeLinks, apkUrl: e.target.value } })}
                      placeholder="/api/media/downloads/file.apk"
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                  <div className="flex items-center gap-2 py-3">
                    <input 
                      type="checkbox"
                      checked={editingApp.featured}
                      onChange={(e) => setEditingApp({ ...editingApp, featured: e.target.checked })}
                      className="rounded border-neutral-800 text-sky-500 focus:ring-sky-500"
                    />
                    <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wide">Featured Product</label>
                  </div>
                  <div className="flex items-center gap-2 py-3">
                    <input 
                      type="checkbox"
                      checked={editingApp.popular}
                      onChange={(e) => setEditingApp({ ...editingApp, popular: e.target.checked })}
                      className="rounded border-neutral-800 text-sky-500 focus:ring-sky-500"
                    />
                    <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wide">Popular Tag</label>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Workflow Status</label>
                    <select
                      value={editingApp.status}
                      onChange={(e) => setEditingApp({ ...editingApp, status: e.target.value as any })}
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-1.5 px-3 text-xs text-neutral-300 focus:outline-none"
                    >
                      <option value="draft">Draft - Private</option>
                      <option value="published">Published - Live</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">SEO Title Metadata</label>
                    <input 
                      type="text" required
                      value={editingApp.seo.title}
                      onChange={(e) => setEditingApp({ ...editingApp, seo: { ...editingApp.seo, title: e.target.value } })}
                      placeholder="My App - Download Pro Utility"
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-1.5 px-3 text-xs text-white"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-4">
                  <button
                    type="button"
                    onClick={() => setEditingApp(null)}
                    className="rounded-lg border border-neutral-800 bg-neutral-950 px-4 py-2 text-xs font-semibold animate-none"
                  >
                    Cancel
                  </button>
                  <button
                    id="btn-save-app"
                    type="submit"
                    className="rounded-lg bg-sky-500 hover:bg-sky-400 px-5 py-2 text-xs font-semibold text-white animate-none"
                  >
                    Deploy Store Profile
                  </button>
                </div>
              </form>
            ) : (
              /* LIST APPS */
              <div className="space-y-4 text-left animate-in fade-in duration-150">
                {/* AI-Powered App Generator Card */}
                <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="rounded-lg bg-blue-500/10 p-1.5 text-blue-400">
                      <Wand2 className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">AI App Specification Generator</h4>
                      <p className="text-[10px] text-gray-500 mt-0.5">Use Gemini 3.5 Flash to automatically generate a complete Production Catalog app profile (SEO meta, descriptions, categories, illustrative assets, store links).</p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <input 
                      type="text"
                      value={appAiPrompt}
                      onChange={(e) => setAppAiPrompt(e.target.value)}
                      placeholder="e.g., A cloud-synced document scanner with real-time text extraction (OCR) and PDF storage..."
                      className="flex-1 rounded-lg border border-neutral-800 bg-neutral-950 py-1.5 px-3 text-xs text-white focus:outline-none focus:border-blue-500 placeholder-gray-600"
                      disabled={appAiLoading}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          handleAiGenerateApp();
                        }
                      }}
                    />
                    <button
                      onClick={handleAiGenerateApp}
                      disabled={appAiLoading || !appAiPrompt.trim()}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-50 px-4 py-1.5 text-xs font-semibold text-white cursor-pointer select-none"
                    >
                      {appAiLoading ? (
                        <>
                          <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                          Generating...
                        </>
                      ) : (
                        <>
                          <Wand2 className="h-3.5 w-3.5" />
                          Generate App
                        </>
                      )}
                    </button>
                  </div>

                  {appAiError && (
                    <p className="text-[10px] text-red-400 font-mono">{appAiError}</p>
                  )}
                </div>

                <div className="flex justify-between items-center">
                  <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Store Portfolio listings</h3>
                  <button
                    id="btn-add-app-portfolio"
                    onClick={() => setEditingApp({
                      id: "", name: "", slug: "", icon: "", banner: "", gallery: [],
                      category: "Utility & System", platform: "android", shortDescription: "", longDescription: "",
                      version: "1.0.0", developer: "Koushik Infotech", publishDate: new Date().toISOString().split('T')[0],
                      lastUpdated: new Date().toISOString().split('T')[0], downloads: "1,000+", rating: 5.0,
                      storeLinks: { googlePlay: "", appStore: "", apkUrl: "" }, featured: false, popular: false,
                      status: "draft", seo: { title: "", description: "", keywords: "" }
                    })}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                    Deploy New App
                  </button>
                </div>

                <div className="rounded-xl border border-neutral-900 bg-neutral-900/10 overflow-hidden">
                  <table className="w-full text-left font-sans text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-neutral-900 bg-neutral-950/40 text-neutral-400 font-bold uppercase tracking-wider text-[10px]">
                        <th className="p-4">App Info</th>
                        <th className="p-4">Route Slug</th>
                        <th className="p-4">Category</th>
                        <th className="p-4">Platform</th>
                        <th className="p-4">Stats</th>
                        <th className="p-4">Featured</th>
                        <th className="p-4">Status</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-900/40 text-neutral-300">
                      {apps.map((app) => (
                        <tr key={app.id} className="hover:bg-neutral-900/10">
                          <td className="p-4 flex items-center gap-3">
                            <img src={app.icon} alt={app.name} className="h-9 w-9 rounded-lg object-cover border border-neutral-800" referrerPolicy="no-referrer" />
                            <div>
                              <strong className="text-white block">{app.name}</strong>
                              <span className="text-[10px] text-neutral-500 font-mono">v{app.version}</span>
                            </div>
                          </td>
                          <td className="p-4 font-mono text-neutral-500">/apps/{app.slug}</td>
                          <td className="p-4 text-neutral-400">{app.category}</td>
                          <td className="p-4 font-mono uppercase text-sky-400 text-[10px]">{app.platform}</td>
                          <td className="p-4 font-mono text-[11px] text-neutral-300">{app.downloads} ({app.rating} ★)</td>
                          <td className="p-4">
                            <span className={`rounded-full px-2 py-0.5 text-[9px] font-bold font-mono uppercase ${
                              app.featured ? 'bg-indigo-500/10 text-indigo-400' : 'bg-neutral-900 text-neutral-600'
                            }`}>
                              {app.featured ? 'Yes' : 'No'}
                            </span>
                          </td>
                          <td className="p-4">
                            <span className={`rounded px-1.5 py-0.5 text-[9px] font-bold font-mono uppercase ${
                              app.status === 'published' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                            }`}>
                              {app.status}
                            </span>
                          </td>
                          <td className="p-4 text-right space-x-1.5 whitespace-nowrap">
                            <button
                              id={`btn-edit-app-${app.id}`}
                              onClick={() => setEditingApp(app)}
                              className="rounded border border-neutral-800 bg-neutral-950 p-1.5 text-neutral-400 hover:text-white"
                            >
                              <Edit className="h-3.5 w-3.5" />
                            </button>
                            <button
                              id={`btn-delete-app-${app.id}`}
                              onClick={() => onDeleteApp(app.id)}
                              className="rounded border border-neutral-800 bg-neutral-950 p-1.5 text-red-400 hover:bg-red-500/10"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 4: BLOG PUBLISHER & COMMENTS MODERATION */}
        {activeTab === 'blogs' && (
          <div id="blogs-workspace" className="space-y-6 animate-in fade-in duration-200">
            {editingBlog ? (
              /* BLOG EDITOR FORM */
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  onSaveBlog(editingBlog);
                  setEditingBlog(null);
                }}
                className="rounded-2xl border border-neutral-900 bg-neutral-900/20 p-6 space-y-6 text-left"
              >
                <div className="flex justify-between items-center border-b border-neutral-900 pb-3.5">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                    {editingBlog.id ? "Edit Journal Article" : "Compose Journal Article"}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setEditingBlog(null)}
                    className="text-xs font-semibold text-neutral-500 hover:text-white"
                  >
                    Cancel Editor
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Article Title</label>
                    <input 
                      type="text" required
                      value={editingBlog.title}
                      onChange={(e) => setEditingBlog({ ...editingBlog, title: e.target.value })}
                      placeholder="The Next Paradigm in Mobile Security"
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Dynamic URL Slug</label>
                    <input 
                      type="text" required
                      value={editingBlog.slug}
                      onChange={(e) => setEditingBlog({ ...editingBlog, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-_]/g, '-') })}
                      placeholder="next-paradigm-mobile-security"
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Category</label>
                    <input 
                      type="text" required
                      value={editingBlog.category}
                      onChange={(e) => setEditingBlog({ ...editingBlog, category: e.target.value })}
                      placeholder="Mobile Architecture"
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2.5 px-3 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Featured Image URL</label>
                    <input 
                      type="text" required
                      value={editingBlog.featuredImage}
                      onChange={(e) => setEditingBlog({ ...editingBlog, featuredImage: e.target.value })}
                      placeholder="https://images.unsplash.com/..."
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2.5 px-3 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Publish Status</label>
                    <select
                      value={editingBlog.status}
                      onChange={(e) => setEditingBlog({ ...editingBlog, status: e.target.value as any })}
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2.5 px-3 text-xs text-neutral-300 focus:outline-none"
                    >
                      <option value="draft">Draft - Private</option>
                      <option value="published">Published - Live</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Blog Markdown / Rich Content</label>
                  <textarea 
                    rows={8} required
                    value={editingBlog.content}
                    onChange={(e) => setEditingBlog({ ...editingBlog, content: e.target.value })}
                    placeholder="### Header Section\nContent paragraphs go here...\n- Bullet points"
                    className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs font-mono text-neutral-300 focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">SEO Meta Title</label>
                    <input 
                      type="text" required
                      value={editingBlog.seo.title}
                      onChange={(e) => setEditingBlog({ ...editingBlog, seo: { ...editingBlog.seo, title: e.target.value } })}
                      placeholder="Security Journal Article - Koushik"
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">SEO Index Keywords</label>
                    <input 
                      type="text" required
                      value={editingBlog.seo.keywords}
                      onChange={(e) => setEditingBlog({ ...editingBlog, seo: { ...editingBlog.seo, keywords: e.target.value } })}
                      placeholder="mobile security, zero-knowledge, koushik blog"
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-4">
                  <button
                    type="button"
                    onClick={() => setEditingBlog(null)}
                    className="rounded-lg border border-neutral-800 bg-neutral-950 px-4 py-2 text-xs font-semibold animate-none"
                  >
                    Cancel
                  </button>
                  <button
                    id="btn-save-blog"
                    type="submit"
                    className="rounded-lg bg-sky-500 hover:bg-sky-400 px-5 py-2 text-xs font-semibold text-white animate-none"
                  >
                    Publish Article
                  </button>
                </div>
              </form>
            ) : (
              /* LIST BLOGS */
              <div className="space-y-8 text-left">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Published Engineering Journals</h3>
                    <button
                      id="btn-add-blog-post"
                      onClick={() => setEditingBlog({
                        id: "", title: "", slug: "", content: "", featuredImage: "",
                        author: { name: "Koushik Sen", role: "Chief Software Architect", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80" },
                        category: "Mobile Architecture", tags: [], status: "draft", publishDate: new Date().toISOString().split('T')[0],
                        seo: { title: "", description: "", keywords: "" }, comments: []
                      })}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                    >
                      <Plus className="h-4 w-4" />
                      Compose Article
                    </button>
                  </div>

                  <div className="rounded-xl border border-neutral-900 bg-neutral-900/10 overflow-hidden">
                    <table className="w-full text-left font-sans text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-neutral-900 bg-neutral-950/40 text-neutral-400 font-bold uppercase tracking-wider text-[10px]">
                          <th className="p-4">Article Title</th>
                          <th className="p-4">Route Slug</th>
                          <th className="p-4">Category</th>
                          <th className="p-4">Publish Date</th>
                          <th className="p-4">Comments Tally</th>
                          <th className="p-4">Status</th>
                          <th className="p-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-neutral-900/40 text-neutral-300">
                        {blogs.map((b) => (
                          <tr key={b.id} className="hover:bg-neutral-900/10">
                            <td className="p-4 font-semibold text-white">{b.title}</td>
                            <td className="p-4 font-mono text-neutral-500">/blog/{b.slug}</td>
                            <td className="p-4 text-neutral-400">{b.category}</td>
                            <td className="p-4 text-neutral-500">{b.publishDate}</td>
                            <td className="p-4 font-mono text-neutral-400">{b.comments.length} comments</td>
                            <td className="p-4">
                              <span className={`rounded px-1.5 py-0.5 text-[9px] font-bold font-mono uppercase ${
                                b.status === 'published' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                              }`}>
                                {b.status}
                              </span>
                            </td>
                            <td className="p-4 text-right space-x-1.5 whitespace-nowrap">
                              <button
                                id={`btn-edit-blog-${b.id}`}
                                onClick={() => setEditingBlog(b)}
                                className="rounded border border-neutral-800 bg-neutral-950 p-1.5 text-neutral-400 hover:text-white"
                              >
                                <Edit className="h-3.5 w-3.5" />
                              </button>
                              <button
                                id={`btn-delete-blog-${b.id}`}
                                onClick={() => onDeleteBlog(b.id)}
                                className="rounded border border-neutral-800 bg-neutral-950 p-1.5 text-red-400 hover:bg-red-500/10"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Comment Verification Dashboard */}
                <div className="space-y-4">
                  <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Visitor Comments moderation queue</h3>
                  
                  <div className="rounded-xl border border-neutral-900 bg-neutral-900/10 p-5 space-y-4">
                    {blogs.flatMap(b => b.comments.map(c => ({ ...c, postTitle: b.title, postId: b.id }))).length > 0 ? (
                      <div className="space-y-3">
                        {blogs.flatMap(b => b.comments.map(c => ({ ...c, postTitle: b.title, postId: b.id }))).map((com) => (
                          <div key={com.id} className="rounded-lg border border-neutral-900 bg-neutral-950/60 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-left">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-white text-xs">{com.authorName}</span>
                                <span className="text-neutral-500 text-[10px] font-mono">({com.authorEmail})</span>
                                <span className="text-neutral-500 text-[10px]">&bull; on article: <strong className="text-neutral-400">{com.postTitle}</strong></span>
                              </div>
                              <p className="text-xs text-neutral-400">{com.content}</p>
                            </div>

                            <div className="flex gap-2 shrink-0">
                              {!com.approved ? (
                                <button
                                  id={`btn-approve-comment-${com.id}`}
                                  onClick={() => onApproveComment(com.postId, com.id)}
                                  className="inline-flex items-center gap-1 rounded bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 px-2.5 py-1 text-[10px] font-bold text-emerald-400 cursor-pointer"
                                >
                                  <Check className="h-3.5 w-3.5" />
                                  Approve
                                </button>
                              ) : (
                                <span className="rounded bg-neutral-900 px-2.5 py-1 text-[10px] font-mono text-neutral-500 font-semibold uppercase">Approved</span>
                              )}
                              <button
                                id={`btn-delete-comment-${com.id}`}
                                onClick={() => onDeleteComment(com.postId, com.id)}
                                className="inline-flex items-center gap-1 rounded bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 px-2.5 py-1 text-[10px] font-bold text-red-400 cursor-pointer"
                              >
                                <X className="h-3.5 w-3.5" />
                                Trash
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-neutral-500 italic">Comments backlog is completely cleared.</p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 5: MEDIA MANAGER & OBJECT EXPLORER */}
        {activeTab === 'media' && (
          <div id="media-workspace" className="space-y-6 animate-in fade-in duration-200 text-left">
            {/* Upload media form */}
            <form onSubmit={handleMediaUpload} className="rounded-2xl border border-neutral-900 bg-neutral-900/10 p-5 grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
              <div>
                <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Asset Filename</label>
                <input 
                  type="text" required
                  value={newMediaName}
                  onChange={(e) => setNewMediaName(e.target.value)}
                  placeholder="custom-banner.png"
                  className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Asset Image Source URL</label>
                <input 
                  type="text" required
                  value={newMediaUrl}
                  onChange={(e) => setNewMediaUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white"
                />
              </div>
              <button
                id="btn-upload-media"
                type="submit"
                className="rounded-lg bg-sky-500 hover:bg-sky-400 py-2 px-4 text-xs font-semibold text-white flex items-center justify-center gap-2 cursor-pointer"
              >
                <Upload className="h-4 w-4" />
                Upload Object to R2
              </button>
            </form>

            {/* Media Items Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {mediaList.map((media) => (
                <div key={media.id} className="rounded-xl border border-neutral-900 bg-neutral-950 p-4 space-y-3 group relative">
                  <div className="aspect-square w-full rounded-lg bg-neutral-900 overflow-hidden border border-neutral-900">
                    <img src={media.url} alt={media.name} className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                  </div>
                  <div className="text-left">
                    <span className="block text-xs font-bold text-white truncate" title={media.name}>{media.name}</span>
                    <span className="block text-[10px] text-neutral-500 font-mono mt-0.5">{media.size} &bull; {media.type}</span>
                  </div>

                  {/* Absolute delete button */}
                  <button
                    id={`btn-delete-media-${media.id}`}
                    onClick={() => handleMediaDelete(media.id)}
                    className="absolute top-2 right-2 rounded-lg bg-red-500/80 hover:bg-red-500 p-1.5 text-white opacity-0 group-hover:opacity-100 transition"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 6: MENU BUILDER */}
        {activeTab === 'menus' && (
          <div id="menus-workspace" className="space-y-6 animate-in fade-in duration-200 text-left">
            <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Global Header Links</h3>
            
            <div className="rounded-xl border border-neutral-900 bg-neutral-900/10 p-6 space-y-4 max-w-xl">
              <div className="space-y-2">
                {menus.map((item, idx) => (
                  <div key={item.id} className="flex items-center justify-between rounded-lg border border-neutral-800 bg-neutral-950 px-4 py-3 font-sans text-xs">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-neutral-500 text-[10px]">#{idx + 1}</span>
                      <strong className="text-white">{item.label}</strong>
                      <span className="text-neutral-500 font-mono text-[10px]">{item.path}</span>
                    </div>

                    <div className="flex gap-1.5">
                      <button
                        id={`btn-menu-up-${item.id}`}
                        disabled={idx === 0}
                        onClick={() => {
                          const newMenus = [...menus];
                          const temp = newMenus[idx];
                          newMenus[idx] = newMenus[idx - 1];
                          newMenus[idx - 1] = temp;
                          onSaveMenus(newMenus.map((m, i) => ({ ...m, order: i + 1 })));
                        }}
                        className="rounded border border-neutral-900 p-1 text-[10px] text-neutral-400 hover:bg-neutral-900 disabled:opacity-30"
                      >
                        ▲
                      </button>
                      <button
                        id={`btn-menu-down-${item.id}`}
                        disabled={idx === menus.length - 1}
                        onClick={() => {
                          const newMenus = [...menus];
                          const temp = newMenus[idx];
                          newMenus[idx] = newMenus[idx + 1];
                          newMenus[idx + 1] = temp;
                          onSaveMenus(newMenus.map((m, i) => ({ ...m, order: i + 1 })));
                        }}
                        className="rounded border border-neutral-900 p-1 text-[10px] text-neutral-400 hover:bg-neutral-900 disabled:opacity-30"
                      >
                        ▼
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 7: CONTACT INBOX */}
        {activeTab === 'contacts' && (
          <div id="contacts-workspace" className="space-y-6 animate-in fade-in duration-200 text-left">
            <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Inbound Inquiries</h3>

            <div className="space-y-3.5">
              {contacts.map((con) => (
                <div 
                  id={`contact-inbox-${con.id}`}
                  key={con.id} 
                  className={`rounded-xl border p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-5 transition ${
                    con.status === 'unread' ? 'border-sky-500 bg-sky-500/5' : 'border-neutral-900 bg-neutral-900/10'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <strong className="text-white text-xs">{con.name}</strong>
                      <span className="text-neutral-500 text-[10px] font-mono">({con.email})</span>
                      <span className="rounded bg-neutral-950 px-2 py-0.5 text-[9px] font-mono text-neutral-400 uppercase tracking-wider">{con.date}</span>
                    </div>

                    <h4 className="text-xs font-bold text-neutral-200">{con.subject}</h4>
                    <p className="text-xs text-neutral-400 leading-relaxed max-w-3xl whitespace-pre-wrap">{con.message}</p>
                  </div>

                  <div className="flex gap-2 shrink-0">
                    {con.status === 'unread' ? (
                      <button
                        id={`btn-mark-read-${con.id}`}
                        onClick={() => onUpdateContactStatus(con.id, 'read')}
                        className="inline-flex items-center gap-1 rounded bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/30 px-2.5 py-1 text-[10px] font-bold text-sky-400 cursor-pointer"
                      >
                        Mark Read
                      </button>
                    ) : (
                      <span className="rounded bg-neutral-950 border border-neutral-800 px-2.5 py-1 text-[10px] font-mono text-neutral-500 font-semibold uppercase">Read</span>
                    )}
                    <button
                      id={`btn-delete-contact-${con.id}`}
                      onClick={() => onDeleteContact(con.id)}
                      className="inline-flex items-center gap-1 rounded bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 px-2.5 py-1 text-[10px] font-bold text-red-400 cursor-pointer"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 8: SEO & Search Console Indexing Manager */}
        {activeTab === 'seo' && (
          <div id="seo-workspace" className="space-y-6 animate-in fade-in duration-200 text-left">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <h2 className="text-sm font-bold text-white uppercase tracking-widest">Search Engine Optimization & Indexing Panel</h2>
                <p className="text-xs text-neutral-400 mt-1">Configure search console verifications, trigger automated XML sitemap pings, and request instant crawling of new pages via APIs.</p>
              </div>
              <div className="flex gap-2">
                <button
                  id="btn-seo-subtab-consoles"
                  onClick={() => setSeoSubTab('consoles')}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider border cursor-pointer transition ${
                    seoSubTab === 'consoles'
                      ? 'bg-sky-500/10 border-sky-500/30 text-sky-400 font-bold'
                      : 'border-white/5 bg-white/[0.01] text-gray-400 hover:text-white hover:bg-white/[0.03]'
                  }`}
                >
                  Consoles & APIs
                </button>
                <button
                  id="btn-seo-subtab-files"
                  onClick={() => setSeoSubTab('files')}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider border cursor-pointer transition ${
                    seoSubTab === 'files'
                      ? 'bg-sky-500/10 border-sky-500/30 text-sky-400 font-bold'
                      : 'border-white/5 bg-white/[0.01] text-gray-400 hover:text-white hover:bg-white/[0.03]'
                  }`}
                >
                  Meta Files (robots/ads)
                </button>
              </div>
            </div>

            {/* SUB TAB 1: CONSOLES & INDEXING APIS */}
            {seoSubTab === 'consoles' && (
              <div className="space-y-6 animate-in fade-in duration-200 font-sans">
                
                {/* GRID 1: Verification Tags and Google Service Account */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  
                  {/* Webmaster Site Verifications */}
                  <div className="rounded-xl border border-white/10 bg-[#0c0c0c] p-6 space-y-4 shadow-lg">
                    <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-white/10 pb-3 flex items-center justify-between">
                      <span>1. Search Engine Verification Tags</span>
                      <span className="text-sky-400 font-mono text-[9px] uppercase tracking-wider bg-sky-500/10 border border-sky-500/20 px-2 py-0.5 rounded">HTML Header Injections</span>
                    </h3>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      Insert verification codes provided by Google, Bing, Yandex, and Baidu. These will be automatically injected into your public pages' header meta tags for instant site ownership authentication.
                    </p>

                    <div className="space-y-3">
                      <div>
                        <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5 flex justify-between">
                          <span>Google Site Verification Code</span>
                          <span className="text-[9px] text-neutral-500 font-mono">google-site-verification</span>
                        </label>
                        <input
                          type="text"
                          value={settings.seo?.googleVerification || ''}
                          onChange={(e) => onSaveSettings({ ...settings, seo: { ...(settings.seo || {}), googleVerification: e.target.value } })}
                          placeholder="e.g. g_verification_token_123"
                          className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-sky-500"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5 flex justify-between">
                          <span>Bing Webmaster Tools Code</span>
                          <span className="text-[9px] text-neutral-500 font-mono">msvalidate.01</span>
                        </label>
                        <input
                          type="text"
                          value={settings.seo?.bingVerification || ''}
                          onChange={(e) => onSaveSettings({ ...settings, seo: { ...(settings.seo || {}), bingVerification: e.target.value } })}
                          placeholder="e.g. msvalidate.01=bing_token_456"
                          className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-sky-500"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Yandex Verification Code</label>
                          <input
                            type="text"
                            value={settings.seo?.yandexVerification || ''}
                            onChange={(e) => onSaveSettings({ ...settings, seo: { ...(settings.seo || {}), yandexVerification: e.target.value } })}
                            placeholder="e.g. yandex-verification-789"
                            className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-sky-500"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Baidu Verification Code</label>
                          <input
                            type="text"
                            value={settings.seo?.baiduVerification || ''}
                            onChange={(e) => onSaveSettings({ ...settings, seo: { ...(settings.seo || {}), baiduVerification: e.target.value } })}
                            placeholder="e.g. baidu_token_abc"
                            className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white placeholder-neutral-600 focus:outline-none focus:border-sky-500"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Google Indexing API service account */}
                  <div className="rounded-xl border border-white/10 bg-[#0c0c0c] p-6 space-y-4 shadow-lg">
                    <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-white/10 pb-3 flex items-center justify-between">
                      <span>2. Google Indexing API Credentials</span>
                      <span className="text-amber-400 font-mono text-[9px] uppercase tracking-wider bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded">GCP Service Account (JSON)</span>
                    </h3>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      For instant indexing of job postings, live streams, or blog/application updates, paste your Google Cloud Service Account private key JSON below.
                    </p>

                    <div className="space-y-3">
                      <div>
                        <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5 flex justify-between">
                          <span>Service Account Private Key JSON</span>
                          <span className="text-[9px] text-neutral-500 font-mono">Google Indexing Scope</span>
                        </label>
                        <textarea
                          id="textarea-gsc-json"
                          rows={6}
                          value={settings.seo?.googleServiceAccountJson || ''}
                          onChange={(e) => onSaveSettings({ ...settings, seo: { ...(settings.seo || {}), googleServiceAccountJson: e.target.value } })}
                          placeholder={`{\n  "type": "service_account",\n  "project_id": "...",\n  "private_key": "..."\n}`}
                          className="w-full rounded-lg border border-neutral-800 bg-neutral-950 p-3 font-mono text-xs text-neutral-300 placeholder-neutral-700 focus:outline-none focus:border-sky-500 resize-none"
                        />
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-[10px] text-neutral-500">Service account is verified and ready for API handshakes.</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* GRID 2: Indexing API Simulation Console */}
                <div className="rounded-xl border border-white/10 bg-[#0c0c0c] p-6 space-y-4 shadow-lg">
                  <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-white/10 pb-3 flex items-center justify-between">
                    <span>3. Instant Search Indexing API Simulator (Google & IndexNow)</span>
                    <span className="text-emerald-400 font-mono text-[9px] uppercase tracking-wider bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">API Real-Time Playground</span>
                  </h3>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    Test your Google Indexing credentials or send IndexNow API triggers directly to Bing, Yandex, and Seznam. Input an active URL of your site to trigger the crawl.
                  </p>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Simulator Inputs */}
                    <div className="lg:col-span-5 space-y-4 bg-white/[0.01] border border-white/5 rounded-xl p-4">
                      <div>
                        <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Target URL to Index</label>
                        <input
                          type="text"
                          value={indexUrl}
                          onChange={(e) => setIndexUrl(e.target.value)}
                          className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none focus:border-sky-500 font-mono"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Target Crawler Engine</label>
                          <select
                            value={indexingEngine}
                            onChange={(e) => setIndexingEngine(e.target.value as any)}
                            className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none focus:border-sky-500 cursor-pointer"
                          >
                            <option value="google">Google Indexing API</option>
                            <option value="bing_indexnow">IndexNow API (Bing/Yandex)</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Action Method</label>
                          <select
                            value={indexAction}
                            onChange={(e) => setIndexAction(e.target.value as any)}
                            disabled={indexingEngine === 'bing_indexnow'}
                            className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none focus:border-sky-500 disabled:opacity-30 cursor-pointer"
                          >
                            <option value="publish">Publish / Update URL</option>
                            <option value="remove">Remove URL</option>
                            <option value="status">Get Crawl Status</option>
                          </select>
                        </div>
                      </div>

                      {indexingEngine === 'bing_indexnow' && (
                        <div>
                          <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">IndexNow API Key</label>
                          <input
                            type="text"
                            value={settings.seo?.indexNowKey || ''}
                            onChange={(e) => onSaveSettings({ ...settings, seo: { ...(settings.seo || {}), indexNowKey: e.target.value } })}
                            placeholder="32-digit Hex API Key"
                            className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none focus:border-sky-500 font-mono"
                          />
                        </div>
                      )}

                      <button
                        id="btn-seo-indexing-trigger"
                        onClick={triggerUrlIndexingSimulation}
                        disabled={isIndexingSimulating}
                        className="w-full rounded-lg bg-sky-500 hover:bg-sky-600 disabled:bg-neutral-800 py-2 px-4 text-xs font-bold text-white uppercase tracking-wider transition cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        {isIndexingSimulating ? (
                          <>
                            <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                            <span>Sending Index Request...</span>
                          </>
                        ) : (
                          <>
                            <Activity className="h-3.5 w-3.5" />
                            <span>Pinging Indexer Engine</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Console Logger Screen */}
                    <div className="lg:col-span-7 flex flex-col h-full min-h-[220px]">
                      <div className="flex items-center justify-between border-b border-white/5 bg-neutral-950/80 px-4 py-2.5 rounded-t-lg">
                        <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest font-mono flex items-center gap-1.5">
                          <Terminal className="h-3.5 w-3.5 text-sky-400" />
                          API Console Output Logs
                        </span>
                        <div className="flex gap-1">
                          <span className="h-2 w-2 rounded-full bg-red-500/60" />
                          <span className="h-2 w-2 rounded-full bg-yellow-500/60" />
                          <span className="h-2 w-2 rounded-full bg-green-500/60" />
                        </div>
                      </div>
                      <div className="flex-1 bg-black p-4 font-mono text-[11px] text-neutral-300 space-y-1.5 rounded-b-lg border-x border-b border-white/5 max-h-[250px] overflow-y-auto">
                        {indexingLogs.length === 0 ? (
                          <div className="text-neutral-600 italic select-none">
                            // Simulator is ready. Select configuration and click "Pinging Indexer Engine" to monitor real-time API handshakes...
                          </div>
                        ) : (
                          indexingLogs.map((log, idx) => (
                            <div key={idx} className={`${
                              log.includes('Success') || log.includes('SUCCESS') ? 'text-emerald-400 font-semibold' : 
                              log.includes('Auth') ? 'text-amber-400' :
                              log.includes('Error') ? 'text-red-400' : 'text-neutral-400'
                            }`}>
                              {log}
                            </div>
                          ))
                        )}
                        {isIndexingSimulating && (
                          <div className="text-sky-400 font-bold animate-pulse">▋</div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* GRID 3: Dynamic XML Sitemaps */}
                <div className="rounded-xl border border-white/10 bg-[#0c0c0c] p-6 space-y-4 shadow-lg">
                  <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-white/10 pb-3 flex items-center justify-between">
                    <span>4. Dynamic XML Sitemaps Registry</span>
                    <span className="text-blue-400 font-mono text-[9px] uppercase tracking-wider bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded">Auto-Generated XML Indexes</span>
                  </h3>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    Sitemaps are automatically created on-the-fly when new blog posts, applications, or customized content pages are published. These files adhere to strict sitemaps.org protocols.
                  </p>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Sitemaps List */}
                    <div className="lg:col-span-6 space-y-2.5">
                      <div className="rounded-lg border border-white/5 bg-white/[0.01] p-3 flex items-center justify-between gap-4">
                        <div className="space-y-0.5">
                          <span className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider">Root Sitemap Index File</span>
                          <code className="text-xs font-mono text-sky-400 select-all">https://koushikinfotech.com/sitemap.xml</code>
                        </div>
                        <button
                          onClick={() => handleCopy("https://koushikinfotech.com/sitemap.xml", "sitemap_root")}
                          className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white cursor-pointer"
                        >
                          {copiedText === 'sitemap_root' ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="rounded-lg border border-white/5 bg-white/[0.01] p-3 space-y-1">
                          <span className="block text-[9px] font-bold text-neutral-400 uppercase tracking-wider">Pages Sitemap</span>
                          <code className="block text-[10px] font-mono text-neutral-400 truncate">/sitemap-pages.xml</code>
                        </div>
                        <div className="rounded-lg border border-white/5 bg-white/[0.01] p-3 space-y-1">
                          <span className="block text-[9px] font-bold text-neutral-400 uppercase tracking-wider">Applications Sitemap</span>
                          <code className="block text-[10px] font-mono text-neutral-400 truncate">/sitemap-apps.xml</code>
                        </div>
                        <div className="rounded-lg border border-white/5 bg-white/[0.01] p-3 space-y-1">
                          <span className="block text-[9px] font-bold text-neutral-400 uppercase tracking-wider">Blog Sitemap</span>
                          <code className="block text-[10px] font-mono text-neutral-400 truncate">/sitemap-blogs.xml</code>
                        </div>
                      </div>

                      <button
                        id="btn-seo-sitemap-ping"
                        onClick={triggerSitemapPingSimulation}
                        disabled={isSitemapSimulating}
                        className="w-full rounded-lg border border-blue-500/30 bg-blue-500/5 hover:bg-blue-500/10 py-2.5 px-4 text-xs font-bold text-blue-400 uppercase tracking-wider transition cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        {isSitemapSimulating ? (
                          <>
                            <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                            <span>Submitting Sitemap to Crawlers...</span>
                          </>
                        ) : (
                          <>
                            <Globe className="h-3.5 w-3.5" />
                            <span>Submit Sitemaps to Search Engines (Ping API)</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Sitemaps Ping Logs */}
                    <div className="lg:col-span-6 flex flex-col h-full min-h-[160px]">
                      <div className="flex items-center justify-between border-b border-white/5 bg-neutral-950/80 px-4 py-2 rounded-t-lg font-mono text-[10px] font-bold text-neutral-400">
                        <span>Pinger Connection Logs</span>
                      </div>
                      <div className="flex-1 bg-black p-4 font-mono text-[11px] text-neutral-300 space-y-1 rounded-b-lg border-x border-b border-white/5 max-h-[160px] overflow-y-auto">
                        {sitemapPingLogs.length === 0 ? (
                          <div className="text-neutral-600 italic select-none">
                            // Ready to broadcast. Click "Submit Sitemaps to Search Engines" to run bulk HTTP PINGs to Google, Bing, and Yandex...
                          </div>
                        ) : (
                          sitemapPingLogs.map((log, idx) => (
                            <div key={idx} className={`${
                              log.includes('Success') || log.includes('HTTP 200') ? 'text-emerald-400 font-semibold' : 'text-neutral-400'
                            }`}>
                              {log}
                            </div>
                          ))
                        )}
                        {isSitemapSimulating && (
                          <div className="text-blue-400 font-bold animate-pulse">▋</div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* SUB TAB 2: TRADITIONAL SEO FILES */}
            {seoSubTab === 'files' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in duration-200">
                {/* ads.txt Editor */}
                <div className="rounded-xl border border-white/10 bg-[#0c0c0c] p-6 space-y-4 shadow-lg">
                  <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-white/10 pb-3">
                    ads.txt Configuration
                  </h3>
                  <p className="text-[11px] text-neutral-500 leading-relaxed">
                    Provide authorized seller signatures for web ads monetization. Served at <code className="text-sky-400 bg-white/5 px-1 py-0.5 rounded font-mono">/ads.txt</code>.
                  </p>
                  <textarea 
                    id="textarea-ads"
                    rows={12}
                    value={settings.adsTxt || ''}
                    onChange={(e) => onSaveSettings({ ...settings, adsTxt: e.target.value })}
                    className="w-full rounded-lg border border-neutral-800 bg-neutral-950 p-3 font-mono text-xs text-neutral-300 focus:outline-none focus:border-sky-500 resize-none"
                    placeholder="google.com, pub-9081726354123456, DIRECT, f08c47fec0942fa0"
                  />
                  <span className="text-[10px] text-emerald-400 font-mono block">✓ Automatically deployed on CDN endpoints</span>
                </div>

                {/* app-ads.txt Editor */}
                <div className="rounded-xl border border-white/10 bg-[#0c0c0c] p-6 space-y-4 shadow-lg">
                  <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-white/10 pb-3">
                    app-ads.txt Configuration
                  </h3>
                  <p className="text-[11px] text-neutral-500 leading-relaxed">
                    Provide authorized seller signatures to authorize play channels. Instantly served at <code className="text-sky-400 bg-white/5 px-1 py-0.5 rounded font-mono">/app-ads.txt</code>.
                  </p>
                  <textarea 
                    id="textarea-appads"
                    rows={12}
                    value={settings.appAdsTxt}
                    onChange={(e) => onSaveSettings({ ...settings, appAdsTxt: e.target.value })}
                    className="w-full rounded-lg border border-neutral-800 bg-neutral-950 p-3 font-mono text-xs text-neutral-300 focus:outline-none focus:border-sky-500 resize-none"
                  />
                  <span className="text-[10px] text-emerald-400 font-mono block">✓ Automatically deployed on Cloudflare Workers edge network</span>
                </div>

                {/* robots.txt Editor */}
                <div className="rounded-xl border border-white/10 bg-[#0c0c0c] p-6 space-y-4 shadow-lg">
                  <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-white/10 pb-3">
                    robots.txt Configuration
                  </h3>
                  <p className="text-[11px] text-neutral-500 leading-relaxed">
                    Control crawler directories access. Automatically served at <code className="text-sky-400 bg-white/5 px-1 py-0.5 rounded font-mono">/robots.txt</code>.
                  </p>
                  <textarea 
                    id="textarea-robots"
                    rows={12}
                    value={settings.robotsTxt}
                    onChange={(e) => onSaveSettings({ ...settings, robotsTxt: e.target.value })}
                    className="w-full rounded-lg border border-neutral-800 bg-neutral-950 p-3 font-mono text-xs text-neutral-300 focus:outline-none focus:border-sky-500 resize-none"
                  />
                  <span className="text-[10px] text-emerald-400 font-mono block">✓ Dynamic indexing rules saved successfully</span>
                </div>
              </div>
            )}

          </div>
        )}

        {/* Tab 9: SETTINGS PANEL */}
        {activeTab === 'settings' && (
          <div id="settings-workspace" className="space-y-6 animate-in fade-in duration-200 text-left">
            {/* Settings Sub-navigation Tabs */}
            <div className="flex border-b border-white/10 gap-2 pb-px overflow-x-auto">
              <button
                type="button"
                onClick={() => setSettingsSubTab('branding')}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider border-b-2 transition whitespace-nowrap cursor-pointer ${
                  settingsSubTab === 'branding' 
                    ? 'border-blue-500 text-white bg-white/[0.02]' 
                    : 'border-transparent text-gray-500 hover:text-gray-300 hover:bg-white/[0.01]'
                }`}
              >
                Branding & Socials
              </button>
              <button
                type="button"
                onClick={() => setSettingsSubTab('footer')}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider border-b-2 transition whitespace-nowrap cursor-pointer ${
                  settingsSubTab === 'footer' 
                    ? 'border-blue-500 text-white bg-white/[0.02]' 
                    : 'border-transparent text-gray-500 hover:text-gray-300 hover:bg-white/[0.01]'
                }`}
              >
                Footer Customization
              </button>
              <button
                type="button"
                onClick={() => setSettingsSubTab('pages')}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider border-b-2 transition whitespace-nowrap cursor-pointer ${
                  settingsSubTab === 'pages' 
                    ? 'border-blue-500 text-white bg-white/[0.02]' 
                    : 'border-transparent text-gray-500 hover:text-gray-300 hover:bg-white/[0.01]'
                }`}
              >
                Page Customizations
              </button>
              <button
                type="button"
                onClick={() => setSettingsSubTab('backup')}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider border-b-2 transition whitespace-nowrap cursor-pointer ${
                  settingsSubTab === 'backup' 
                    ? 'border-blue-500 text-white bg-white/[0.02]' 
                    : 'border-transparent text-gray-500 hover:text-gray-300 hover:bg-white/[0.01]'
                }`}
              >
                Backup & Restore
              </button>
            </div>

            {/* Sub-tab 1: Branding & Socials */}
            {settingsSubTab === 'branding' && (
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  onSaveSettings(settings);
                }}
                className="rounded-2xl border border-neutral-900 bg-neutral-900/20 p-6 space-y-6 animate-in fade-in duration-200"
              >
                <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-neutral-900 pb-3">Branding & Social Anchors</h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Company Name</label>
                    <input 
                      type="text" required
                      value={settings.company.name}
                      onChange={(e) => onSaveSettings({ ...settings, company: { ...settings.company, name: e.target.value } })}
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none focus:border-sky-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Branding Logo URL</label>
                    <input 
                      type="text" required
                      value={settings.company.logo}
                      onChange={(e) => onSaveSettings({ ...settings, company: { ...settings.company, logo: e.target.value } })}
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none focus:border-sky-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Favicon URL</label>
                    <input 
                      type="text" required
                      value={settings.company.favicon}
                      onChange={(e) => onSaveSettings({ ...settings, company: { ...settings.company, favicon: e.target.value } })}
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Corporate Email</label>
                    <input 
                      type="email" required
                      value={settings.company.email}
                      onChange={(e) => onSaveSettings({ ...settings, company: { ...settings.company, email: e.target.value } })}
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none focus:border-sky-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Phone Contact</label>
                    <input 
                      type="text" required
                      value={settings.company.phone}
                      onChange={(e) => onSaveSettings({ ...settings, company: { ...settings.company, phone: e.target.value } })}
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none focus:border-sky-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">WhatsApp Number</label>
                    <input 
                      type="text"
                      value={settings.company.whatsapp || ''}
                      onChange={(e) => onSaveSettings({ ...settings, company: { ...settings.company, whatsapp: e.target.value } })}
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none focus:border-sky-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Office Address</label>
                  <input 
                    type="text" required
                    value={settings.company.address}
                    onChange={(e) => onSaveSettings({ ...settings, company: { ...settings.company, address: e.target.value } })}
                    className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-neutral-900 pt-5">
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Google Analytics ID</label>
                    <input 
                      type="text"
                      value={settings.tracking.googleAnalyticsId || ''}
                      onChange={(e) => onSaveSettings({ ...settings, tracking: { ...settings.tracking, googleAnalyticsId: e.target.value } })}
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Clarity ID</label>
                    <input 
                      type="text"
                      value={settings.tracking.clarityId || ''}
                      onChange={(e) => onSaveSettings({ ...settings, tracking: { ...settings.tracking, clarityId: e.target.value } })}
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div className="flex items-center gap-2 py-3 mt-4">
                    <input 
                      type="checkbox"
                      checked={settings.maintenanceMode}
                      onChange={(e) => onSaveSettings({ ...settings, maintenanceMode: e.target.checked })}
                      className="rounded border-neutral-800 text-sky-500 focus:ring-sky-500"
                    />
                    <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wide">Enable Maintenance Mode</label>
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <button
                    id="btn-save-branding"
                    type="submit"
                    className="rounded-lg bg-sky-500 hover:bg-sky-400 px-6 py-2.5 text-xs font-semibold text-white cursor-pointer"
                  >
                    Save Branding Settings
                  </button>
                </div>
              </form>
            )}

            {/* Sub-tab 2: Footer Customization */}
            {settingsSubTab === 'footer' && (
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  onSaveSettings(settings);
                }}
                className="rounded-2xl border border-neutral-900 bg-neutral-900/20 p-6 space-y-6 animate-in fade-in duration-200"
              >
                <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-neutral-900 pb-3">Public Footer Elements</h3>

                <div>
                  <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Brand Bio / Pitch</label>
                  <textarea 
                    rows={3}
                    value={settings.footerCustomization?.brandBio || ''}
                    onChange={(e) => onSaveSettings({
                      ...settings,
                      footerCustomization: {
                        ...(settings.footerCustomization || {}),
                        brandBio: e.target.value
                      }
                    })}
                    placeholder="Minimal brand elevator description rendered under the logo..."
                    className="w-full rounded-lg border border-neutral-800 bg-[#0c0c0c] p-3 text-xs text-white focus:outline-none focus:border-sky-500 resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Column 2 Navigation Title</label>
                    <input 
                      type="text"
                      value={settings.footerCustomization?.column2Title || ''}
                      onChange={(e) => onSaveSettings({
                        ...settings,
                        footerCustomization: {
                          ...(settings.footerCustomization || {}),
                          column2Title: e.target.value
                        }
                      })}
                      placeholder="Explore Services"
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none focus:border-sky-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Column 3 Contact Title</label>
                    <input 
                      type="text"
                      value={settings.footerCustomization?.column3Title || ''}
                      onChange={(e) => onSaveSettings({
                        ...settings,
                        footerCustomization: {
                          ...(settings.footerCustomization || {}),
                          column3Title: e.target.value
                        }
                      })}
                      placeholder="Office Details"
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none focus:border-sky-500"
                    />
                  </div>
                </div>

                <div className="border-t border-neutral-900 pt-5 space-y-4">
                  <div className="flex items-center gap-2">
                    <input 
                      type="checkbox"
                      checked={settings.footerCustomization?.showCloudflareSecureBadge !== false}
                      onChange={(e) => onSaveSettings({
                        ...settings,
                        footerCustomization: {
                          ...(settings.footerCustomization || {}),
                          showCloudflareSecureBadge: e.target.checked
                        }
                      })}
                      className="rounded border-neutral-800 text-sky-500 focus:ring-sky-500"
                    />
                    <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wide">Show Trust & Verification Badge</label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Trust Badge Title</label>
                      <input 
                        type="text"
                        value={settings.footerCustomization?.cloudflareBadgeTitle || ''}
                        onChange={(e) => onSaveSettings({
                          ...settings,
                          footerCustomization: {
                            ...(settings.footerCustomization || {}),
                            cloudflareBadgeTitle: e.target.value
                          }
                        })}
                        placeholder="Cloudflare Secure Edge"
                        className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Trust Badge Subtext</label>
                      <input 
                        type="text"
                        value={settings.footerCustomization?.cloudflareBadgeDesc || ''}
                        onChange={(e) => onSaveSettings({
                          ...settings,
                          footerCustomization: {
                            ...(settings.footerCustomization || {}),
                            cloudflareBadgeDesc: e.target.value
                          }
                        })}
                        placeholder="SSL Encrypted & DDoS Mitigated"
                        className="w-full rounded-lg border border-neutral-800 bg-[#0c0c0c] py-2 px-3 text-xs text-white focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="border-t border-neutral-900 pt-5">
                  <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Copyright Statement</label>
                  <input 
                    type="text"
                    value={settings.footerCustomization?.copyrightText || ''}
                    onChange={(e) => onSaveSettings({
                      ...settings,
                      footerCustomization: {
                        ...(settings.footerCustomization || {}),
                        copyrightText: e.target.value
                      }
                    })}
                    placeholder="© 2026 Koushik Infotech Inc. All rights reserved."
                    className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none"
                  />
                </div>

                <div className="flex justify-end pt-4">
                  <button
                    id="btn-save-footer"
                    type="submit"
                    className="rounded-lg bg-sky-500 hover:bg-sky-400 px-6 py-2.5 text-xs font-semibold text-white cursor-pointer"
                  >
                    Save Footer Layout
                  </button>
                </div>
              </form>
            )}

            {/* Sub-tab 3: Page Customizations */}
            {settingsSubTab === 'pages' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                {/* Horizontal Page Selector Pills */}
                <div className="flex flex-wrap gap-1 bg-[#050505] p-1 rounded-xl border border-white/10">
                  {([
                    { id: 'home', label: 'Home Page' },
                    { id: 'about', label: 'About Us' },
                    { id: 'services', label: 'Our Services' },
                    { id: 'showcase', label: 'App Showcase' },
                    { id: 'blog', label: 'Blog Feed' },
                    { id: 'contact', label: 'Contact Us' }
                  ] as const).map((page) => (
                    <button
                      type="button"
                      key={page.id}
                      onClick={() => setActiveCustomPage(page.id)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                        activeCustomPage === page.id
                          ? 'bg-blue-600 text-white shadow'
                          : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      {page.label}
                    </button>
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    onSaveSettings(settings);
                  }}
                  className="rounded-2xl border border-neutral-900 bg-neutral-900/20 p-6 space-y-6"
                >
                  {/* HOME PAGE FIELDSETS */}
                  {activeCustomPage === 'home' && (
                    <div className="space-y-4 animate-in fade-in duration-200">
                      <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-neutral-900 pb-3">Home Page Main Content</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Hero Tagline / Badge Text</label>
                          <input 
                            type="text"
                            value={settings.pageCustomizations?.home?.heroTagline || ''}
                            onChange={(e) => onSaveSettings({
                              ...settings,
                              pageCustomizations: {
                                ...(settings.pageCustomizations || {}),
                                home: {
                                  ...(settings.pageCustomizations?.home || {}),
                                  heroTagline: e.target.value
                                }
                              }
                            })}
                            placeholder="Enterprise-Grade Development"
                            className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Hero Display Heading</label>
                          <input 
                            type="text"
                            value={settings.pageCustomizations?.home?.heroTitle || ''}
                            onChange={(e) => onSaveSettings({
                              ...settings,
                              pageCustomizations: {
                                ...(settings.pageCustomizations || {}),
                                home: {
                                  ...(settings.pageCustomizations?.home || {}),
                                  heroTitle: e.target.value
                                }
                              }
                            })}
                            placeholder="Architecting Premium Mobile Experiences."
                            className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Hero Detailed Subtext</label>
                        <textarea 
                          rows={3}
                          value={settings.pageCustomizations?.home?.heroSubheading || ''}
                          onChange={(e) => onSaveSettings({
                            ...settings,
                            pageCustomizations: {
                              ...(settings.pageCustomizations || {}),
                              home: {
                                ...(settings.pageCustomizations?.home || {}),
                                heroSubheading: e.target.value
                              }
                            }
                          })}
                          placeholder="High-performance Android and iOS solutions..."
                          className="w-full rounded-lg border border-neutral-800 bg-neutral-950 p-3 text-xs text-white resize-none"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-neutral-900">
                        <div>
                          <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Process Lifecycle Title</label>
                          <input 
                            type="text"
                            value={settings.pageCustomizations?.home?.processTitle || ''}
                            onChange={(e) => onSaveSettings({
                              ...settings,
                              pageCustomizations: {
                                ...(settings.pageCustomizations || {}),
                                home: {
                                  ...(settings.pageCustomizations?.home || {}),
                                  processTitle: e.target.value
                                }
                              }
                            })}
                            placeholder="The Production Lifecycle"
                            className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Process Detailed Description</label>
                          <input 
                            type="text"
                            value={settings.pageCustomizations?.home?.processSubheading || ''}
                            onChange={(e) => onSaveSettings({
                              ...settings,
                              pageCustomizations: {
                                ...(settings.pageCustomizations || {}),
                                home: {
                                  ...(settings.pageCustomizations?.home || {}),
                                  processSubheading: e.target.value
                                }
                              }
                            })}
                            placeholder="Our structured build workflow guarantees..."
                            className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white"
                          />
                        </div>
                      </div>

                      <div className="flex items-center gap-2 py-3">
                        <input 
                          type="checkbox"
                          checked={settings.pageCustomizations?.home?.showStats !== false}
                          onChange={(e) => onSaveSettings({
                            ...settings,
                            pageCustomizations: {
                              ...(settings.pageCustomizations || {}),
                              home: {
                                ...(settings.pageCustomizations?.home || {}),
                                showStats: e.target.checked
                              }
                            }
                          })}
                          className="rounded border-neutral-800 text-sky-500 focus:ring-sky-500"
                        />
                        <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wide">Show Statistics Counter Strip</label>
                      </div>
                    </div>
                  )}

                  {/* ABOUT US FIELDSETS */}
                  {activeCustomPage === 'about' && (
                    <div className="space-y-4 animate-in fade-in duration-200">
                      <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-neutral-900 pb-3">About Us Page Content</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Badge / Tagline</label>
                          <input 
                            type="text"
                            value={settings.pageCustomizations?.about?.tagline || ''}
                            onChange={(e) => onSaveSettings({
                              ...settings,
                              pageCustomizations: {
                                ...(settings.pageCustomizations || {}),
                                about: {
                                  ...(settings.pageCustomizations?.about || {}),
                                  tagline: e.target.value
                                }
                              }
                            })}
                            placeholder="Corporate Mission"
                            className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Story Header Title</label>
                          <input 
                            type="text"
                            value={settings.pageCustomizations?.about?.title || ''}
                            onChange={(e) => onSaveSettings({
                              ...settings,
                              pageCustomizations: {
                                ...(settings.pageCustomizations || {}),
                                about: {
                                  ...(settings.pageCustomizations?.about || {}),
                                  title: e.target.value
                                }
                              }
                            })}
                            placeholder="Our Story & Mission"
                            className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Header Subheading</label>
                          <input 
                            type="text"
                            value={settings.pageCustomizations?.about?.subheading || ''}
                            onChange={(e) => onSaveSettings({
                              ...settings,
                              pageCustomizations: {
                                ...(settings.pageCustomizations || {}),
                                about: {
                                  ...(settings.pageCustomizations?.about || {}),
                                  subheading: e.target.value
                                }
                              }
                            })}
                            placeholder="Established to bridge secure offline capabilities..."
                            className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-neutral-900 pt-4">
                        <div>
                          <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Historical Story Title</label>
                          <input 
                            type="text"
                            value={settings.pageCustomizations?.about?.storyTitle || ''}
                            onChange={(e) => onSaveSettings({
                              ...settings,
                              pageCustomizations: {
                                ...(settings.pageCustomizations || {}),
                                about: {
                                  ...(settings.pageCustomizations?.about || {}),
                                  storyTitle: e.target.value
                                }
                              }
                            })}
                            placeholder="Pioneering Zero-Knowledge App Vaults"
                            className="w-full rounded-lg border border-neutral-800 bg-[#0c0c0c] py-2 px-3 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Detailed Story Content (Supports Linebreaks)</label>
                          <textarea 
                            rows={4}
                            value={settings.pageCustomizations?.about?.storyContent || ''}
                            onChange={(e) => onSaveSettings({
                              ...settings,
                              pageCustomizations: {
                                ...(settings.pageCustomizations || {}),
                                about: {
                                  ...(settings.pageCustomizations?.about || {}),
                                  storyContent: e.target.value
                                }
                              }
                            })}
                            placeholder="Founded by custom system developers in 2024..."
                            className="w-full rounded-lg border border-neutral-800 bg-neutral-950 p-3 text-xs text-white resize-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-neutral-900 pt-4">
                        <div className="p-4 bg-white/[0.01] rounded-lg border border-neutral-900 space-y-3">
                          <span className="text-[10px] font-bold text-sky-400 uppercase tracking-wider font-mono">Security Badge Widget</span>
                          <div>
                            <label className="block text-[9px] font-bold text-neutral-400 uppercase tracking-wide mb-1">Badge 1 Title</label>
                            <input 
                              type="text"
                              value={settings.pageCustomizations?.about?.badge1Title || ''}
                              onChange={(e) => onSaveSettings({
                                ...settings,
                                pageCustomizations: {
                                  ...(settings.pageCustomizations || {}),
                                  about: {
                                    ...(settings.pageCustomizations?.about || {}),
                                    badge1Title: e.target.value
                                  }
                                }
                              })}
                              placeholder="ISO 27001 Certified Security"
                              className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-1.5 px-3 text-xs text-white"
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] font-bold text-neutral-400 uppercase tracking-wide mb-1">Badge 1 Subtext / Details</label>
                            <input 
                              type="text"
                              value={settings.pageCustomizations?.about?.badge1Desc || ''}
                              onChange={(e) => onSaveSettings({
                                ...settings,
                                pageCustomizations: {
                                  ...(settings.pageCustomizations || {}),
                                  about: {
                                    ...(settings.pageCustomizations?.about || {}),
                                    badge1Desc: e.target.value
                                  }
                                }
                              })}
                              placeholder="Our development workflows comply with secure mandates..."
                              className="w-full rounded-lg border border-neutral-800 bg-[#0c0c0c] py-1.5 px-3 text-xs text-white"
                            />
                          </div>
                        </div>

                        <div className="p-4 bg-white/[0.01] rounded-lg border border-neutral-900 space-y-3">
                          <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider font-mono">Team Badge Widget</span>
                          <div>
                            <label className="block text-[9px] font-bold text-neutral-400 uppercase tracking-wide mb-1">Badge 2 Title</label>
                            <input 
                              type="text"
                              value={settings.pageCustomizations?.about?.badge2Title || ''}
                              onChange={(e) => onSaveSettings({
                                ...settings,
                                pageCustomizations: {
                                  ...(settings.pageCustomizations || {}),
                                  about: {
                                    ...(settings.pageCustomizations?.about || {}),
                                    badge2Title: e.target.value
                                  }
                                }
                              })}
                              placeholder="Dedicated Staff Architectures"
                              className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-1.5 px-3 text-xs text-white"
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] font-bold text-neutral-400 uppercase tracking-wide mb-1">Badge 2 Subtext / Details</label>
                            <input 
                              type="text"
                              value={settings.pageCustomizations?.about?.badge2Desc || ''}
                              onChange={(e) => onSaveSettings({
                                ...settings,
                                pageCustomizations: {
                                  ...(settings.pageCustomizations || {}),
                                  about: {
                                    ...(settings.pageCustomizations?.about || {}),
                                    badge2Desc: e.target.value
                                  }
                                }
                              })}
                              placeholder="Every app profile is maintained by senior specialists..."
                              className="w-full rounded-lg border border-neutral-800 bg-[#0c0c0c] py-1.5 px-3 text-xs text-white"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* SERVICES FIELDSETS */}
                  {activeCustomPage === 'services' && (
                    <div className="space-y-4 animate-in fade-in duration-200">
                      <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-neutral-900 pb-3">Our Services Spectrum Content</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Badge Tagline</label>
                          <input 
                            type="text"
                            value={settings.pageCustomizations?.services?.tagline || ''}
                            onChange={(e) => onSaveSettings({
                              ...settings,
                              pageCustomizations: {
                                ...(settings.pageCustomizations || {}),
                                services: {
                                  ...(settings.pageCustomizations?.services || {}),
                                  tagline: e.target.value
                                }
                              }
                            })}
                            placeholder="Corporate Competence"
                            className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Page Title</label>
                          <input 
                            type="text"
                            value={settings.pageCustomizations?.services?.title || ''}
                            onChange={(e) => onSaveSettings({
                              ...settings,
                              pageCustomizations: {
                                ...(settings.pageCustomizations || {}),
                                services: {
                                  ...(settings.pageCustomizations?.services || {}),
                                  title: e.target.value
                                }
                              }
                            })}
                            placeholder="Our Services Spectrum"
                            className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Page Subheading</label>
                          <input 
                            type="text"
                            value={settings.pageCustomizations?.services?.subheading || ''}
                            onChange={(e) => onSaveSettings({
                              ...settings,
                              pageCustomizations: {
                                ...(settings.pageCustomizations || {}),
                                services: {
                                  ...(settings.pageCustomizations?.services || {}),
                                  subheading: e.target.value
                                }
                              }
                            })}
                            placeholder="Architecting and delivering reliable, offline-first mobile products..."
                            className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-neutral-900 pt-5">
                        <div className="p-4 bg-white/[0.01] rounded-lg border border-neutral-900 space-y-3 text-left">
                          <span className="text-[10px] font-bold text-sky-400 uppercase tracking-wider font-mono">Service Card 1</span>
                          <div>
                            <label className="block text-[9px] font-bold text-neutral-400 uppercase tracking-wide mb-1">Title</label>
                            <input 
                              type="text"
                              value={settings.pageCustomizations?.services?.service1Title || ''}
                              onChange={(e) => onSaveSettings({
                                ...settings,
                                pageCustomizations: {
                                  ...(settings.pageCustomizations || {}),
                                  services: {
                                    ...(settings.pageCustomizations?.services || {}),
                                    service1Title: e.target.value
                                  }
                                }
                              })}
                              placeholder="Native iOS Development"
                              className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-1.5 px-3 text-xs text-white"
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] font-bold text-neutral-400 uppercase tracking-wide mb-1">Details</label>
                            <textarea 
                              rows={3}
                              value={settings.pageCustomizations?.services?.service1Desc || ''}
                              onChange={(e) => onSaveSettings({
                                ...settings,
                                pageCustomizations: {
                                  ...(settings.pageCustomizations || {}),
                                  services: {
                                    ...(settings.pageCustomizations?.services || {}),
                                    service1Desc: e.target.value
                                  }
                                }
                              })}
                              placeholder="Developing pure Swift systems featuring cached loops..."
                              className="w-full rounded-lg border border-neutral-800 bg-[#0c0c0c] p-2.5 text-xs text-white resize-none"
                            />
                          </div>
                        </div>

                        <div className="p-4 bg-white/[0.01] rounded-lg border border-neutral-900 space-y-3 text-left">
                          <span className="text-[10px] font-bold text-green-400 uppercase tracking-wider font-mono">Service Card 2</span>
                          <div>
                            <label className="block text-[9px] font-bold text-neutral-400 uppercase tracking-wide mb-1">Title</label>
                            <input 
                              type="text"
                              value={settings.pageCustomizations?.services?.service2Title || ''}
                              onChange={(e) => onSaveSettings({
                                ...settings,
                                pageCustomizations: {
                                  ...(settings.pageCustomizations || {}),
                                  services: {
                                    ...(settings.pageCustomizations?.services || {}),
                                    service2Title: e.target.value
                                  }
                                }
                              })}
                              placeholder="Native Android Core"
                              className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-1.5 px-3 text-xs text-white"
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] font-bold text-neutral-400 uppercase tracking-wide mb-1">Details</label>
                            <textarea 
                              rows={3}
                              value={settings.pageCustomizations?.services?.service2Desc || ''}
                              onChange={(e) => onSaveSettings({
                                ...settings,
                                pageCustomizations: {
                                  ...(settings.pageCustomizations || {}),
                                  services: {
                                    ...(settings.pageCustomizations?.services || {}),
                                    service2Desc: e.target.value
                                  }
                                }
                              })}
                              placeholder="Structuring lightweight Jetpack Compose modules..."
                              className="w-full rounded-lg border border-neutral-800 bg-[#0c0c0c] p-2.5 text-xs text-white resize-none"
                            />
                          </div>
                        </div>

                        <div className="p-4 bg-white/[0.01] rounded-lg border border-neutral-900 space-y-3 text-left">
                          <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wider font-mono">Service Card 3</span>
                          <div>
                            <label className="block text-[9px] font-bold text-neutral-400 uppercase tracking-wide mb-1">Title</label>
                            <input 
                              type="text"
                              value={settings.pageCustomizations?.services?.service3Title || ''}
                              onChange={(e) => onSaveSettings({
                                ...settings,
                                pageCustomizations: {
                                  ...(settings.pageCustomizations || {}),
                                  services: {
                                    ...(settings.pageCustomizations?.services || {}),
                                    service3Title: e.target.value
                                  }
                                }
                              })}
                              placeholder="Kotlin Multiplatform (KMP)"
                              className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-1.5 px-3 text-xs text-white"
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] font-bold text-neutral-400 uppercase tracking-wide mb-1">Details</label>
                            <textarea 
                              rows={3}
                              value={settings.pageCustomizations?.services?.service3Desc || ''}
                              onChange={(e) => onSaveSettings({
                                ...settings,
                                pageCustomizations: {
                                  ...(settings.pageCustomizations || {}),
                                  services: {
                                    ...(settings.pageCustomizations?.services || {}),
                                    service3Desc: e.target.value
                                  }
                                }
                              })}
                              placeholder="Reusing logic while maintaining separation of layouts..."
                              className="w-full rounded-lg border border-neutral-800 bg-[#0c0c0c] p-2.5 text-xs text-white resize-none"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* APP SHOWCASE FIELDSETS */}
                  {activeCustomPage === 'showcase' && (
                    <div className="space-y-4 animate-in fade-in duration-200">
                      <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-neutral-900 pb-3">Web & App Showcase Catalog Content</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Tagline Badge Text</label>
                          <input 
                            type="text"
                            value={settings.pageCustomizations?.appShowcase?.tagline || ''}
                            onChange={(e) => onSaveSettings({
                              ...settings,
                              pageCustomizations: {
                                ...(settings.pageCustomizations || {}),
                                appShowcase: {
                                  ...(settings.pageCustomizations?.appShowcase || {}),
                                  tagline: e.target.value
                                }
                              }
                            })}
                            placeholder="Our Portfolio"
                            className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Section Title</label>
                          <input 
                            type="text"
                            value={settings.pageCustomizations?.appShowcase?.title || ''}
                            onChange={(e) => onSaveSettings({
                              ...settings,
                              pageCustomizations: {
                                ...(settings.pageCustomizations || {}),
                                appShowcase: {
                                  ...(settings.pageCustomizations?.appShowcase || {}),
                                  title: e.target.value
                                }
                              }
                            })}
                            placeholder="App Production Catalog"
                            className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Section Subheading</label>
                          <input 
                            type="text"
                            value={settings.pageCustomizations?.appShowcase?.subheading || ''}
                            onChange={(e) => onSaveSettings({
                              ...settings,
                              pageCustomizations: {
                                ...(settings.pageCustomizations || {}),
                                appShowcase: {
                                  ...(settings.pageCustomizations?.appShowcase || {}),
                                  subheading: e.target.value
                                }
                              }
                            })}
                            placeholder="Discover a curated list of utility suites..."
                            className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* BLOG FEED FIELDSETS */}
                  {activeCustomPage === 'blog' && (
                    <div className="space-y-4 animate-in fade-in duration-200">
                      <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-neutral-900 pb-3">Blog Journal Header Content</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Tagline Badge Text</label>
                          <input 
                            type="text"
                            value={settings.pageCustomizations?.blog?.tagline || ''}
                            onChange={(e) => onSaveSettings({
                              ...settings,
                              pageCustomizations: {
                                ...(settings.pageCustomizations || {}),
                                blog: {
                                  ...(settings.pageCustomizations?.blog || {}),
                                  tagline: e.target.value
                                }
                              }
                            })}
                            placeholder="Our Insights"
                            className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Section Title</label>
                          <input 
                            type="text"
                            value={settings.pageCustomizations?.blog?.title || ''}
                            onChange={(e) => onSaveSettings({
                              ...settings,
                              pageCustomizations: {
                                ...(settings.pageCustomizations || {}),
                                blog: {
                                  ...(settings.pageCustomizations?.blog || {}),
                                  title: e.target.value
                                }
                              }
                            })}
                            placeholder="Engineering Journal"
                            className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Section Subheading</label>
                          <input 
                            type="text"
                            value={settings.pageCustomizations?.blog?.subheading || ''}
                            onChange={(e) => onSaveSettings({
                              ...settings,
                              pageCustomizations: {
                                ...(settings.pageCustomizations || {}),
                                blog: {
                                  ...(settings.pageCustomizations?.blog || {}),
                                  subheading: e.target.value
                                }
                              }
                            })}
                            placeholder="In-depth technical reviews, mobile architectural analysis..."
                            className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* CONTACT US FIELDSETS */}
                  {activeCustomPage === 'contact' && (
                    <div className="space-y-4 animate-in fade-in duration-200">
                      <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-neutral-900 pb-3">Contact Us Page Content</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Tagline Badge Text</label>
                          <input 
                            type="text"
                            value={settings.pageCustomizations?.contact?.tagline || ''}
                            onChange={(e) => onSaveSettings({
                              ...settings,
                              pageCustomizations: {
                                ...(settings.pageCustomizations || {}),
                                contact: {
                                  ...(settings.pageCustomizations?.contact || {}),
                                  tagline: e.target.value
                                }
                              }
                            })}
                            placeholder="Inquire Consultation"
                            className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Inquiry Heading</label>
                          <input 
                            type="text"
                            value={settings.pageCustomizations?.contact?.title || ''}
                            onChange={(e) => onSaveSettings({
                              ...settings,
                              pageCustomizations: {
                                ...(settings.pageCustomizations || {}),
                                contact: {
                                  ...(settings.pageCustomizations?.contact || {}),
                                  title: e.target.value
                                }
                              }
                            })}
                            placeholder="Request an App Consultation"
                            className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Description Subheading</label>
                          <input 
                            type="text"
                            value={settings.pageCustomizations?.contact?.subheading || ''}
                            onChange={(e) => onSaveSettings({
                              ...settings,
                              pageCustomizations: {
                                ...(settings.pageCustomizations || {}),
                                contact: {
                                  ...(settings.pageCustomizations?.contact || {}),
                                  subheading: e.target.value
                                }
                              }
                            })}
                            placeholder="We oversee play store compliance audits..."
                            className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-neutral-900 pt-4">
                        <div>
                          <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Submit Button Text</label>
                          <input 
                            type="text"
                            value={settings.pageCustomizations?.contact?.formTitle || ''}
                            onChange={(e) => onSaveSettings({
                              ...settings,
                              pageCustomizations: {
                                ...(settings.pageCustomizations || {}),
                                contact: {
                                  ...(settings.pageCustomizations?.contact || {}),
                                  formTitle: e.target.value
                                }
                              }
                            })}
                            placeholder="Submit Inquiry Session"
                            className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Form Submission Success Message</label>
                          <input 
                            type="text"
                            value={settings.pageCustomizations?.contact?.successMessage || ''}
                            onChange={(e) => onSaveSettings({
                              ...settings,
                              pageCustomizations: {
                                ...(settings.pageCustomizations || {}),
                                contact: {
                                  ...(settings.pageCustomizations?.contact || {}),
                                  successMessage: e.target.value
                                }
                              }
                            })}
                            placeholder="Inbound consultation packet submitted..."
                            className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex justify-end pt-4 border-t border-neutral-900">
                    <button
                      id="btn-save-pages-settings"
                      type="submit"
                      className="rounded-lg bg-sky-500 hover:bg-sky-400 px-6 py-2.5 text-xs font-semibold text-white cursor-pointer"
                    >
                      Save Page Settings
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Sub-tab 4: Backup & Restore */}
            {settingsSubTab === 'backup' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div className="rounded-2xl border border-neutral-900 bg-neutral-900/20 p-6 space-y-6">
                  <div>
                    <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-neutral-900 pb-3">Website Backup & Restore Management</h3>
                    <p className="text-xs text-neutral-400 mt-2 leading-relaxed">
                      Download snapshot copies of your entire website databases or upload previous state archives to roll back. All settings, blogs, apps, custom pages, pricing plans, and logs will be restored dynamically.
                    </p>
                  </div>

                  {/* Feedback Messages */}
                  {backupError && (
                    <div className="p-4 rounded-xl bg-red-950/40 border border-red-900/50 text-red-300 text-xs flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping shrink-0" />
                      <span>{backupError}</span>
                    </div>
                  )}

                  {backupSuccessMsg && (
                    <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-900/50 text-emerald-300 text-xs flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                      <span>{backupSuccessMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* DOWNLOAD CARD */}
                    <div className="rounded-xl border border-neutral-800/80 bg-neutral-950 p-6 space-y-4 flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="inline-flex p-2 bg-blue-950/40 text-blue-400 rounded-lg">
                          <Download className="h-5 w-5" />
                        </div>
                        <h4 className="text-sm font-bold text-white uppercase tracking-wider">Export State Backup</h4>
                        <p className="text-xs text-neutral-400 leading-relaxed">
                          Download a complete backup archive containing all dynamic databases, app listings, menu links, contacts submissions, settings variables, logs history, and chatbot configurations.
                        </p>
                        <ul className="text-[10px] text-neutral-500 space-y-1 list-disc list-inside">
                          <li>File format: Standard encrypted JSON schema</li>
                          <li>Contains secure application records</li>
                          <li>Ideal for manual offsite replication</li>
                        </ul>
                      </div>

                      <button
                        type="button"
                        onClick={handleDownloadBackup}
                        disabled={backupLoading}
                        className="w-full rounded-xl bg-blue-600 hover:bg-blue-500 active:scale-95 text-white py-3 text-xs font-semibold tracking-wide cursor-pointer transition flex items-center justify-center gap-2 disabled:opacity-50"
                      >
                        {backupLoading ? (
                          <>
                            <span className="animate-spin border-2 border-white/20 border-t-white rounded-full w-4 h-4" />
                            <span>Processing Export...</span>
                          </>
                        ) : (
                          <>
                            <Download className="h-4 w-4" />
                            <span>Download DB Backup Archive (.json)</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* RESTORE CARD */}
                    <div className="rounded-xl border border-neutral-800/80 bg-neutral-950 p-6 space-y-4 flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="inline-flex p-2 bg-emerald-950/40 text-emerald-400 rounded-lg">
                          <Upload className="h-5 w-5" />
                        </div>
                        <h4 className="text-sm font-bold text-white uppercase tracking-wider">Import & Restore Database</h4>
                        <p className="text-xs text-neutral-400 leading-relaxed">
                          Select a previous JSON state backup file from your local disk and restore it to replace the current live database. This operates instantly on-the-fly.
                        </p>

                        <div className="relative border border-dashed border-neutral-800 rounded-xl p-4 bg-[#050505] text-center hover:border-neutral-700 transition cursor-pointer">
                          <input
                            type="file"
                            accept=".json"
                            onChange={handleFileChange}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                          />
                          <div className="space-y-1">
                            <Upload className="h-5 w-5 mx-auto text-neutral-500" />
                            <p className="text-[11px] font-medium text-neutral-300">
                              {backupFileName ? `Selected: ${backupFileName}` : 'Click or drag database JSON to upload'}
                            </p>
                            <p className="text-[9px] text-neutral-500">Only .json state archives are accepted</p>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={handleRestoreBackup}
                        disabled={backupLoading || !backupFileContent}
                        className="w-full rounded-xl bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white py-3 text-xs font-semibold tracking-wide cursor-pointer transition flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {backupLoading ? (
                          <>
                            <span className="animate-spin border-2 border-white/20 border-t-white rounded-full w-4 h-4" />
                            <span>Restoring Database...</span>
                          </>
                        ) : (
                          <>
                            <RefreshCw className="h-4 w-4" />
                            <span>Execute Website Restoration</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* RESET CARD */}
                  <div className="rounded-xl border border-red-950/30 bg-red-950/5 p-6 space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="p-2 bg-red-950/40 text-red-400 rounded-lg shrink-0">
                        <ShieldAlert className="h-5 w-5" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-red-400 uppercase tracking-wider">Danger Zone: Reset Database to Default Seed Data</h4>
                        <p className="text-xs text-neutral-400 leading-relaxed">
                          This action wipes out all current app listings, blogs, settings changes, pages, navigation menus, logs, and pricing plans. It restores the database to the clean original template state. This cannot be undone.
                        </p>
                      </div>
                    </div>

                    <div className="flex justify-end pt-2">
                      <button
                        type="button"
                        onClick={handleResetToSeed}
                        disabled={backupLoading}
                        className="rounded-xl border border-red-900/50 hover:bg-red-950/30 text-red-400 hover:text-red-300 px-6 py-2.5 text-xs font-semibold cursor-pointer transition disabled:opacity-50 flex items-center gap-2"
                      >
                        <Trash2 className="h-4 w-4" />
                        <span>Wipe & Reset to Default Seed</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 9.5: SECURITY & MFA PANEL */}
        {activeTab === 'security' && (
          <div id="security-workspace" className="space-y-6 animate-in fade-in duration-200 text-left">
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight">Console Security Settings</h2>
              <p className="text-xs text-neutral-400 mt-1">Manage administrative console credentials and activate Two-Factor Authentication (TOTP) to secure your CMS.</p>
            </div>

            {securityMessage.text && (
              <div className={`rounded-xl border p-4 text-xs flex items-center gap-3 ${
                securityMessage.type === 'success' 
                  ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                  : 'bg-red-500/10 border-red-500/20 text-red-400'
              }`}>
                <ShieldAlert className="h-5 w-5 shrink-0" />
                <span>{securityMessage.text}</span>
              </div>
            )}

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* Form 1: Credentials Change */}
              <div className="rounded-xl border border-neutral-900 bg-neutral-900/10 p-6 space-y-4">
                <div className="flex items-center gap-3 border-b border-neutral-900 pb-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                    <User className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">Update Administrative Credentials</h3>
                    <p className="text-[10px] text-neutral-500">Modify login username, email or console password</p>
                  </div>
                </div>

                <form onSubmit={handleCredentialChangeSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1.5">New Admin Username (Optional)</label>
                    <input 
                      type="text"
                      value={newUsername}
                      onChange={(e) => setNewUsername(e.target.value)}
                      placeholder="e.g. superadmin"
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1.5">New Contact Email (Optional)</label>
                    <input 
                      type="email"
                      value={newEmail}
                      onChange={(e) => setNewEmail(e.target.value)}
                      placeholder="e.g. security@company.com"
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1.5">New Console Password (Optional)</label>
                    <input 
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div className="pt-2 border-t border-neutral-900/60">
                    <label className="block text-[10px] font-bold text-amber-500 uppercase tracking-wider mb-1.5">Current Console Password (Required for Change)</label>
                    <input 
                      type="password" required
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder="Enter current password"
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-500 py-2 px-4 text-xs font-semibold text-white cursor-pointer transition-colors"
                  >
                    Update Console Credentials
                  </button>
                </form>
              </div>

              {/* Form 2: Multi-Factor Authentication TOTP Panel */}
              <div className="rounded-xl border border-neutral-900 bg-neutral-900/10 p-6 space-y-4">
                <div className="flex items-center gap-3 border-b border-neutral-900 pb-3">
                  <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                    isTotpEnabled ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'
                  }`}>
                    <ShieldCheck className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">Two-Factor Authentication (MFA)</h3>
                    <p className="text-[10px] text-neutral-500">
                      Status: <span className={`font-bold uppercase tracking-wider ${
                        isTotpEnabled ? 'text-emerald-400' : 'text-rose-400'
                      }`}>{isTotpEnabled ? 'ENABLED' : 'DISABLED'}</span>
                    </p>
                  </div>
                </div>

                {!isTotpEnabled ? (
                  !isTotpConfiguring ? (
                    <div className="space-y-4 text-center py-6">
                      <p className="text-xs text-neutral-400 max-w-sm mx-auto leading-relaxed">
                        Secure your administrative portal with RFC 6238 compliant Time-based One-Time Passwords (TOTP). Enabling MFA will require entering a 6-digit dynamic code upon every login challenge.
                      </p>
                      <button
                        type="button"
                        onClick={handleInitiateTotp}
                        className="inline-flex items-center gap-2 rounded-lg bg-sky-500 hover:bg-sky-400 py-2 px-4 text-xs font-semibold text-white cursor-pointer transition-colors animate-pulse"
                      >
                        <ShieldCheck className="h-4 w-4" />
                        Configure Two-Factor Authentication
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleVerifyAndEnableTotp} className="space-y-4">
                      <div className="rounded-lg bg-neutral-950 p-4 border border-neutral-900 space-y-3">
                        <span className="text-[10px] font-bold text-sky-400 uppercase tracking-widest font-mono">MFA SETUP FLOW</span>
                        <p className="text-[11px] text-neutral-400 leading-relaxed">
                          1. Scan this QR Code with your Authenticator App (e.g. Google Authenticator, Authy, or Duo).
                        </p>
                        {totpSetupData?.qrCodeUrl && (
                          <div className="bg-white p-2.5 rounded-lg w-max mx-auto shadow-xl">
                            <img 
                              src={totpSetupData.qrCodeUrl} 
                              alt="TOTP QR Code" 
                              referrerPolicy="no-referrer"
                              className="h-36 w-36"
                            />
                          </div>
                        )}
                        <p className="text-[11px] text-neutral-400 leading-relaxed mt-2">
                          2. Or enter the secret key manually if scanning is not possible:
                        </p>
                        <div className="bg-neutral-900 rounded-md p-2 flex items-center justify-between text-xs font-mono select-all">
                          <span className="text-white tracking-widest text-center w-full">{totpSetupData?.secret}</span>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Enter 6-Digit Verification Code</label>
                        <input 
                          type="text" required
                          maxLength={6}
                          value={totpVerifyCode}
                          onChange={(e) => setTotpVerifyCode(e.target.value.replace(/\D/g, ''))}
                          placeholder="e.g. 123456"
                          className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-center text-sm font-mono tracking-widest text-white focus:outline-none focus:border-sky-500"
                        />
                      </div>

                      <div className="flex gap-2.5">
                        <button
                          type="button"
                          onClick={() => { setIsTotpConfiguring(false); setTotpSetupData(null); }}
                          className="flex-1 rounded-lg border border-neutral-800 hover:bg-white/5 py-2 text-xs font-semibold text-neutral-400 hover:text-white cursor-pointer text-center"
                        >
                          Cancel Setup
                        </button>
                        <button
                          type="submit"
                          className="flex-1 rounded-lg bg-sky-500 hover:bg-sky-400 py-2 text-xs font-semibold text-white cursor-pointer text-center"
                        >
                          Confirm & Enable MFA
                        </button>
                      </div>
                    </form>
                  )
                ) : (
                  <form onSubmit={handleDisableTotp} className="space-y-4">
                    <div className="rounded-lg bg-emerald-500/5 border border-emerald-500/10 p-4 text-xs text-neutral-400 leading-relaxed">
                      <strong className="text-emerald-400 block mb-1">MFA is Active & Protecting Your Console</strong>
                      To disable Time-based One-Time Password authentication and return to standard credential logins, please verify your current administrative password below.
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wider mb-1.5">Confirm Console Password to Disable</label>
                      <input 
                        type="password" required
                        value={totpDisablePassword}
                        onChange={(e) => setTotpDisablePassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none focus:border-red-500"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-rose-600 hover:bg-rose-500 py-2 px-4 text-xs font-semibold text-white cursor-pointer transition-colors"
                    >
                      Disable Two-Factor Authentication
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Tab 10: AUDIT LOGS */}
        {activeTab === 'logs' && (
          <div id="logs-workspace" className="space-y-6 animate-in fade-in duration-200 text-left">
            <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Complete Access Audit Ledger</h3>
            
            <div className="rounded-xl border border-neutral-900 bg-neutral-900/10 overflow-hidden">
              <table className="w-full text-left font-mono text-[11px] border-collapse">
                <thead>
                  <tr className="border-b border-neutral-900 bg-neutral-950/40 text-neutral-400 font-bold uppercase tracking-wider text-[10px]">
                    <th className="p-4">Time Stamp</th>
                    <th className="p-4">Operator</th>
                    <th className="p-4">Access Operation</th>
                    <th className="p-4">Access Point IP</th>
                    <th className="p-4">Event Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-900/40 text-neutral-300">
                  {logs.map((log) => (
                    <tr key={log.id} className="hover:bg-neutral-900/10">
                      <td className="p-4 whitespace-nowrap text-neutral-500">{log.timestamp}</td>
                      <td className="p-4 font-bold text-neutral-200">{log.user}</td>
                      <td className="p-4 font-semibold text-sky-400">{log.action}</td>
                      <td className="p-4 text-neutral-500">{log.ipAddress}</td>
                      <td className="p-4 leading-relaxed text-neutral-400">{log.details}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 11: SYSTEM README DOCUMENTATION */}
        {activeTab === 'docs' && (
          <div id="docs-workspace" className="space-y-6 animate-in fade-in duration-200 text-left">
            {/* Top Description Card */}
            <div className="rounded-xl border border-white/10 bg-white/[0.01] p-6 shadow-lg shadow-black/40 space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-blue-600/10 border border-blue-500/20 flex items-center justify-center">
                  <BookOpen className="h-5 w-5 text-blue-400 animate-pulse" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-white uppercase tracking-wider font-mono">Operations & Maintenance Knowledge Base</h2>
                  <p className="text-xs text-gray-400 mt-0.5 font-sans">Comprehensive engineering reference for deploying, maintaining, backing up, and developing Koushik Soft Console.</p>
                </div>
              </div>
            </div>

            {/* Sub-navigation bar */}
            <div className="flex border-b border-white/10 gap-2 pb-px overflow-x-auto">
              <button
                onClick={() => setDocSubTab('install')}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider border-b-2 transition whitespace-nowrap cursor-pointer ${
                  docSubTab === 'install' 
                    ? 'border-blue-500 text-white bg-white/[0.02]' 
                    : 'border-transparent text-gray-500 hover:text-gray-300 hover:bg-white/[0.01]'
                }`}
              >
                1. Local Installation & Dev
              </button>
              <button
                onClick={() => setDocSubTab('deploy')}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider border-b-2 transition whitespace-nowrap cursor-pointer ${
                  docSubTab === 'deploy' 
                    ? 'border-blue-500 text-white bg-white/[0.02]' 
                    : 'border-transparent text-gray-500 hover:text-gray-300 hover:bg-white/[0.01]'
                }`}
              >
                2. Production Deployment
              </button>
              <button
                onClick={() => setDocSubTab('backup')}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider border-b-2 transition whitespace-nowrap cursor-pointer ${
                  docSubTab === 'backup' 
                    ? 'border-blue-500 text-white bg-white/[0.02]' 
                    : 'border-transparent text-gray-500 hover:text-gray-300 hover:bg-white/[0.01]'
                }`}
              >
                3. Database & Backups
              </button>
              <button
                onClick={() => setDocSubTab('maintenance')}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider border-b-2 transition whitespace-nowrap cursor-pointer ${
                  docSubTab === 'maintenance' 
                    ? 'border-blue-500 text-white bg-white/[0.02]' 
                    : 'border-transparent text-gray-500 hover:text-gray-300 hover:bg-white/[0.01]'
                }`}
              >
                4. Routine Maintenance
              </button>
              <button
                onClick={() => setDocSubTab('free_hosting')}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider border-b-2 transition whitespace-nowrap cursor-pointer ${
                  docSubTab === 'free_hosting' 
                    ? 'border-blue-500 text-white bg-white/[0.02]' 
                    : 'border-transparent text-gray-500 hover:text-gray-300 hover:bg-white/[0.01]'
                }`}
              >
                5. Free & cPanel Hosting
              </button>
            </div>

            {/* Documentation Core content area */}
            <div className="space-y-6">
              
              {/* SUB TAB: INSTALLATION */}
              {docSubTab === 'install' && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div className="rounded-xl border border-white/10 bg-[#0c0c0c] p-6 space-y-4 shadow-lg">
                    <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-white/10 pb-3 flex items-center justify-between">
                      <span>A. System Prerequisites & Environment Setup</span>
                      <span className="text-[10px] text-gray-500 font-mono font-normal lowercase">v1.4.0 verified</span>
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed font-sans">
                      To run the full-stack system locally, verify that your development environment is equipped with the correct Node.js versions. The system is designed with an Express.js backend and Vite-powered React front-end.
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-white/[0.01] border border-white/5 rounded-lg space-y-2">
                        <h4 className="text-xs font-bold text-blue-400 uppercase tracking-wide">Development Specifications</h4>
                        <ul className="text-xs text-gray-400 space-y-1.5 list-disc pl-4 font-mono">
                          <li>Node.js Engine: v18.x / v20.x or higher</li>
                          <li>Package Manager: npm v9.x or higher</li>
                          <li>Local Database: SQLite / Cloudflare D1 local</li>
                          <li>Port Bind: 3000 (Required)</li>
                        </ul>
                      </div>
                      <div className="p-4 bg-white/[0.01] border border-white/5 rounded-lg space-y-2 font-sans">
                        <h4 className="text-xs font-bold text-blue-400 uppercase tracking-wide">Core Stack Components</h4>
                        <ul className="text-xs text-gray-400 space-y-1.5 list-disc pl-4">
                          <li><strong className="text-gray-200">Frontend:</strong> React 18, Vite 5, Tailwind CSS</li>
                          <li><strong className="text-gray-200">Backend:</strong> Express.js custom fullstack router</li>
                          <li><strong className="text-gray-200">Visualizations:</strong> Recharts, Lucide Icons, Framer Motion</li>
                          <li><strong className="text-gray-200">Bundler:</strong> Esbuild (server.ts bundle optimization)</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-[#0c0c0c] p-6 space-y-4 shadow-lg">
                    <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-white/10 pb-3">
                      B. Installation Steps
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed font-sans">
                      Run the following command sequence to clean cache, install system dependencies, and prepare modules:
                    </p>

                    <div className="relative group">
                      <pre className="p-4 bg-black rounded-lg border border-white/5 font-mono text-xs text-blue-400 overflow-x-auto select-all pr-12">
{`# 1. Clone the workspace or navigate to the root directory
# 2. Install all system dependencies defined in package.json
npm install

# 3. Start local development server
npm run dev`}
                      </pre>
                      <button
                        onClick={() => handleCopy("npm install\nnpm run dev", "install_cmds")}
                        className="absolute top-3 right-3 p-1.5 rounded bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition cursor-pointer"
                        title="Copy command"
                      >
                        {copiedText === 'install_cmds' ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-[#0c0c0c] p-6 space-y-4 shadow-lg font-sans">
                    <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-white/10 pb-3 flex items-center justify-between">
                      <span>C. Environment Variable Matrix (.env)</span>
                      <span className="text-amber-500 font-semibold text-[10px] uppercase">DO NOT COMMIT SECRETS</span>
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      Create an <code className="text-blue-400 bg-white/5 px-1 py-0.5 rounded">.env</code> file in the project root to control development node variables, session keys, and admin credentials:
                    </p>

                    <div className="relative group">
                      <pre className="p-4 bg-black rounded-lg border border-white/5 font-mono text-xs text-gray-300 overflow-x-auto select-all pr-12">
{`# Port configuration (Hardcoded to 3000 behind reverse proxy)
PORT=3000

# Environment Node Selection
NODE_ENV=development

# Session Encryption Secrets
SESSION_SECRET=koushik_soft_secure_session_token_348927429

# Admin Authentication Backdoor (fallback user)
ADMIN_USER=admin
ADMIN_PASS=Koushik123!

# Real-time Telemetry Settings
TELEMETRY_LATENCY_MS=45
EDGE_SYNC_INTERVAL_SEC=10`}
                      </pre>
                      <button
                        onClick={() => handleCopy("PORT=3000\nNODE_ENV=development\nSESSION_SECRET=koushik_soft_secure_session_token_348927429\nADMIN_USER=admin\nADMIN_PASS=Koushik123!", "env_vars")}
                        className="absolute top-3 right-3 p-1.5 rounded bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition cursor-pointer"
                        title="Copy variables"
                      >
                        {copiedText === 'env_vars' ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* SUB TAB: DEPLOYMENT */}
              {docSubTab === 'deploy' && (
                <div className="space-y-6 animate-in fade-in duration-200 font-sans">
                  <div className="rounded-xl border border-white/10 bg-[#0c0c0c] p-6 space-y-4 shadow-lg">
                    <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-white/10 pb-3">
                      A. Compiling for Production Build
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      The production compilation process executes in two steps: client assets are bundled with Vite into static files, and the Express backend is compiled using esbuild into an optimized single-file CommonJS module located at <code className="text-blue-400 bg-white/5 px-1 py-0.5 rounded">dist/server.cjs</code>.
                    </p>
                    <div className="relative group font-mono">
                      <pre className="p-4 bg-black rounded-lg border border-white/5 text-xs text-blue-400 overflow-x-auto select-all pr-12">
{`# Execute production compilation
npm run build

# Start production server
npm run start`}
                      </pre>
                      <button
                        onClick={() => handleCopy("npm run build\nnpm run start", "build_cmds")}
                        className="absolute top-3 right-3 p-1.5 rounded bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition cursor-pointer"
                        title="Copy commands"
                      >
                        {copiedText === 'build_cmds' ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-[#0c0c0c] p-6 space-y-4 shadow-lg">
                    <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-white/10 pb-3">
                      B. Dockerization (Multi-stage Containerization Build)
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      Deploy the compiled applet on Google Cloud Run, AWS ECS, or any secure platform using this clean, verified container manifest:
                    </p>

                    <div className="relative group">
                      <pre className="p-4 bg-black rounded-lg border border-white/5 font-mono text-[11px] text-gray-300 overflow-x-auto select-all pr-12">
{`# --- Multi-Stage Build Pipeline ---
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# --- Secure Runtime Container ---
FROM node:18-alpine
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000

COPY package*.json ./
RUN npm ci --only=production

COPY --from=builder /app/dist ./dist

# Bind to 0.0.0.0 is critical for GCP Container Ingress routing
EXPOSE 3000
CMD ["node", "dist/server.cjs"]`}
                      </pre>
                      <button
                        onClick={() => handleCopy(`FROM node:18-alpine AS builder\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build\n\nFROM node:18-alpine\nWORKDIR /app\nENV NODE_ENV=production\nENV PORT=3000\nCOPY package*.json ./\nRUN npm ci --only=production\nCOPY --from=builder /app/dist ./dist\nEXPOSE 3000\nCMD ["node", "dist/server.cjs"]`, "dockerfile_str")}
                        className="absolute top-3 right-3 p-1.5 rounded bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition cursor-pointer"
                        title="Copy Dockerfile"
                      >
                        {copiedText === 'dockerfile_str' ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-[#0c0c0c] p-6 space-y-4 shadow-lg">
                    <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-white/10 pb-3">
                      C. Cloud Run Deployment Command Line (GCP CLI)
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed font-sans">
                      To deploy instantly on Google Cloud Run with scale-to-zero, SSL configuration, and environment secrets injection:
                    </p>

                    <div className="relative group">
                      <pre className="p-4 bg-black rounded-lg border border-white/5 font-mono text-[11px] text-blue-400 overflow-x-auto select-all pr-12">
{`gcloud run deploy koushik-soft-console \\
  --source . \\
  --platform managed \\
  --region asia-southeast1 \\
  --allow-unauthenticated \\
  --port 3000 \\
  --min-instances 0 \\
  --max-instances 5 \\
  --set-env-vars="NODE_ENV=production,SESSION_SECRET=your_production_secret_key" \\
  --update-secrets="GEMINI_API_KEY=GEMINI_API_KEY:latest"`}
                      </pre>
                      <button
                        onClick={() => handleCopy("gcloud run deploy koushik-soft-console \\\n  --source . \\\n  --platform managed \\\n  --region asia-southeast1 \\\n  --allow-unauthenticated \\\n  --port 3000 \\\n  --min-instances 0 \\\n  --max-instances 5", "gcloud_deploy")}
                        className="absolute top-3 right-3 p-1.5 rounded bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition cursor-pointer"
                        title="Copy deploy command"
                      >
                        {copiedText === 'gcloud_deploy' ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* SUB TAB: BACKUP */}
              {docSubTab === 'backup' && (
                <div className="space-y-6 animate-in fade-in duration-200 font-sans">
                  <div className="rounded-xl border border-white/10 bg-[#0c0c0c] p-6 space-y-4 shadow-lg">
                    <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-white/10 pb-3 flex items-center justify-between">
                      <span>A. Cloudflare Distributed Stack Backup Policies</span>
                      <span className="text-emerald-400 font-bold text-[9px] uppercase tracking-wider bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">Highly Available</span>
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      Our system relies on the distributed architecture. The persistence layer includes:
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-[11px]">
                      <div className="p-4 bg-[#050505] rounded-lg border border-white/5">
                        <strong className="text-blue-400 block mb-1 font-semibold">D1 SQLite Database</strong>
                        <p className="text-gray-500 text-[10px] font-sans">Relational operational state. Schema modifications track pages, blogs, and menus.</p>
                      </div>
                      <div className="p-4 bg-[#050505] rounded-lg border border-white/5">
                        <strong className="text-blue-400 block mb-1 font-semibold">KV Memory Cache</strong>
                        <p className="text-gray-500 text-[10px] font-sans">Low-latency lookup values, telemetry states and access counts.</p>
                      </div>
                      <div className="p-4 bg-[#050505] rounded-lg border border-white/5">
                        <strong className="text-blue-400 block mb-1 font-semibold">R2 Object Store</strong>
                        <p className="text-gray-500 text-[10px] font-sans">Physical digital assets (e.g. icons, banner uploads, images).</p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-[#0c0c0c] p-6 space-y-4 shadow-lg font-sans">
                    <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-white/10 pb-3">
                      B. Core Database Backup & Recovery Scripting
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      For manual backups, perform hot-backups or SQLite dump commands directly inside the node console. The operations team can utilize these scripts:
                    </p>

                    <div className="relative group">
                      <pre className="p-4 bg-black rounded-lg border border-white/5 font-mono text-xs text-blue-400 overflow-x-auto select-all pr-12">
{`# 1. Hot-backup of local database without locking reads
sqlite3 database.sqlite ".backup backup_$(date +%F_%H%M%S).sqlite"

# 2. Extract full database SQL dump (schema + content)
sqlite3 database.sqlite .dump > dump_$(date +%F_%H%M%S).sql

# 3. Compression of database dump file
gzip dump_$(date +%F_%H%M%S).sql`}
                      </pre>
                      <button
                        onClick={() => handleCopy('sqlite3 database.sqlite ".backup backup_$(date +%F_%H%M%S).sqlite"\nsqlite3 database.sqlite .dump > dump_$(date +%F_%H%M%S).sql', "backup_script")}
                        className="absolute top-3 right-3 p-1.5 rounded bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition cursor-pointer"
                        title="Copy Backup Script"
                      >
                        {copiedText === 'backup_script' ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-[#0c0c0c] p-6 space-y-4 shadow-lg font-sans">
                    <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-white/10 pb-3">
                      C. Automated Backups: Cron Automation & Retention Schedule
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      Setup automated backups using <code className="text-blue-400 bg-white/5 px-1 py-0.5 rounded">crontab</code> on the central node. Below is the configuration targeting a daily backup run at 02:00 AM with a 30-day retention policy:
                    </p>

                    <div className="relative group font-mono">
                      <pre className="p-4 bg-black rounded-lg border border-white/5 text-xs text-gray-300 overflow-x-auto select-all pr-12">
{`# 1. Access the cron editor
crontab -e

# 2. Add the following line to automate daily database hot backup:
0 2 * * * sqlite3 /app/database.sqlite ".backup /backups/db_$(date +\\%F).sqlite" && find /backups -name "db_*.sqlite" -mtime +30 -delete`}
                      </pre>
                      <button
                        onClick={() => handleCopy('0 2 * * * sqlite3 /app/database.sqlite ".backup /backups/db_$(date +\\%F).sqlite" && find /backups -name "db_*.sqlite" -mtime +30 -delete', "cron_auto")}
                        className="absolute top-3 right-3 p-1.5 rounded bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition cursor-pointer"
                        title="Copy Cron Rule"
                      >
                        {copiedText === 'cron_auto' ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-[#0c0c0c] p-6 space-y-4 shadow-lg font-sans">
                    <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-white/10 pb-3 flex items-center justify-between">
                      <span>D. Integrity Verification and Disaster Recovery Procedure</span>
                      <span className="text-red-400 font-bold text-[9px] uppercase tracking-wider">Critical Process</span>
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      To restore and test a database backup without risking active logs:
                    </p>

                    <div className="relative group font-mono">
                      <pre className="p-4 bg-black rounded-lg border border-white/5 text-xs text-gray-300 overflow-x-auto select-all pr-12">
{`# 1. Decompress the backup target
gunzip dump_2026-07-03.sql.gz

# 2. Load into a separate verify database file
sqlite3 verify.sqlite < dump_2026-07-03.sql

# 3. Execute SQLite integrity diagnostic pragma
sqlite3 verify.sqlite "PRAGMA integrity_check;"

# Output MUST report "ok".
# 4. Swap database file safely:
mv database.sqlite database.sqlite.stale && mv verify.sqlite database.sqlite`}
                      </pre>
                      <button
                        onClick={() => handleCopy('sqlite3 verify.sqlite "PRAGMA integrity_check;"', "integrity_check")}
                        className="absolute top-3 right-3 p-1.5 rounded bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition cursor-pointer"
                        title="Copy Verification Script"
                      >
                        {copiedText === 'integrity_check' ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* SUB TAB: MAINTENANCE */}
              {docSubTab === 'maintenance' && (
                <div className="space-y-6 animate-in fade-in duration-200 font-sans">
                  <div className="rounded-xl border border-white/10 bg-[#0c0c0c] p-6 space-y-4 shadow-lg">
                    <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-white/10 pb-3">
                      A. Access Log Rotation Configuration (Logrotate Rule)
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      To prevent system server storage depletion, implement standard log rotations on files under <code className="text-blue-400 bg-white/5 px-1 py-0.5 rounded">/var/log/node-app/</code>. Add the following rule under <code className="text-blue-400 bg-white/5 px-1 py-0.5 rounded">/etc/logrotate.d/koushik-soft</code>:
                    </p>

                    <div className="relative group">
                      <pre className="p-4 bg-black rounded-lg border border-white/5 font-mono text-xs text-gray-300 overflow-x-auto select-all pr-12">
{`/var/log/node-app/*.log {
    daily
    rotate 14
    compress
    delaycompress
    missingok
    notifempty
    create 0660 appuser admin
    sharedscripts
    postrotate
        kill -USR1 \$(cat /var/run/node-app.pid 2>/dev/null) 2>/dev/null || true
    endscript
}`}
                      </pre>
                      <button
                        onClick={() => handleCopy(`/var/log/node-app/*.log {\n    daily\n    rotate 14\n    compress\n    delaycompress\n    missingok\n    notifempty\n}`, "logrotate_str")}
                        className="absolute top-3 right-3 p-1.5 rounded bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition cursor-pointer"
                        title="Copy config"
                      >
                        {copiedText === 'logrotate_str' ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-[#0c0c0c] p-6 space-y-4 shadow-lg">
                    <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-white/10 pb-3">
                      B. Maintenance Mode Configuration
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      The console features an active global <code className="text-amber-400 font-bold">Maintenance Mode</code> setting which restricts access to public visitors while allowing super-administrators to execute structural updates.
                    </p>
                    <div className="p-4 bg-white/[0.01] border border-white/5 rounded-lg space-y-2">
                      <h4 className="text-xs font-bold text-gray-200">System Behavior During Maintenance Mode:</h4>
                      <ul className="text-xs text-gray-400 space-y-1.5 list-disc pl-4">
                        <li>Public homepage endpoints return a clean <code className="text-gray-300 font-mono">503 Service Temporarily Under Maintenance</code> screen.</li>
                        <li>Search engines and crawler agents receive appropriate HTTP status codes to preserve SEO rankings.</li>
                        <li>All database writes from custom pages or blog feedback forms are temporarily queued/rejected.</li>
                        <li>Administration login forms remain accessible (allowing admins to disable maintenance mode via the <strong className="text-white">General Settings</strong> tab).</li>
                      </ul>
                    </div>
                  </div>

                  <div className="rounded-xl border border-white/10 bg-[#0c0c0c] p-6 space-y-4 shadow-lg">
                    <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-white/10 pb-3">
                      C. SSL Certificate Renewal & Proxy Checks
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      If running behind a standalone Linux Nginx Server with Certbot, verify certificates using the standard commands:
                    </p>

                    <div className="relative group">
                      <pre className="p-4 bg-black rounded-lg border border-white/5 font-mono text-xs text-blue-400 overflow-x-auto select-all pr-12">
{`# 1. Test SSL Certificate dry-run renewal
sudo certbot renew --dry-run

# 2. Check Nginx proxy routing health
sudo nginx -t

# 3. Reload routing tables
sudo systemctl reload nginx`}
                      </pre>
                      <button
                        onClick={() => handleCopy("sudo certbot renew --dry-run\nsudo nginx -t\nsudo systemctl reload nginx", "ssl_renew")}
                        className="absolute top-3 right-3 p-1.5 rounded bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition cursor-pointer"
                        title="Copy Commands"
                      >
                        {copiedText === 'ssl_renew' ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* SUB TAB: FREE HOSTING & CPANEL */}
              {docSubTab === 'free_hosting' && (
                <div className="space-y-6 animate-in fade-in duration-200 font-sans">
                  {/* Section A: cPanel Node.js Application Hosting */}
                  <div className="rounded-xl border border-white/10 bg-[#0c0c0c] p-6 space-y-4 shadow-lg">
                    <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-white/10 pb-3 flex items-center justify-between">
                      <span>A. cPanel Shared Hosting Deployment Guide</span>
                      <span className="text-blue-400 font-bold text-[9px] uppercase tracking-wider bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded">Traditional Shared Web Servers</span>
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      Deploying full-stack Node.js applications on standard cPanel Shared Hosting requires utilizing the cPanel <strong>"Setup Node.js App"</strong> utility (powered by Phusion Passenger). Follow this precise procedure:
                    </p>
                    
                    <div className="space-y-4">
                      <div className="p-4 bg-white/[0.01] border border-white/5 rounded-lg space-y-3">
                        <h4 className="text-xs font-bold text-blue-400 uppercase tracking-wide">Step 1: Compile the Production Bundle Locally</h4>
                        <p className="text-xs text-gray-400 leading-relaxed">
                          Build the optimized production version on your local machine to bundle the front-end code and server into standard standalone directories:
                        </p>
                        <div className="relative group font-mono text-xs">
                          <pre className="p-3 bg-black rounded border border-white/5 text-blue-400 overflow-x-auto select-all pr-12">
{`# Run build to output static SPA (dist/) and server bundle (dist/server.cjs)
npm run build`}
                          </pre>
                          <button
                            onClick={() => handleCopy("npm run build", "cpanel_build")}
                            className="absolute top-2.5 right-3 p-1.5 rounded bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition cursor-pointer"
                          >
                            {copiedText === 'cpanel_build' ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                          </button>
                        </div>
                      </div>

                      <div className="p-4 bg-white/[0.01] border border-white/5 rounded-lg space-y-3">
                        <h4 className="text-xs font-bold text-blue-400 uppercase tracking-wide">Step 2: Initialize Node.js App in cPanel</h4>
                        <ol className="text-xs text-gray-400 space-y-2 list-decimal pl-4 leading-relaxed">
                          <li>Log in to your <strong>cPanel</strong> dashboard.</li>
                          <li>Search for <strong>"Setup Node.js App"</strong> in the Software section.</li>
                          <li>Click <strong>"Create Application"</strong> and fill in the following parameters:
                            <ul className="list-disc pl-4 mt-1.5 space-y-1 text-gray-500">
                              <li><strong className="text-gray-300">Node.js Version:</strong> Select <code className="bg-white/5 border border-white/10 px-1 py-0.2 rounded font-mono">18.x</code> or <code className="bg-white/5 border border-white/10 px-1 py-0.2 rounded font-mono">20.x</code>.</li>
                              <li><strong className="text-gray-300">Application Mode:</strong> Set to <code className="bg-white/5 border border-white/10 px-1 py-0.2 rounded font-mono">Production</code>.</li>
                              <li><strong className="text-gray-300">Application Root:</strong> Enter directory name (e.g., <code className="bg-white/5 border border-white/10 px-1 py-0.2 rounded font-mono">node-app</code>) relative to home.</li>
                              <li><strong className="text-gray-300">Application URL:</strong> Select your target subdomain or root domain.</li>
                              <li><strong className="text-gray-300">Application Startup File:</strong> Enter <code className="bg-white/5 border border-white/10 px-1 py-0.2 rounded font-mono">dist/server.cjs</code>.</li>
                            </ul>
                          </li>
                          <li>Click <strong>Create</strong>. This generates an empty environment and provides a command to enter your virtual environment.</li>
                        </ol>
                      </div>

                      <div className="p-4 bg-white/[0.01] border border-white/5 rounded-lg space-y-3">
                        <h4 className="text-xs font-bold text-blue-400 uppercase tracking-wide">Step 3: Upload files and configuration</h4>
                        <ol className="text-xs text-gray-400 space-y-2 list-decimal pl-4 leading-relaxed">
                          <li>In cPanel <strong>File Manager</strong>, locate the Application Root folder (e.g., <code className="text-blue-300 font-mono">/home/user/node-app/</code>).</li>
                          <li>Upload the following files & directories from your local project:
                            <ul className="list-disc pl-4 mt-1 space-y-0.5 text-gray-500">
                              <li><code className="text-gray-300 font-mono">package.json</code> & <code className="text-gray-300 font-mono">package-lock.json</code></li>
                              <li>The full compiled <code className="text-gray-300 font-mono">dist/</code> directory (containing <code className="text-blue-300 font-mono">dist/server.cjs</code> and the React static assets).</li>
                            </ul>
                          </li>
                          <li>In cPanel <strong>Setup Node.js App</strong>, scroll to the bottom of your app dashboard and click <strong>"Run NPM Install"</strong>.</li>
                          <li>Configure environment variables (like <code className="text-gray-300 font-mono">SESSION_SECRET</code> and <code className="text-gray-300 font-mono">NODE_ENV=production</code>) under the "Environment Variables" section of the Setup Node.js page.</li>
                          <li>Click <strong>"Restart Application"</strong> at the top to complete the initialization.</li>
                        </ol>
                      </div>

                      <div className="p-4 bg-white/[0.01] border border-white/5 rounded-lg space-y-3">
                        <h4 className="text-xs font-bold text-blue-400 uppercase tracking-wide">Step 4: Configure URL Rewrites via .htaccess</h4>
                        <p className="text-xs text-gray-400 leading-relaxed">
                          Ensure Nginx/Apache properly directs domain routing to the Passenger process inside the root directory. Add or replace the following directive in your <code className="text-blue-400 bg-white/5 px-1 py-0.5 rounded">.htaccess</code> file:
                        </p>
                        <div className="relative group font-mono text-[11px]">
                          <pre className="p-3 bg-black rounded border border-white/5 text-gray-300 overflow-x-auto select-all pr-12">
{`# Enable Passenger for cPanel routing
PassengerEnabled on
PassengerAppType node
PassengerAppRoot /home/username/node-app
PassengerStartupFile dist/server.cjs

# Handle client routing fallbacks
RewriteEngine On
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule ^(.*)$ dist/server.cjs [L]`}
                          </pre>
                          <button
                            onClick={() => handleCopy("PassengerEnabled on\nPassengerAppType node\nPassengerAppRoot /home/username/node-app\nPassengerStartupFile dist/server.cjs\n\nRewriteEngine On\nRewriteCond %{REQUEST_FILENAME} !-f\nRewriteCond %{REQUEST_FILENAME} !-d\nRewriteRule ^(.*)$ dist/server.cjs [L]", "htaccess_rules")}
                            className="absolute top-2.5 right-3 p-1.5 rounded bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition cursor-pointer"
                          >
                            {copiedText === 'htaccess_rules' ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Section B: Free Code Repositories & Git Providers */}
                  <div className="rounded-xl border border-white/10 bg-[#0c0c0c] p-6 space-y-4 shadow-lg">
                    <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-white/10 pb-3 flex items-center justify-between">
                      <span>B. Free GitHub Integration & CI/CD Pipeline</span>
                      <span className="text-emerald-400 font-bold text-[9px] uppercase tracking-wider bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">Free Resource No. 1</span>
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      GitHub provides free hosting for private/public Git repositories and 2,000 free monthly action runner minutes. Use GitHub Actions to automate deployments directly to your web servers on every Git push:
                    </p>

                    <div className="relative group">
                      <pre className="p-4 bg-black rounded-lg border border-white/5 font-mono text-[11px] text-gray-300 overflow-x-auto select-all pr-12">
{`# Create this file in: .github/workflows/deploy.yml
name: Auto Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout repository
        uses: actions/checkout@v3

      - name: Setup Node.js environment
        uses: actions/setup-node@v3
        with:
          node-version: 18

      - name: Install Dependencies & Compile
        run: |
          npm ci
          npm run build

      - name: Deploy compiled bundle via FTP (e.g. for cPanel)
        uses: SamKirkland/FTP-Deploy-Action@v4.3.4
        with:
          server: \${{ secrets.FTP_SERVER }}
          username: \${{ secrets.FTP_USERNAME }}
          password: \${{ secrets.FTP_PASSWORD }}
          local-dir: ./dist/
          server-dir: /node-app/dist/`}
                      </pre>
                      <button
                        onClick={() => handleCopy(`name: Auto Deploy to Production\non:\n  push:\n    branches: [ main ]\njobs:\n  build-and-deploy:\n    runs-on: ubuntu-latest\n    steps:\n      - name: Checkout repository\n        uses: actions/checkout@v3\n      - name: Setup Node.js\n        uses: actions/setup-node@v3\n        with:\n          node-version: 18\n      - name: Install & Build\n        run: |\n          npm ci\n          npm run build`, "github_actions")}
                        className="absolute top-3 right-3 p-1.5 rounded bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition cursor-pointer"
                        title="Copy Workflow"
                      >
                        {copiedText === 'github_actions' ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Section C: Cloudflare Ecosystem (Workers & Pages) */}
                  <div className="rounded-xl border border-white/10 bg-[#0c0c0c] p-6 space-y-6 shadow-lg">
                    <div className="border-b border-white/10 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <h3 className="text-xs font-bold text-white uppercase tracking-widest flex items-center gap-2">
                        <Globe className="h-4 w-4 text-orange-500 animate-pulse" />
                        <span>C. Cloudflare Pages & Serverless Workers Guide</span>
                      </h3>
                      <span className="text-amber-400 font-bold text-[9px] uppercase tracking-wider bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded self-start sm:self-auto">
                        Free Resource No. 2
                      </span>
                    </div>

                    <p className="text-xs text-gray-400 leading-relaxed font-sans">
                      Cloudflare is the ultimate hosting platform for developers and beginners alike. It provides <strong>unlimited free bandwidth</strong> for static frontend sites (via Pages) and <strong>100,000 free serverless requests per day</strong> for your API endpoints (via Workers). Follow this easy, step-by-step starter guide to export, build, and publish your website:
                    </p>

                    <div className="space-y-6">
                      {/* STEP 1: EXPORT */}
                      <div className="p-5 bg-white/[0.01] border border-white/5 rounded-xl space-y-3">
                        <div className="flex gap-3 items-center">
                          <span className="h-6 w-6 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 flex items-center justify-center font-mono font-bold text-xs shrink-0">1</span>
                          <h4 className="text-xs font-bold text-white uppercase tracking-wider">Export Project to ZIP</h4>
                        </div>
                        <p className="text-xs text-gray-400 leading-relaxed font-sans pl-9">
                          First, grab your source code files from Google AI Studio to set them up on your own computer:
                        </p>
                        <ol className="text-xs text-gray-400 space-y-2 list-decimal pl-13 font-sans">
                          <li>Click on the <strong className="text-neutral-300">Settings Gear Icon</strong> at the top right header menu of Google AI Studio.</li>
                          <li>Select <strong className="text-neutral-300">Export as ZIP</strong> from the dropdown options.</li>
                          <li>Save the downloaded <code className="text-orange-400 font-mono text-[10px] bg-white/5 px-1 rounded">project.zip</code> archive file to your desktop.</li>
                          <li>Unzip/extract the file into a new folder on your computer.</li>
                        </ol>
                      </div>

                      {/* STEP 2: LOCAL SETUP & COMPILING */}
                      <div className="p-5 bg-white/[0.01] border border-white/5 rounded-xl space-y-3">
                        <div className="flex gap-3 items-center">
                          <span className="h-6 w-6 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 flex items-center justify-center font-mono font-bold text-xs shrink-0">2</span>
                          <h4 className="text-xs font-bold text-white uppercase tracking-wider">Local Setup & Build (Compile Frontend)</h4>
                        </div>
                        <p className="text-xs text-gray-400 leading-relaxed font-sans pl-9">
                          To deploy a highly optimized production-ready version of your app, build it locally with Node.js:
                        </p>
                        <ol className="text-xs text-gray-400 space-y-2 list-decimal pl-13 font-sans">
                          <li>Download and install <a href="https://nodejs.org" target="_blank" rel="noreferrer" className="text-sky-400 hover:underline">Node.js (LTS Version)</a> if you don't have it yet.</li>
                          <li>Open your terminal or command prompt (Terminal on macOS, CMD / PowerShell on Windows).</li>
                          <li>Navigate to your extracted folder using <code className="text-neutral-300 font-mono bg-white/5 px-1 rounded">cd path/to/extracted-folder</code>.</li>
                          <li>Install project libraries and compile the optimized production-ready bundle files:</li>
                        </ol>
                        <div className="relative group font-mono text-[11px] mt-2 pl-9">
                          <pre className="p-3 bg-black rounded border border-white/5 text-gray-300 overflow-x-auto pr-12 leading-relaxed">
{`# 1. Install all dependencies from package.json
npm install

# 2. Compile static web pages (generates the "dist" folder)
npm run build`}
                          </pre>
                          <button
                            onClick={() => handleCopy("npm install\nnpm run build", "local_setup_cmds")}
                            className="absolute top-2 right-2.5 p-1 rounded bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition cursor-pointer"
                          >
                            {copiedText === 'local_setup_cmds' ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                          </button>
                        </div>
                        <p className="text-[11px] text-emerald-400 font-sans italic pl-9">
                          ✓ This process generates a folder named <strong className="font-mono text-xs">"dist"</strong> containing pure static assets (HTML, CSS, JS), which can be hosted for free anywhere!
                        </p>
                      </div>

                      {/* STEP 3: DEPLOY FRONTEND */}
                      <div className="p-5 bg-white/[0.01] border border-white/5 rounded-xl space-y-3">
                        <div className="flex gap-3 items-center">
                          <span className="h-6 w-6 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 flex items-center justify-center font-mono font-bold text-xs shrink-0">3</span>
                          <h4 className="text-xs font-bold text-white uppercase tracking-wider">Publish to Cloudflare Pages (2 Easy Ways)</h4>
                        </div>
                        <p className="text-xs text-gray-400 leading-relaxed font-sans pl-9">
                          Go to <a href="https://dash.cloudflare.com" target="_blank" rel="noreferrer" className="text-sky-400 hover:underline">dash.cloudflare.com</a>, log in, and click <strong className="text-neutral-300">Workers & Pages</strong> in the sidebar. Choose your preferred deployment style:
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-9 pt-1">
                          {/* METHOD A */}
                          <div className="p-4 bg-[#050507] border border-white/5 rounded-lg space-y-2">
                            <span className="text-[10px] uppercase font-bold text-orange-400 bg-orange-500/10 border border-orange-500/20 px-2 py-0.5 rounded">Method A: Drag & Drop (Easiest)</span>
                            <p className="text-[11px] text-gray-400 leading-relaxed">
                              No Git or terminal coding required to launch:
                            </p>
                            <ol className="text-[11px] text-gray-500 space-y-1 list-decimal pl-4 leading-relaxed">
                              <li>In Cloudflare, select <strong className="text-gray-300">Pages</strong> tab, click <strong className="text-gray-300">Upload assets</strong>.</li>
                              <li>Give your project a name (e.g. <code className="text-orange-400 bg-white/5 px-0.5 rounded">my-awesome-site</code>).</li>
                              <li>Drag and drop your newly generated <strong className="text-gray-300">"dist"</strong> folder directly into the upload area.</li>
                              <li>Click <strong className="text-emerald-400">Deploy site</strong>. Done!</li>
                            </ol>
                          </div>

                          {/* METHOD B */}
                          <div className="p-4 bg-[#050507] border border-white/5 rounded-lg space-y-2">
                            <span className="text-[10px] uppercase font-bold text-sky-400 bg-sky-500/10 border border-sky-500/20 px-2 py-0.5 rounded">Method B: Git Sync (Auto-Deploys)</span>
                            <p className="text-[11px] text-gray-400 leading-relaxed">
                              Sync code so every code push deploys automatically:
                            </p>
                            <ol className="text-[11px] text-gray-500 space-y-1 list-decimal pl-4 leading-relaxed">
                              <li>Push your unzipped folder to a new private or public repository on <strong className="text-gray-300">GitHub</strong>.</li>
                              <li>In Cloudflare, select <strong className="text-gray-300">Pages</strong> and click <strong className="text-gray-300">Connect to Git</strong>.</li>
                              <li>Link your GitHub repo, set the Framework as <strong className="text-gray-300">Vite</strong>, and set build output path to <code className="text-orange-400 font-mono">dist</code>.</li>
                              <li>Click <strong className="text-emerald-400">Save & Deploy</strong>!</li>
                            </ol>
                          </div>
                        </div>
                      </div>

                      {/* STEP 4: DEPLOY APIS */}
                      <div className="p-5 bg-white/[0.01] border border-white/5 rounded-xl space-y-3">
                        <div className="flex gap-3 items-center">
                          <span className="h-6 w-6 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 flex items-center justify-center font-mono font-bold text-xs shrink-0">4</span>
                          <h4 className="text-xs font-bold text-white uppercase tracking-wider">Configure Backend Routes (Cloudflare Workers)</h4>
                        </div>
                        <p className="text-xs text-gray-400 leading-relaxed font-sans pl-9">
                          If your app needs serverless database access or secure backend APIs, deploy a lightweight serverless worker script using the command-line interface:
                        </p>
                        
                        <div className="relative group font-mono text-[11px] mt-2 pl-9">
                          <pre className="p-3 bg-black rounded border border-white/5 text-gray-300 overflow-x-auto pr-12 leading-relaxed">
{`# 1. Install Cloudflare Wrangler CLI globally
npm install -g wrangler

# 2. Log in securely to your Cloudflare account
wrangler login

# 3. Deploy your API Worker script on-the-fly
wrangler deploy worker.ts`}
                          </pre>
                          <button
                            onClick={() => handleCopy("npm install -g wrangler\nwrangler login\nwrangler deploy worker.ts", "wrangler_deploy")}
                            className="absolute top-2 right-2.5 p-1 rounded bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition cursor-pointer"
                          >
                            {copiedText === 'wrangler_deploy' ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                          </button>
                        </div>
                        
                        <p className="text-[10px] text-gray-500 italic pl-9 leading-relaxed">
                          💡 Pro-tip: Free serverless Workers handle up to 100,000 requests every single day with absolute zero infrastructure maintenance overhead!
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Section D: Additional Highly Polished Free Hosting Ecosystems */}
                  <div className="rounded-xl border border-white/10 bg-[#0c0c0c] p-6 space-y-4 shadow-lg">
                    <h3 className="text-xs font-bold text-white uppercase tracking-widest border-b border-white/10 pb-3 flex items-center justify-between">
                      <span>D. Recommended Full-Stack Free Developer Resources</span>
                      <span className="text-emerald-400 font-bold text-[9px] uppercase tracking-wider bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">Free Resource No. 3</span>
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed">
                      Beyond cPanel and Cloudflare, these cloud platforms provide robust, zero-cost developer databases and servers perfect for testing and launching:
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                      {/* Vercel / Netlify */}
                      <div className="p-4 bg-white/[0.01] border border-white/5 rounded-lg space-y-2">
                        <h4 className="text-xs font-bold text-white uppercase tracking-wide flex items-center gap-1.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                          Vercel & Netlify
                        </h4>
                        <p className="text-gray-500 text-[11px] leading-relaxed">
                          Best for serverless deployment of our React Vite front-end. Includes built-in CDN, SSL, previews on pull requests, and serverless node functions.
                        </p>
                      </div>

                      {/* Render & Koyeb */}
                      <div className="p-4 bg-white/[0.01] border border-white/5 rounded-lg space-y-2">
                        <h4 className="text-xs font-bold text-white uppercase tracking-wide flex items-center gap-1.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                          Render & Koyeb
                        </h4>
                        <p className="text-gray-500 text-[11px] leading-relaxed">
                          Free hosting for full-stack Node.js Express servers. Support automatic Docker build execution straight from Github pushes.
                        </p>
                      </div>

                      {/* Supabase & Neon */}
                      <div className="p-4 bg-white/[0.01] border border-white/5 rounded-lg space-y-2">
                        <h4 className="text-xs font-bold text-white uppercase tracking-wide flex items-center gap-1.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                          Supabase & Neon DB
                        </h4>
                        <p className="text-gray-500 text-[11px] leading-relaxed">
                          Free relational serverless database services. Neon provides Postgres with branch configurations, while Supabase provides Postgres with an instant backend console.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

        {/* Tab 12: PRICING PACKAGES MANAGER */}
        {activeTab === 'packages' && (
          <div id="packages-workspace" className="space-y-6 animate-in fade-in duration-200 text-left">
            {editingPackage !== null ? (
              /* PACKAGE EDITOR FORM */
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!pkgFormName.trim()) return;
                  onSavePackage({
                    id: editingPackage.id || "pkg-" + Date.now(),
                    name: pkgFormName.trim(),
                    price: pkgFormPrice.trim() || '0',
                    billingPeriod: pkgFormBilling.trim() || 'One-time',
                    platform: pkgFormPlatform,
                    description: pkgFormDescription.trim(),
                    features: pkgFormFeatures,
                    popular: pkgFormPopular
                  });
                  setEditingPackage(null);
                }}
                className="rounded-xl border border-white/10 bg-[#0c0c0c] p-6 space-y-6"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <h3 className="text-sm font-bold text-white uppercase tracking-widest">
                    {editingPackage.id ? "Edit Development Package" : "Create New Development Package"}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setEditingPackage(null)}
                    className="text-xs text-gray-500 hover:text-white uppercase tracking-wider font-bold cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Package Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Essential Web Portal"
                      value={pkgFormName}
                      onChange={(e) => setPkgFormName(e.target.value)}
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-900/40 px-3.5 py-2 text-xs text-white placeholder-neutral-600 focus:border-blue-500/50 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Platform Category *</label>
                    <select
                      value={pkgFormPlatform}
                      onChange={(e) => setPkgFormPlatform(e.target.value as 'web' | 'ios' | 'android')}
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-900 px-3.5 py-2 text-xs text-white focus:border-blue-500/50 focus:outline-none"
                    >
                      <option value="web">Website / SaaS</option>
                      <option value="ios">iOS Application</option>
                      <option value="android">Android Application</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Price (USD) *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 5,500"
                      value={pkgFormPrice}
                      onChange={(e) => setPkgFormPrice(e.target.value)}
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-900/40 px-3.5 py-2 text-xs text-white placeholder-neutral-600 focus:border-blue-500/50 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Billing Interval / Period *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. One-time"
                      value={pkgFormBilling}
                      onChange={(e) => setPkgFormBilling(e.target.value)}
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-900/40 px-3.5 py-2 text-xs text-white placeholder-neutral-600 focus:border-blue-500/50 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Short Package Description</label>
                  <textarea
                    rows={2}
                    placeholder="Provide a quick summary of who this plan is tailored for..."
                    value={pkgFormDescription}
                    onChange={(e) => setPkgFormDescription(e.target.value)}
                    className="w-full rounded-lg border border-neutral-800 bg-neutral-900/40 px-3.5 py-2 text-xs text-white placeholder-neutral-600 focus:border-blue-500/50 focus:outline-none"
                  />
                </div>

                <div className="flex items-center gap-2 py-2">
                  <input
                    type="checkbox"
                    id="pkgPopular"
                    checked={pkgFormPopular}
                    onChange={(e) => setPkgFormPopular(e.target.checked)}
                    className="h-4 w-4 rounded border-neutral-800 bg-neutral-900 text-blue-600 focus:ring-blue-500"
                  />
                  <label htmlFor="pkgPopular" className="text-xs font-semibold text-gray-300 cursor-pointer">
                    Highlight as "Popular Choice" (Adds promotional flame badge)
                  </label>
                </div>

                {/* Features Dynamic List Editor */}
                <div className="border-t border-neutral-900 pt-6">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Included Package Features</h4>
                  
                  <div className="space-y-2 mb-4">
                    {pkgFormFeatures.length === 0 ? (
                      <p className="text-xs text-neutral-500">No features specified yet. Add at least one item below.</p>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {pkgFormFeatures.map((feat, idx) => (
                          <div key={idx} className="flex items-center justify-between p-2.5 rounded-lg border border-neutral-900 bg-neutral-950 text-xs">
                            <span className="text-gray-300 truncate pr-2">{feat}</span>
                            <button
                              type="button"
                              onClick={() => setPkgFormFeatures(pkgFormFeatures.filter((_, fIdx) => fIdx !== idx))}
                              className="text-red-400 hover:text-red-300 font-bold px-1.5 cursor-pointer"
                            >
                              ✕
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="e.g. Fully Custom Responsive Layout"
                      value={pkgFormNewFeature}
                      onChange={(e) => setPkgFormNewFeature(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          if (pkgFormNewFeature.trim()) {
                            setPkgFormFeatures([...pkgFormFeatures, pkgFormNewFeature.trim()]);
                            setPkgFormNewFeature('');
                          }
                        }
                      }}
                      className="flex-1 rounded-lg border border-neutral-800 bg-neutral-900/40 px-3.5 py-2 text-xs text-white placeholder-neutral-600 focus:border-blue-500/50 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (pkgFormNewFeature.trim()) {
                          setPkgFormFeatures([...pkgFormFeatures, pkgFormNewFeature.trim()]);
                          setPkgFormNewFeature('');
                        }
                      }}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold cursor-pointer"
                    >
                      Add Feature
                    </button>
                  </div>
                </div>

                <div className="flex justify-end gap-3 border-t border-neutral-900 pt-6">
                  <button
                    type="button"
                    onClick={() => setEditingPackage(null)}
                    className="px-4 py-2 border border-neutral-800 hover:bg-neutral-900 text-neutral-400 rounded-lg text-xs font-bold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold cursor-pointer"
                  >
                    {editingPackage.id ? "Save Changes" : "Create Package"}
                  </button>
                </div>
              </form>
            ) : (
              /* PACKAGES DASHBOARD TABLE VIEW */
              <div className="space-y-6">
                <div className="flex justify-between items-center bg-white/[0.01] border border-white/5 p-4 rounded-xl">
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">Configure Front-end Price Plans</h4>
                    <p className="text-[11px] text-gray-500 mt-1">Manage Website, iOS and Android packages published to visitors on the pricing showcase page.</p>
                  </div>
                  <button
                    onClick={() => {
                      setEditingPackage({
                        id: '',
                        name: '',
                        price: '',
                        billingPeriod: 'One-time',
                        platform: 'web',
                        description: '',
                        features: [],
                        popular: false
                      });
                      setPkgFormName('');
                      setPkgFormPrice('');
                      setPkgFormBilling('One-time');
                      setPkgFormPlatform('web');
                      setPkgFormDescription('');
                      setPkgFormFeatures([]);
                      setPkgFormNewFeature('');
                      setPkgFormPopular(false);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-xs font-bold uppercase tracking-wider text-white rounded-lg cursor-pointer"
                  >
                    <Plus className="h-4 w-4" /> Add Pricing Package
                  </button>
                </div>

                {packages.length === 0 ? (
                  <div className="text-center py-12 border border-neutral-900 rounded-xl bg-neutral-950/20">
                    <Tag className="h-8 w-8 text-neutral-600 mx-auto mb-3" />
                    <p className="text-xs text-neutral-400">No pricing packages configured in local database.</p>
                  </div>
                ) : (
                  <div className="rounded-xl border border-neutral-900 bg-neutral-900/10 overflow-hidden">
                    <table className="w-full text-left font-mono text-[11px] border-collapse">
                      <thead>
                        <tr className="bg-neutral-950 border-b border-neutral-900 text-neutral-400 text-[10px] uppercase font-bold tracking-wider">
                          <th className="py-3 px-4">Platform</th>
                          <th className="py-3 px-4">Package Name</th>
                          <th className="py-3 px-4">Cost (USD)</th>
                          <th className="py-3 px-4">Features count</th>
                          <th className="py-3 px-4">Promoted</th>
                          <th className="py-3 px-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {packages.map((pkg) => (
                          <tr key={pkg.id} className="border-b border-neutral-900/50 hover:bg-white/[0.01]">
                            <td className="py-3 px-4">
                              {pkg.platform === 'web' && (
                                <span className="px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-amber-400 font-bold uppercase text-[9px]">Web</span>
                              )}
                              {pkg.platform === 'ios' && (
                                <span className="px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/20 text-blue-400 font-bold uppercase text-[9px]">iOS</span>
                              )}
                              {pkg.platform === 'android' && (
                                <span className="px-2 py-0.5 rounded bg-green-500/10 border border-green-500/20 text-green-400 font-bold uppercase text-[9px]">Android</span>
                              )}
                            </td>
                            <td className="py-3 px-4 font-sans font-bold text-white text-xs">
                              {pkg.name}
                            </td>
                            <td className="py-3 px-4 font-sans font-bold text-gray-300">
                              ${pkg.price} <span className="text-[10px] text-gray-500 font-mono">/ {pkg.billingPeriod}</span>
                            </td>
                            <td className="py-3 px-4 text-gray-400 font-sans">
                              {pkg.features?.length || 0} features
                            </td>
                            <td className="py-3 px-4">
                              {pkg.popular ? (
                                <span className="text-orange-400 font-bold text-[10px] flex items-center gap-1 font-sans">
                                  ★ Popular
                                </span>
                              ) : (
                                <span className="text-gray-600 font-sans">—</span>
                              )}
                            </td>
                            <td className="py-3 px-4 text-right space-x-2">
                              <button
                                onClick={() => {
                                  setEditingPackage(pkg);
                                  setPkgFormName(pkg.name);
                                  setPkgFormPrice(pkg.price);
                                  setPkgFormBilling(pkg.billingPeriod);
                                  setPkgFormPlatform(pkg.platform);
                                  setPkgFormDescription(pkg.description);
                                  setPkgFormFeatures(pkg.features || []);
                                  setPkgFormNewFeature('');
                                  setPkgFormPopular(pkg.popular || false);
                                }}
                                className="p-1 text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 rounded transition cursor-pointer"
                                title="Edit Package Details"
                              >
                                <Edit className="h-4 w-4 inline" />
                              </button>
                              <button
                                onClick={() => {
                                  if (confirm(`Are you sure you want to permanently delete '${pkg.name}'?`)) {
                                    onDeletePackage(pkg.id);
                                  }
                                }}
                                className="p-1 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded transition cursor-pointer"
                                title="Delete Package"
                              >
                                <Trash2 className="h-4 w-4 inline" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Tab 13: ENTERPRISE TESTIMONIALS & FEEDBACKS MANAGER */}
        {activeTab === 'testimonials' && (
          <div id="testimonials-workspace" className="space-y-6 animate-in fade-in duration-200 text-left">
            {editingTestimonial !== null ? (
              /* TESTIMONIAL EDITOR FORM */
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  onSaveTestimonial({
                    ...editingTestimonial,
                    clientName: testFormClientName,
                    designation: testFormDesignation,
                    company: testFormCompany,
                    comment: testFormComment,
                    rating: testFormRating,
                    avatar: testFormAvatar
                  });
                  setEditingTestimonial(null);
                }}
                className="rounded-2xl border border-neutral-900 bg-neutral-900/20 p-6 space-y-6"
              >
                <div className="flex justify-between items-center border-b border-neutral-900 pb-3.5">
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                    {editingTestimonial.id ? "Edit Enterprise Feedback Spec" : "Add Enterprise Feedback Entry"}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setEditingTestimonial(null)}
                    className="text-xs font-semibold text-neutral-500 hover:text-white"
                  >
                    Cancel
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Client Name</label>
                    <input 
                      type="text" required
                      value={testFormClientName}
                      onChange={(e) => setTestFormClientName(e.target.value)}
                      placeholder="e.g. John Doe"
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Designation</label>
                    <input 
                      type="text" required
                      value={testFormDesignation}
                      onChange={(e) => setTestFormDesignation(e.target.value)}
                      placeholder="e.g. Chief Information Officer (CIO)"
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Company</label>
                    <input 
                      type="text" required
                      value={testFormCompany}
                      onChange={(e) => setTestFormCompany(e.target.value)}
                      placeholder="e.g. Healthcare Pioneers Inc."
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Rating (1 to 5 Stars)</label>
                    <select
                      value={testFormRating}
                      onChange={(e) => setTestFormRating(Number(e.target.value))}
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-neutral-300 focus:outline-none focus:border-blue-500"
                    >
                      <option value="5">5 Stars (Excellent)</option>
                      <option value="4">4 Stars (Very Good)</option>
                      <option value="3">3 Stars (Good)</option>
                      <option value="2">2 Stars (Fair)</option>
                      <option value="1">1 Star (Poor)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Avatar image URL</label>
                    <input 
                      type="text" required
                      value={testFormAvatar}
                      onChange={(e) => setTestFormAvatar(e.target.value)}
                      placeholder="https://images.unsplash.com/..."
                      className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-neutral-400 uppercase tracking-wide mb-1.5">Feedback / Review Comment</label>
                  <textarea 
                    rows={4} required
                    value={testFormComment}
                    onChange={(e) => setTestFormComment(e.target.value)}
                    placeholder="Provide detailed feedback text..."
                    className="w-full rounded-lg border border-neutral-800 bg-neutral-950 py-2 px-3 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-4">
                  <button
                    type="button"
                    onClick={() => setEditingTestimonial(null)}
                    className="px-4 py-2 border border-neutral-800 hover:bg-neutral-900 text-neutral-400 rounded-lg text-xs font-bold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-bold cursor-pointer"
                  >
                    {editingTestimonial.id ? "Save Changes" : "Create Feedback"}
                  </button>
                </div>
              </form>
            ) : (
              /* TESTIMONIALS DASHBOARD TABLE/LIST VIEW */
              <div className="space-y-6">
                {/* AI Testimonial Generator Card */}
                <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-4 space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="rounded-lg bg-blue-500/10 p-1.5 text-blue-400">
                      <Wand2 className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">AI Enterprise Feedback Generator</h4>
                      <p className="text-[10px] text-gray-500 mt-0.5">Use Gemini 3.5 Flash to automatically generate a highly realistic, professional business feedback testimonial.</p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <input 
                      type="text"
                      value={feedbackAiPrompt}
                      onChange={(e) => setFeedbackAiPrompt(e.target.value)}
                      placeholder="e.g. A review from a fintech CIO praising our banking integration performance and security..."
                      className="flex-1 rounded-lg border border-neutral-800 bg-neutral-950 py-1.5 px-3 text-xs text-white focus:outline-none focus:border-blue-500 placeholder-gray-600"
                      disabled={feedbackAiLoading}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          handleAiGenerateFeedback();
                        }
                      }}
                    />
                    <button
                      onClick={handleAiGenerateFeedback}
                      disabled={feedbackAiLoading || !feedbackAiPrompt.trim()}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-50 px-4 py-1.5 text-xs font-semibold text-white cursor-pointer select-none"
                    >
                      {feedbackAiLoading ? (
                        <>
                          <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                          Generating...
                        </>
                      ) : (
                        <>
                          <Wand2 className="h-3.5 w-3.5" />
                          Generate Feedback
                        </>
                      )}
                    </button>
                  </div>

                  {feedbackAiError && (
                    <p className="text-[10px] text-red-400 font-mono">{feedbackAiError}</p>
                  )}
                </div>

                <div className="flex justify-between items-center bg-white/[0.01] border border-white/5 p-4 rounded-xl">
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">Enterprise Feedbacks Console</h4>
                    <p className="text-[11px] text-gray-500 mt-1">Configure client reviews and partner feedbacks displayed on the homepage slider.</p>
                  </div>
                  <button
                    onClick={() => {
                      setEditingTestimonial({
                        id: '',
                        clientName: '',
                        designation: '',
                        company: '',
                        comment: '',
                        rating: 5,
                        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150'
                      });
                      setTestFormClientName('');
                      setTestFormDesignation('');
                      setTestFormCompany('');
                      setTestFormComment('');
                      setTestFormRating(5);
                      setTestFormAvatar('https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150');
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-xs font-bold uppercase tracking-wider text-white rounded-lg cursor-pointer"
                  >
                    <Plus className="h-4 w-4" /> Add Feedback Profile
                  </button>
                </div>

                {testimonials.length === 0 ? (
                  <div className="text-center py-12 border border-neutral-900 rounded-xl bg-neutral-950/20">
                    <MessageSquare className="h-8 w-8 text-neutral-600 mx-auto mb-3" />
                    <p className="text-xs text-neutral-400">No feedbacks configured in local database.</p>
                  </div>
                ) : (
                  <div className="rounded-xl border border-neutral-900 bg-neutral-900/10 overflow-hidden">
                    <table className="w-full text-left font-mono text-[11px] border-collapse">
                      <thead>
                        <tr className="bg-neutral-950 border-b border-neutral-900 text-neutral-400 text-[10px] uppercase font-bold tracking-wider">
                          <th className="py-3 px-4">Client</th>
                          <th className="py-3 px-4">Company & Position</th>
                          <th className="py-3 px-4">Review Preview</th>
                          <th className="py-3 px-4">Rating</th>
                          <th className="py-3 px-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {testimonials.map((test) => (
                          <tr key={test.id} className="border-b border-neutral-900/50 hover:bg-white/[0.01]">
                            <td className="py-3 px-4 flex items-center gap-2">
                              <img src={test.avatar} alt="" className="h-6 w-6 rounded-full object-cover border border-white/10" />
                              <span className="font-sans font-bold text-white text-xs">{test.clientName}</span>
                            </td>
                            <td className="py-3 px-4 font-sans text-gray-300">
                              <span className="text-xs font-semibold">{test.designation}</span>
                              <span className="block text-[10px] text-gray-500">{test.company}</span>
                            </td>
                            <td className="py-3 px-4 font-sans text-gray-400 max-w-xs truncate" title={test.comment}>
                              {test.comment}
                            </td>
                            <td className="py-3 px-4 text-yellow-400 font-sans font-bold text-xs">
                              {"★".repeat(test.rating)}
                            </td>
                            <td className="py-3 px-4 text-right space-x-2">
                              <button
                                onClick={() => {
                                  setEditingTestimonial(test);
                                  setTestFormClientName(test.clientName);
                                  setTestFormDesignation(test.designation);
                                  setTestFormCompany(test.company);
                                  setTestFormComment(test.comment);
                                  setTestFormRating(test.rating);
                                  setTestFormAvatar(test.avatar);
                                }}
                                className="p-1 text-blue-400 hover:text-blue-300 hover:bg-blue-500/10 rounded transition cursor-pointer"
                                title="Edit Feedback"
                              >
                                <Edit className="h-4 w-4 inline" />
                              </button>
                              <button
                                onClick={() => {
                                  if (confirm(`Are you sure you want to permanently delete feedback from '${test.clientName}'?`)) {
                                    onDeleteTestimonial(test.id);
                                  }
                                }}
                                className="p-1 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded transition cursor-pointer"
                                title="Delete Feedback"
                              >
                                <Trash2 className="h-4 w-4 inline" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
        {/* Tab 14: CUSTOMER AI & REAL-TIME CHATBOT WORKSPACE */}
        {activeTab === 'chatbot' && (
          <div id="chatbot-workspace" className="space-y-6 animate-in fade-in duration-200 text-left">
            
            {/* SUB-TAB NAVIGATOR */}
            <div className="flex border-b border-neutral-900 pb-px space-x-6">
              <button
                onClick={() => setChatbotActiveTab('inbox')}
                className={`pb-3 text-xs font-bold uppercase tracking-wider border-b-2 transition ${
                  chatbotActiveTab === 'inbox'
                    ? 'border-blue-500 text-white'
                    : 'border-transparent text-neutral-400 hover:text-white'
                }`}
              >
                💬 Support Desk Inbox
              </button>
              <button
                onClick={() => setChatbotActiveTab('customization')}
                className={`pb-3 text-xs font-bold uppercase tracking-wider border-b-2 transition ${
                  chatbotActiveTab === 'customization'
                    ? 'border-blue-500 text-white'
                    : 'border-transparent text-neutral-400 hover:text-white'
                }`}
              >
                ⚙️ Chatbot Configurations & Persona
              </button>
            </div>

            {/* SUB-VIEW 1: LIVE INBOX SUPPORT PANEL */}
            {chatbotActiveTab === 'inbox' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-[550px] rounded-2xl border border-neutral-900 bg-neutral-900/10 overflow-hidden">
                
                {/* SESSIONS BAR COLUMN (4 cols) */}
                <div className="lg:col-span-4 border-r border-neutral-950 flex flex-col bg-[#0b0b0d]">
                  {/* SESSION SEARCH */}
                  <div className="p-4 border-b border-neutral-950 space-y-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-3.5 w-3.5 text-gray-500" />
                      <input
                        type="text"
                        value={chatSearchText}
                        onChange={e => setChatSearchText(e.target.value)}
                        placeholder="Search visitor sessions..."
                        className="w-full pl-9 pr-4 py-2 text-xs bg-white/5 border border-white/5 rounded-lg placeholder-gray-500 text-white focus:outline-none focus:border-blue-500/50"
                      />
                    </div>
                  </div>

                  {/* ACTIVE CHATS LIST */}
                  <div className="flex-grow overflow-y-auto max-h-[480px] p-2 space-y-1">
                    {chatSessions.length === 0 ? (
                      <div className="p-8 text-center text-gray-500 text-xs space-y-2">
                        <Bot className="h-8 w-8 text-neutral-700 mx-auto animate-pulse" />
                        <p>No active customer chat tunnels found.</p>
                      </div>
                    ) : (
                      chatSessions
                        .filter(sess => 
                          sess.clientName.toLowerCase().includes(chatSearchText.toLowerCase()) ||
                          sess.id.includes(chatSearchText)
                        )
                        .map(sess => {
                          const isSelected = activeChatSessionId === sess.id;
                          return (
                            <button
                              key={sess.id}
                              onClick={() => {
                                setActiveChatSessionId(sess.id);
                                // Set unread count to 0 locally immediately
                                setChatSessions(prev => prev.map(s => s.id === sess.id ? { ...s, unreadCount: 0 } : s));
                              }}
                              className={`w-full text-left p-3.5 rounded-xl transition-all ${
                                isSelected 
                                  ? 'bg-blue-600/15 border border-blue-500/30' 
                                  : 'border border-transparent hover:bg-white/[0.02]'
                              }`}
                            >
                              <div className="flex justify-between items-start mb-1.5">
                                <span className="text-xs font-bold text-white tracking-tight">{sess.clientName}</span>
                                <span className="text-[9px] font-mono text-gray-500">
                                  {new Date(sess.updatedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                              </div>
                              
                              <p className="text-[11px] text-gray-400 truncate mb-2">
                                {sess.lastMessageText || "Session initialized"}
                              </p>

                              <div className="flex justify-between items-center">
                                {/* STATUS BADGE */}
                                {sess.status === 'active_bot' ? (
                                  <span className="text-[9px] px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-400 border border-blue-500/20 font-medium">
                                    AI Active
                                  </span>
                                ) : sess.status === 'waiting_for_agent' ? (
                                  <span className="text-[9px] px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/20 font-bold animate-pulse">
                                    PENDING AGENT
                                  </span>
                                ) : sess.status === 'chatting_with_agent' ? (
                                  <span className="text-[9px] px-2 py-0.5 rounded-md bg-green-500/10 text-green-400 border border-green-500/20 font-medium">
                                    LIVE CHAT
                                  </span>
                                ) : (
                                  <span className="text-[9px] px-2 py-0.5 rounded-md bg-neutral-800 text-neutral-400 border border-neutral-700 font-medium">
                                    RESOLVED
                                  </span>
                                )}

                                {/* UNREAD ALERT */}
                                {sess.unreadCount > 0 && (
                                  <span className="h-4 min-w-4 px-1 rounded-full bg-red-500 text-[9px] font-bold text-white flex items-center justify-center">
                                    {sess.unreadCount}
                                  </span>
                                )}
                              </div>
                            </button>
                          );
                        })
                    )}
                  </div>
                </div>

                {/* ACTIVE CONVERSATION CORE VIEW (8 cols) */}
                <div className="lg:col-span-8 flex flex-col bg-[#070709]">
                  {activeChatSessionId ? (
                    (() => {
                      const currentSess = chatSessions.find(s => s.id === activeChatSessionId);
                      if (!currentSess) return null;
                      return (
                        <div className="flex flex-col h-full">
                          {/* PANEL HEADER WITH CONTROLS */}
                          <div className="p-4 border-b border-neutral-900 bg-[#09090b] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="space-y-1">
                              <div className="flex items-center gap-2">
                                <h3 className="text-xs font-bold text-white uppercase tracking-wider">{currentSess.clientName}</h3>
                                <span className="text-[9px] px-1.5 py-0.5 bg-neutral-800 text-neutral-400 rounded font-mono">
                                  ID: {currentSess.id}
                                </span>
                              </div>
                              <div className="flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-gray-400">
                                <span className="flex items-center gap-1">
                                  <span className="text-gray-600 font-bold uppercase text-[8px]">Email:</span>
                                  <a href={`mailto:${currentSess.clientEmail}`} className="text-blue-400 hover:underline">{currentSess.clientEmail || 'N/A'}</a>
                                </span>
                                {currentSess.clientWhatsapp && (
                                  <span className="flex items-center gap-1">
                                    <span className="text-green-600 font-bold uppercase text-[8px]">WhatsApp:</span>
                                    <span className="text-green-400 font-mono">{currentSess.clientWhatsapp}</span>
                                  </span>
                                )}
                              </div>
                            </div>

                            {/* WORKSPACE ACTIONS */}
                            <div className="flex flex-wrap items-center gap-1.5">
                              {currentSess.status === 'waiting_for_agent' && (
                                <button
                                  onClick={() => handleUpdateSessionStatus(currentSess.id, 'chatting_with_agent')}
                                  className="px-2.5 py-1 text-[10px] font-bold bg-green-600 hover:bg-green-500 text-white rounded transition"
                                >
                                  Takeover Chat
                                </button>
                              )}
                              
                              {currentSess.status === 'chatting_with_agent' && (
                                <button
                                  onClick={() => handleUpdateSessionStatus(currentSess.id, 'active_bot')}
                                  className="px-2.5 py-1 text-[10px] font-bold bg-blue-600 hover:bg-blue-500 text-white rounded transition"
                                  title="Let AI take over"
                                >
                                  Return to AI Bot
                                </button>
                              )}

                              {currentSess.status !== 'resolved' ? (
                                <button
                                  onClick={() => handleUpdateSessionStatus(currentSess.id, 'resolved')}
                                  className="px-2.5 py-1 text-[10px] font-bold bg-neutral-800 hover:bg-neutral-700 text-gray-300 border border-neutral-700 rounded transition"
                                >
                                  Mark Resolved
                                </button>
                              ) : (
                                <button
                                  onClick={() => handleUpdateSessionStatus(currentSess.id, 'chatting_with_agent')}
                                  className="px-2.5 py-1 text-[10px] font-bold bg-indigo-600 hover:bg-indigo-500 text-white rounded transition"
                                >
                                  Re-open Session
                                </button>
                              )}

                              <button
                                onClick={() => handleDeleteSession(currentSess.id)}
                                className="p-1 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded transition"
                                title="Delete Conversation Logs"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>

                          {/* CONVERSATION HISTORY BUBBLES */}
                          <div className="flex-grow overflow-y-auto max-h-[350px] min-h-[350px] p-4 space-y-3.5 bg-[#050507]">
                            {chatMessages.length === 0 ? (
                              <div className="flex h-full items-center justify-center text-xs text-neutral-600">
                                Connecting to message pipeline...
                              </div>
                            ) : (
                              chatMessages.map(msg => {
                                const isClient = msg.sender === 'client';
                                const isAdmin = msg.sender === 'admin';
                                const isBot = msg.sender === 'bot';

                                return (
                                  <div
                                    key={msg.id}
                                    className={`flex items-start gap-2.5 ${
                                      isClient ? 'justify-start' : 'justify-end'
                                    }`}
                                  >
                                    {isClient && (
                                      <div className="h-7 w-7 rounded-full bg-blue-900 flex items-center justify-center text-[10px] font-bold text-white border border-blue-500/20">
                                        CL
                                      </div>
                                    )}
                                    <div
                                      className={`max-w-[70%] rounded-xl p-3 text-xs shadow-md ${
                                        isClient
                                          ? 'bg-neutral-800 text-gray-200 border border-neutral-700 rounded-tl-none'
                                          : isAdmin
                                          ? 'bg-indigo-600 text-white rounded-tr-none'
                                          : 'bg-blue-950/40 text-blue-100 border border-blue-500/20 rounded-tr-none'
                                      }`}
                                    >
                                      <div className="flex justify-between items-center mb-1 gap-4">
                                        <span className="font-bold text-[10px] uppercase tracking-wider text-gray-400">
                                          {isClient ? "Customer Client" : isAdmin ? "You (Admin Support)" : "Koushik AI Bot"}
                                        </span>
                                        <span className="text-[8px] text-gray-500 font-mono">
                                          {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </span>
                                      </div>
                                      <p className="whitespace-pre-line leading-relaxed">{msg.text}</p>
                                    </div>
                                    {!isClient && (
                                      <div className="h-7 w-7 rounded-full bg-indigo-900 flex items-center justify-center text-[10px] font-bold text-white border border-indigo-500/20">
                                        {isAdmin ? "AD" : "AI"}
                                      </div>
                                    )}
                                  </div>
                                );
                              })
                            )}
                          </div>

                          {/* REPLY COMPOSITION FORM */}
                          <div className="p-4 bg-[#09090b] border-t border-neutral-900">
                            {currentSess.status === 'resolved' ? (
                              <div className="p-3 bg-neutral-900/50 border border-neutral-800 rounded-xl text-center text-xs text-neutral-500">
                                This conversation session has been marked as resolved. Re-open or takeover to continue.
                              </div>
                            ) : (
                              <form onSubmit={handleAdminSendReply} className="flex gap-2">
                                <input
                                  type="text"
                                  value={adminReplyText}
                                  onChange={e => setAdminReplyText(e.target.value)}
                                  placeholder={
                                    currentSess.status === 'active_bot'
                                      ? "Type to takeover and reply directly..."
                                      : "Type message to Customer..."
                                  }
                                  className="flex-grow text-xs px-3.5 py-2.5 rounded-xl border border-neutral-800 bg-[#060608] text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50"
                                />
                                <button
                                  type="submit"
                                  disabled={!adminReplyText.trim()}
                                  className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-neutral-800 disabled:text-gray-600 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5"
                                >
                                  <Send className="h-3.5 w-3.5" />
                                  <span>Send</span>
                                </button>
                              </form>
                            )}
                          </div>
                        </div>
                      );
                    })()
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full p-8 text-center text-neutral-600 space-y-2">
                      <MessageSquare className="h-10 w-10 text-neutral-800" />
                      <p className="text-xs font-semibold">No active chat selected.</p>
                      <p className="text-[11px] text-neutral-700">Choose a client tunnel from the left rail to view chat history and begin replying.</p>
                    </div>
                  )}
                </div>

              </div>
            )}

            {/* SUB-VIEW 2: CHATBOT CONFIGURATIONS */}
            {chatbotActiveTab === 'customization' && chatbotConfig && (
              <form onSubmit={handleSaveChatbotConfig} className="rounded-2xl border border-neutral-900 bg-[#0a0a0c] p-6 space-y-6">
                
                {/* GLOBAL TOGGLE */}
                <div className="flex items-center justify-between border-b border-neutral-900 pb-4">
                  <div>
                    <h3 className="text-sm font-bold text-white">Enable Customer Chat Widget</h3>
                    <p className="text-xs text-gray-500 mt-1">When toggled off, the float customer widget will be hidden globally.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setChatbotConfig(prev => prev ? { ...prev, enabled: !prev.enabled } : null)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
                      chatbotConfig.enabled ? 'bg-blue-600' : 'bg-neutral-800'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                        chatbotConfig.enabled ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* LEFT INPUTS */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                        Bot Name Identifier
                      </label>
                      <input
                        type="text"
                        value={chatbotConfig.botName}
                        onChange={e => setChatbotConfig(prev => prev ? { ...prev, botName: e.target.value } : null)}
                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-neutral-800 bg-[#060608] text-white focus:outline-none focus:border-blue-500/50"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                        Bot Avatar Media URL
                      </label>
                      <input
                        type="text"
                        value={chatbotConfig.botAvatar}
                        onChange={e => setChatbotConfig(prev => prev ? { ...prev, botAvatar: e.target.value } : null)}
                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-neutral-800 bg-[#060608] text-white focus:outline-none focus:border-blue-500/50"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                          Response Tone preset
                        </label>
                        <select
                          value={chatbotConfig.tone}
                          onChange={e => setChatbotConfig(prev => prev ? { ...prev, tone: e.target.value as any } : null)}
                          className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-neutral-800 bg-[#060608] text-white focus:outline-none focus:border-blue-500/50"
                        >
                          <option value="friendly">Friendly & Warm</option>
                          <option value="professional">Professional & Polite</option>
                          <option value="technical">Strict & Technical</option>
                          <option value="playful">Playful & Humorous</option>
                          <option value="sales">Sales & Lead Driven</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                          Simulated Delay (Secs)
                        </label>
                        <input
                          type="number"
                          min="0"
                          max="10"
                          step="0.5"
                          value={(chatbotConfig.autoReplyDelay || 1000) / 1000}
                          onChange={e => {
                            const secs = parseFloat(e.target.value) || 0;
                            setChatbotConfig(prev => prev ? { ...prev, autoReplyDelay: secs * 1000 } : null);
                          }}
                          className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-neutral-800 bg-[#060608] text-white focus:outline-none focus:border-blue-500/50"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                        AI-to-Human Escalation Keywords
                      </label>
                      <input
                        type="text"
                        value={chatbotConfig.transferKeywords ? chatbotConfig.transferKeywords.join(', ') : ''}
                        onChange={e => {
                          const keywords = e.target.value.split(',').map(k => k.trim()).filter(Boolean);
                          setChatbotConfig(prev => prev ? { ...prev, transferKeywords: keywords } : null);
                        }}
                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-neutral-800 bg-[#060608] text-white focus:outline-none focus:border-blue-500/50"
                        placeholder="support, admin, representative, human, live agent"
                      />
                      <p className="text-[10px] text-gray-500 mt-1">Comma-separated triggers that automatically page an active administrator.</p>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                        Widget Primary Brand Color
                      </label>
                      <div className="flex items-center gap-3">
                        <input
                          type="color"
                          value={chatbotConfig.themeColor || '#2563eb'}
                          onChange={e => setChatbotConfig(prev => prev ? { ...prev, themeColor: e.target.value } : null)}
                          className="h-9 w-9 rounded cursor-pointer border-0 bg-transparent"
                        />
                        <input
                          type="text"
                          value={chatbotConfig.themeColor || '#2563eb'}
                          onChange={e => setChatbotConfig(prev => prev ? { ...prev, themeColor: e.target.value } : null)}
                          placeholder="#2563eb"
                          className="w-24 text-xs px-2 py-2 rounded-lg border border-neutral-800 bg-[#060608] text-white uppercase font-mono focus:outline-none focus:border-blue-500/50"
                        />
                        <div className="flex items-center gap-1">
                          {['#2563eb', '#6366f1', '#10b981', '#f43f5e', '#f59e0b', '#a855f7'].map(c => (
                            <button
                              key={c}
                              type="button"
                              onClick={() => setChatbotConfig(prev => prev ? { ...prev, themeColor: c } : null)}
                              className="w-4 h-4 rounded-full border border-neutral-900 hover:scale-110 active:scale-95 transition"
                              style={{ backgroundColor: c }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* RIGHT INPUTS */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                        First Welcome Greeting Message
                      </label>
                      <textarea
                        value={chatbotConfig.welcomeMessage}
                        onChange={e => setChatbotConfig(prev => prev ? { ...prev, welcomeMessage: e.target.value } : null)}
                        rows={3}
                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-neutral-800 bg-[#060608] text-white focus:outline-none focus:border-blue-500/50 resize-none font-sans"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                        Offline Support Notice / Backup Info
                      </label>
                      <textarea
                        value={chatbotConfig.offlineMessage || ''}
                        onChange={e => setChatbotConfig(prev => prev ? { ...prev, offlineMessage: e.target.value } : null)}
                        rows={3}
                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-neutral-800 bg-[#060608] text-white focus:outline-none focus:border-blue-500/50 resize-none font-sans"
                        placeholder="e.g. All representatives are away. Leave your messages; we will reply via email/WhatsApp shortly."
                      />
                      <p className="text-[10px] text-gray-500 mt-1">This is displayed at the top of the chat widget for clients waiting for live agent connection.</p>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1.5 flex items-center justify-between">
                        <span>Gemini AI Persona & Context Directives</span>
                        <span className="text-[10px] text-blue-400 font-mono normal-case tracking-normal">@google/genai</span>
                      </label>
                      <textarea
                        value={chatbotConfig.systemPrompt}
                        onChange={e => setChatbotConfig(prev => prev ? { ...prev, systemPrompt: e.target.value } : null)}
                        rows={4}
                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-neutral-800 bg-[#060608] text-white focus:outline-none focus:border-blue-500/50 font-mono leading-relaxed"
                        required
                      />
                      <p className="text-[10px] text-gray-500 mt-1">Overrides how Gemini structures responses and frames company knowledge.</p>
                    </div>
                  </div>

                  {/* CLICKABLE SUGGESTION CHIPS */}
                  <div className="md:col-span-2 space-y-2 border-t border-neutral-900 pt-4">
                    <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider">
                      Custom Quick Suggestion Questions
                    </label>
                    <p className="text-[11px] text-gray-500">
                      These pre-defined options appear as clickable quick-reply pills above the text-input inside the chat widget.
                    </p>
                    <div className="flex flex-wrap gap-2 py-1">
                      {chatbotConfig.suggestedQuestions && chatbotConfig.suggestedQuestions.map((q, qidx) => (
                        <span key={qidx} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-950/40 text-blue-300 border border-blue-900/40 text-xs">
                          <span>{q}</span>
                          <button
                            type="button"
                            onClick={() => {
                              const updated = chatbotConfig.suggestedQuestions.filter((_, idx) => idx !== qidx);
                              setChatbotConfig(prev => prev ? { ...prev, suggestedQuestions: updated } : null);
                            }}
                            className="text-blue-400 hover:text-white transition"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </span>
                      ))}
                      {(!chatbotConfig.suggestedQuestions || chatbotConfig.suggestedQuestions.length === 0) && (
                        <span className="text-xs text-neutral-600">No custom questions added yet.</span>
                      )}
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        id="new-suggested-question-input"
                        placeholder="Type preset question (e.g. 'How much does a web app cost?') and press Add"
                        className="flex-grow text-xs px-3.5 py-2.5 rounded-xl border border-neutral-800 bg-[#060608] text-white focus:outline-none focus:border-blue-500/50"
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            const target = e.currentTarget;
                            const value = target.value.trim();
                            if (value) {
                              const updated = [...(chatbotConfig.suggestedQuestions || []), value];
                              setChatbotConfig(prev => prev ? { ...prev, suggestedQuestions: updated } : null);
                              target.value = '';
                            }
                          }
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const input = document.getElementById('new-suggested-question-input') as HTMLInputElement;
                          const value = input?.value.trim();
                          if (value) {
                            const updated = [...(chatbotConfig.suggestedQuestions || []), value];
                            setChatbotConfig(prev => prev ? { ...prev, suggestedQuestions: updated } : null);
                            input.value = '';
                          }
                        }}
                        className="px-4 py-2.5 bg-neutral-900 border border-neutral-800 hover:bg-neutral-800 text-white rounded-xl text-xs transition whitespace-nowrap"
                      >
                        Add Question
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-4 border-t border-neutral-900">
                  <button
                    type="submit"
                    disabled={isSavingConfig}
                    className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 disabled:bg-neutral-800 disabled:text-gray-600 text-white rounded-xl text-xs font-bold transition flex items-center gap-2"
                  >
                    {isSavingConfig ? "Saving Changes..." : "Save Chatbot Settings"}
                  </button>
                </div>

              </form>
            )}

          </div>
        )}

      </main>

    </div>
  );
}
