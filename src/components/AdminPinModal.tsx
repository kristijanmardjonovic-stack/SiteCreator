import React, { useState } from 'react';
import { KeyRound, ShieldAlert, Lock, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface AdminPinModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  title?: string;
  description?: string;
}

export const ADMIN_PIN = '0513';

export function checkIsAdmin(): boolean {
  return false; // Always require PIN for owner operations
}

export function setAdminAuth(value: boolean): void {
  // No-op: do not persist session globally
}

export const AdminPinModal: React.FC<AdminPinModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  title,
  description,
}) => {
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);
  const { t, language } = useLanguage();

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === ADMIN_PIN) {
      setAdminAuth(true);
      setPinInput('');
      setPinError(false);
      onSuccess();
      onClose();
    } else {
      setPinError(true);
      setPinInput('');
    }
  };

  const defaultTitle = language === 'sq' 
    ? 'Zona e Mbrojtur me Fjalëkalim' 
    : language === 'en' 
    ? 'Owner Protected Area' 
    : 'Zaštićeno Šifrom Vlasnika';

  const defaultDesc = language === 'sq' 
    ? 'Unesite fjalëkalimin e sigurisë për të ndryshuar apo fshirë përmbajtjen.' 
    : language === 'en' 
    ? 'Enter the security PIN to add, modify or delete content.' 
    : 'Unesite tajnu šifru vlasnika za dodavanje ili brisanje sadržaja i upravljanje.';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl relative transition-colors">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400">
              <Lock className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              {title || defaultTitle}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {description || defaultDesc}
          </p>

          <div>
            <div className="relative">
              <KeyRound className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                autoFocus
                placeholder={language === 'sq' ? 'Shkruani fjalëkalimin' : language === 'en' ? 'Enter secret PIN' : 'Unesite tajnu šifru...'}
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  setPinError(false);
                }}
                className={`w-full bg-slate-50 dark:bg-slate-800 border rounded-xl pl-11 pr-4 py-3 text-sm text-slate-900 dark:text-white font-mono tracking-widest focus:outline-none transition-colors ${
                  pinError
                    ? 'border-red-500 bg-red-50/50 dark:bg-red-950/50 focus:border-red-600'
                    : 'border-slate-200 dark:border-slate-700 focus:border-blue-600'
                }`}
              />
            </div>

            {pinError && (
              <p className="text-xs font-bold text-red-600 dark:text-red-400 mt-2 flex items-center gap-1">
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>{language === 'sq' ? 'Fjalëkalim i gabuar!' : language === 'en' ? 'Incorrect PIN!' : 'Pogrešna šifra! Pokušajte ponovo.'}</span>
              </p>
            )}
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-slate-500 hover:text-slate-900 dark:hover:text-white text-xs font-semibold uppercase tracking-wider"
            >
              {language === 'sq' ? 'Anulo' : language === 'en' ? 'Cancel' : 'Otkaži'}
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-transform active:scale-95"
            >
              {language === 'sq' ? 'Konfirmo' : language === 'en' ? 'Confirm PIN' : 'Potvrdi Šifru'}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
