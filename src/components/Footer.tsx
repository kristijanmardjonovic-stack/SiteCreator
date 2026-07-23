import React from 'react';
import { Code, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  onNavigate: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 py-12 pb-24 sm:pb-12 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2 text-white font-bold text-base uppercase tracking-tight">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                <Code className="w-4 h-4" />
              </div>
              <span>Digitalni Studio — Web Izrada</span>
            </div>
            <p className="text-slate-400 max-w-md leading-relaxed text-xs">
              Brza, pouzdana i pristupačna izrada web sajtova za restorane, apartmane i biznise.
            </p>
            <p className="text-slate-500 text-[11px] italic">
              * Svi upiti i narudžbe idu preko forme. Sajt se pušta u rad odmah po izvršenoj uplati.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-200 mb-3">
              Navigacija
            </h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-blue-400 transition-colors">
                  {t('navHome')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('prices')} className="hover:text-blue-400 transition-colors">
                  {t('navPricing')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('portfolio')} className="hover:text-blue-400 transition-colors">
                  {t('navPortfolio')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('reviews')} className="hover:text-blue-400 transition-colors">
                  {t('navReviews')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-blue-400 transition-colors">
                  {t('navContact')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('inquiries')} className="hover:text-blue-400 font-semibold transition-colors">
                  {t('navInquiries')}
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-200 mb-3">
              Upiti & Konsultacije
            </h4>
            <div className="space-y-2.5">
              <p className="text-slate-300 font-medium">
                Sva komunikacija ide preko forme za upit. Ostavite vaš broj za dogovor.
              </p>
              <button
                onClick={() => onNavigate('contact')}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-2 transition-all shadow-sm"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Pošalji Upit</span>
              </button>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[10px] uppercase tracking-widest">
          <span>© {new Date().getFullYear()} DIGITALNI STUDIO — WEBSITES FOR RESTAURANTS & APARTMENTS</span>
          <span className="flex gap-4">
            <span>BESPLATNE KONSULTACIJE</span>
          </span>
        </div>
      </div>
    </footer>
  );
};
