import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PricingSection } from './components/PricingSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { InquiriesSection } from './components/InquiriesSection';
import { Footer } from './components/Footer';
import { FloatingMobileBar } from './components/FloatingMobileBar';
import { useLanguage } from './context/LanguageContext';
import { ShieldCheck } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedPackageTitle, setSelectedPackageTitle] = useState<string | undefined>();
  const { t } = useLanguage();

  const handleSelectPackage = (title: string) => {
    setSelectedPackageTitle(title);
    setActiveTab('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white transition-colors duration-200">
      
      {/* Top Activation & Security Notice Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 text-slate-200 border-b border-blue-800/40 py-2.5 px-4 text-xs font-medium text-center relative z-50 flex items-center justify-center gap-2 shadow-sm">
        <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 animate-pulse" />
        <span className="leading-tight max-w-5xl">{t('activationNotice')}</span>
      </div>

      {/* Top Header Navigation */}
      <Header activeTab={activeTab} setActiveTab={handleNavigate} />

      {/* Main Content Body */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <>
            <Hero onNavigate={handleNavigate} />
            <PricingSection onSelectPackage={handleSelectPackage} />
            <PortfolioSection onContactClick={() => handleNavigate('contact')} />
            <ReviewsSection />
            <ContactSection selectedPackageTitle={selectedPackageTitle} />
          </>
        )}

        {activeTab === 'prices' && (
          <div className="animate-fadeIn">
            <PricingSection onSelectPackage={handleSelectPackage} />
          </div>
        )}

        {activeTab === 'portfolio' && (
          <div className="animate-fadeIn">
            <PortfolioSection onContactClick={() => handleNavigate('contact')} />
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="animate-fadeIn">
            <ReviewsSection />
          </div>
        )}

        {activeTab === 'contact' && (
          <div className="animate-fadeIn">
            <ContactSection selectedPackageTitle={selectedPackageTitle} />
          </div>
        )}

        {activeTab === 'inquiries' && (
          <div className="animate-fadeIn">
            <InquiriesSection onNavigateToContact={() => handleNavigate('contact')} />
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Sticky Quick Action Mobile Bar (Send Inquiry) */}
      <FloatingMobileBar onContactClick={() => handleNavigate('contact')} />
    </div>
  );
}
