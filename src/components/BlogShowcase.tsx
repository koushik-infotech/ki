import React, { useState, useMemo } from 'react';
import { Search, Calendar, User, Clock, ArrowRight, Tag } from 'lucide-react';
import { BlogPost, WebsiteSettings } from '../types';

interface BlogShowcaseProps {
  blogs: BlogPost[];
  onNavigate: (path: string) => void;
  settings?: WebsiteSettings;
}

export default function BlogShowcase({ blogs, onNavigate, settings }: BlogShowcaseProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const custom = settings?.pageCustomizations?.blog;

  const categories = useMemo(() => {
    const cats = new Set(blogs.map(b => b.category));
    return ['all', ...Array.from(cats)];
  }, [blogs]);

  const filteredBlogs = useMemo(() => {
    return blogs.filter(post => {
      const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            post.category.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
      
      return matchesSearch && matchesCategory && post.status === 'published';
    });
  }, [blogs, searchQuery, selectedCategory]);

  return (
    <div id="blog-showcase-root" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 bg-[#050505]">
      
      {/* Blog Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="px-3 py-1 border border-blue-500/30 bg-blue-500/5 text-blue-400 text-[10px] uppercase tracking-widest rounded-full mb-4 inline-block font-semibold">
          {custom?.tagline || "Our Insights"}
        </span>
        <h1 className="font-sans text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
          {custom?.title || "Engineering Journal"}
        </h1>
        <p className="mt-4 text-base text-gray-400">
          {custom?.subheading || "In-depth technical reviews, mobile architectural analysis, store marketing tips, and security compliance updates curated by our team."}
        </p>
      </div>

      {/* Filter Row */}
      <div className="mb-12 flex flex-col md:flex-row gap-4 items-center justify-between border-b border-white/10 pb-8">
        
        {/* Categories Chips */}
        <div className="flex flex-wrap gap-2 w-full md:w-auto">
          {categories.map((cat) => (
            <button
              id={`blog-cat-${cat}`}
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition duration-150 cursor-pointer ${
                selectedCategory === cat 
                  ? 'bg-white text-black shadow-lg' 
                  : 'bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat === 'all' ? 'All Engineering' : cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-500">
            <Search className="h-4 w-4" />
          </span>
          <input
            id="blog-search"
            type="text"
            placeholder="Search Kotlin, SwiftUI, compliance..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#050505] py-2.5 pl-10 pr-4 text-sm text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>

      </div>

      {/* Blogs Listings */}
      {filteredBlogs.length > 0 ? (
        <div id="blog-listings-grid" className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {filteredBlogs.map((post) => {
            // Rough estimation of reading time
            const words = post.content.split(/\s+/).length;
            const readTime = Math.ceil(words / 200) + " min read";

            return (
              <article 
                id={`blog-card-${post.id}`}
                key={post.id} 
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0a] hover:border-white/20 transition duration-300"
              >
                <div>
                  {/* Featured Image */}
                  <div className="h-56 overflow-hidden bg-[#0d0d0d] relative">
                    <img 
                      src={post.featuredImage} 
                      alt={post.title} 
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-102"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 left-4 rounded-md bg-[#050505]/80 px-2.5 py-1 text-[10px] font-bold text-blue-400 uppercase tracking-wider">
                      {post.category}
                    </div>
                  </div>

                  {/* Body Info */}
                  <div className="p-6 space-y-4">
                    {/* Meta bar */}
                    <div className="flex items-center gap-4 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5" />
                        {post.publishDate}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {readTime}
                      </span>
                    </div>

                    <h2 className="text-xl font-bold text-white tracking-tight group-hover:text-blue-400 transition leading-tight line-clamp-2">
                      {post.title}
                    </h2>

                    <p className="text-gray-400 text-xs sm:text-sm leading-relaxed line-clamp-3">
                      {post.content.replace(/<[^>]*>/g, '').substring(0, 160)}...
                    </p>
                  </div>
                </div>

                {/* Footer bar */}
                <div className="p-6 border-t border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <img 
                      src={post.author.avatar} 
                      alt={post.author.name} 
                      className="h-8 w-8 rounded-full object-cover border border-white/10"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <span className="block text-xs font-bold text-gray-300 leading-none">{post.author.name}</span>
                      <span className="text-[9px] text-gray-500 leading-none">{post.author.role}</span>
                    </div>
                  </div>

                  <button
                    id={`btn-read-blog-post-${post.id}`}
                    onClick={() => onNavigate(`/blog/${post.slug}`)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 transition cursor-pointer"
                  >
                    Read Journal
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>

              </article>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-20 border border-white/10 rounded-2xl bg-white/[0.01]">
          <h3 className="text-md font-bold text-gray-300">No Journal Posts Found</h3>
          <p className="mt-1 text-xs text-gray-500">Try searching for other tech keywords or browse all categories.</p>
        </div>
      )}

    </div>
  );
}
