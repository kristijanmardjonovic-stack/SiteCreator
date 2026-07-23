import React, { useState, useEffect } from 'react';
import { Star, MessageSquare, Plus, CheckCircle2, Phone, Check, ShieldCheck } from 'lucide-react';
import { ReviewItem } from '../types';
import { getStoredReviews, saveReviews } from '../utils/storage';
import { AddReviewModal } from './AddReviewModal';
import { DISPLAY_PHONE, PHONE_NUMBER } from '../data/pricingData';
import { useLanguage } from '../context/LanguageContext';

export const ReviewsSection: React.FC = () => {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [hasReviewed, setHasReviewed] = useState<boolean>(false);
  const { t, language } = useLanguage();

  useEffect(() => {
    setReviews(getStoredReviews());
    const reviewed = localStorage.getItem('user_has_reviewed');
    setHasReviewed(reviewed === 'true');
  }, []);

  const handleAddReview = (newReviewData: Omit<ReviewItem, 'id' | 'createdAt'>) => {
    if (hasReviewed) {
      alert('Već ste objavili recenziju. Moguće je ostaviti samo 1 recenziju po korisniku.');
      return;
    }

    const newReview: ReviewItem = {
      ...newReviewData,
      id: 'rev_' + Date.now(),
      createdAt: new Date().toLocaleDateString('sr-RS', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      })
    };

    const updated = [newReview, ...reviews];
    setReviews(updated);
    saveReviews(updated);
    localStorage.setItem('user_has_reviewed', 'true');
    setHasReviewed(true);
  };

  const avgRating = reviews.length > 0
    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
    : '0.0';

  return (
    <section className="py-16 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-[50vh] relative border-t border-slate-200/60 dark:border-slate-800/80 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-8 border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400">
                {t('reviewsEyebrow')}
              </h2>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full border border-slate-200 dark:border-slate-700">
                <ShieldCheck className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                <span>Trajne Recenzije (1 po osobi)</span>
              </span>
            </div>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {t('reviewsTitle')}
            </h3>
            <p className="mt-2 text-sm sm:text-base text-slate-500 dark:text-slate-400 max-w-xl">
              {t('reviewsSubtitle')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {reviews.length > 0 && (
              <div className="px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-2">
                <div className="flex text-amber-400">
                  <Star className="w-4 h-4 fill-amber-400" />
                </div>
                <span className="text-sm font-bold text-slate-900 dark:text-white">{avgRating} / 5</span>
                <span className="text-xs text-slate-400">({reviews.length})</span>
              </div>
            )}

            <button
              onClick={() => setIsAddModalOpen(true)}
              className={`px-5 py-3 rounded-xl font-bold text-xs uppercase tracking-wider shadow-sm flex items-center gap-2 transition-all active:scale-95 ${
                hasReviewed
                  ? 'bg-emerald-50 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                  : 'bg-blue-600 hover:bg-blue-500 text-white'
              }`}
            >
              {hasReviewed ? <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> : <Plus className="w-4 h-4" />}
              <span>{hasReviewed ? 'Vaša recenzija je objavljena' : t('addReviewBtn')}</span>
            </button>
          </div>
        </div>

        {/* Reviews Grid OR Clean Dashed Empty State */}
        {reviews.length === 0 ? (
          <div className="rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-800 p-10 sm:p-16 text-center max-w-2xl mx-auto bg-white/60 dark:bg-slate-900/60">
            <div className="w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-950 border border-blue-100 dark:border-blue-900 flex items-center justify-center text-blue-600 dark:text-blue-400 mx-auto mb-4 shadow-sm">
              <MessageSquare className="w-8 h-8" />
            </div>

            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              {t('reviewsTitle')}
            </h3>

            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 leading-relaxed italic font-serif">
              {t('reviewsSubtitle')}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => setIsAddModalOpen(true)}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider shadow-sm flex items-center justify-center gap-2 transition-transform active:scale-95"
              >
                <Plus className="w-4 h-4" />
                <span>{t('addReviewBtn')}</span>
              </button>

              <a
                href={`tel:${PHONE_NUMBER}`}
                className="w-full sm:w-auto px-5 py-3 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 font-semibold text-xs flex items-center justify-center gap-2 shadow-sm"
              >
                <Phone className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>{t('callUs')} {DISPLAY_PHONE}</span>
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 flex flex-col justify-between shadow-sm hover:border-slate-300 dark:hover:border-slate-700 transition-all group"
              >
                <div>
                  {/* Rating & Date */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex text-amber-400 gap-0.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-4 h-4 ${
                            star <= rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200 dark:text-slate-700'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] text-slate-400 dark:text-slate-500 font-medium">{rev.createdAt}</span>
                  </div>

                  {/* Comment */}
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed italic mb-4">
                    "{rev.comment}"
                  </p>
                </div>

                {/* Author Info */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                      {rev.authorName}
                      {rev.verified && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 inline" title="Potvrđen klijent" />
                      )}
                    </h4>
                    {(rev.businessName || rev.serviceType) && (
                      <p className="text-xs text-slate-400 dark:text-slate-500">
                        {rev.businessName ? `${rev.businessName} • ` : ''}{rev.serviceType}
                      </p>
                    )}
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>

      {/* Modals */}
      <AddReviewModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddReview={handleAddReview}
      />
    </section>
  );
};


