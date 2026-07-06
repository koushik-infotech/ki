import React, { useState } from 'react';
import { 
  ChevronRight, 
  Cpu, 
  Smartphone, 
  Layers, 
  ShieldCheck, 
  Zap, 
  TrendingUp, 
  Award, 
  ChevronDown, 
  Clock, 
  ArrowRight,
  Sparkles,
  Lock,
  Code2,
  GitBranch,
  Rocket
} from 'lucide-react';
import { AppItem, BlogPost, Testimonial, FAQItem, WebsiteSettings } from '../types';

interface HomeProps {
  onNavigate: (path: string) => void;
  featuredApps: AppItem[];
  latestApps: AppItem[];
  testimonials: Testimonial[];
  faqs: FAQItem[];
  latestBlogs: BlogPost[];
  settings?: WebsiteSettings;
}

export default function HomeSections({ onNavigate, featuredApps, latestApps, testimonials, faqs, latestBlogs, settings }: HomeProps) {
  const [activeFaq, setActiveFaq] = useState<string | null>(null);
  const custom = settings?.pageCustomizations?.home;

  const stats = [
    { value: "5M+", label: "Store Downloads", sub: "Organic installs verified" },
    { value: "4.8★", label: "App Rating Average", sub: "Across 250,000+ reviews" },
    { value: "99.9%", label: "System SLA Uptime", sub: "Cloudflare distributed edge" },
    { value: "15+", label: "SaaS Enterprise Partners", sub: "Global shipping scale" }
  ];

  const valueProps = [
    {
      icon: <Lock className="h-6 w-6 text-sky-400" />,
      title: "Zero-Knowledge Encryption",
      desc: "Architecting local secure storage vaults with client-side AES-GCM 256 keys to guarantee customer privacy."
    },
    {
      icon: <Zap className="h-6 w-6 text-indigo-400" />,
      title: "Serverless Native Orchestration",
      desc: "Connecting apps directly to ultra-fast globally distributed Cloudflare edge endpoints for sub-50ms latency response."
    },
    {
      icon: <Layers className="h-6 w-6 text-purple-400" />,
      title: "Kotlin Multiplatform Pioneers",
      desc: "Sharing up to 80% business model code while rendering native SwiftUI (iOS) and Jetpack Compose (Android)."
    },
    {
      icon: <TrendingUp className="h-6 w-6 text-emerald-400" />,
      title: "Store Optimization Driven",
      desc: "Optimizing index structures and localized play store descriptors to scale organic downloads rapidly."
    }
  ];

  const technologies = [
    { name: "Kotlin Native", category: "Android & KMP" },
    { name: "SwiftUI / Swift", category: "iOS Core" },
    { name: "Jetpack Compose", category: "Android UI" },
    { name: "Flutter", category: "Hybrid" },
    { name: "React Native", category: "Hybrid" },
    { name: "Cloudflare Workers", category: "Serverless" },
    { name: "Hono Framework", category: "API Router" },
    { name: "Drizzle ORM", category: "Database" },
    { name: "PostgreSQL / D1", category: "Database" },
    { name: "Node.js / Express", category: "Backend" }
  ];

  const processSteps = [
    { step: "01", title: "Product Discovery", desc: "Collaborating to document specifications, user journeys, and wireframe prototypes." },
    { step: "02", title: "Technical Architecture", desc: "Structuring offline caches, cloud DB integrations, and API schema definitions." },
    { step: "03", title: "High-Polish UI/UX", desc: "Styling responsive, fast, high-contrast visual screens with custom layouts." },
    { step: "04", title: "Engineering & QA", desc: "Rigorous typing, automated continuous integration, and beta flight testing." },
    { step: "05", title: "Store Deployment", desc: "Preparing ASO metadata, privacy compliances, and submitting to Apple & Google." },
    { step: "06", title: "Scale & SLA Maintenance", desc: "Real-time crash tracking, API optimization, and security updates." }
  ];

  return (
    <div className="w-full">
      {/* 1. HERO SECTION */}
      <section id="home-hero" className="relative overflow-hidden bg-[#050505] py-24 md:py-32">
        {/* Background Glow Decor */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            {/* Tagline Badge */}
            <span className="px-3 py-1 border border-blue-500/30 bg-blue-500/5 text-blue-400 text-[10px] uppercase tracking-widest rounded-full mb-6 inline-block font-semibold">
              {custom?.heroTagline || "Enterprise-Grade Development"}
            </span>

            {/* Display Heading */}
            <h1 className="mt-6 font-sans text-5xl sm:text-7xl font-bold tracking-tighter leading-[1.1] mb-6 max-w-4xl mx-auto text-white">
              {custom?.heroTitle || "Architecting Premium Mobile Experiences."}
            </h1>

            {/* Subheading */}
            <p className="mx-auto mt-6 max-w-2xl text-base md:text-lg text-gray-400 leading-relaxed">
              {custom?.heroSubheading || "High-performance Android and iOS solutions built with Next.js, Cloudflare Edge, and D1 Database. Scalable, secure, and fully manageable through our proprietary CMS."}
            </p>

            {/* Trusted indicators */}
            <div className="flex items-center justify-center gap-4 mb-10 mt-10">
              <div className="flex items-center -space-x-2">
                <div className="w-8 h-8 rounded-full border-2 border-[#050505] bg-gray-800 flex items-center justify-center text-[10px] text-white font-mono">JS</div>
                <div className="w-8 h-8 rounded-full border-2 border-[#050505] bg-gray-700 flex items-center justify-center text-[10px] text-white font-mono">TS</div>
                <div className="w-8 h-8 rounded-full border-2 border-[#050505] bg-gray-600 flex items-center justify-center text-[10px] text-white font-mono">CF</div>
              </div>
              <span className="text-xs text-gray-500 uppercase tracking-widest font-semibold">Trusted by 50+ Global Enterprises</span>
            </div>

            {/* Button Actions */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <button
                id="btn-hero-portfolio"
                onClick={() => onNavigate('/apps')}
                className="px-6 py-3 bg-white text-black rounded-full font-bold hover:bg-gray-200 text-sm transition-all duration-200 cursor-pointer shadow-lg shadow-white/5 flex items-center gap-2"
              >
                Explore App Showcase
                <ArrowRight className="h-4 w-4" />
              </button>
              
              <button
                id="btn-hero-consult"
                onClick={() => onNavigate('/contact')}
                className="px-6 py-3 border border-white/10 hover:border-white/20 bg-white/5 rounded-full font-semibold text-gray-300 hover:text-white transition-all duration-200 cursor-pointer text-sm"
              >
                Request Consultation
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATISTICS COUNTER */}
      {custom?.showStats !== false && (
        <section id="home-stats" className="border-t border-white/5 bg-white/[0.02] py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              {stats.map((stat, idx) => (
                <div key={idx} className="text-center border-r last:border-0 border-white/5 px-4">
                  <span className="block text-4xl font-bold text-white tracking-tight">
                    {stat.value}
                  </span>
                  <span className="block mt-2 text-xs text-gray-500 uppercase tracking-tighter font-semibold">
                    {stat.label}
                  </span>
                  <span className="block mt-1 text-[10px] text-gray-600 font-mono uppercase">
                    {stat.sub}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3. WHY CHOOSE US */}
      <section id="home-why" className="border-t border-white/10 bg-[#050505] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-3xl font-extrabold tracking-tight text-white">
              Why Top Product Teams Partner with {settings?.company?.name || "Koushik Infotech"}
            </h2>
            <p className="mt-4 text-sm text-gray-400">
              We don't simply write layout blocks; we structure optimized mobile clients paired with reliable, globally-synchronized distributed cloud backends.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {valueProps.map((prop, idx) => (
              <div key={idx} className="rounded-xl border border-white/10 bg-white/[0.02] p-6 hover:border-white/20 hover:bg-white/[0.04] transition duration-200 shadow-lg shadow-black/40">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-white/5 text-blue-400">
                  {prop.icon}
                </div>
                <h3 className="text-md font-bold text-white tracking-tight">{prop.title}</h3>
                <p className="mt-2 text-xs text-gray-400 leading-relaxed">{prop.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED APPS PREVIEW */}
      <section id="home-featured-apps" className="border-t border-white/10 bg-[#050505]/40 backdrop-blur-md py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-white">
                Featured Web & App Productions
              </h2>
              <p className="mt-2 text-sm text-gray-400">
                A highly-polished selection of responsive website designs, enterprise web applications, mobile utilities, and business products crafted by our core engineering team.
              </p>
            </div>
            <button
              id="btn-view-all-apps"
              onClick={() => onNavigate('/apps')}
              className="mt-4 sm:mt-0 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 transition cursor-pointer"
            >
              View Full Production Catalog
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featuredApps.slice(0, 3).map((app) => (
              <div 
                id={`featured-app-${app.id}`}
                key={app.id} 
                className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0a] shadow-xl shadow-black/50 transition duration-300 hover:border-white/20 hover:-translate-y-1"
              >
                {/* Banner */}
                <div className="relative h-44 w-full overflow-hidden bg-[#0d0d0d]">
                  <img 
                      src={app.banner} 
                      alt={app.name} 
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-3 left-3 rounded-md bg-[#050505]/85 px-2.5 py-1 text-[10px] font-bold text-blue-400 uppercase tracking-widest">
                      {app.category}
                    </div>
                    {/* Platform Indicator */}
                    <div className="absolute top-3 right-3 flex items-center justify-center rounded-md bg-[#050505]/85 p-1.5 border border-white/10">
                      {app.platform === 'android' ? (
                        <span className="text-[10px] text-green-400 font-mono font-bold uppercase">Android Only</span>
                      ) : app.platform === 'ios' ? (
                        <span className="text-[10px] text-blue-400 font-mono font-bold uppercase">iOS Core</span>
                      ) : app.platform === 'web' ? (
                        <span className="text-[10px] text-amber-400 font-mono font-bold uppercase">Website / SaaS</span>
                      ) : (
                        <span className="text-[10px] text-purple-400 font-mono font-bold uppercase">Cross-Platform</span>
                      )}
                    </div>
                  </div>

                {/* Info block */}
                <div className="p-6">
                  <div className="flex items-center gap-3">
                    <img 
                      src={app.icon} 
                      alt={app.name} 
                      className="h-12 w-12 rounded-xl object-cover border border-white/10"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h3 className="text-md font-bold text-white group-hover:text-blue-400 transition">
                        {app.name}
                      </h3>
                      <span className="text-[10px] text-gray-500 font-mono">
                        by {app.developer} &bull; v{app.version}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-xs text-gray-400 leading-relaxed line-clamp-2">
                    {app.shortDescription}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-white/5 pt-4">
                    <div className="flex items-center gap-1.5 text-xs text-gray-300">
                      <span className="font-bold text-white">{app.rating}</span>
                      <span className="text-yellow-500">★</span>
                      <span className="text-gray-500">({app.downloads} downloads)</span>
                    </div>
                    
                    <button
                      id={`btn-open-app-${app.id}`}
                      onClick={() => onNavigate(`/apps/${app.slug}`)}
                      className="inline-flex h-8 items-center justify-center rounded-full bg-white text-black hover:bg-gray-200 px-4 text-xs font-bold transition cursor-pointer"
                    >
                      Store Page
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. DEVELOPMENT PROCESS */}
      <section id="home-process" className="border-t border-white/10 bg-[#050505] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold tracking-tight text-white">
              {custom?.processTitle || "The Production Lifecycle"}
            </h2>
            <p className="mt-4 text-sm text-gray-400">
              {custom?.processSubheading || "Our structured build workflow guarantees continuous alignment, rapid regression checks, and predictable delivery timetables."}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step, idx) => (
              <div key={idx} className="relative rounded-xl border border-white/5 bg-white/[0.02] p-6 shadow-md">
                <span className="absolute top-4 right-4 font-mono text-3xl font-bold text-gray-800">
                  {step.step}
                </span>
                <h3 className="text-md font-bold text-white tracking-tight mt-2">{step.title}</h3>
                <p className="mt-3 text-xs leading-relaxed text-gray-400">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. TECHNOLOGY STACK */}
      <section id="home-tech" className="border-t border-white/10 bg-[#050505]/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3 lg:items-center">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-white">
                Our Standard Technology Core
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-gray-400">
                We avoid outdated code bases. We deploy lightweight, reactive, static, and severless native compilers to guarantee minimum battery consumption, high UI frame cycles, and total secure execution.
              </p>
              <div className="mt-6 flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-500 animate-pulse" />
                <span className="font-mono text-[10px] tracking-wider uppercase text-blue-400">Production-Certified Stack</span>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {technologies.map((tech, idx) => (
                  <div key={idx} className="rounded-xl border border-white/5 bg-white/[0.02] p-4 text-center hover:border-white/15 transition">
                    <span className="block text-xs font-bold text-white font-mono">{tech.name}</span>
                    <span className="block mt-1 text-[10px] text-gray-500 tracking-wide uppercase">{tech.category}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS */}
      <section id="home-testimonials" className="border-t border-white/10 bg-[#050505] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-extrabold tracking-tight text-white">
              Enterprise Feedbacks
            </h2>
            <p className="mt-4 text-sm text-gray-400">
              See what lead technology and project directors say about cooperating with our core consulting and engineering departments.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {testimonials.map((test) => (
              <div key={test.id} className="rounded-2xl border border-white/10 bg-[#0a0a0a] p-8 flex flex-col justify-between shadow-xl shadow-black/50">
                <div>
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: test.rating }).map((_, i) => (
                      <span key={i} className="text-yellow-500 text-sm">★</span>
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed text-gray-300 italic">
                    "{test.comment}"
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-3 border-t border-white/5 pt-4">
                  <img 
                    src={test.avatar} 
                    alt={test.clientName} 
                    className="h-10 w-10 rounded-full object-cover border border-white/10"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-white">{test.clientName}</h4>
                    <span className="text-[10px] text-gray-500">
                      {test.designation}, {test.company}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. LATEST BLOG POSTS */}
      {latestBlogs.length > 0 && (
        <section id="home-blogs" className="border-t border-white/10 bg-[#050505]/40 py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-12">
              <div>
                <h2 className="text-3xl font-extrabold tracking-tight text-white">
                  Engineering Insights
                </h2>
                <p className="mt-2 text-sm text-gray-400">
                  Stay updated with deep technical reviews and architectural comparisons authored by our staff.
                </p>
              </div>
              <button
                id="btn-view-all-blogs"
                onClick={() => onNavigate('/blog')}
                className="text-xs font-semibold text-blue-400 hover:text-blue-300 transition cursor-pointer"
              >
                Read All Insights
              </button>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {latestBlogs.slice(0, 2).map((post) => (
                <div 
                  id={`home-blog-${post.id}`}
                  key={post.id} 
                  className="group rounded-xl border border-white/10 bg-[#0a0a0a] overflow-hidden hover:border-white/20 shadow-xl shadow-black/50 transition duration-200"
                >
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={post.featuredImage} 
                      alt={post.title} 
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-102"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-6">
                    <span className="rounded bg-blue-500/10 px-2 py-0.5 text-[10px] font-bold text-blue-400 uppercase">
                      {post.category}
                    </span>
                    <h3 className="mt-3 text-lg font-bold text-white group-hover:text-blue-400 transition line-clamp-1">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-xs text-gray-400 line-clamp-2">
                      {post.content.replace(/<[^>]*>/g, '').substring(0, 140)}...
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-4">
                      <span className="text-[10px] text-gray-500 font-mono">
                        Published: {post.publishDate}
                      </span>
                      <button
                        id={`btn-read-blog-${post.id}`}
                        onClick={() => onNavigate(`/blog/${post.slug}`)}
                        className="text-xs font-semibold text-blue-400 hover:text-blue-300 cursor-pointer"
                      >
                        Read Article &rarr;
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. CALL TO ACTION */}
      <section id="home-cta" className="border-y border-white/10 bg-[#050505] py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-tr from-[#050505] via-[#0c0c0c] to-[#12121c] p-8 md:p-12 text-center shadow-2xl">
            <div className="absolute top-0 right-0 h-44 w-44 rounded-full bg-blue-500/5 blur-3xl" />
            <h2 className="font-sans text-2xl font-bold text-white tracking-tight sm:text-3xl">
              Ready to Conceptualize Your App Solution?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm text-gray-400">
              Schedule a private consultation review with our software architects. Let us outline technical options, architecture frameworks, and realistic build milestones.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <button
                id="btn-cta-contact"
                onClick={() => onNavigate('/contact')}
                className="rounded-full bg-white text-black hover:bg-gray-200 px-6 py-3 text-sm font-bold shadow-lg shadow-white/5 cursor-pointer"
              >
                Inquire Project Options
              </button>
              <button
                id="btn-cta-services"
                onClick={() => onNavigate('/services')}
                className="rounded-full border border-white/10 bg-white/5 hover:border-white/20 hover:text-white px-6 py-3 text-sm font-semibold text-gray-300"
              >
                View Services Scope
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
