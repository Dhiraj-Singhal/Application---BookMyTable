import React, { useState, useEffect } from 'react';
import { X, Star, Trash2, Send, Check } from 'lucide-react';
import { RestaurantReview, UserAccount } from '../types';

interface ReviewModalProps {
  restaurantId: string;
  restaurantName: string;
  existingReview?: RestaurantReview | null;
  currentUser: UserAccount | null;
  isOpen: boolean;
  onClose: () => void;
  onSaveReview: (review: RestaurantReview) => void;
  onDeleteReview?: (reviewId: string) => void;
  onRequireAuth: () => void;
}

const VISIT_TYPES: ('Dinner' | 'Lunch' | 'Celebration' | 'Casual' | 'Business')[] = [
  'Dinner',
  'Lunch',
  'Celebration',
  'Casual',
  'Business',
];

export const ReviewModal: React.FC<ReviewModalProps> = ({
  restaurantId,
  restaurantName,
  existingReview,
  currentUser,
  isOpen,
  onClose,
  onSaveReview,
  onDeleteReview,
  onRequireAuth,
}) => {
  const [rating, setRating] = useState<number>(existingReview?.rating || 5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [comment, setComment] = useState<string>(existingReview?.comment || '');
  const [visitType, setVisitType] = useState<'Dinner' | 'Lunch' | 'Celebration' | 'Casual' | 'Business'>(
    existingReview?.visitType || 'Dinner'
  );
  const [error, setError] = useState('');

  useEffect(() => {
    if (existingReview) {
      setRating(existingReview.rating);
      setComment(existingReview.comment);
      setVisitType(existingReview.visitType);
    } else {
      setRating(5);
      setComment('');
      setVisitType('Dinner');
    }
  }, [existingReview, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!currentUser) {
      onRequireAuth();
      return;
    }

    if (!comment.trim()) {
      setError('Please write a brief comment about your dining experience.');
      return;
    }

    const reviewData: RestaurantReview = {
      id: existingReview?.id || `rev-${Date.now()}`,
      restaurantId,
      userId: currentUser.id,
      userName: currentUser.name,
      userAvatar: currentUser.avatar,
      rating,
      comment: comment.trim(),
      visitType,
      date: new Date().toISOString().split('T')[0],
    };

    onSaveReview(reviewData);
    onClose();
  };

  const handleDelete = () => {
    if (existingReview && onDeleteReview) {
      onDeleteReview(existingReview.id);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-white dark:bg-[#1E293B] max-w-md w-full rounded-[32px] border border-[#ECE7E2] dark:border-[#334155] shadow-2xl overflow-hidden relative my-6">
        {/* Header */}
        <div className="p-6 bg-[#F9F7F5] dark:bg-[#0F172A] border-b border-[#ECE7E2] dark:border-[#334155] flex items-center justify-between">
          <div>
            <span className="text-xs font-black uppercase tracking-widest text-[#FFD93D] block mb-0.5">
              {existingReview ? 'Update Review' : 'Rate & Review'}
            </span>
            <h3 className="text-xl font-black text-[#1A1A1A] dark:text-white">
              {restaurantName}
            </h3>
          </div>

          <button
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full bg-white dark:bg-[#1E293B] border border-[#ECE7E2] dark:border-[#334155] flex items-center justify-center text-[#8A817C] dark:text-[#94A3B8] hover:text-[#1A1A1A] dark:hover:text-white transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Review Form */}
        <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
          {error && (
            <div className="p-3 bg-rose-50 dark:bg-rose-900/30 border border-rose-200 dark:border-rose-800 rounded-2xl text-xs font-bold text-[#FF6B6B]">
              {error}
            </div>
          )}

          {/* Star Rating selector */}
          <div className="flex flex-col items-center gap-1.5 py-2">
            <span className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider">
              Your Overall Rating
            </span>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => {
                const filled = (hoverRating || rating) >= star;
                return (
                  <button
                    key={star}
                    type="button"
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => setRating(star)}
                    className="p-1 text-2xl transition-transform hover:scale-125 focus:outline-none cursor-pointer"
                  >
                    <Star
                      className={`w-8 h-8 ${
                        filled
                          ? 'fill-[#FFD93D] text-[#FFD93D]'
                          : 'text-slate-300 dark:text-slate-600'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
            <span className="text-xs font-black text-[#1A1A1A] dark:text-white">
              {rating === 5
                ? 'Outstanding 5/5'
                : rating === 4
                ? 'Very Good 4/5'
                : rating === 3
                ? 'Average 3/5'
                : rating === 2
                ? 'Needs Improvement 2/5'
                : 'Poor 1/5'}
            </span>
          </div>

          {/* Visit Type */}
          <div>
            <label className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider block mb-1.5">
              Occasion / Visit Type
            </label>
            <div className="flex flex-wrap gap-2">
              {VISIT_TYPES.map((type) => {
                const isSelected = visitType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setVisitType(type)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                      isSelected
                        ? 'bg-[#FF6B6B] text-white border-[#FF6B6B] shadow-xs'
                        : 'bg-[#F9F7F5] dark:bg-[#0F172A] border-[#ECE7E2] dark:border-[#334155] text-[#8A817C] dark:text-[#94A3B8]'
                    }`}
                  >
                    {type}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Review Text */}
          <div>
            <label className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider block mb-1.5">
              Your Review
            </label>
            <textarea
              required
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="What did you love about the food, ambiance, or hospitality?"
              className="w-full px-4 py-3 bg-[#F9F7F5] dark:bg-[#0F172A] border border-[#ECE7E2] dark:border-[#334155] rounded-2xl text-xs font-medium text-[#1A1A1A] dark:text-white focus:outline-none focus:border-[#FFD93D] transition-all"
            />
          </div>

          {/* Actions */}
          <div className="pt-3 border-t border-[#ECE7E2] dark:border-[#334155] flex items-center justify-between">
            {existingReview ? (
              <button
                type="button"
                onClick={handleDelete}
                className="px-3 py-2 rounded-xl text-xs font-bold text-[#FF6B6B] hover:bg-rose-50 dark:hover:bg-rose-900/20 flex items-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
                <span>Delete</span>
              </button>
            ) : (
              <div />
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] hover:text-[#1A1A1A] dark:hover:text-white cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-2xl bg-[#FF6B6B] hover:bg-[#ff5252] text-white text-xs font-black shadow-md shadow-red-200/50 dark:shadow-none flex items-center gap-2 active:scale-95 transition-all cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{existingReview ? 'Update Review' : 'Post Review'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
