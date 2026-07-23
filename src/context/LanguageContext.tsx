import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'cg' | 'sq' | 'en';

export interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  cg: {
    // Header & Brand
    siteTitle: 'Izrada Sajtova',
    siteSubtitle: 'Restorani • Apartmani • Biznis',
    navHome: 'Početna',
    navPricing: 'Cjenovnik',
    navPortfolio: 'Moji Radovi',
    navReviews: 'Recenzije',
    navContact: 'Kontakt',
    navInquiries: 'Upiti',
    callUs: 'Pozovi:',
    languageName: 'Crnogorski',

    // Hero & Banner
    activationNotice: '📌 Postupak rada: Nakon slanja upita i izrade sajta, vaš sajt se aktivira i povezuje na domen odmah po izvršenoj uplati i potvrdi. Svi upiti i konsultacije su 100% besplatni!',
    heroEyebrow: 'Brza izrada • Povoljne cijene • Direktan kontakt',
    heroTitle: 'Izrada sajta za restorane, apartmane i biznis',
    heroDesc: 'Potreban vam je moderan digitalni meni za restoran, atraktivan sajt za apartmane ili prezentacija za mali i kućni biznis? Izrađujem brze, funkcionalne i prilagođene sajtove po pristupačnim cijenama.',
    heroRestaurantTitle: 'Meni za Restoran',
    heroRestaurantDesc: 'QR jelovnik & slike',
    heroApartmentTitle: 'Sajt za Apartmane',
    heroApartmentDesc: 'Galerija & cjenovnik',
    heroBusinessTitle: 'Mali & Kućni Biznis',
    heroBusinessDesc: 'Prezentacija & kontakt',
    heroPriceFrom: 'od 60 €',
    heroDisclaimer: '* Cijene zavise od vaših konkretnih zahtjeva i funkcionalnosti.',
    heroBtnPricing: 'Pogledaj cjenovnik',
    heroWhyTitle: 'Zašto izabrati moje usluge?',
    heroWhySubtitle: 'Jednostavno, brzo i direktno sa vama',
    heroBenefit1Title: 'Optimizovano za sve telefone',
    heroBenefit1Desc: 'Vaš sajt će raditi perfektno na svim pametnim telefonima i računarima.',
    heroBenefit2Title: 'Pristupačne i jasne cijene',
    heroBenefit2Desc: 'Bez skrivenih troškova. Restoran jelovnik 40-50€, apartmani 100€.',
    heroBenefit3Title: 'Izrada u najkraćem roku',
    heroBenefit3Desc: 'Sajt može biti gotov za svega nekoliko dana u zavisnosti od obima.',
    heroBenefit4Title: 'Brzo dugme za poziv i poruku',
    heroBenefit4Desc: 'Klijenti vas mogu pozvati ili poslati poruku jednim klikom.',
    sendInquiry: 'Pošalji upit',

    // Pricing & Calculator
    pricingEyebrow: 'Cjenovnik i ponuda usluga',
    pricingTitle: 'Transparentne i pristupačne cijene',
    pricingSubtitle: 'Izaberite paket koji najviše odgovara vašem poslovanju. Cijena zavisi od obima i funkcionalnosti koje su vam potrebne.',
    pricingNoticeTitle: 'Važna napomena o cjenovniku:',
    pricingNoticeText: 'Cijene navedene u nastavku su orijentacioni osnovni paketi. Konačna cijena može varirati u zavisnosti od vaših konkretnih zahtjeva.',
    maintenanceFeeTitle: 'Održavanje Sajta, Hosting & Podrška:',
    maintenanceFeeText: 'Siguran brzi server, tehnička podrška, domen, izmjene cijena/slika/sadržaja i sigurnosne kopije iznose samo',
    maintenancePriceTag: '5 € / mjesečno',
    popularBadge: 'NAJTRAŽENIJE',
    recommendedFor: 'Preporučeno za:',
    orderThisPackage: 'Naruči ovaj paket',
    calculatorTitle: 'Kalkulator Cijene Sajta',
    calculatorSubtitle: 'Izračunajte okvirnu cijenu za vaš projekat u nekoliko klikova',
    selectCategory: '1. Izaberite kategoriju sajta:',
    selectPages: '2. Okviran broj stranica ili sekcija:',
    extraOptions: '3. Dodatne funkcionalnosti:',
    optionMultiLang: 'Sajt na više jezika (Engleski, Albanski, Ruski...)',
    optionQrCode: 'Generisanje QR koda za sto/lokal',
    optionBooking: 'Forma za rezervacije sa kalendarom',
    estimatedPrice: 'Procijenjena cijena projekta:',
    calcNotice: '* Ova procjena je informativnog karaktera i služi za brzu orijentaciju.',
    orderCalcViaWhatsapp: 'Pošalji kalkulaciju na WhatsApp',

    // Pricing Packages
    pkgRestaurantTitle: 'Meni za Restoran / Kafić',
    pkgRestaurantSub: 'Moderan digitalni jelovnik i prezentacija restorana',
    pkgApartmentTitle: 'Sajt za Apartmane / Smještaj',
    pkgApartmentSub: 'Prezentacija i direktno izdavanje bez provizije',
    pkgSmallBizTitle: 'Sajt za Mali Biznis',
    pkgSmallBizSub: 'Profesionalna web prezentacija za vašu firmu ili lokal',
    pkgHomeBizTitle: 'Sajt za Kućni Biznis / Zanate',
    pkgHomeBizSub: 'Jednostavna i djelotvorna stranica za ručne radove i usluge',
    pkgCustomTitle: 'Napredne i Specijalne Želje',
    pkgCustomSub: 'Izrada sajta po vašoj tačnoj specifikaciji',

    // Categories
    catAll: 'Sve',
    catRestaurant: 'Restorani',
    catApartment: 'Apartmani',
    catSmallBiz: 'Mali Biznis',
    catHomeBiz: 'Kućni Biznis',
    catOther: 'Custom / Drugo',

    // Portfolio
    portfolioEyebrow: 'Moji Radovi i Primeri Sajtova',
    portfolioTitle: 'Iskustvo u Izradi Sajtova',
    portfolioSubtitle: 'Pogledajte primjere izrađenih sajtova za restorane, apartmane i razne biznise.',
    viewLiveDemo: 'Pogledaj uživo demo',
    orderSimilar: 'Naruči sličan sajt',
    addProjectBtn: '+ Dodaj novi projekat',

    // Reviews
    reviewsEyebrow: 'Utisci i Recenzije Klijenata',
    reviewsTitle: 'Šta Kažu Zadovoljni Klijenti',
    reviewsSubtitle: 'Pročitajte utiske vlasnika restorana, apartmana i biznisa.',
    writeReviewBtn: 'Napišite utisak',

    // Contact
    contactEyebrow: 'Direktan Kontakt i Upit',
    contactTitle: 'Spremne Besplatne Konsultacije',
    contactSubtitle: 'Kontaktirajte me direktno putem telefona, WhatsApp-a, Viber-a ili popunite formu ispod.',
    yourName: 'Vaše ime i prezime',
    yourPhone: 'Vaš broj telefona',
    selectServiceType: 'Izaberite vrstu sajta / usluge',
    yourMessage: 'Detalji ili opis sajta kakav želite',
    submitInquiry: 'Pošalji upit',
    messageSentSuccess: 'Vaša poruka je uspešno poslata! Javim vam se u najkraćem roku.',

    // Inquiries (Inbox)
    inquiriesTitle: 'Pristigli Upiti Klijenata',
    protectedZone: 'Zaštićena Zona Upita',
    pinPrompt: 'Za pristup pristiglim porukama i upitima klijenata unesite vašu tajnu šifru vlasnika.',
    enterPinPlaceholder: 'Unesite šifru...',
    securityPinNotice: 'Pristup je namijenjen isključivo vlasniku sajta.',
    enterPin: 'Unesite tajnu šifru vlasnika',
    unlockBtn: 'Otključaj Upite',
    wrongPin: 'Pogrešna šifra! Pokušajte ponovo.',
    markAnswered: 'Označi kao odgovoreno',
    deleteInquiry: 'Obriši',
    lockOut: 'Zaključaj (Odjava)',

    // Footer
    footerDesc: 'Brza, pouzdana i pristupačna izrada web sajtova za restorane, apartmane, male biznise i kućne zanate u Crnoj Gori i regionu.',
    allRightsReserved: 'Sva prava zadržana.',
  },

  sq: {
    // Header & Brand
    siteTitle: 'Ndërtim Faqesh Ueb',
    siteSubtitle: 'Restorante • Apartamente • Biznese',
    navHome: 'Kreu',
    navPricing: 'Çmimet',
    navPortfolio: 'Punët e Mia',
    navReviews: 'Vlerësimet',
    navContact: 'Kontakti',
    navInquiries: 'Kërkesat',
    callUs: 'Telefono:',
    languageName: 'Shqip',

    // Hero & Banner
    activationNotice: '📌 Procesi i punës: Pas dërgimit të kërkesës dhe ndërtimit, uebsajti juaj aktivizohet në domenin tuaj menjëherë pas kryerjes së pagesës. Të gjitha kërkesat janë 100% pa pagesë!',
    heroEyebrow: 'Ndërtim i shpejtë • Çmime të favorshme • Kontakt direkt',
    heroTitle: 'Ndërtim uebfaqesh për restorante, apartamente dhe biznese',
    heroDesc: 'Keni nevojë për një menu digjitale moderne për restorant, uebfaqe atraktive për apartamente apo prezantim për biznesin tuaj? Ndërtoj uebfaqe të shpejta, funksionale dhe profesionale me çmime të arsyeshme.',
    heroRestaurantTitle: 'Menu për Restorant',
    heroRestaurantDesc: 'Menu QR & foto',
    heroApartmentTitle: 'Faqe për Apartamente',
    heroApartmentDesc: 'Galeri & çmimet',
    heroBusinessTitle: 'Biznes i Vogël & Shtëpiak',
    heroBusinessDesc: 'Prezantim & kontakt',
    heroPriceFrom: 'nga 60 €',
    heroDisclaimer: '* Çmimet varen nga kërkesat dhe funksionalitetet tuaja konkrete.',
    heroBtnPricing: 'Shiko çmimet',
    heroWhyTitle: 'Pse të zgjidhni shërbimet e mia?',
    heroWhySubtitle: 'E thjeshtë, e shpejtë dhe direkte me ju',
    heroBenefit1Title: 'Optimizuar për të gjithë telefonat',
    heroBenefit1Desc: 'Uebfaqja juaj do të funksionojë në mënyrë perfekte në të gjithë telefonat dhe kompjuterët.',
    heroBenefit2Title: 'Çmime të qarta dhe të arsyeshme',
    heroBenefit2Desc: 'Pa kosto të fshehura. Menu restoranti 40-50€, apartamente 100€.',
    heroBenefit3Title: 'Ndërtim në kohë rekord',
    heroBenefit3Desc: 'Uebfaqja mund të përfundojë brenda pak ditësh në varësi të vëllimit.',
    heroBenefit4Title: 'Buton i shpejtë për telefonatë dhe mesazh',
    heroBenefit4Desc: 'Klientët mund t\'ju telefonojnë ose dërgojnë mesazh me një klikim.',
    sendInquiry: 'Dërgo kërkesë',

    // Pricing & Calculator
    pricingEyebrow: 'Lista e çmimeve dhe shërbimeve',
    pricingTitle: 'Çmime transparente dhe të arsyeshme',
    pricingSubtitle: 'Zgjidhni paketën që i përshtatet më së miri biznesit tuaj. Çmimi varet nga vëllimi dhe funksionalitetet që ju nevojiten.',
    pricingNoticeTitle: 'Shënim i rëndësishëm për çmimet:',
    pricingNoticeText: 'Çmimet e mëposhtme janë paketa bazë orientuese. Çmimi përfundimtar mund të variojë sipas kërkesave tuaja konkrete.',
    maintenanceFeeTitle: 'Mirëmbajtja e Uebsajtit, Hosting & Mbështetje:',
    maintenanceFeeText: 'Server i shpejtë dhe i sigurt, mbështetje teknike, domen, përditësime të rregullta dhe ruajtje të dhënash për vetëm',
    maintenancePriceTag: '5 € / muaj',
    popularBadge: 'MË E KËRKUARA',
    recommendedFor: 'E rekomanduar për:',
    orderThisPackage: 'Porosit këtë paketë',
    calculatorTitle: 'Llogaritësi i Çmimit të Uebfaqes',
    calculatorSubtitle: 'Llogaritni çmimin e përafërt për projektin tuaj me pak klikime',
    selectCategory: '1. Zgjidhni kategorinë e uebfaqes:',
    selectPages: '2. Numri i përafërt i faqeve apo seksioneve:',
    extraOptions: '3. Funksionalitete shtesë:',
    optionMultiLang: 'Uebfaqe në disa gjuhë (Anglisht, Shqip, Serbisht...)',
    optionQrCode: 'Gjenerim i QR kodit për tavolinë/lokal',
    optionBooking: 'Formulari i rezervimeve me kalendar',
    estimatedPrice: 'Çmimi i vlerësuar i projektit:',
    calcNotice: '* Ky llogaritje është vetëm informative dhe shërben për orientim të shpejtë.',
    orderCalcViaWhatsapp: 'Dërgo llogaritjen në WhatsApp',

    // Pricing Packages
    pkgRestaurantTitle: 'Menu për Restorant / Kafe',
    pkgRestaurantSub: 'Menu digjitale moderne dhe prezantim restoranti',
    pkgApartmentTitle: 'Faqe për Apartamente / Akomodim',
    pkgApartmentSub: 'Prezantim dhe rezervim direkt pa provizion',
    pkgSmallBizTitle: 'Faqe për Biznes të Vogël',
    pkgSmallBizSub: 'Prezantim profesional ueb për firmën apo lokalin tuaj',
    pkgHomeBizTitle: 'Faqe për Biznes Shtëpiak / Zeje',
    pkgHomeBizSub: 'Faqe e thjeshtë dhe efikase për punë me dorë dhe shërbime',
    pkgCustomTitle: 'Kërkesa të Veçanta / Të Përshtatura',
    pkgCustomSub: 'Ndërtim i uebfaqes sipas specifikimeve tuaja të sakta',

    // Categories
    catAll: 'Të gjitha',
    catRestaurant: 'Restorante',
    catApartment: 'Apartamente',
    catSmallBiz: 'Biznes i Vogël',
    catHomeBiz: 'Biznes Shtëpiak',
    catOther: 'Të tjera',

    // Portfolio
    portfolioEyebrow: 'Punët e Mia dhe Shembuj Uebfaqesh',
    portfolioTitle: 'Përvoja në Ndërtimin e Uebfaqeve',
    portfolioSubtitle: 'Shikoni shembuj të uebfaqeve të ndërtuara për restorante, apartamente dhe biznese.',
    viewLiveDemo: 'Shiko demon drejtpërdrejt',
    orderSimilar: 'Porosit faqe të ngjashme',
    addProjectBtn: '+ Shto projekt të ri',

    // Reviews
    reviewsEyebrow: 'Përvojat dhe Vlerësimet e Klientëve',
    reviewsTitle: 'Çfarë Thonë Klientët e Kënaqur',
    reviewsSubtitle: 'Lexoni vlerësimet nga pronarët e restoranteve, apartamenteve dhe bizneseve.',
    writeReviewBtn: 'Shkruani një vlerësim',

    // Contact
    contactEyebrow: 'Kontakt Direkt dhe Kërkesë',
    contactTitle: 'Konsultim Pa Pagesë',
    contactSubtitle: 'Na kontaktoni drejtpërdrejt përmes telefonit, WhatsApp, Viber ose plotësoni formularin më poshtë.',
    yourName: 'Emri dhe mbiemri juaj',
    yourPhone: 'Numri juaj i telefonit',
    selectServiceType: 'Zgjidhni llojin e uebfaqes / shërbimit',
    yourMessage: 'Detaje apo përshkrim i uebfaqes që dëshironi',
    submitInquiry: 'Dërgo kërkesën',
    messageSentSuccess: 'Mesazhi juaj u dërgua me sukses! Do t\'ju kontaktojmë së shpejti.',

    // Inquiries (Inbox)
    inquiriesTitle: 'Kërkesat e Arritura të Klientëve',
    protectedZone: 'Zona e Mbrojtur e Kërkesave',
    pinPrompt: 'Për të parë mesazhet dhe kërkesat e klientëve, shkruani fjalëkalimin tuaj sekret.',
    enterPinPlaceholder: 'Shkruani fjalëkalimin...',
    securityPinNotice: 'Qasje vetëm për pronarin e uebsajtit.',
    enterPin: 'Shkruani fjalëkalimin e pronarit',
    unlockBtn: 'Zhblloko Kërkesat',
    wrongPin: 'Kodi i gabuar! Provoni përsëri.',
    markAnswered: 'Shëno si të përgjigjur',
    deleteInquiry: 'Fshi',
    lockOut: 'Dil (Mbyll)',

    // Footer
    footerDesc: 'Ndërtim i shpejtë, i besueshëm dhe me çmime të favorshme i uebfaqeve për restorante, apartamente dhe biznese në Mal të Zi dhe rajon.',
    allRightsReserved: 'Të gjitha të drejtat e rezervuara.',
  },

  en: {
    // Header & Brand
    siteTitle: 'Website Development',
    siteSubtitle: 'Restaurants • Apartments • Business',
    navHome: 'Home',
    navPricing: 'Pricing',
    navPortfolio: 'Portfolio',
    navReviews: 'Reviews',
    navContact: 'Contact',
    navInquiries: 'Inquiries',
    callUs: 'Call:',
    languageName: 'English',

    // Hero & Banner
    activationNotice: '📌 Development Process: After submitting your inquiry and site build, your website is activated live on your domain immediately upon payment confirmation. All initial inquiries are 100% free!',
    heroEyebrow: 'Fast Delivery • Affordable Prices • Direct Contact',
    heroTitle: 'Website development for restaurants, apartments & business',
    heroDesc: 'Need a modern digital menu for your restaurant, an attractive website for apartments, or a clean showcase for your small business? I build fast, functional, and custom websites at affordable prices.',
    heroRestaurantTitle: 'Restaurant Menu',
    heroRestaurantDesc: 'QR Menu & Photos',
    heroApartmentTitle: 'Apartment Website',
    heroApartmentDesc: 'Gallery & Rates',
    heroBusinessTitle: 'Small & Home Business',
    heroBusinessDesc: 'Showcase & Contact',
    heroPriceFrom: 'from 60 €',
    heroDisclaimer: '* Prices depend on your specific requirements and features.',
    heroBtnPricing: 'View Pricing',
    heroWhyTitle: 'Why Choose My Services?',
    heroWhySubtitle: 'Simple, fast, and directly with you',
    heroBenefit1Title: 'Mobile Responsive',
    heroBenefit1Desc: 'Your website will work flawlessly on all smartphones, tablets, and computers.',
    heroBenefit2Title: 'Transparent & Affordable Prices',
    heroBenefit2Desc: 'No hidden fees. Restaurant menu 40-50€, apartments 100€.',
    heroBenefit3Title: 'Fast Turnaround Time',
    heroBenefit3Desc: 'Your website can be ready in just a few days depending on scope.',
    heroBenefit4Title: 'One-Click Call & Messaging',
    heroBenefit4Desc: 'Clients can call or message you instantly with a single tap.',
    sendInquiry: 'Send Inquiry',

    // Pricing & Calculator
    pricingEyebrow: 'Pricing & Services Offered',
    pricingTitle: 'Transparent & Affordable Pricing',
    pricingSubtitle: 'Choose the package that best fits your business needs. Price depends on scope and features.',
    pricingNoticeTitle: 'Important pricing note:',
    pricingNoticeText: 'The prices below are estimated base packages. Final cost may vary depending on your specific custom features.',
    maintenanceFeeTitle: 'Website Maintenance, Hosting & Support:',
    maintenanceFeeText: 'Fast secure server, technical support, domain setup, regular content updates and backups for just',
    maintenancePriceTag: '5 € / month',
    popularBadge: 'MOST POPULAR',
    recommendedFor: 'Recommended for:',
    orderThisPackage: 'Order This Package',
    calculatorTitle: 'Website Price Calculator',
    calculatorSubtitle: 'Calculate an estimated cost for your project in just a few clicks',
    selectCategory: '1. Select website category:',
    selectPages: '2. Estimated number of pages or sections:',
    extraOptions: '3. Additional features:',
    optionMultiLang: 'Multilingual Website (English, Albanian, Serbian...)',
    optionQrCode: 'QR Code generation for tables/venue',
    optionBooking: 'Booking form with interactive calendar',
    estimatedPrice: 'Estimated Project Cost:',
    calcNotice: '* This estimate is for reference purposes to give you a quick baseline.',
    orderCalcViaWhatsapp: 'Send Calculation via WhatsApp',

    // Pricing Packages
    pkgRestaurantTitle: 'Restaurant / Cafe Menu',
    pkgRestaurantSub: 'Modern digital QR menu and restaurant presentation',
    pkgApartmentTitle: 'Apartment / Accommodation Site',
    pkgApartmentSub: 'Showcase and direct booking without commission fees',
    pkgSmallBizTitle: 'Small Business Website',
    pkgSmallBizSub: 'Professional web showcase for your company or local venue',
    pkgHomeBizTitle: 'Home Business / Services',
    pkgHomeBizSub: 'Simple and effective website for handmade products and services',
    pkgCustomTitle: 'Custom & Advanced Projects',
    pkgCustomSub: 'Tailor-made website built strictly to your specifications',

    // Categories
    catAll: 'All',
    catRestaurant: 'Restaurants',
    catApartment: 'Apartments',
    catSmallBiz: 'Small Business',
    catHomeBiz: 'Home Business',
    catOther: 'Custom / Other',

    // Portfolio
    portfolioEyebrow: 'My Portfolio & Examples',
    portfolioTitle: 'Proven Experience in Web Design',
    portfolioSubtitle: 'Explore real examples of websites built for restaurants, apartments, and businesses.',
    viewLiveDemo: 'View Live Demo',
    orderSimilar: 'Order Similar Website',
    addProjectBtn: '+ Add New Project',

    // Reviews
    reviewsEyebrow: 'Client Reviews & Feedback',
    reviewsTitle: 'What Satisfied Clients Say',
    reviewsSubtitle: 'Read genuine reviews from restaurant owners, apartment hosts, and business owners.',
    writeReviewBtn: 'Write a Review',

    // Contact
    contactEyebrow: 'Direct Contact & Inquiries',
    contactTitle: 'Free Consultation Ready',
    contactSubtitle: 'Reach out directly via Phone, WhatsApp, Viber, or fill out the form below.',
    yourName: 'Your full name',
    yourPhone: 'Your phone number',
    selectServiceType: 'Select website type / service',
    yourMessage: 'Details or description of the website you need',
    submitInquiry: 'Submit Inquiry',
    messageSentSuccess: 'Your message has been sent successfully! I will get back to you shortly.',

    // Inquiries (Inbox)
    inquiriesTitle: 'Received Client Inquiries',
    protectedZone: 'Protected Inquiries Area',
    pinPrompt: 'To access client messages and inquiries, enter your secret owner PIN.',
    enterPinPlaceholder: 'Enter PIN...',
    securityPinNotice: 'Access restricted to the site owner.',
    enterPin: 'Enter owner secret PIN',
    unlockBtn: 'Unlock Inquiries',
    wrongPin: 'Wrong PIN! Please try again.',
    markAnswered: 'Mark as answered',
    deleteInquiry: 'Delete',
    lockOut: 'Lock (Log out)',

    // Footer
    footerDesc: 'Fast, reliable, and affordable website development for restaurants, apartments, small businesses, and local services in Montenegro and beyond.',
    allRightsReserved: 'All rights reserved.',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('app_language_v1');
    if (saved === 'cg' || saved === 'sq' || saved === 'en') return saved;
    return 'cg';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('app_language_v1', lang);
  };

  const t = (key: string): string => {
    const langDict = translations[language];
    if (langDict && langDict[key]) {
      return langDict[key];
    }
    // Fallback to 'cg'
    return translations.cg[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
