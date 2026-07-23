import { PricingPackage } from '../types';

export const PHONE_NUMBER = '068146420';
export const DISPLAY_PHONE = '068 146 420';
export const INTERNATIONAL_PHONE = '+38268146420';

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'restoran-meni',
    title: 'Meni za Restoran / Kafić',
    subtitle: 'Moderan digitalni jelovnik i prezentacija restorana',
    category: 'restoran',
    priceDisplay: '40 - 50 €',
    minPrice: 40,
    maxPrice: 50,
    popular: true,
    features: [
      'Digitalni jelovnik sa kategorijama jela i pića',
      'Optimizovan prikaz za pametne telefone',
      'Opcija za QR kod za brzo skeniranje sa stola',
      'Prikaz slika jela, cijena i opisa sastojaka',
      'Kontakt informacije, radno vrijeme i mapa lokacije',
      'Brzo učitavanje bez čekanja'
    ],
    recommendedFor: 'Restorane, kafiće, pizzerije, poslastičarnice i brzu hranu'
  },
  {
    id: 'apartmani',
    title: 'Sajt za Apartmane / Smještaj',
    subtitle: 'Prezentacija i direktno izdavanje bez provizije',
    category: 'apartman',
    priceDisplay: '100 €',
    minPrice: 100,
    maxPrice: 100,
    popular: true,
    features: [
      'Atraktivna galerija fotografija smještaja',
      'Prikaz cjenovnika po sezonama',
      'Detaljan opis opremljenosti i usluga',
      'Forma za direktan upit ili rezervaciju',
      'Integracija sa WhatsApp / Viber za brzu komunikaciju',
      'Google Mapa lokacije i uputstvo za dolazak'
    ],
    recommendedFor: 'Vlasnike apartmana, vila, soba, kuća za odmor i motela'
  },
  {
    id: 'mali-biznis',
    title: 'Sajt za Mali Biznis',
    subtitle: 'Profesionalna web prezentacija za vašu firmu ili lokal',
    category: 'mali_biznis',
    priceDisplay: '80 - 120 €',
    minPrice: 80,
    maxPrice: 120,
    features: [
      'Prezentacija vaših usluga ili proizvoda',
      'Prikaz do 5 stranica (Početna, O nama, Usluge, Galerija, Kontakt)',
      'Forma za zakazivanje ili slanje upita',
      'Integracija sa društvenim mrežama (Instagram, Facebook)',
      'Brzo dugme za poziv i Viber/WhatsApp',
      'Prikaz lokacije i radnog vremena'
    ],
    recommendedFor: 'Kozmetičke i frizerske salone, auto servise, agencije, ordinacije'
  },
  {
    id: 'kucni-biznis',
    title: 'Sajt za Kućni Biznis / Zanate',
    subtitle: 'Jednostavna i djelotvorna stranica za ručne radove i usluge',
    category: 'kucni_biznis',
    priceDisplay: '60 - 90 €',
    minPrice: 60,
    maxPrice: 90,
    features: [
      'Kompaktna web stranica (Landing page)',
      'Galerija vaših radova ili domaćih proizvoda',
      'Cjenovnik i opis usluga',
      'Direktno naručivanje preko Viber / WhatsApp / Telefona',
      'Moderno prilagođeno za mobilne telefone'
    ],
    recommendedFor: 'Kolače i torte po narudžbi, ručne radove, majstore, privatne časove'
  },
  {
    id: 'custom-zahtjevi',
    title: 'Napredne i Specijalne Želje',
    subtitle: 'Izrada sajta po vašoj tačnoj specifikaciji',
    category: 'drugo',
    priceDisplay: 'Po dogovoru',
    minPrice: 120,
    maxPrice: 300,
    features: [
      'Sajtovi sa više jezika (Crnogorski, Engleski, Ruski...)',
      'Napredni sistemi za rezervacije sa kalendarom',
      'Custom dizajn po vašoj želji',
      'Dodatne integracije i baze podataka',
      'Redovno održavanje i izmjene po potrebi'
    ],
    recommendedFor: 'Sve koji imaju posebne funkcionalnosti ili veći obim sadržaja'
  }
];
