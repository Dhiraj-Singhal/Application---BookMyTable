import React, { useState } from 'react';
import {
  X,
  Star,
  MapPin,
  Clock,
  Utensils,
  Share2,
  Bookmark,
  Calendar,
  MessageSquarePlus,
  Edit2,
  Trash2,
  CheckCircle2,
} from 'lucide-react';
import { Restaurant, RestaurantReview, UserAccount } from '../types';

interface RestaurantDetailModalProps {
  restaurant: Restaurant | null;
  reviews: RestaurantReview[];
  currentUser: UserAccount | null;
  isSaved?: boolean;
  isOpen: boolean;
  onClose: () => void;
  onSelectSlotToBook: (restaurant: Restaurant, slotTime?: string) => void;
  onOpenReviewModal: (restaurant: Restaurant, existingReview?: RestaurantReview) => void;
  onToggleSave?: (restaurantId: string) => void;
}

export const RestaurantDetailModal: React.FC<RestaurantDetailModalProps> = ({
  restaurant,
  reviews,
  currentUser,
  isSaved = false,
  isOpen,
  onClose,
  onSelectSlotToBook,
  onOpenReviewModal,
  onToggleSave,
}) => {
  const [selectedSlot, setSelectedSlot] = useState<string>('');

  if (!isOpen || !restaurant) return null;

  const restaurantReviews = reviews.filter((r) => r.restaurantId === restaurant.id);
  const myReview = currentUser
    ? restaurantReviews.find((r) => r.userId === currentUser.id)
    : null;

  const handleBookNow = () => {
    onSelectSlotToBook(restaurant, selectedSlot || restaurant.slots.find((s) => s.available)?.time);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-white dark:bg-[#1E293B] max-w-2xl w-full rounded-[32px] border border-[#ECE7E2] dark:border-[#334155] shadow-2xl overflow-hidden relative my-6 flex flex-col max-h-[90vh]">
        {/* Top Image Banner */}
        <div className="relative h-60 sm:h-72 w-full shrink-0 overflow-hidden">
          <img
            src={restaurant.imageUrl}
            alt={restaurant.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

          {/* Close Button */}
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 backdrop-blur-md text-white flex items-center justify-center hover:bg-black/80 transition-all z-20 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Save/Favorite Button */}
          {onToggleSave && (
            <button
              onClick={() => onToggleSave(restaurant.id)}
              aria-label={isSaved ? 'Remove from saved' : 'Save restaurant'}
              className={`absolute top-4 right-15 w-9 h-9 rounded-full backdrop-blur-md flex items-center justify-center transition-all z-20 cursor-pointer ${
                isSaved
                  ? 'bg-[#FF6B6B] text-white shadow-md'
                  : 'bg-black/50 text-white hover:bg-black/80'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-white' : ''}`} />
            </button>
          )}

          {/* Title & Badge on Image */}
          <div className="absolute bottom-4 left-5 right-5 text-white">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-xs font-black uppercase tracking-wider bg-[#FF6B6B] px-2.5 py-0.5 rounded-lg">
                {restaurant.cuisine}
              </span>
              <span className="text-xs font-black bg-black/60 backdrop-blur-md px-2.5 py-0.5 rounded-lg">
                {restaurant.priceLevel}
              </span>
              <div className="flex items-center gap-1 bg-[#FFD93D] text-[#1A1A1A] px-2 py-0.5 rounded-lg text-xs font-black ml-auto">
                <Star className="w-3.5 h-3.5 fill-[#1A1A1A]" />
                <span>{restaurant.rating.toFixed(1)}</span>
                <span className="text-[10px] opacity-75">({restaurant.reviewsCount})</span>
              </div>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black tracking-tight drop-shadow-sm">
              {restaurant.name}
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 flex items-center gap-1 mt-1 truncate">
              <MapPin className="w-3.5 h-3.5 text-[#FF6B6B] shrink-0" />
              <span>{restaurant.address}</span>
            </p>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Description */}
          <div>
            <h3 className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider mb-1">
              About the Experience
            </h3>
            <p className="text-sm text-[#1A1A1A] dark:text-white leading-relaxed">
              {restaurant.description}
            </p>
          </div>

          {/* Features Highlights */}
          <div>
            <h3 className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider mb-2">
              Signature Highlights
            </h3>
            <div className="flex flex-wrap gap-2">
              {restaurant.features.map((feat) => (
                <span
                  key={feat}
                  className="px-3 py-1.5 rounded-xl bg-[#F9F7F5] dark:bg-[#0F172A] border border-[#ECE7E2] dark:border-[#334155] text-xs font-extrabold text-[#1A1A1A] dark:text-white"
                >
                  ✨ {feat}
                </span>
              ))}
            </div>
          </div>

          {/* Open Slots for Table Reservation */}
          <div className="p-4 rounded-2xl bg-[#F9F7F5] dark:bg-[#0F172A] border border-[#ECE7E2] dark:border-[#334155]">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#FF6B6B]" />
                <span className="text-xs font-black text-[#1A1A1A] dark:text-white uppercase tracking-wider">
                  Available Slots Today
                </span>
              </div>
              <span className="text-[11px] font-bold text-[#6BCB77] flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Instant Confirmation
              </span>
            </div>

            <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
              {restaurant.slots.map((slot) => {
                const isSelected = selectedSlot === slot.time;
                if (slot.available) {
                  return (
                    <button
                      key={slot.time}
                      type="button"
                      onClick={() => setSelectedSlot(slot.time)}
                      className={`px-4 py-2 rounded-xl text-xs font-extrabold transition-all border shrink-0 cursor-pointer ${
                        isSelected
                          ? 'bg-[#FF6B6B] text-white border-[#FF6B6B] shadow-sm'
                          : 'bg-white dark:bg-[#1E293B] border-[#ECE7E2] dark:border-[#334155] text-[#1A1A1A] dark:text-white hover:border-[#FF6B6B]'
                      }`}
                    >
                      {slot.time}
                    </button>
                  );
                }
                return (
                  <span
                    key={slot.time}
                    className="px-4 py-2 rounded-xl text-xs font-medium border border-[#ECE7E2] dark:border-[#334155] text-[#8A817C] opacity-40 shrink-0 cursor-not-allowed"
                  >
                    {slot.time}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Diner Reviews Section */}
          <div className="pt-2">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-sm font-black text-[#1A1A1A] dark:text-white">
                  Diner Reviews ({restaurantReviews.length})
                </h3>
                <p className="text-xs text-[#8A817C] dark:text-[#94A3B8]">
                  Verified reviews from diners who reserved through BookMyTable
                </p>
              </div>

              <button
                type="button"
                onClick={() => onOpenReviewModal(restaurant, myReview || undefined)}
                className="px-3 py-1.5 rounded-xl bg-[#FFD93D] hover:bg-[#F9C80E] text-[#1A1A1A] text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                {myReview ? <Edit2 className="w-3.5 h-3.5" /> : <MessageSquarePlus className="w-3.5 h-3.5" />}
                <span>{myReview ? 'Edit My Review' : 'Write Review'}</span>
              </button>
            </div>

            {restaurantReviews.length === 0 ? (
              <div className="p-5 text-center bg-[#F9F7F5] dark:bg-[#0F172A] rounded-2xl border border-[#ECE7E2] dark:border-[#334155] text-xs text-[#8A817C] dark:text-[#94A3B8] font-medium">
                No reviews yet. Be the first to share your culinary verdict!
              </div>
            ) : (
              <div className="space-y-3">
                {restaurantReviews.map((rev) => {
                  const isMine = currentUser && rev.userId === currentUser.id;
                  return (
                    <div
                      key={rev.id}
                      className="p-4 rounded-2xl bg-[#F9F7F5] dark:bg-[#0F172A] border border-[#ECE7E2] dark:border-[#334155] flex flex-col gap-2"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          {rev.userAvatar ? (
                            <img
                              src={rev.userAvatar}
                              alt={rev.userName}
                              className="w-8 h-8 rounded-full object-cover"
                            />
                          ) : (
                            <div className="w-8 h-8 rounded-full bg-[#4D96FF] text-white flex items-center justify-center text-xs font-black">
                              {rev.userName[0]}
                            </div>
                          )}
                          <div>
                            <span className="text-xs font-black text-[#1A1A1A] dark:text-white flex items-center gap-1.5">
                              {rev.userName}
                              {isMine && (
                                <span className="text-[10px] bg-[#4D96FF]/10 text-[#4D96FF] px-1.5 py-0.2 rounded-md font-bold">
                                  You
                                </span>
                              )}
                            </span>
                            <span className="text-[10px] text-[#8A817C] dark:text-[#94A3B8]">
                              {rev.visitType} • {rev.date}
                            </span>
                          </div>
                        </div>

                        {/* Stars */}
                        <div className="flex items-center gap-0.5">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3.5 h-3.5 ${
                                i < rev.rating
                                  ? 'fill-[#FFD93D] text-[#FFD93D]'
                                  : 'text-slate-300 dark:text-slate-600'
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      <p className="text-xs text-[#1A1A1A] dark:text-white font-medium leading-relaxed pl-1">
                        "{rev.comment}"
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Modal Sticky Bottom CTA */}
        <div className="p-4 sm:p-5 bg-white dark:bg-[#1E293B] border-t border-[#ECE7E2] dark:border-[#334155] flex items-center justify-between gap-3 shrink-0">
          <div>
            <span className="text-xs text-[#8A817C] dark:text-[#94A3B8] font-bold block">
              Direct Hostess Sync
            </span>
            <span className="text-sm font-black text-[#1A1A1A] dark:text-white">
              Instant Table Booking
            </span>
          </div>

          <button
            type="button"
            onClick={handleBookNow}
            className="px-6 sm:px-8 py-3.5 rounded-2xl bg-[#FF6B6B] hover:bg-[#ff5252] text-white text-sm font-black shadow-lg shadow-red-200/60 dark:shadow-none flex items-center gap-2 active:scale-95 transition-all cursor-pointer"
          >
            <Calendar className="w-4 h-4" />
            <span>Reserve Table Now</span>
          </button>
        </div>
      </div>
    </div>
  );
};
