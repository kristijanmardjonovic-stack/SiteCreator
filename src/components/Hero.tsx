import React from 'react';
import { Utensils, Building, Briefcase, CheckCircle2, ArrowRight, Send, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface HeroProps {
  onNavigate: (tab: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  return (
    <div className="relative bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 py-12 md:py-20 border-b border-slate-200/80 dark:border-slate-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Info Side */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Eyebrow Label */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/80 border border-blue-200/60 dark:border-blue-800/60 text-blue-700 dark:text-blue-300 text-xs font-semibold uppercase tracking-[0.15em]">
              <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400 animate-pulse" />
              <span>{t('heroEyebrow')}</span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
              {t('heroTitle')}
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              {t('heroDesc')}
            </p>

            {/* Pricing Highlights Grid */}
            <div className="pt-2 pb-2">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-xl mx-auto lg:mx-0 text-left">
                
                <div className="p-4 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 shadow-sm hover:border-blue-400 dark:hover:border-blue-500 transition-colors">
                  <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider mb-1">
                    <Utensils className="w-3.5 h-3.5" /> {t('heroRestaurantTitle')}
                  </div>
                  <div className="text-xl font-bold text-slate-900 dark:text-white">40 - 50 €</div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">{t('heroRestaurantDesc')}</p>
                </div>

                <div className="p-4 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 shadow-sm hover:border-blue-400 dark:hover:border-blue-500 transition-colors">
                  <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider mb-1">
                    <Building className="w-3.5 h-3.5" /> {t('heroApartmentTitle')}
                  </div>
                  <div className="text-xl font-bold text-slate-900 dark:text-white">100 €</div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">{t('heroApartmentDesc')}</p>
                </div>

                <div className="col-span-2 sm:col-span-1 p-4 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 shadow-sm hover:border-blue-400 dark:hover:border-blue-500 transition-colors">
                  <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider mb-1">
                    <Briefcase className="w-3.5 h-3.5" /> {t('heroBusinessTitle')}
                  </div>
                  <div className="text-xl font-bold text-slate-900 dark:text-white">{t('heroPriceFrom')}</div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">{t('heroBusinessDesc')}</p>
                </div>

              </div>
              <p className="text-xs text-slate-400 dark:text-slate-400 mt-2.5 text-center lg:text-left italic">
                {t('heroDisclaimer')}
              </p>
            </div>

            {/* Call to action buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
              
              <button
                onClick={() => onNavigate('contact')}
                className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition-all active:scale-95 uppercase tracking-wider"
              >
                <Send className="w-4 h-4" />
                <span>Pošalji Upit (Ostavite Broj)</span>
              </button>

              <button
                onClick={() => onNavigate('prices')}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-900 dark:text-white border border-slate-300 dark:border-slate-700 font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-95 shadow-sm"
              >
                <span>{t('heroBtnPricing')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>

          </div>

          {/* Right Feature Card Visual */}
          <div className="lg:col-span-5">
            <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 shadow-sm relative">
              <div className="flex items-center justify-between pb-6 border-b border-slate-100 dark:border-slate-700">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">{t('heroWhyTitle')}</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{t('heroWhySubtitle')}</p>
                </div>
                <div className="p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400">
                  <Sparkles className="w-5 h-5" />
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {[
                  {
                    title: t('heroBenefit1Title'),
                    desc: t('heroBenefit1Desc')
                  },
                  {
                    title: t('heroBenefit2Title'),
                    desc: t('heroBenefit2Desc')
                  },
                  {
                    title: t('heroBenefit3Title'),
                    desc: t('heroBenefit3Desc')
                  },
                  {
                    title: 'Kontakt i dogovor preko upita',
                    desc: 'Popunite upit sa vašim brojem telefona i kontaktiraćemo vas sa svim informacijama.'
                  }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-900/50 p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-slate-400 dark:text-slate-400 font-bold block">Besplatne konsultacije</span>
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-200">Ostavite vaš broj u upitu</span>
                </div>
                <button
                  onClick={() => onNavigate('contact')}
                  className="w-full sm:w-auto px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-colors shadow-sm flex items-center justify-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Pošalji Upit</span>
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
