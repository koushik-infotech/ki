import React, { useState } from 'react';
import { Check, Flame, Layout, Smartphone, Compass, HelpCircle, ArrowRight, Sparkles, MessageSquare } from 'lucide-react';
import { PricingPackage } from '../types';

interface PricingShowcaseProps {
  packages: PricingPackage[];
  onNavigate: (path: string) => void;
  onSelectPackage?: (pkg: PricingPackage) => void;
}

export default function PricingShowcase({ packages, onNavigate, onSelectPackage }: PricingShowcaseProps) {
  const [activeTab, setActiveTab] = useState<'web' | 'ios' | 'android'>('web');

  const filteredPackages = packages.filter(p => p.platform === activeTab);

  const handlePackageClick = (pkg: PricingPackage) => {
    if (onSelectPackage) {
      onSelectPackage(pkg);
    } else {
      // Default behavior: pre-fill contact states by navigating to contact
      onNavigate('/contact');
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white py-20 px-4 sm:px-6 lg:px-8">
      {/* Decorative Glow Elements */}
      <div className="absolute top-20 left-1/4 w-[500px] h-[300px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute top-1/2 right-1/4 w-[400px] h-[300px] bg-purple-600/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold text-blue-400 uppercase tracking-wider mb-4">
            <Sparkles className="h-3.5 w-3.5 text-blue-400" />
            Clear, Predictable Pricing
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-6">
            Transparent Development Packages
          </h1>
          <p className="text-base sm:text-lg text-gray-400 leading-relaxed">
            Choose a precision-engineered development package tailored to your exact platforms. Fully customizable, transparent SLA commitments, and zero-knowledge native deployments.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex rounded-xl p-1 bg-neutral-900 border border-neutral-800">
            <button
              onClick={() => setActiveTab('web')}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg text-xs font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                activeTab === 'web'
                  ? 'bg-amber-500/10 border border-amber-500/20 text-amber-400 shadow-sm'
                  : 'text-gray-400 hover:text-white border border-transparent'
              }`}
            >
              <Layout className="h-4 w-4" />
              Website / SaaS
            </button>
            <button
              onClick={() => setActiveTab('ios')}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg text-xs font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                activeTab === 'ios'
                  ? 'bg-blue-500/10 border border-blue-500/20 text-blue-400 shadow-sm'
                  : 'text-gray-400 hover:text-white border border-transparent'
              }`}
            >
              <Smartphone className="h-4 w-4" />
              iOS Platforms
            </button>
            <button
              onClick={() => setActiveTab('android')}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg text-xs font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                activeTab === 'android'
                  ? 'bg-green-500/10 border border-green-500/20 text-green-400 shadow-sm'
                  : 'text-gray-400 hover:text-white border border-transparent'
              }`}
            >
              <Smartphone className="h-4 w-4" />
              Android Platforms
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        {filteredPackages.length === 0 ? (
          <div className="text-center py-16 border border-neutral-900 rounded-2xl bg-neutral-950/40">
            <Compass className="h-10 w-10 text-neutral-600 mx-auto mb-4" />
            <p className="text-gray-400 text-sm font-medium">No packages available for this category yet.</p>
            <button 
              onClick={() => onNavigate('/contact')}
              className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-blue-400 hover:text-blue-300"
            >
              Request Custom Quote <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 items-stretch max-w-4xl mx-auto">
            {filteredPackages.map((pkg) => (
              <div
                key={pkg.id}
                className={`relative flex flex-col rounded-2xl border bg-neutral-950 p-8 transition-all duration-300 hover:border-neutral-700/80 group ${
                  pkg.popular 
                    ? 'border-blue-500/30 shadow-[0_0_20px_rgba(59,130,246,0.05)]' 
                    : 'border-neutral-900'
                }`}
              >
                {pkg.popular && (
                  <span className="absolute -top-3.5 left-8 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blue-500 text-[10px] font-extrabold uppercase tracking-widest text-white shadow-md">
                    <Flame className="h-3 w-3 animate-pulse" /> Popular Choice
                  </span>
                )}

                <div className="mb-6">
                  <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                    {pkg.name}
                  </h3>
                  <p className="mt-2 text-xs text-gray-400 leading-relaxed min-h-[32px]">
                    {pkg.description}
                  </p>
                </div>

                <div className="flex items-baseline gap-1 mb-8 pb-6 border-b border-neutral-900">
                  <span className="text-3xl font-extrabold text-white">
                    ${pkg.price}
                  </span>
                  <span className="text-xs text-gray-500 font-mono font-medium">
                    / {pkg.billingPeriod || 'One-time'}
                  </span>
                </div>

                <ul className="space-y-4 mb-8 flex-grow">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-blue-500/10 text-blue-400 border border-blue-500/20">
                        <Check className="h-3 w-3" />
                      </div>
                      <span className="text-xs text-gray-300 leading-relaxed">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handlePackageClick(pkg)}
                  className={`w-full py-3 px-4 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center justify-center gap-1.5 ${
                    pkg.popular
                      ? 'bg-blue-600 hover:bg-blue-500 text-white border border-blue-500'
                      : 'bg-neutral-900 hover:bg-neutral-800 text-neutral-200 border border-neutral-800'
                  }`}
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  Inquire Package Details
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Enterprise Consulting CTA Banner */}
        <div className="mt-16 rounded-2xl border border-neutral-900 bg-gradient-to-r from-neutral-950 via-neutral-900/40 to-neutral-950 p-8 sm:p-10 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 -translate-y-12 translate-x-12 w-[300px] h-[300px] bg-blue-500/5 blur-[80px] rounded-full pointer-events-none"></div>
          <h2 className="text-2xl font-bold text-white mb-3">Looking for a custom multiplatform enterprise build?</h2>
          <p className="text-sm text-gray-400 max-w-2xl mx-auto mb-6">
            We architect and deploy custom offline-first native applications, secure Bluetooth integrations, and scalable database synchronizations. Get in touch with our solution architects today.
          </p>
          <button
            onClick={() => onNavigate('/contact')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold uppercase tracking-wider text-white transition-all duration-200 cursor-pointer"
          >
            Schedule Solution Architect Consultation
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Micro FAQ Segment */}
        <div className="mt-20 max-w-3xl mx-auto">
          <h3 className="text-lg font-bold text-white text-center mb-10 flex items-center justify-center gap-2">
            <HelpCircle className="h-5 w-5 text-blue-400" />
            Pricing & Engagement FAQs
          </h3>
          <div className="space-y-6">
            <div className="border border-neutral-900 rounded-xl p-5 bg-neutral-950/30">
              <h4 className="text-xs font-bold uppercase text-blue-400 tracking-wider mb-2">Are there any recurring hosting costs?</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                No. All our standard development plans are strictly one-time costs. Your code is deployed directly on your secure Cloud Run, AWS ECS, or native server architectures, or prepped as standalone APKs/IPAs.
              </p>
            </div>
            <div className="border border-neutral-900 rounded-xl p-5 bg-neutral-950/30">
              <h4 className="text-xs font-bold uppercase text-blue-400 tracking-wider mb-2">What is included in the 3 months SLA Maintenance?</h4>
              <p className="text-xs text-gray-400 leading-relaxed">
                It covers critical operating system security patches (e.g., matching new Android SDK/iOS Swift compiler compliance), immediate server-side exception bug fixes, and continuous cloud container monitoring.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
