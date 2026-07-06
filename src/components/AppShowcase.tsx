import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, Smartphone, Laptop, CheckCircle, ArrowRight, Download, Star } from 'lucide-react';
import { AppItem, WebsiteSettings } from '../types';

interface ShowcaseProps {
  apps: AppItem[];
  onNavigate: (path: string) => void;
  initialTab?: 'all' | 'android' | 'ios' | 'web';
  settings?: WebsiteSettings;
}

export default function AppShowcase({ apps, onNavigate, initialTab = 'all', settings }: ShowcaseProps) {
  const [platformFilter, setPlatformFilter] = useState<'all' | 'android' | 'ios' | 'web'>(initialTab);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const custom = settings?.pageCustomizations?.appShowcase;

  const categories = useMemo(() => {
    const cats = new Set(apps.map(a => a.category));
    return ['all', ...Array.from(cats)];
  }, [apps]);

  const filteredApps = useMemo(() => {
    return apps.filter(app => {
      const matchesSearch = app.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            app.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            app.category.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesPlatform = platformFilter === 'all' || 
                              app.platform === 'both' || 
                              app.platform === platformFilter;
                              
      const matchesCategory = selectedCategory === 'all' || app.category === selectedCategory;

      return matchesSearch && matchesPlatform && matchesCategory && app.status === 'published';
    });
  }, [apps, platformFilter, searchQuery, selectedCategory]);

  return (
    <div id="showcase-container" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 bg-[#050505]">
      
      {/* Page Heading */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="px-3 py-1 border border-blue-500/30 bg-blue-500/5 text-blue-400 text-[10px] uppercase tracking-widest rounded-full mb-4 inline-block font-semibold">
          {custom?.tagline || "Our Portfolio"}
        </span>
        <h1 className="font-sans text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
          {custom?.title || "App Production Catalog"}
        </h1>
        <p className="mt-4 text-base text-gray-400">
          {custom?.subheading || `Discover a curated list of utility suites, system tools, and business frameworks designed and maintained in-house by ${settings?.company?.name || "Koushik Infotech"}.`}
        </p>
      </div>

      {/* Filter and Search Bar Row */}
      <div id="filters-row" className="mb-10 rounded-2xl border border-white/10 bg-white/[0.02] p-5 flex flex-col md:flex-row gap-5 items-center justify-between shadow-lg shadow-black/50">
        
        {/* Left: Platform Tabs */}
        <div className="flex flex-wrap bg-[#050505] p-1 rounded-xl border border-white/10 w-full md:w-auto gap-1">
          {(['all', 'android', 'ios', 'web'] as const).map((plat) => (
            <button
              id={`tab-filter-${plat}`}
              key={plat}
              onClick={() => setPlatformFilter(plat)}
              className={`flex-1 md:flex-none px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-lg transition-all cursor-pointer ${
                platformFilter === plat 
                  ? 'bg-white text-black shadow-md' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {plat === 'all' ? 'All Portfolio' : plat === 'android' ? 'Android Utility' : plat === 'ios' ? 'iOS Core' : 'Website Dev'}
            </button>
          ))}
        </div>

        {/* Middle/Right: Search and Category */}
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto md:flex-1 max-w-xl">
          {/* Search */}
          <div className="relative flex-1">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
              <Search className="h-4 w-4" />
            </span>
            <input
              id="search-input"
              type="text"
              placeholder="Search utility, PDF, scanner..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#050505] py-2.5 pl-10 pr-4 text-sm text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {/* Category Dropdown */}
          <select
            id="category-select"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="rounded-xl border border-white/10 bg-[#050505] py-2.5 px-4 text-xs font-semibold text-gray-300 focus:border-blue-500 focus:outline-none"
          >
            <option value="all">All Categories</option>
            {categories.filter(c => c !== 'all').map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid of Apps */}
      {filteredApps.length > 0 ? (
        <div id="showcase-grid" className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredApps.map((app) => (
            <div 
              id={`app-card-${app.id}`}
              key={app.id} 
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0a] transition duration-300 hover:border-white/20 hover:shadow-xl hover:shadow-white/5 hover:-translate-y-0.5"
            >
              <div>
                {/* Image Banner */}
                <div className="relative h-44 w-full bg-[#0d0d0d] overflow-hidden">
                  <img 
                    src={app.banner} 
                    alt={app.name} 
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-102"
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

                {/* Body Content */}
                <div className="p-6">
                  <div className="flex items-center gap-3">
                    <img 
                      src={app.icon} 
                      alt={app.name} 
                      className="h-14 w-14 rounded-xl object-cover border border-white/10 shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h3 className="text-md font-bold text-white group-hover:text-blue-400 transition">
                        {app.name}
                      </h3>
                      <p className="text-[10px] text-gray-500 font-mono">
                        v{app.version} &bull; Updated: {app.lastUpdated}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-xs text-gray-400 leading-relaxed line-clamp-2">
                    {app.shortDescription}
                  </p>
                </div>
              </div>

              {/* Lower Section */}
              <div className="p-6 border-t border-white/5 pt-4 mt-auto">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500" />
                    <span className="text-xs font-bold text-white">{app.rating}</span>
                    <span className="text-[10px] text-gray-500">/5.0</span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-gray-400">
                    <Download className="h-3.5 w-3.5 text-blue-500" />
                    <span className="font-semibold">{app.downloads}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    id={`btn-showcase-view-${app.id}`}
                    onClick={() => onNavigate(`/apps/${app.slug}`)}
                    className="flex-1 inline-flex items-center justify-center gap-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 py-2.5 text-xs font-semibold text-white transition cursor-pointer"
                  >
                    Product Detail
                    <ArrowRight className="h-3.5 w-3.5 text-gray-500" />
                  </button>
                  
                  {app.storeLinks.googlePlay && (
                    <a
                      href={app.storeLinks.googlePlay}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-white/10 hover:border-white/20 bg-[#050505] p-2.5 text-gray-300 hover:text-white"
                      title="Google Play Store"
                    >
                      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                        <path d="M5 3.25c-.25 0-.5.1-.68.28l8.34 8.34 3.73-3.73L5.42 3.39c-.14-.08-.28-.14-.42-.14zm11.83 5.34l-3.34 3.34 3.34 3.34 3.65-2.09c.64-.37.64-.96 0-1.33l-3.65-3.26zm-4.08 4.08l-8.34 8.34c.14.14.33.22.59.22.14 0 .28-.06.42-.14l11.06-4.69-3.73-3.73zm-8.83-7.5c-.09.18-.17.41-.17.69v12.32c0 .28.08.51.17.69l6.91-6.84-6.91-6.86z"/>
                      </svg>
                    </a>
                  )}

                  {app.storeLinks.appStore && (
                    <a
                      href={app.storeLinks.appStore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-white/10 hover:border-white/20 bg-[#050505] p-2.5 text-gray-300 hover:text-white"
                      title="Apple App Store"
                    >
                      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.22.67-2.94 1.5-.63.73-1.18 1.87-1.03 2.97 1.12.09 2.27-.56 2.98-1.41z"/>
                      </svg>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div id="empty-showcase" className="text-center py-20 border border-white/10 rounded-2xl bg-white/[0.01]">
          <Smartphone className="h-12 w-12 text-gray-600 mx-auto mb-4" />
          <h3 className="text-md font-bold text-gray-300">No Apps Match Your Query</h3>
          <p className="mt-1 text-xs text-gray-500">
            Try adjusting your search keywords, filter by platform, or category.
          </p>
          <button
            id="btn-reset-filters"
            onClick={() => {
              setSearchQuery('');
              setPlatformFilter('all');
              setSelectedCategory('all');
            }}
            className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-blue-400 hover:text-blue-300 cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      )}
    </div>
  );
}
