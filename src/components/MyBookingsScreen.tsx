import React, { useState, useMemo } from 'react';
import {
  Calendar,
  Clock,
  Users,
  MapPin,
  Utensils,
  XCircle,
  CheckCircle2,
  PlusCircle,
  Edit3,
  Trash2,
  Search,
  RotateCcw,
  Sparkles,
  Star,
  Armchair,
} from 'lucide-react';
import { Booking } from '../types';

interface MyBookingsScreenProps {
  bookings: Booking[];
  onCancelBooking: (bookingId: string) => void;
  onDeleteBooking: (bookingId: string) => void;
  onEditBooking: (booking: Booking) => void;
  onBookNewTable: () => void;
  onViewBookingDetails: (booking: Booking) => void;
  onOpenReviewForBooking?: (booking: Booking) => void;
}

export const MyBookingsScreen: React.FC<MyBookingsScreenProps> = ({
  bookings,
  onCancelBooking,
  onDeleteBooking,
  onEditBooking,
  onBookNewTable,
  onViewBookingDetails,
  onOpenReviewForBooking,
}) => {
  const [filter, setFilter] = useState<'all' | 'active' | 'completed' | 'cancelled'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const filteredBookings = useMemo(() => {
    return bookings.filter((b) => {
      // Status filter
      if (filter === 'active' && b.status !== 'confirmed') return false;
      if (filter === 'completed' && b.status !== 'completed') return false;
      if (filter === 'cancelled' && b.status !== 'cancelled') return false;

      // Search filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = b.restaurantName.toLowerCase().includes(q);
        const matchesRef = b.referenceNumber.toLowerCase().includes(q);
        const matchesDiner = b.dinerName.toLowerCase().includes(q);
        if (!matchesName && !matchesRef && !matchesDiner) return false;
      }

      return true;
    });
  }, [bookings, filter, searchQuery]);

  const handleConfirmCancel = (id: string) => {
    onCancelBooking(id);
    setCancellingId(null);
  };

  const handleConfirmDelete = (id: string) => {
    onDeleteBooking(id);
    setDeletingId(null);
  };

  return (
    <div className="w-full max-w-[1120px] mx-auto px-4 sm:px-6 py-6 md:py-8 flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2.5 h-2.5 rounded-full bg-[#4D96FF] animate-pulse"></span>
            <span className="text-xs font-black uppercase tracking-widest text-[#4D96FF]">
              Diner Dashboard & Management
            </span>
          </div>
          <h2 className="text-2xl md:text-4xl font-black text-[#1A1A1A] dark:text-white tracking-tight">
            My Table Reservations
          </h2>
          <p className="text-sm text-[#8A817C] dark:text-[#94A3B8] mt-1 font-semibold">
            Create, view, reschedule, or cancel your gourmet table reservations
          </p>
        </div>

        <button
          onClick={onBookNewTable}
          className="px-5 py-3 rounded-2xl bg-[#FF6B6B] hover:bg-[#ff5252] text-white text-sm font-extrabold shadow-lg shadow-red-200/50 dark:shadow-none active:scale-95 transition-all flex items-center justify-center gap-2 self-start sm:self-auto cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Book a New Table</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Status Tabs */}
        <div className="flex items-center gap-2 pb-1 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-2xl text-xs font-black uppercase tracking-wider border transition-all active:scale-95 cursor-pointer ${
              filter === 'all'
                ? 'bg-[#1A1A1A] dark:bg-white text-white dark:text-[#1A1A1A] border-[#1A1A1A] dark:border-white shadow-xs'
                : 'border-[#ECE7E2] dark:border-[#334155] bg-white dark:bg-[#1E293B] text-[#8A817C] dark:text-[#94A3B8] hover:border-[#4D96FF]'
            }`}
          >
            All ({bookings.length})
          </button>
          <button
            onClick={() => setFilter('active')}
            className={`px-4 py-2 rounded-2xl text-xs font-black uppercase tracking-wider border transition-all active:scale-95 cursor-pointer ${
              filter === 'active'
                ? 'bg-[#6BCB77] text-white border-[#6BCB77] shadow-md shadow-green-200/50 dark:shadow-none'
                : 'border-[#ECE7E2] dark:border-[#334155] bg-white dark:bg-[#1E293B] text-[#8A817C] dark:text-[#94A3B8] hover:border-[#6BCB77]'
            }`}
          >
            Upcoming ({bookings.filter((b) => b.status === 'confirmed').length})
          </button>
          <button
            onClick={() => setFilter('completed')}
            className={`px-4 py-2 rounded-2xl text-xs font-black uppercase tracking-wider border transition-all active:scale-95 cursor-pointer ${
              filter === 'completed'
                ? 'bg-[#4D96FF] text-white border-[#4D96FF] shadow-md shadow-blue-200/50 dark:shadow-none'
                : 'border-[#ECE7E2] dark:border-[#334155] bg-white dark:bg-[#1E293B] text-[#8A817C] dark:text-[#94A3B8] hover:border-[#4D96FF]'
            }`}
          >
            Past ({bookings.filter((b) => b.status === 'completed').length})
          </button>
          <button
            onClick={() => setFilter('cancelled')}
            className={`px-4 py-2 rounded-2xl text-xs font-black uppercase tracking-wider border transition-all active:scale-95 cursor-pointer ${
              filter === 'cancelled'
                ? 'bg-[#FF6B6B] text-white border-[#FF6B6B] shadow-md shadow-red-200/50 dark:shadow-none'
                : 'border-[#ECE7E2] dark:border-[#334155] bg-white dark:bg-[#1E293B] text-[#8A817C] dark:text-[#94A3B8] hover:border-[#FF6B6B]'
            }`}
          >
            Cancelled ({bookings.filter((b) => b.status === 'cancelled').length})
          </button>
        </div>

        {/* Quick Search */}
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-[#8A817C] dark:text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search booking ref or restaurant..."
            className="w-full pl-10 pr-4 py-2 bg-white dark:bg-[#1E293B] border border-[#ECE7E2] dark:border-[#334155] rounded-2xl text-xs font-bold text-[#1A1A1A] dark:text-white placeholder-[#8A817C] focus:outline-none focus:border-[#4D96FF] transition-all shadow-xs"
          />
        </div>
      </div>

      {/* Bookings List */}
      {filteredBookings.length === 0 ? (
        <div className="w-full py-16 bg-white dark:bg-[#1E293B] rounded-[32px] border border-[#ECE7E2] dark:border-[#334155] text-center flex flex-col items-center justify-center p-8 shadow-xs">
          <div className="w-16 h-16 rounded-3xl bg-[#4D96FF]/15 text-[#4D96FF] flex items-center justify-center mb-4">
            <Utensils className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-black text-[#1A1A1A] dark:text-white mb-1">
            No reservations found
          </h3>
          <p className="text-sm text-[#8A817C] dark:text-[#94A3B8] mb-6 max-w-sm font-medium">
            {filter === 'cancelled'
              ? 'You have no cancelled bookings.'
              : filter === 'completed'
              ? 'You have no past dining records yet.'
              : "You haven't reserved any tables yet. Discover top restaurants across Indian gourmet hubs!"}
          </p>
          <button
            onClick={onBookNewTable}
            className="px-6 py-3.5 rounded-2xl bg-[#FFD93D] hover:bg-[#F9C80E] text-[#1A1A1A] text-sm font-black shadow-lg shadow-yellow-200/70 dark:shadow-none transition-all active:scale-95 cursor-pointer"
          >
            Explore Restaurants
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredBookings.map((booking) => {
            const isConfirmed = booking.status === 'confirmed';
            const isCompleted = booking.status === 'completed';
            const isCancelled = booking.status === 'cancelled';

            return (
              <div
                key={booking.id}
                className={`bg-white dark:bg-[#1E293B] rounded-[28px] border transition-all p-5 sm:p-6 flex flex-col justify-between gap-4 shadow-sm hover:shadow-lg ${
                  isConfirmed
                    ? 'border-[#ECE7E2] dark:border-[#334155] hover:border-[#4D96FF]/50'
                    : isCompleted
                    ? 'border-[#ECE7E2] dark:border-[#334155] bg-slate-50/50 dark:bg-[#1E293B]/70'
                    : 'border-rose-200 dark:border-rose-900/40 opacity-80'
                }`}
              >
                {/* Top Row / Restaurant Info */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-16 h-16 rounded-2xl overflow-hidden bg-slate-100 shrink-0 border border-[#ECE7E2] dark:border-[#334155] shadow-xs">
                      <img
                        src={booking.restaurantImage}
                        alt={booking.restaurantName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-base sm:text-lg font-black text-[#1A1A1A] dark:text-white truncate">
                        {booking.restaurantName}
                      </h3>
                      <p className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] flex items-center gap-1 mt-0.5 truncate">
                        <MapPin className="w-3.5 h-3.5 text-[#FF6B6B] shrink-0" />
                        <span className="truncate">{booking.restaurantAddress}</span>
                      </p>
                      {booking.seatingPreference && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-[#4D96FF] bg-[#4D96FF]/10 px-2 py-0.5 rounded-md mt-1">
                          <Armchair className="w-3 h-3" />
                          {booking.seatingPreference}
                        </span>
                      )}
                    </div>
                  </div>

                  <span
                    className={`text-[11px] font-black px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 shrink-0 ${
                      isConfirmed
                        ? 'bg-[#6BCB77]/15 text-[#2E7D32] dark:text-[#6BCB77]'
                        : isCompleted
                        ? 'bg-[#4D96FF]/15 text-[#4D96FF]'
                        : 'bg-[#FF6B6B]/15 text-[#FF6B6B]'
                    }`}
                  >
                    {isConfirmed ? (
                      <>
                        <CheckCircle2 className="w-3 h-3" /> Confirmed
                      </>
                    ) : isCompleted ? (
                      <>
                        <Sparkles className="w-3 h-3" /> Completed
                      </>
                    ) : (
                      <>
                        <XCircle className="w-3 h-3" /> Cancelled
                      </>
                    )}
                  </span>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-3 gap-2.5 py-3 px-3.5 rounded-2xl bg-[#F9F7F5] dark:bg-[#0F172A] border border-[#ECE7E2] dark:border-[#334155]">
                  <div className="flex flex-col">
                    <span className="text-[10px] font-black text-[#8A817C] dark:text-[#94A3B8] uppercase">
                      Date
                    </span>
                    <span className="text-xs font-extrabold text-[#1A1A1A] dark:text-white flex items-center gap-1 mt-0.5 truncate">
                      <Calendar className="w-3.5 h-3.5 text-[#4D96FF] shrink-0" />
                      {booking.date}
                    </span>
                  </div>

                  <div className="flex flex-col">
                    <span className="text-[10px] font-black text-[#8A817C] dark:text-[#94A3B8] uppercase">
                      Time (24h)
                    </span>
                    <span className="text-xs font-extrabold text-[#1A1A1A] dark:text-white flex items-center gap-1 mt-0.5">
                      <Clock className="w-3.5 h-3.5 text-[#FF6B6B] shrink-0" />
                      {booking.time}
                    </span>
                  </div>

                  <div className="flex flex-col">
                    <span className="text-[10px] font-black text-[#8A817C] dark:text-[#94A3B8] uppercase">
                      Party
                    </span>
                    <span className="text-xs font-extrabold text-[#1A1A1A] dark:text-white flex items-center gap-1 mt-0.5">
                      <Users className="w-3.5 h-3.5 text-[#6BCB77] shrink-0" />
                      {booking.guests} {booking.guests === 1 ? 'Guest' : 'Guests'}
                    </span>
                  </div>
                </div>

                {/* Diner & Reference Code */}
                <div className="flex items-center justify-between text-xs text-[#8A817C] dark:text-[#94A3B8] font-bold">
                  <span className="truncate">
                    Diner: <strong className="text-[#1A1A1A] dark:text-white font-extrabold">{booking.dinerName}</strong>
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {booking.updatedAt && (
                      <span className="text-[10px] text-[#4D96FF] font-bold bg-[#4D96FF]/10 px-1.5 py-0.5 rounded">
                        Rescheduled
                      </span>
                    )}
                    <span className="font-mono font-black text-[#FF6B6B] bg-[#F9F7F5] dark:bg-[#0F172A] px-2 py-0.5 rounded-lg border border-[#ECE7E2] dark:border-[#334155]">
                      {booking.referenceNumber}
                    </span>
                  </div>
                </div>

                {booking.specialRequests && (
                  <p className="text-[11px] text-[#8A817C] dark:text-[#94A3B8] font-semibold bg-[#F9F7F5] dark:bg-[#0F172A] p-2 rounded-xl border border-[#ECE7E2] dark:border-[#334155] line-clamp-1">
                    <strong className="text-[#1A1A1A] dark:text-white">Note:</strong> {booking.specialRequests}
                  </p>
                )}

                {/* Card Actions (CRUD) */}
                <div className="pt-3 border-t border-[#ECE7E2] dark:border-[#334155] flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    {/* View Digital Receipt */}
                    <button
                      onClick={() => onViewBookingDetails(booking)}
                      className="px-3 py-1.5 rounded-xl border border-[#ECE7E2] dark:border-[#334155] text-xs font-bold text-[#1A1A1A] dark:text-white hover:border-[#4D96FF] hover:bg-[#4D96FF]/5 transition-all cursor-pointer"
                    >
                      Receipt
                    </button>

                    {/* Write/View Review */}
                    {onOpenReviewForBooking && (
                      <button
                        onClick={() => onOpenReviewForBooking(booking)}
                        className="px-3 py-1.5 rounded-xl border border-[#FFD93D] bg-[#FFD93D]/10 text-[#1A1A1A] dark:text-[#FFD93D] text-xs font-bold hover:bg-[#FFD93D] hover:text-[#1A1A1A] transition-all flex items-center gap-1 cursor-pointer"
                      >
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <span>Review</span>
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    {/* UPDATE: Reschedule / Edit */}
                    {isConfirmed && (
                      <button
                        onClick={() => onEditBooking(booking)}
                        className="px-3 py-1.5 rounded-xl border border-[#4D96FF]/30 bg-[#4D96FF]/10 text-xs font-bold text-[#4D96FF] hover:bg-[#4D96FF] hover:text-white transition-all flex items-center gap-1 cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Modify</span>
                      </button>
                    )}

                    {/* DELETE / CANCEL: Cancel reservation */}
                    {isConfirmed && (
                      <button
                        onClick={() => setCancellingId(booking.id)}
                        className="px-3 py-1.5 rounded-xl border border-[#FF6B6B]/30 text-xs font-bold text-[#FF6B6B] hover:bg-[#FF6B6B]/10 transition-all cursor-pointer"
                      >
                        Cancel
                      </button>
                    )}

                    {/* PERMANENT DELETE (For cancelled or completed bookings) */}
                    {(isCancelled || isCompleted) && (
                      <button
                        onClick={() => setDeletingId(booking.id)}
                        className="px-2.5 py-1.5 rounded-xl text-xs font-bold text-[#8A817C] hover:text-[#FF6B6B] hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-all flex items-center gap-1 cursor-pointer"
                        title="Delete from history"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Cancellation Confirmation Modal */}
      {cancellingId && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white dark:bg-[#1E293B] max-w-sm w-full rounded-[32px] p-7 border border-[#ECE7E2] dark:border-[#334155] shadow-2xl flex flex-col gap-4">
            <h3 className="text-xl font-black text-[#1A1A1A] dark:text-white">
              Cancel Reservation?
            </h3>
            <p className="text-xs text-[#8A817C] dark:text-[#94A3B8] font-medium leading-relaxed">
              Are you sure you want to cancel this reservation? Your table slot will be released to the live hostess queue.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setCancellingId(null)}
                className="px-5 py-2.5 rounded-xl text-xs font-bold text-[#1A1A1A] dark:text-white hover:bg-[#F9F7F5] dark:hover:bg-[#0F172A] transition-all cursor-pointer"
              >
                Keep Table
              </button>
              <button
                onClick={() => handleConfirmCancel(cancellingId)}
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-[#FF6B6B] hover:bg-[#ff5252] text-white transition-all shadow-md shadow-red-200/50 dark:shadow-none cursor-pointer"
              >
                Yes, Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete from History Confirmation Modal */}
      {deletingId && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white dark:bg-[#1E293B] max-w-sm w-full rounded-[32px] p-7 border border-[#ECE7E2] dark:border-[#334155] shadow-2xl flex flex-col gap-4">
            <h3 className="text-xl font-black text-[#1A1A1A] dark:text-white">
              Delete Record?
            </h3>
            <p className="text-xs text-[#8A817C] dark:text-[#94A3B8] font-medium leading-relaxed">
              Remove this reservation from your permanent dashboard history? This cannot be undone.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setDeletingId(null)}
                className="px-5 py-2.5 rounded-xl text-xs font-bold text-[#1A1A1A] dark:text-white hover:bg-[#F9F7F5] dark:hover:bg-[#0F172A] transition-all cursor-pointer"
              >
                Keep
              </button>
              <button
                onClick={() => handleConfirmDelete(deletingId)}
                className="px-5 py-2.5 rounded-xl text-xs font-bold bg-[#FF6B6B] hover:bg-[#ff5252] text-white transition-all shadow-md shadow-red-200/50 dark:shadow-none cursor-pointer"
              >
                Permanently Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
