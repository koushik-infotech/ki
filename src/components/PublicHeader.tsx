import React, { useState } from 'react';
import { Menu, X, Code, Terminal, LogIn, ChevronRight, Laptop, Smartphone } from 'lucide-react';
import { MenuItem, CompanyDetails } from '../types';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  menus: MenuItem[];
  onAdminClick: () => void;
  isLoggedIn: boolean;
  company: CompanyDetails;
}

export default function PublicHeader({ currentPath, onNavigate, menus, onAdminClick, isLoggedIn, company }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header id="main-header" className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#050505]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Brand Logo */}
        <button 
          id="btn-logo"
          onClick={() => onNavigate('/')} 
          className="flex items-center gap-2.5 transition-opacity hover:opacity-90 animate-fade-in text-left"
        >
          {company.logo && (company.logo.startsWith('http') || company.logo.startsWith('/') || company.logo.startsWith('data:')) ? (
            <img 
              src={company.logo} 
              alt={company.name} 
              className="h-8 max-w-[140px] object-contain rounded"
              referrerPolicy="no-referrer"
              onError={(e) => {
                // hide on error, fallback to initial block
                e.currentTarget.style.display = 'none';
                const sibling = document.getElementById('logo-fallback-initial');
                if (sibling) sibling.classList.remove('hidden');
              }}
            />
          ) : null}
          <div 
            id="logo-fallback-initial" 
            className={`flex h-8 w-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg items-center justify-center font-bold text-white text-lg shrink-0 ${company.logo && (company.logo.startsWith('http') || company.logo.startsWith('/') || company.logo.startsWith('data:')) ? 'hidden' : ''}`}
          >
            {(company.name || "K").charAt(0).toUpperCase()}
          </div>
          <span className="text-lg font-semibold tracking-tight text-white whitespace-nowrap">
            {company.name || "KoushikInfotech"}<span className="text-blue-500">.</span>
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav id="desktop-nav" className="hidden md:flex items-center gap-8">
          {menus
            .sort((a, b) => a.order - b.order)
            .map((item) => {
              const isActive = currentPath === item.path;
              return (
                <button
                  id={`nav-item-${item.id}`}
                  key={item.id}
                  onClick={() => onNavigate(item.path)}
                  className={`text-sm font-medium tracking-wide transition-colors duration-200 cursor-pointer ${
                    isActive ? 'text-white font-semibold' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
        </nav>

        {/* Dynamic CTA and Admin Portal Button */}
        <div id="header-ctas" className="hidden md:flex items-center gap-4">
          <button
            id="btn-nav-admin"
            onClick={onAdminClick}
            className="flex items-center gap-1.5 rounded-full border border-white/10 px-4 py-1.5 text-xs font-medium text-gray-400 hover:text-white hover:border-white/20 hover:bg-white/5 transition-all duration-200 cursor-pointer"
          >
            {isLoggedIn ? (
              <>
                <Terminal className="h-3.5 w-3.5 text-emerald-400 animate-pulse" />
                CMS Console
              </>
            ) : (
              <>
                <LogIn className="h-3.5 w-3.5" />
                Admin Panel
              </>
            )}
          </button>
          
          <button
            id="btn-header-consult"
            onClick={() => onNavigate('/contact')}
            className="px-5 py-2 bg-white text-black rounded-full font-bold hover:bg-gray-200 text-xs transition-all duration-200 cursor-pointer shadow-lg shadow-white/5"
          >
            Contact Us
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex md:hidden">
          <button
            id="btn-mobile-menu"
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="inline-flex items-center justify-center rounded-lg p-2 text-gray-400 hover:bg-white/5 hover:text-white transition duration-200"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div id="mobile-dropdown" className="border-b border-white/10 bg-[#050505]/95 backdrop-blur-lg md:hidden transition-all animate-in fade-in slide-in-from-top-4 duration-250">
          <div className="space-y-1.5 px-4 pb-4 pt-2.5">
            {menus.map((item) => (
              <button
                id={`mobile-nav-item-${item.id}`}
                key={item.id}
                onClick={() => {
                  onNavigate(item.path);
                  setMobileMenuOpen(false);
                }}
                className={`block w-full text-left rounded-lg px-4 py-2.5 text-base font-medium transition ${
                  currentPath === item.path 
                    ? 'bg-white/5 text-white font-semibold' 
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
            
            <div className="mt-4 border-t border-white/10 pt-4 flex flex-col gap-2">
              <button
                id="mobile-btn-admin"
                onClick={() => {
                  onAdminClick();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-center gap-2 rounded-full border border-white/10 py-2.5 text-sm font-medium text-gray-300 hover:border-white/20 hover:bg-white/5"
              >
                <Terminal className="h-4 w-4" />
                {isLoggedIn ? "Go to CMS Console" : "Admin Dashboard"}
              </button>
              
              <button
                id="mobile-btn-consult"
                onClick={() => {
                  onNavigate('/contact');
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-center gap-2 rounded-full bg-white py-2.5 text-sm font-bold text-black hover:bg-gray-200"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
