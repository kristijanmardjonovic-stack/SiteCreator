import React, { useState, useEffect } from 'react';
import { Send, CheckCircle2, Clock, ShieldCheck, FileText, Smartphone } from 'lucide-react';
import { addInquiry } from '../utils/storage';
import { useLanguage } from '../context/LanguageContext';

interface ContactSectionProps {
  selectedPackageTitle?: string;
  onInquirySubmitted?: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ selectedPackageTitle, onInquirySubmitted }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceType, setServiceType] = useState('Meni za restoran (40-50€)');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    if (selectedPackageTitle) {
      setServiceType(selectedPackageTitle);
      setMessage(`Interesuje me izrada sajta za: ${selectedPackageTitle}.`);
    }
  }, [selectedPackageTitle]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    addInquiry({
      name: name.trim(),
      phone: phone.trim(),
      serviceType,
      message: message.trim() || 'Klijent nije unio dodatnu poruku.'
    });

    setSubmitted(true);
    if (onInquirySubmitted) {
      onInquirySubmitted();
    }
  };

  return (
    <section className="py-16 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 relative min-h-[70vh] transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400 mb-2">
            Zatražite Ponudu i Izradu Sajta
          </h2>
          <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Slanje Upita za Izradu Sajta
          </h3>
          <p className="mt-3 text-base text-slate-500 dark:text-slate-400 leading-relaxed">
            Sva komunikacija i dogovori idu preko upita. <strong className="text-slate-900 dark:text-white font-semibold">Ostavite vaš broj telefona</strong> u formi i kontaktiraćemo vas u najkraćem roku!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Info Card Column */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Phone Banner Card */}
            <div className="p-6 sm:p-8 rounded-3xl bg-blue-50/80 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-900/50 shadow-sm relative overflow-hidden">
              <div className="flex items-center gap-2 mb-3">
                <Smartphone className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                <span className="text-xs font-bold text-blue-700 dark:text-blue-300 uppercase tracking-wider">
                  Važna Napomena za Kontakt
                </span>
              </div>

              <h4 className="text-lg font-extrabold text-slate-900 dark:text-white mb-2">
                Ostavite Broj Telefona
              </h4>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                Radi brže i efikasnije organizacije, sve narudžbe i dogovori vrše se putem forme za upit. Nakon što pošaljete vaš broj i željene stavke, kontaktiraćemo vas sa ponudom i predlogom izgleda vašeg sajta.
              </p>

              <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-blue-100 dark:border-blue-900 flex items-center gap-3 text-xs text-blue-950 dark:text-blue-200 font-medium">
                <ShieldCheck className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>Nakon slanja upita i izrade, sajt se aktivira odmah po izvršenoj uplati.</span>
              </div>
            </div>

            {/* Service Summary Card */}
            <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4 text-xs text-slate-600 dark:text-slate-400">
              <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider border-b border-slate-200 dark:border-slate-800 pb-2">
                Prednosti slanja upita
              </h4>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 dark:text-white block">Brz odgovor</strong>
                  Javljamo se u najkraćem roku sa spremljenom ponudom.
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FileText className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 dark:text-white block">Besplatne konsultacije</strong>
                  Procjena i savjeti oko strukture sajta su besplatni.
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 dark:text-white block">Jasne cijene</strong>
                  Nema skrivenih troškova. Plaćate dogovorenu cijenu.
                </div>
              </div>
            </div>

          </div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
              
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">
                Popunite Formu i Ostavite Broj
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
                Polja označena sa * su obavezna kako bismo vas mogli pozvati ili kontaktirati.
              </p>

              {submitted ? (
                <div className="p-8 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-center space-y-4 animate-fadeIn">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-sm">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                    Upit je uspešno poslat!
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
                    Hvala vam! Vaš upit sa brojem telefona je sačuvan. Pozvaćemo vas ili kontaktirati u najkraćem mogućem roku.
                  </p>

                  <div className="pt-2">
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-100 hover:bg-slate-800 dark:hover:bg-slate-200 text-white dark:text-slate-900 text-xs font-bold uppercase tracking-wider"
                    >
                      Pošalji novi upit
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                        Vaše Ime / Naziv firme *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="npr. Marko M. / Restoran Jadran"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-600 font-medium"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                        Vaš Broj Telefona (Obavezno) *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="npr. 068 123 456 ili +382..."
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-600 font-medium"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                      Izaberite Paket / Vrstu Sajta
                    </label>
                    <select
                      value={serviceType}
                      onChange={(e) => setServiceType(e.target.value)}
                      className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-600 font-medium"
                    >
                      <option value="Meni za restoran (40-50€)">Meni za restoran / kafić (40 - 50 €)</option>
                      <option value="Sajt za apartmane (100€)">Sajt za apartmane / smještaj (100 €)</option>
                      <option value="Sajt za mali biznis (80-120€)">Sajt za mali biznis (80 - 120 €)</option>
                      <option value="Kućni biznis / Zanat (60-90€)">Kućni biznis / Zanat (60 - 90 €)</option>
                      <option value="Drugo / Specijalni zahtjev">Napredne i specijalne želje</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                      Detalji Sajta / Vaše Želje
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Napišite šta biste želeli da sadrži vaš sajt..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-600 font-medium"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider shadow-md flex items-center justify-center gap-2 transition-all active:scale-95"
                    >
                      <Send className="w-4 h-4" />
                      <span>Pošalji Upit (Sačuvaj Broj za Poziv)</span>
                    </button>
                  </div>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
