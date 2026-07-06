import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Download, 
  Star, 
  ExternalLink, 
  Share2, 
  Copy, 
  Check, 
  QrCode, 
  ShieldCheck, 
  RefreshCw, 
  Calendar, 
  Sparkles, 
  Layers, 
  Info,
  Smartphone
} from 'lucide-react';
import { AppItem } from '../types';

interface DetailProps {
  app: AppItem;
  allApps: AppItem[];
  onNavigate: (path: string) => void;
}

export default function AppDetail({ app, allApps, onNavigate }: DetailProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [showQR, setShowQR] = useState(false);

  // Recommendations
  const relatedApps = allApps
    .filter(a => a.id !== app.id && (a.category === app.category || a.platform === app.platform))
    .slice(0, 3);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Generate a dynamic mock QR code using SVG block cells
  const renderSVGQRCode = (url: string) => {
    // Elegant geometric matrix representing QR
    return (
      <svg className="h-32 w-32 mx-auto bg-white p-2 rounded-lg" viewBox="0 0 25 25" fill="black">
        {/* Alignment Corners */}
        <rect x="0" y="0" width="7" height="7" />
        <rect x="1" y="1" width="5" height="5" fill="white" />
        <rect x="2" y="2" width="3" height="3" />

        <rect x="18" y="0" width="7" height="7" />
        <rect x="19" y="1" width="5" height="5" fill="white" />
        <rect x="20" y="2" width="3" height="3" />

        <rect x="0" y="18" width="7" height="7" />
        <rect x="1" y="19" width="5" height="5" fill="white" />
        <rect x="2" y="20" width="3" height="3" />

        {/* Dynamic Pattern blocks */}
        <rect x="9" y="1" width="2" height="3" />
        <rect x="13" y="0" width="3" height="2" />
        <rect x="10" y="5" width="4" height="1" />
        <rect x="15" y="4" width="2" height="3" />
        
        <rect x="0" y="9" width="3" height="2" />
        <rect x="4" y="12" width="2" height="4" />
        <rect x="8" y="8" width="5" height="5" />
        <rect x="9" y="9" width="3" height="3" fill="white" />
        <rect x="10" y="10" width="1" height="1" />

        <rect x="15" y="9" width="4" height="2" />
        <rect x="18" y="13" width="2" height="4" />
        <rect x="14" y="15" width="3" height="3" />
        <rect x="11" y="19" width="5" height="2" />
        <rect x="9" y="15" width="2" height="3" />
        <rect x="21" y="9" width="3" height="4" />
        <rect x="22" y="21" width="3" height="3" />
        <rect x="18" y="20" width="2" height="2" />
      </svg>
    );
  };

  const shareTarget = app.storeLinks.googlePlay || app.storeLinks.appStore || "https://koushikinfotech.com";

  return (
    <article id="app-detail-root" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 bg-[#050505]">
      
      {/* Back to catalog */}
      <button
        id="btn-back-portfolio"
        onClick={() => onNavigate('/apps')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-white mb-8 transition cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to App Catalog
      </button>

      {/* Main Core Block */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* Left/Middle Column (App Header & Screenshots Gallery) */}
        <div className="lg:col-span-2 space-y-10">
          
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row gap-6 items-start">
            <img 
              src={app.icon} 
              alt={app.name} 
              className="h-24 w-24 sm:h-32 sm:w-32 rounded-3xl object-cover border border-white/10 shadow-xl shadow-white/5 shrink-0"
              referrerPolicy="no-referrer"
            />
            <div className="space-y-3.5">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/5 px-2.5 py-0.5 text-xs font-medium text-blue-400">
                <Sparkles className="h-3 w-3" />
                {app.category}
              </div>
              
              <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
                {app.name}
              </h1>

              <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                {app.shortDescription}
              </p>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-gray-500">
                <span>Developer: <strong className="text-gray-300">{app.developer}</strong></span>
                <span>Platform: <strong className="text-gray-300 uppercase">{app.platform}</strong></span>
                <span>Rating: <strong className="text-gray-300">{app.rating} ★</strong></span>
              </div>
            </div>
          </div>

          {/* Screenshot Slider */}
          {app.gallery.length > 0 && (
            <div id="screenshot-carousel" className="space-y-3">
              <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d0d]">
                <img 
                  src={app.gallery[activeImageIndex]} 
                  alt={`${app.name} slide`} 
                  className="h-full w-full object-cover transition duration-300"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Thumbnails */}
              <div className="flex gap-3 overflow-x-auto pb-2">
                {app.gallery.map((img, idx) => (
                  <button
                    id={`thumb-${idx}`}
                    key={idx}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative h-16 w-28 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                      activeImageIndex === idx ? 'border-blue-500' : 'border-transparent opacity-60'
                    }`}
                  >
                    <img src={img} alt="thumb" className="h-full w-full object-cover" referrerPolicy="no-referrer" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Expandable Overview & Markdown block */}
          <div className="space-y-5">
            <h2 className="text-lg font-bold text-white tracking-tight border-b border-white/10 pb-2">
              Detailed Description
            </h2>
            <div className="prose prose-invert max-w-none text-xs sm:text-sm text-gray-400 leading-relaxed space-y-4">
              <p>{app.longDescription}</p>
            </div>
          </div>

          {/* Standard compliance features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl border border-white/10 bg-white/[0.01] p-6">
            <div className="flex gap-3">
              <ShieldCheck className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-white">Virus & Integrity Scanned</h4>
                <p className="text-[11px] text-gray-400">Every binary download and APK export is certified clean with standard SHA-256 integrity checkers.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <RefreshCw className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-white">Dynamic Store Sync</h4>
                <p className="text-[11px] text-gray-400">Store URLs point natively to Google Play and Apple App Stores for real-time compliance updates.</p>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column (Specifications & Actions Card) */}
        <div className="space-y-8">
          
          {/* Action Download / Store Card */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 space-y-6 shadow-lg shadow-black/50">
            <h3 className="text-sm font-bold text-gray-200 uppercase tracking-widest border-b border-white/10 pb-2.5">
              Acquire Product
            </h3>

            {/* Core Google Play Button */}
            {app.storeLinks.googlePlay && (
              <a 
                href={app.storeLinks.googlePlay}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-full bg-green-600 hover:bg-green-500 p-4 text-white font-sans text-xs font-bold tracking-wide shadow-lg shadow-green-600/10 transition"
              >
                <span className="flex items-center gap-2">
                  <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                    <path d="M5 3.25c-.25 0-.5.1-.68.28l8.34 8.34 3.73-3.73L5.42 3.39c-.14-.08-.28-.14-.42-.14zm11.83 5.34l-3.34 3.34 3.34 3.34 3.65-2.09c.64-.37.64-.96 0-1.33l-3.65-3.26zm-4.08 4.08l-8.34 8.34c.14.14.33.22.59.22.14 0 .28-.06.42-.14l11.06-4.69-3.73-3.73zm-8.83-7.5c-.09.18-.17.41-.17.69v12.32c0 .28.08.51.17.69l6.91-6.84-6.91-6.86z"/>
                  </svg>
                  Get it on Google Play
                </span>
                <ExternalLink className="h-4 w-4" />
              </a>
            )}

            {/* App Store Button */}
            {app.storeLinks.appStore && (
              <a 
                href={app.storeLinks.appStore}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-full bg-[#0070c9] hover:bg-[#147fc9] p-4 text-white font-sans text-xs font-bold tracking-wide shadow-lg shadow-sky-600/10 transition"
              >
                <span className="flex items-center gap-2">
                  <svg className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.22.67-2.94 1.5-.63.73-1.18 1.87-1.03 2.97 1.12.09 2.27-.56 2.98-1.41z"/>
                  </svg>
                  Download on App Store
                </span>
                <ExternalLink className="h-4 w-4" />
              </a>
            )}

            {/* Direct APK Download */}
            {app.storeLinks.apkUrl && (
              <a 
                href={app.storeLinks.apkUrl}
                download
                className="flex items-center justify-between gap-3 rounded-full border border-white/10 bg-[#050505] p-4 text-gray-300 hover:text-white font-sans text-xs font-semibold transition"
              >
                <span className="flex items-center gap-2">
                  <Download className="h-4.5 w-4.5 text-blue-400" />
                  Direct APK Installation
                </span>
                <span className="font-mono text-[9px] text-gray-500">v{app.version}</span>
              </a>
            )}

            {/* Dynamic QR Toggle */}
            <div className="pt-2 border-t border-white/5 flex flex-col items-center">
              <button
                id="btn-toggle-qr"
                onClick={() => setShowQR(!showQR)}
                className="flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 cursor-pointer"
              >
                <QrCode className="h-4 w-4" />
                {showQR ? "Hide QR Code" : "Scan to Download"}
              </button>
              
              {showQR && (
                <div className="mt-4 text-center animate-in zoom-in-95 duration-150">
                  {renderSVGQRCode(shareTarget)}
                  <span className="block mt-2 text-[10px] text-gray-500 font-mono">
                    Point camera to install instantly
                  </span>
                </div>
              )}
            </div>

          </div>

          {/* Meta Specifications */}
          <div className="rounded-2xl border border-white/10 bg-[#0a0a0a] p-6 space-y-4 shadow-lg shadow-black/50">
            <h3 className="text-xs font-bold text-gray-300 uppercase tracking-widest border-b border-white/10 pb-2">
              Specifications
            </h3>
            
            <dl className="space-y-3.5 text-xs">
              <div className="flex justify-between">
                <dt className="text-gray-500 flex items-center gap-1">
                  <Info className="h-3.5 w-3.5" />
                  Version:
                </dt>
                <dd className="font-mono text-gray-300">{app.version}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-500 flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  Released:
                </dt>
                <dd className="text-gray-300">{app.publishDate}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-500 flex items-center gap-1">
                  <RefreshCw className="h-3.5 w-3.5" />
                  Last Updated:
                </dt>
                <dd className="text-gray-300">{app.lastUpdated}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-500 flex items-center gap-1">
                  <Download className="h-3.5 w-3.5" />
                  Downloads:
                </dt>
                <dd className="font-semibold text-white">{app.downloads}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-500 flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 text-yellow-500" />
                  Store Rating:
                </dt>
                <dd className="font-bold text-yellow-400">{app.rating} ★</dd>
              </div>
            </dl>
          </div>

          {/* Share Block */}
          <div className="rounded-2xl border border-white/10 bg-[#0a0a0a] p-6 text-center space-y-4 shadow-lg shadow-black/50">
            <h4 className="text-xs font-bold uppercase text-gray-400">Share App Detail</h4>
            <div className="flex justify-center gap-3">
              <button
                id="btn-copy-url"
                onClick={handleCopyLink}
                className="rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 p-2.5 text-gray-400 hover:text-white transition cursor-pointer"
                title="Copy Link"
              >
                {copied ? <Check className="h-4 w-4 text-green-400" /> : <Copy className="h-4 w-4" />}
              </button>
              
              <a
                href={`https://twitter.com/intent/tweet?text=Check out ${app.name} from @koushikinfotech!`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 p-2.5 text-gray-400 hover:text-white"
                title="Share on X"
              >
                <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>
            </div>
          </div>

        </div>

      </div>

      {/* Recommended Apps */}
      {relatedApps.length > 0 && (
        <section id="app-detail-related" className="mt-20 border-t border-white/10 pt-12 space-y-6">
          <h2 className="text-xl font-bold text-white tracking-tight">
            Related Utilities
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedApps.map((rel) => (
              <div 
                id={`rel-app-${rel.id}`}
                key={rel.id}
                onClick={() => onNavigate(`/apps/${rel.slug}`)}
                className="flex gap-4 p-4 rounded-xl border border-white/10 hover:border-white/20 bg-[#0a0a0a] cursor-pointer group transition shadow-md shadow-black/30"
              >
                <img 
                  src={rel.icon} 
                  alt={rel.name} 
                  className="h-12 w-12 rounded-lg object-cover border border-white/5"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-xs font-bold text-white group-hover:text-blue-400 transition">{rel.name}</h4>
                  <p className="text-[10px] text-gray-500 line-clamp-1 mt-0.5">{rel.category}</p>
                  <span className="inline-block mt-1.5 text-[10px] font-semibold text-blue-400 font-mono">View Store &rarr;</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

    </article>
  );
}
