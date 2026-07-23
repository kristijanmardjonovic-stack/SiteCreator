import React from 'react';
import { Send, PhoneCall } from 'lucide-react';

interface FloatingMobileBarProps {
  onContactClick: () => void;
}

export const FloatingMobileBar: React.FC<FloatingMobileBarProps> = ({ onContactClick }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 p-2.5 sm:hidden shadow-lg transition-colors">
      <div className="flex items-center gap-2">

        
        {/* Send Inquiry CTA - forces client to leave their phone number */}
        <button
          onClick={onContactClick}
          className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center justify-center gap-2 active:scale-95 transition-transform shadow-md uppercase tracking-wider"
        >
          <Send className="w-4 h-4" />
          <span>Pošalji Upit (Ostavite Broj za Dogovor)</span>
        </button>

      </div>
    </div>
  );
};
