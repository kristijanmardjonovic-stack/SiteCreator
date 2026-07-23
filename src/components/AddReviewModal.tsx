import React, { useState, useEffect } from 'react';
import { X, Star, MessageSquare, AlertCircle } from 'lucide-react';
import { ReviewItem } from '../types';

interface AddReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddReview: (review: Omit<ReviewItem, 'id' | 'createdAt'>) => void;
}

export const AddReviewModal: React.FC<AddReviewModalProps> = ({
  isOpen,
  onClose,
  onAddReview,
}) => {
  const [authorName, setAuthorName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [serviceType, setServiceType] = useState('Meni za restoran');
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState('');
  const [alreadySubmitted, setAlreadySubmitted] = useState<boolean>(false);

  useEffect(() => {
    if (isOpen) {
      const hasReviewed = localStorage.getItem('user_has_reviewed');
      setAlreadySubmitted(hasReviewed === 'true');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (alreadySubmitted) {
      alert('Već ste objavili recenziju sa ovog uređaja. Nije moguće ostaviti više od jedne recenzije.');
      return;
    }

    if (!authorName.trim() || !comment.trim()) {
      alert('Molimo unesite vaše ime i utisak/komentar.');
      return;
    }

    onAddReview({
      authorName: authorName.trim(),
      businessName: businessName.trim() || undefined,
      serviceType,
      rating,
      comment: comment.trim(),
      verified: true,
    });

    localStorage.setItem('user_has_reviewed', 'true');
    setAlreadySubmitted(true);
    setAuthorName('');
    setBusinessName('');
    setComment('');
    setRating(5);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-full max-w-md overflow-hidden shadow-2xl transition-colors">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            <h3 className="text-base font-bold uppercase tracking-wider text-slate-900 dark:text-white">Ostavite recenziju / utisak</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Already Submitted Banner */}
        {alreadySubmitted ? (
          <div className="p-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-slate-900 dark:text-white">Već ste ostavili recenziju!</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Svaki korisnik ili klijent može ostaviti recenziju samo jedan put sa istog uređaja radi tačnosti i poštenja ocjena. Hvala vam na utiscima!
            </p>
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold text-xs uppercase tracking-wider"
            >
              Zatvori
            </button>
          </div>
        ) : (
          /* Form Body */
          <form onSubmit={handleSubmit} className="p-6 space-y-4 text-slate-900 dark:text-slate-100">
            
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                Vaše ime / Naziv klijenta: *
              </label>
              <input
                type="text"
                required
                placeholder="npr. Marko M."
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-600 font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                Naziv lokala / biznisa (Opciono):
              </label>
              <input
                type="text"
                placeholder="npr. Restoran Palma, Budva"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-600 font-medium"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                Usluga koja je izrađena:
              </label>
              <select
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-600 font-medium"
              >
                <option value="Meni za restoran">Meni za restoran / kafić</option>
                <option value="Sajt za apartman">Sajt za apartmane</option>
                <option value="Mali biznis">Mali biznis</option>
                <option value="Kućni biznis">Kućni biznis / Zanat</option>
                <option value="Drugo">Druga usluga</option>
              </select>
            </div>

            {/* Rating stars picker */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                Vaša ocjena:
              </label>
              <div className="flex items-center gap-2 pt-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="p-1 text-amber-400 hover:scale-125 transition-transform"
                  >
                    <Star
                      className={`w-7 h-7 ${
                        star <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200 dark:text-slate-700'
                      }`}
                    />
                  </button>
                ))}
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300 ml-2">{rating} / 5</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                Vaš komentar / utisak: *
              </label>
              <textarea
                required
                rows={3}
                placeholder="Napišite vaše utiske o saradnji, brzini izrade i kvalitetu sajta..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-blue-600 font-medium"
              />
            </div>

            {/* Action buttons */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-slate-500 hover:text-slate-900 dark:hover:text-white text-xs font-semibold uppercase tracking-wider"
              >
                Otkaži
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider shadow-sm"
              >
                Objavi recenziju
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
