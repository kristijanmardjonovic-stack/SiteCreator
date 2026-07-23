import React, { useState } from 'react';
import {
  Utensils,
  Building,
  Briefcase,
  Home,
  CheckCircle2,
  Calculator,
  Info,
  Send,
  Sparkles,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { PRICING_PACKAGES } from '../data/pricingData';
import { ServiceCategory } from '../types';
import { useLanguage, Language } from '../context/LanguageContext';

interface PricingSectionProps {
  onSelectPackage: (packageTitle: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectPackage }) => {
  const { t, language } = useLanguage();

  // Calculator state
  const [calcCategory, setCalcCategory] = useState<ServiceCategory>('restoran');
  const [calcPages, setCalcPages] = useState<number>(1);
  const [calcMultiLang, setCalcMultiLang] = useState<boolean>(false);
  const [calcQrCode, setCalcQrCode] = useState<boolean>(true);
  const [calcBooking, setCalcBooking] = useState<boolean>(false);

  // Calculate estimated price range based on selections
  const calculateEstimate = () => {
    let baseMin = 40;
    let baseMax = 50;

    if (calcCategory === 'restoran') {
      baseMin = 40;
      baseMax = 50;
      if (calcPages > 1) {
        baseMin += (calcPages - 1) * 10;
        baseMax += (calcPages - 1) * 15;
      }
    } else if (calcCategory === 'apartman') {
      baseMin = 100;
      baseMax = 100;
      if (calcPages > 1) {
        baseMin += (calcPages - 1) * 15;
        baseMax += (calcPages - 1) * 20;
      }
    } else if (calcCategory === 'mali_biznis') {
      baseMin = 80;
      baseMax = 120;
    } else if (calcCategory === 'kucni_biznis') {
      baseMin = 60;
      baseMax = 90;
    } else {
      baseMin = 120;
      baseMax = 250;
    }

    if (calcMultiLang) {
      baseMin += 25;
      baseMax += 40;
    }

    if (calcBooking) {
      baseMin += 20;
      baseMax += 35;
    }

    return { min: baseMin, max: baseMax };
  };

  const estimate = calculateEstimate();

  const getCategoryIcon = (category: ServiceCategory) => {
    switch (category) {
      case 'restoran':
        return <Utensils className="w-5 h-5 text-blue-600" />;
      case 'apartman':
        return <Building className="w-5 h-5 text-blue-600" />;
      case 'mali_biznis':
        return <Briefcase className="w-5 h-5 text-blue-600" />;
      case 'kucni_biznis':
        return <Home className="w-5 h-5 text-blue-600" />;
      default:
        return <Sparkles className="w-5 h-5 text-blue-600" />;
    }
  };

  const getPackageLocalized = (pkgId: string) => {
    if (pkgId === 'restoran-meni') {
      return {
        title: t('pkgRestaurantTitle'),
        subtitle: t('pkgRestaurantSub'),
        features: language === 'sq' ? [
          'Menu digjitale me kategori ushqimesh dhe pijesh',
          'E optimizuar për të gjithë telefonat inteligjentë',
          'Opsion me QR kod për skanim të shpejtë nga tavolina',
          'Paraqitja e fotove të ushqimeve, çmimeve dhe përbërësve',
          'Informacione kontakti, orari dhe harta e vendndodhjes',
          'Ngarkim i shpejtë pa pritje'
        ] : language === 'en' ? [
          'Digital menu with food & beverage categories',
          'Optimized display for all smartphones',
          'QR code option for fast table scanning',
          'Food photos, prices & ingredient descriptions',
          'Contact info, working hours & map location',
          'Lightning fast loading speed'
        ] : [
          'Digitalni jelovnik sa kategorijama jela i pića',
          'Optimizovan prikaz za pametne telefone',
          'Opcija za QR kod za brzo skeniranje sa stola',
          'Prikaz slika jela, cijena i opisa sastojaka',
          'Kontakt informacije, radno vrijeme i mapa lokacije',
          'Brzo učitavanje bez čekanja'
        ],
        recommendedFor: language === 'sq' 
          ? 'Restorante, kafe, piceri, ëmbëltore dhe ushqim të shpejtë'
          : language === 'en'
          ? 'Restaurants, cafes, pizzerias, bakeries & fast food'
          : 'Restorane, kafiće, pizzerije, poslastičarnice i brzu hranu'
      };
    }

    if (pkgId === 'apartmani') {
      return {
        title: t('pkgApartmentTitle'),
        subtitle: t('pkgApartmentSub'),
        features: language === 'sq' ? [
          'Galeri atraktive fotosh të akomodimit',
          'Paraqitja e çmimeve sipas stinëve',
          'Përshkrim i detajuar i pajisjeve dhe shërbimeve',
          'Formular për kërkesë ose rezervim direkt',
          'Integrim me WhatsApp / Viber për komunikim të shpejtë',
          'Harta e Google dhe udhëzime për mbërritje'
        ] : language === 'en' ? [
          'Attractive accommodation photo gallery',
          'Seasonal pricing table',
          'Detailed equipment and amenity descriptions',
          'Direct inquiry or booking form',
          'WhatsApp / Viber integration for fast chat',
          'Google Maps location & driving directions'
        ] : [
          'Atraktivna galerija fotografija smještaja',
          'Prikaz cjenovnika po sezonama',
          'Detaljan opis opremljenosti i usluga',
          'Forma za direktan upit ili rezervaciju',
          'Integracija sa WhatsApp / Viber za brzu komunikaciju',
          'Google Mapa lokacije i uputstvo za dolazak'
        ],
        recommendedFor: language === 'sq'
          ? 'Pronarët e apartamenteve, vilave, dhomave dhe shtëpive të pushimit'
          : language === 'en'
          ? 'Apartment hosts, villas, guesthouses, and vacation rentals'
          : 'Vlasnike apartmana, vila, soba, kuća za odmor i motela'
      };
    }

    if (pkgId === 'mali-biznis') {
      return {
        title: t('pkgSmallBizTitle'),
        subtitle: t('pkgSmallBizSub'),
        features: language === 'sq' ? [
          'Prezantimi i shërbimeve apo produkteve tuaja',
          'Faqe deri në 5 seksione (Kreu, Rreth nesh, Shërbimet, Galeri, Kontakt)',
          'Formular për caktim takimi apo kërkesë',
          'Integrim me rrjetet sociale (Instagram, Facebook)',
          'Buton i shpejtë për telefonatë dhe Viber/WhatsApp',
          'Paraqitja e vendndodhjes dhe orarit'
        ] : language === 'en' ? [
          'Presentation of your services or products',
          'Up to 5 sections (Home, About, Services, Gallery, Contact)',
          'Appointment booking or inquiry form',
          'Social media integration (Instagram, Facebook)',
          'Quick call & Viber/WhatsApp buttons',
          'Location map and working hours'
        ] : [
          'Prezentacija vaših usluga ili proizvoda',
          'Prikaz do 5 stranica (Početna, O nama, Usluge, Galerija, Kontakt)',
          'Forma za zakazivanje ili slanje upita',
          'Integracija sa društvenim mrežama (Instagram, Facebook)',
          'Brzo dugme za poziv i Viber/WhatsApp',
          'Prikaz lokacije i radnog vremena'
        ],
        recommendedFor: language === 'sq'
          ? 'Salone bukurie, mekanikë, agjenci, klinika dhe biznese lokale'
          : language === 'en'
          ? 'Beauty salons, auto repair, agencies, clinics, local services'
          : 'Kozmetičke i frizerske salone, auto servise, agencije, ordinacije'
      };
    }

    if (pkgId === 'kucni-biznis') {
      return {
        title: t('pkgHomeBizTitle'),
        subtitle: t('pkgHomeBizSub'),
        features: language === 'sq' ? [
          'Faqe uebi kompakte (Landing page)',
          'Galeri e punimeve apo produkteve tuaja shtëpiake',
          'Lista e çmimeve dhe përshkrimi i shërbimeve',
          'Porosi direkte përmes Viber / WhatsApp / Telefonit',
          'E optimizuar për telefonat celularë'
        ] : language === 'en' ? [
          'Compact landing page design',
          'Gallery of your crafts or homemade products',
          'Price list and service descriptions',
          'Direct ordering via Viber / WhatsApp / Phone',
          'Modern mobile-first experience'
        ] : [
          'Kompaktna web stranica (Landing page)',
          'Galerija vaših radova ili domaćih proizvoda',
          'Cjenovnik i opis usluga',
          'Direktno naručivanje preko Viber / WhatsApp / Telefona',
          'Moderno prilagođeno za mobilne telefone'
        ],
        recommendedFor: language === 'sq'
          ? 'Ëmbëlsira me porosi, punime me dorë, ustallarë, mësime private'
          : language === 'en'
          ? 'Custom cakes, handmade crafts, handymen, private lessons'
          : 'Kolače i torte po narudžbi, ručne radove, majstore, privatne časove'
      };
    }

    return {
      title: t('pkgCustomTitle'),
      subtitle: t('pkgCustomSub'),
      features: language === 'sq' ? [
        'Uebfaqe në disa gjuhë (Shqip, Anglisht, Serbisht...)',
        'Sisteme të avancuara rezervimi me kalendar',
        'Dizajn unik sipas dëshirës tuaj',
        'Integrime shtesë dhe baza të dhënash',
        'Mirëmbajtje e rregullt sipas nevojës'
      ] : language === 'en' ? [
        'Multilingual websites (Albanian, English, Serbian...)',
        'Advanced calendar booking systems',
        'Custom design per your requests',
        'Extra integrations & databases',
        'Regular maintenance and updates'
      ] : [
        'Sajtovi sa više jezika (Crnogorski, Engleski, Albanski...)',
        'Napredni sistemi za rezervacije sa kalendarom',
        'Custom dizajn po vašoj želji',
        'Dodatne integracije i baze podataka',
        'Redovno održavanje i izmjene po potrebi'
      ],
      recommendedFor: language === 'sq'
        ? 'Gjithkush që ka funksionalitete të veçanta ose vëllim më të madh'
        : language === 'en'
        ? 'Anyone needing specialized features or larger content volume'
        : 'Sve koji imaju posebne funkcionalnosti ili veći obim sadržaja'
    };
  };

  const sendCalculatorWhatsApp = () => {
    const text = language === 'sq'
      ? `Përshëndetje! Jam i interesuar për ndërtimin e uebfaqes.\nKategoria: ${calcCategory}\nNumri i faqeve: ${calcPages}\nShumë gjuhë: ${calcMultiLang ? 'Po' : 'Jo'}\nRezervime / QR Kod: ${calcBooking || calcQrCode ? 'Po' : 'Jo'}\nÇmimi i vlerësuar: ${estimate.min} - ${estimate.max} €.`
      : language === 'en'
      ? `Hello! I am interested in website development.\nCategory: ${calcCategory}\nPages: ${calcPages}\nMultilingual: ${calcMultiLang ? 'Yes' : 'No'}\nBooking / QR Code: ${calcBooking || calcQrCode ? 'Yes' : 'No'}\nEstimated cost: ${estimate.min} - ${estimate.max} €.`
      : `Zdravo! Zanimaju me cene i izrada sajta.\nOdabrana kategorija: ${calcCategory}\nBroj stranica: ${calcPages}\nViše jezika: ${calcMultiLang ? 'Da' : 'Ne'}\nQR Kod / Rezervacije: ${calcQrCode || calcBooking ? 'Da' : 'Ne'}\nOrijentaciona procjena: ${estimate.min} - ${estimate.max} €.\nMolim vas za više informacija.`;

    window.open(`https://wa.me/38268146420?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <section className="py-16 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 relative transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400 mb-3">
            {t('pricingEyebrow')}
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t('pricingTitle')}
          </h3>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {t('pricingSubtitle')}
          </p>
        </div>

        {/* Maintenance & Support Banner */}
        <div className="mb-6 p-5 sm:p-6 rounded-3xl bg-slate-900 dark:bg-slate-900/90 text-white border border-slate-800 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="text-base font-extrabold text-white">{t('maintenanceFeeTitle')}</h4>
                <span className="px-3 py-0.5 rounded-full bg-emerald-500 text-slate-950 text-xs font-black uppercase tracking-wider">
                  {t('maintenancePriceTag')}
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed max-w-3xl">
                {t('maintenanceFeeText')} <strong className="text-emerald-400 font-bold">{t('maintenancePriceTag')}</strong>. Obuhvata siguran hosting, brzi server, redovne izmjene jelovnika ili slika, domenu i tehničku podršku.
              </p>
            </div>
          </div>
        </div>

        {/* Dynamic Disclaimer Notice Banner */}
        <div className="mb-10 p-4 rounded-2xl bg-blue-50/80 dark:bg-blue-950/60 border border-blue-100 dark:border-blue-900/50 text-slate-700 dark:text-slate-300 flex flex-col sm:flex-row items-start sm:items-center gap-3 shadow-sm">
          <Info className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5 sm:mt-0" />
          <div className="text-sm">
            <strong className="text-blue-900 dark:text-blue-300 font-semibold block sm:inline">{t('pricingNoticeTitle')} </strong>
            {t('pricingNoticeText')}
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {PRICING_PACKAGES.map((pkg) => {
            const loc = getPackageLocalized(pkg.id);
            return (
              <div
                key={pkg.id}
                className={`rounded-3xl p-6 lg:p-8 flex flex-col justify-between transition-all duration-200 relative bg-white dark:bg-slate-900 border ${
                  pkg.popular
                    ? 'border-2 border-blue-600 shadow-md'
                    : 'border-slate-200 dark:border-slate-800 shadow-sm hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-blue-600 text-white text-xs font-bold uppercase tracking-wider shadow-sm">
                    {t('popularBadge')}
                  </div>
                )}

                <div>
                  {/* Header of Card */}
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div className="p-3 rounded-2xl bg-blue-50 dark:bg-blue-950/80 border border-blue-100 dark:border-blue-900">
                      {getCategoryIcon(pkg.category)}
                    </div>
                    <div className="text-right">
                      <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white block">
                        {pkg.priceDisplay}
                      </span>
                    </div>
                  </div>

                  {/* Maintenance badge on card */}
                  <div className="mb-4 text-right">
                    <span className="inline-block text-[10px] font-extrabold text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800 px-2.5 py-1 rounded-lg">
                      + 5 € / mjesečno održavanje & hosting
                    </span>
                  </div>

                  <h4 className="text-xl font-bold text-slate-900 dark:text-white">{loc.title}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 mb-6 leading-relaxed">
                    {loc.subtitle}
                  </p>

                  {/* Features List */}
                  <div className="space-y-3 mb-6">
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.15em] block">
                      {language === 'sq' ? 'Çfarë përfshihet:' : language === 'en' ? 'What is included:' : 'Šta je uključeno:'}
                    </span>
                    {loc.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 mb-6">
                    <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.15em] block mb-1">
                      {t('recommendedFor')}
                    </span>
                    <p className="text-xs text-slate-600 dark:text-slate-400 italic">
                      {loc.recommendedFor}
                    </p>
                  </div>

                  <div>
                    <button
                      onClick={() => onSelectPackage(loc.title)}
                      className={`w-full py-3.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all active:scale-95 ${
                        pkg.popular
                          ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-sm'
                          : 'bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-slate-200 text-white dark:text-slate-900'
                      }`}
                    >
                      <span>{t('orderThisPackage')}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Interactive Price Estimator / Calculator */}
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-10 shadow-sm relative overflow-hidden transition-colors">
          
          <div className="flex flex-col lg:flex-row gap-8 items-start justify-between mb-8 pb-8 border-b border-slate-100 dark:border-slate-800">
            <div>
              <div className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-wider mb-2">
                <Calculator className="w-4 h-4" /> {t('calculatorTitle')}
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                {t('calculatorSubtitle')}
              </h3>
            </div>

            <div className="bg-slate-50 dark:bg-slate-800/80 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 text-center lg:text-right shrink-0 w-full lg:w-auto">
              <span className="text-[10px] font-bold text-slate-400 dark:text-slate-400 uppercase tracking-widest block">{t('estimatedPrice')}</span>
              <span className="text-3xl sm:text-4xl font-mono font-black text-blue-600 dark:text-blue-400 block">
                {estimate.min === estimate.max ? `${estimate.min} €` : `${estimate.min} - ${estimate.max} €`}
              </span>
              <span className="inline-block mt-2 text-[10px] font-extrabold text-emerald-800 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-950/80 border border-emerald-300 dark:border-emerald-800 px-2.5 py-1 rounded-lg">
                + 5 € / mjesečno održavanje & hosting
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Category selection */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                {t('selectCategory')}
              </label>
              <select
                value={calcCategory}
                onChange={(e) => setCalcCategory(e.target.value as ServiceCategory)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-600 font-medium"
              >
                <option value="restoran">{t('pkgRestaurantTitle')} (40 - 50 €)</option>
                <option value="apartman">{t('pkgApartmentTitle')} (100 €)</option>
                <option value="mali_biznis">{t('pkgSmallBizTitle')} (80 - 120 €)</option>
                <option value="kucni_biznis">{t('pkgHomeBizTitle')} (60 - 90 €)</option>
                <option value="drugo">{t('pkgCustomTitle')}</option>
              </select>
            </div>

            {/* Pages count */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                {t('selectPages')}
              </label>
              <div className="flex items-center gap-3">
                {[1, 2, 3, 5].map((count) => (
                  <button
                    key={count}
                    onClick={() => setCalcPages(count)}
                    className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${
                      calcPages === count
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    {count} {count === 1 ? (language === 'sq' ? 'Faqe' : 'Stranica') : (language === 'sq' ? 'Faqe' : 'Stranice')}
                  </button>
                ))}
              </div>
            </div>

            {/* Checkboxes for features */}
            <div className="space-y-3">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                {t('extraOptions')}
              </label>

              <label className="flex items-center gap-3 text-xs text-slate-700 dark:text-slate-300 cursor-pointer p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700">
                <input
                  type="checkbox"
                  checked={calcMultiLang}
                  onChange={(e) => setCalcMultiLang(e.target.checked)}
                  className="rounded border-slate-300 dark:border-slate-600 text-blue-600 focus:ring-blue-500 w-4 h-4"
                />
                <span>{t('optionMultiLang')} (+25-40€)</span>
              </label>

              <label className="flex items-center gap-3 text-xs text-slate-700 dark:text-slate-300 cursor-pointer p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700">
                <input
                  type="checkbox"
                  checked={calcBooking}
                  onChange={(e) => setCalcBooking(e.target.checked)}
                  className="rounded border-slate-300 dark:border-slate-600 text-blue-600 focus:ring-blue-500 w-4 h-4"
                />
                <span>{t('optionBooking')} (+20-35€)</span>
              </label>
            </div>

          </div>

          <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              {t('calcNotice')}
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={() => {
                  const categoryNames: Record<string, string> = {
                    restoran: 'Meni za restoran',
                    apartman: 'Sajt za apartman',
                    mali_biznis: 'Sajt za mali biznis',
                    kucni_biznis: 'Kućni biznis / Zanat',
                    drugo: 'Korisnički zahtjev'
                  };
                  const title = `Prilagođeni paket (${categoryNames[calcCategory] || 'Sajt'}, procjena ${estimate.min}-${estimate.max}€)`;
                  onSelectPackage(title);
                }}
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm transition-all active:scale-95"
              >
                <Send className="w-4 h-4" />
                <span>Pošalji Upit za Ovu Kalkulaciju</span>
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

