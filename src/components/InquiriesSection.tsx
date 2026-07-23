import React, { useState, useEffect } from 'react';
import { Inbox, Phone, MessageCircle, CheckCircle2, Trash2, Search, Calendar, Tag, ArrowRight, Lock, KeyRound, LogOut, ShieldAlert } from 'lucide-react';
import { InquiryItem } from '../types';
import { getStoredInquiries, saveInquiries } from '../utils/storage';
import { AdminPinModal, checkIsAdmin, setAdminAuth, ADMIN_PIN } from './AdminPinModal';
import { useLanguage } from '../context/LanguageContext';

interface InquiriesSectionProps {
  onNavigateToContact: () => void;
}

export const InquiriesSection: React.FC<InquiriesSectionProps> = ({ onNavigateToContact }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [pinInput, setPinInput] = useState<string>('');
  const [pinError, setPinError] = useState<boolean>(false);

  const [inquiries, setInquiries] = useState<InquiryItem[]>([]);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const { t, language } = useLanguage();

  const [deleteModalState, setDeleteModalState] = useState<{
    isOpen: boolean;
    type: 'single' | 'all';
    id?: string;
    clientName?: string;
  }>({ isOpen: false, type: 'single' });

  useEffect(() => {
    if (isAuthenticated) {
      setInquiries(getStoredInquiries());
    }
  }, [isAuthenticated]);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === ADMIN_PIN) {
      setIsAuthenticated(true);
      setPinError(false);
      setPinInput('');
    } else {
      setPinError(true);
    }
  };

  const handleLock = () => {
    setIsAuthenticated(false);
  };

  const handleToggleStatus = (id: string) => {
    const updated = inquiries.map((item) => {
      if (item.id === id) {
        const nextStatus: InquiryItem['status'] = item.status === 'novi' ? 'odgovoreno' : 'novi';
        return { ...item, status: nextStatus };
      }
      return item;
    });
    setInquiries(updated);
    saveInquiries(updated);
  };

  const requestDeleteSingle = (id: string, name: string) => {
    setDeleteModalState({
      isOpen: true,
      type: 'single',
      id,
      clientName: name
    });
  };

  const requestClearAll = () => {
    setDeleteModalState({
      isOpen: true,
      type: 'all'
    });
  };

  const confirmDelete = () => {
    if (deleteModalState.type === 'single' && deleteModalState.id) {
      const updated = inquiries.filter((item) => item.id !== deleteModalState.id);
      setInquiries(updated);
      saveInquiries(updated);
    } else if (deleteModalState.type === 'all') {
      setInquiries([]);
      saveInquiries([]);
    }
    setDeleteModalState({ isOpen: false, type: 'single' });
  };

  const filteredInquiries = inquiries.filter((item) => {
    const matchesStatus = filterStatus === 'all' || item.status === filterStatus;
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.phone.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.serviceType.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const newCount = inquiries.filter((i) => i.status === 'novi').length;

  const sanitizePhoneForWa = (num: string) => {
    let cleaned = num.replace(/\D/g, '');
    if (cleaned.startsWith('06')) {
      cleaned = '382' + cleaned.substring(1);
    }
    return cleaned;
  };

  // Locked Screen View
  if (!isAuthenticated) {
    return (
      <section className="py-20 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-[70vh] flex items-center justify-center px-4 transition-colors duration-200">
        <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 sm:p-10 shadow-lg text-center">
          
          <div className="w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-950/80 border border-blue-100 dark:border-blue-900 flex items-center justify-center text-blue-600 dark:text-blue-400 mx-auto mb-6 shadow-sm">
            <Lock className="w-8 h-8" />
          </div>

          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-2">
            {t('protectedZone')}
          </h2>
          
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
            {t('pinPrompt')}
          </p>

          <form onSubmit={handleUnlock} className="space-y-4">
            <div>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  placeholder={t('enterPinPlaceholder')}
                  value={pinInput}
                  onChange={(e) => {
                    setPinInput(e.target.value);
                    if (pinError) setPinError(false);
                  }}
                  className={`w-full bg-slate-50 dark:bg-slate-800 border rounded-xl pl-11 pr-4 py-3 text-center text-lg font-mono tracking-widest text-slate-900 dark:text-white focus:outline-none focus:border-blue-600 transition-colors ${
                    pinError ? 'border-red-500 bg-red-50/50 dark:bg-red-950/50' : 'border-slate-200 dark:border-slate-700'
                  }`}
                  autoFocus
                />
              </div>

              {pinError && (
                <p className="text-xs font-bold text-red-600 dark:text-red-400 mt-2 flex items-center justify-center gap-1">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>{t('wrongPin')}</span>
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-transform active:scale-95"
            >
              {t('unlockBtn')}
            </button>
          </form>

          <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
            {t('securityPinNotice')} (0513)
          </p>

        </div>
      </section>
    );
  }

  // Unlocked View
  return (
    <section className="py-16 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-[70vh] relative transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-8 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider mb-3 border border-emerald-200 dark:border-emerald-800">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>{language === 'sq' ? 'Sistemi i shkyçur (PIN 0513)' : language === 'en' ? 'System Unlocked (PIN 0513)' : 'Sistem Otključan (Šifra 0513)'}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {t('inquiriesTitle')} ({inquiries.length})
            </h2>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 max-w-2xl">
              {t('inquiriesSubtitle')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {inquiries.length > 0 && (
              <button
                onClick={requestClearAll}
                className="px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 hover:bg-red-50 dark:hover:bg-red-950/40 text-red-600 dark:text-red-400 border border-slate-200 dark:border-slate-800 text-xs font-bold transition-colors shadow-sm"
              >
                {t('clearAllInquiries')}
              </button>
            )}

            <button
              onClick={onNavigateToContact}
              className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider shadow-sm flex items-center gap-2 transition-transform active:scale-95"
            >
              <span>{t('testFormBtn')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={handleLock}
              className="px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-colors shadow-sm"
              title="Zaključaj pristup"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{t('lockBtn')}</span>
            </button>
          </div>
        </div>


        {/* Filter and Search controls */}
        {inquiries.length > 0 && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
            {/* Status tabs */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                onClick={() => setFilterStatus('all')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  filterStatus === 'all'
                    ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                Svi ({inquiries.length})
              </button>

              <button
                onClick={() => setFilterStatus('novi')}
                className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                  filterStatus === 'novi'
                    ? 'bg-blue-600 text-white'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <span>Novi</span>
                {newCount > 0 && (
                  <span className="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-[10px] font-extrabold flex items-center justify-center">
                    {newCount}
                  </span>
                )}
              </button>

              <button
                onClick={() => setFilterStatus('odgovoreno')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  filterStatus === 'odgovoreno'
                    ? 'bg-emerald-700 text-white'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                Odgovoreno
              </button>
            </div>

            {/* Search Box */}
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Pretraži po imenu, broju ili poruci..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-blue-600 font-medium shadow-sm"
              />
            </div>
          </div>
        )}

        {/* Inquiries Cards or Empty State */}
        {filteredInquiries.length === 0 ? (
          <div className="rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800 p-12 text-center max-w-2xl mx-auto bg-white/80 dark:bg-slate-900/80">
            <div className="w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-950 border border-blue-100 dark:border-blue-900 flex items-center justify-center text-blue-600 dark:text-blue-400 mx-auto mb-4 shadow-sm">
              <Inbox className="w-8 h-8" />
            </div>

            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              {inquiries.length === 0
                ? 'Još uvek nema pristiglih upita'
                : 'Nema upita koji odgovaraju pretrazi'}
            </h3>

            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 leading-relaxed">
              {inquiries.length === 0
                ? 'Kada posetioci vašeg sajta popune kontakt formu u sekciji Kontakt, njihove poruke i kontakt telefoni će se odmah pojaviti ovdje.'
                : 'Pokušajte promeniti filter ili pojam za pretragu.'}
            </p>

            {inquiries.length === 0 && (
              <button
                onClick={onNavigateToContact}
                className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-transform active:scale-95"
              >
                Otvori kontakt formu
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredInquiries.map((inq) => {
              const waNumber = sanitizePhoneForWa(inq.phone);
              const isNew = inq.status === 'novi';

              return (
                <div
                  key={inq.id}
                  className={`bg-white dark:bg-slate-900 rounded-3xl p-6 border flex flex-col justify-between transition-all shadow-sm ${
                    isNew ? 'border-blue-500 ring-2 ring-blue-500/10' : 'border-slate-200 dark:border-slate-800'
                  }`}
                >
                  <div>
                    {/* Status Badge & Date */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          isNew
                            ? 'bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300'
                            : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                        }`}
                      >
                        {isNew ? '● Novi upit' : '✓ Odgovoreno'}
                      </span>

                      <div className="flex items-center gap-1 text-[11px] text-slate-400 dark:text-slate-500 font-medium">
                        <Calendar className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                        <span>{inq.createdAt}</span>
                      </div>
                    </div>

                    {/* Client Info */}
                    <h4 className="text-lg font-extrabold text-slate-900 dark:text-white mb-1">
                      {inq.name}
                    </h4>

                    <div className="flex items-center gap-2 mb-3 text-xs font-mono font-bold text-blue-600 dark:text-blue-400">
                      <Phone className="w-3.5 h-3.5" />
                      <a href={`tel:${inq.phone}`} className="hover:underline">
                        {inq.phone}
                      </a>
                    </div>

                    {/* Requested Service */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold">
                        <Tag className="w-3.5 h-3.5 text-slate-400" />
                        <span>{inq.serviceType}</span>
                      </div>

                      {inq.paymentDetails && (
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 text-xs font-extrabold border border-emerald-300/60 dark:border-emerald-800">
                          <span>💳 UPLAĆENO {inq.paymentDetails.amount} €</span>
                        </div>
                      )}
                    </div>

                    {/* Message Box */}
                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 leading-relaxed mb-6 font-sans">
                      "{inq.message}"
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
                    
                    {/* Contact CTAs */}
                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href={`tel:${inq.phone}`}
                        className="py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span>Pozovi</span>
                      </a>

                      <a
                        href={`https://wa.me/${waNumber}?text=${encodeURIComponent(
                          `Zdravo ${inq.name}, javljam se povodom vašeg upita za ${inq.serviceType}.`
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors shadow-sm"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </a>
                    </div>

                    {/* Controls */}
                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 mt-2">
                      <button
                        onClick={() => handleToggleStatus(inq.id)}
                        className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${
                          isNew
                            ? 'text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900 border border-emerald-200/60 dark:border-emerald-800'
                            : 'text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200/60 dark:border-slate-700'
                        }`}
                      >
                        {isNew ? '✓ Označi kao odgovoreno' : '↺ Vrati u nove'}
                      </button>

                      <button
                        onClick={() => requestDeleteSingle(inq.id, inq.name)}
                        className="px-3 py-1.5 rounded-lg text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/50 hover:bg-red-100 dark:hover:bg-red-900 border border-red-200/80 dark:border-red-900 font-bold text-xs flex items-center gap-1 transition-colors"
                        title="Obriši ovaj upit"
                      >
                        <Trash2 className="w-3.5 h-3.5 text-red-600 dark:text-red-400" />
                        <span>Obriši</span>
                      </button>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* Delete Confirmation Modal */}
      {deleteModalState.isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full border border-slate-200 shadow-2xl text-slate-900 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-red-100 border border-red-200 text-red-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>
            <div className="text-center">
              <h3 className="text-xl font-extrabold text-slate-900">
                {deleteModalState.type === 'all'
                  ? 'Potvrda brisanja svih upita'
                  : 'Potvrda brisanja upita'}
              </h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                {deleteModalState.type === 'all'
                  ? 'Da li ste sigurni da želite trajno obrisati SVE pristigle upite? Ova radnja je trajna.'
                  : `Da li ste sigurni da želite obrisati upit od klijenta "${deleteModalState.clientName || 'Klijent'}"?`}
              </p>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setDeleteModalState({ isOpen: false, type: 'single' })}
                className="flex-1 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider transition-colors"
              >
                Otkaži
              </button>
              <button
                onClick={confirmDelete}
                className="flex-1 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs uppercase tracking-wider transition-colors shadow-sm"
              >
                Obriši
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
