import React from 'react';
import { Mail, Phone, MapPin, ShieldCheck, Heart, ArrowUpRight, Github, Twitter, Linkedin, Youtube, Smartphone } from 'lucide-react';
import { CompanyDetails, WebsiteSettings } from '../types';

interface FooterProps {
  company: CompanyDetails;
  onNavigate: (path: string) => void;
  settings?: WebsiteSettings;
}

export default function PublicFooter({ company, onNavigate, settings }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const custom = settings?.footerCustomization;

  const legalLinks = [
    { label: "Privacy Policy", path: "/privacy" },
    { label: "Terms & Conditions", path: "/terms" },
    { label: "Cookie Policy", path: "/cookies" },
    { label: "Disclaimer", path: "/disclaimer" },
    { label: "Refund Policy", path: "/refund" },
    { label: "Support", path: "/support" }
  ];

  const exploreLinks = [
    { label: "Android Apps", path: "/apps?tab=android" },
    { label: "iOS Apps", path: "/apps?tab=ios" },
    { label: "App Portfolio", path: "/apps" },
    { label: "Services", path: "/services" },
    { label: "Company Story", path: "/about" },
    { label: "Contact Us", path: "/contact" }
  ];

  return (
    <footer id="main-footer" className="w-full border-t border-white/10 bg-[#050505] text-gray-400">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4 lg:gap-12">
          
          {/* Column 1: Brand & Bio */}
          <div className="space-y-5 md:col-span-1 text-left">
            <div className="flex items-center gap-2.5">
              {company.logo && (company.logo.startsWith('http') || company.logo.startsWith('/') || company.logo.startsWith('data:')) ? (
                <img 
                  src={company.logo} 
                  alt={company.name} 
                  className="h-8 max-w-[140px] object-contain rounded"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    const sibling = document.getElementById('footer-logo-fallback-initial');
                    if (sibling) sibling.classList.remove('hidden');
                  }}
                />
              ) : null}
              <div 
                id="footer-logo-fallback-initial" 
                className={`flex h-8 w-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg items-center justify-center font-bold text-white text-lg shrink-0 ${company.logo && (company.logo.startsWith('http') || company.logo.startsWith('/') || company.logo.startsWith('data:')) ? 'hidden' : ''}`}
              >
                {(company.name || "K").charAt(0).toUpperCase()}
              </div>
              <span className="text-lg font-semibold tracking-tight text-white whitespace-nowrap">
                {company.name}<span className="text-blue-500">.</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              {custom?.brandBio || "Architecting bespoke, high-performance mobile applications and system utilities for global enterprises and ambitious product developers."}
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-4 pt-1.5">
              {company.socials.linkedin && (
                <a href={company.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white transition duration-200">
                  <Linkedin className="h-4.5 w-4.5" />
                </a>
              )}
              {company.socials.twitter && (
                <a href={company.socials.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-white transition duration-200">
                  <Twitter className="h-4.5 w-4.5" />
                </a>
              )}
              {company.socials.github && (
                <a href={company.socials.github} target="_blank" rel="noopener noreferrer" className="hover:text-white transition duration-200">
                  <Github className="h-4.5 w-4.5" />
                </a>
              )}
              {company.socials.youtube && (
                <a href={company.socials.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-white transition duration-200">
                  <Youtube className="h-4.5 w-4.5" />
                </a>
              )}
            </div>
          </div>

          {/* Column 2: Explore Platforms */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              {custom?.column2Title || "Explore Services"}
            </h4>
            <ul className="space-y-2 text-sm">
              {exploreLinks.map((link, idx) => (
                <li key={idx}>
                  <button 
                    onClick={() => onNavigate(link.path)}
                    className="hover:text-blue-400 flex items-center gap-0.5 transition duration-150 cursor-pointer text-gray-400 text-left"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Channels */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              {custom?.column3Title || "Office Details"}
            </h4>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />
                <span className="leading-relaxed text-gray-300 text-left">{company.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-blue-500 shrink-0" />
                <a href={`mailto:${company.email}`} className="text-gray-300 hover:text-white transition">{company.email}</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-blue-500 shrink-0" />
                <a href={`tel:${company.phone}`} className="text-gray-300 hover:text-white transition">{company.phone}</a>
              </li>
            </ul>
          </div>

          {/* Column 4: Trust Badge */}
          {custom?.showCloudflareSecureBadge !== false && (
            <div className="space-y-4 rounded-xl border border-white/10 bg-white/[0.02] backdrop-blur-md p-5 shadow-xl shadow-black/50 text-left">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-emerald-400" />
                <h4 className="text-sm font-semibold text-white">{custom?.cloudflareBadgeTitle || "Cloudflare Secure Edge"}</h4>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">
                {custom?.cloudflareBadgeDesc || "Serving pages with 100% serverless routing, D1 encrypted records, robust TLS certificates, and distributed Cloudflare R2 file caching."}
              </p>
              <div className="pt-1.5 flex gap-2">
                <span className="rounded bg-white/5 px-2 py-1 text-[10px] font-mono text-gray-400 font-semibold uppercase">HTTP/3 Ready</span>
                <span className="rounded bg-white/5 px-2 py-1 text-[10px] font-mono text-gray-400 font-semibold uppercase">Zero Trust</span>
              </div>
            </div>
          )}

        </div>

        {/* Lower row: Copyright & Legal Slugs */}
        <div className="mt-12 border-t border-white/10 pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="text-xs text-gray-500 text-left">
            {custom?.copyrightText ? custom.copyrightText.replace('{year}', currentYear.toString()) : `\u00A9 ${currentYear} Koushik Infotech Software Solutions. All rights reserved.`}
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {legalLinks.map((link, idx) => (
              <button 
                id={`footer-legal-${idx}`}
                key={idx}
                onClick={() => onNavigate(link.path)}
                className="text-xs text-gray-500 hover:text-gray-300 transition cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>

        {/* Anti-Slop Professionalism Row */}
        <div className="mt-6 flex justify-between items-center text-[10px] font-mono text-gray-600 border-t border-white/10 pt-4">
          <span>Enterprise Grade SLA v4.12</span>
          <span>Deploy Target: Cloudflare Worker</span>
        </div>
      </div>
    </footer>
  );
}
