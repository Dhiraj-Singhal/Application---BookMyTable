import React, { useState } from 'react';
import {
  CheckCircle2,
  Calendar,
  Clock,
  Users,
  User,
  MapPin,
  ArrowRight,
  Home,
  Share2,
  CalendarPlus,
  Check,
} from 'lucide-react';
import { Booking } from '../types';
import { Confetti } from './Confetti';

interface ConfirmationScreenProps {
  booking: Booking;
  onBookAgain: () => void;
  onReturnHome: () => void;
  onViewBookings: () => void;
}

export const ConfirmationScreen: React.FC<ConfirmationScreenProps> = ({
  booking,
  onBookAgain,
  onReturnHome,
  onViewBookings,
}) => {
  const [copied, setCopied] = useState(false);

  // Format display date: e.g. "Oct 24, 2026"
  const formatDisplayDate = (dateStr: string) => {
    try {
      const d = new Date(dateStr + 'T00:00:00');
      return d.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return dateStr;
    }
  };

  const handleShare = () => {
    const text = `Table booked at ${booking.restaurantName} on ${formatDisplayDate(booking.date)} at ${booking.time} (${booking.guests} guests). Ref: ${booking.referenceNumber}`;
    if (navigator.share) {
      navigator.share({
        title: 'Restaurant Table Reservation',
        text: text,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleAddToCalendar = () => {
    // Generate .ics download or Google Calendar link
    const title = encodeURIComponent(`Dinner at ${booking.restaurantName}`);
    const details = encodeURIComponent(`Reservation at ${booking.restaurantName}\nAddress: ${booking.restaurantAddress}\nRef: ${booking.referenceNumber}\nGuests: ${booking.guests}`);
    const location = encodeURIComponent(booking.restaurantAddress);
    
    // Construct Google Calendar link
    const [year, month, day] = booking.date.split('-');
    const [hours, minutes] = booking.time.split(':');
    const startIso = `${year}${month}${day}T${hours}${minutes}00`;
    const endHour = String(Number(hours) + 2).padStart(2, '0');
    const endIso = `${year}${month}${day}T${endHour}${minutes}00`;
    
    const gCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${startIso}/${endIso}&details=${details}&location=${location}`;
    window.open(gCalUrl, '_blank');
  };

  return (
    <div className="w-full max-w-[1120px] mx-auto px-4 sm:px-6 py-8 md:py-12 flex flex-col items-center justify-center relative">
      {/* Confetti celebration effect */}
      <Confetti />

      {/* Celebration Icon */}
      <div className="w-full max-w-md mb-6 flex justify-center relative">
        <div className="absolute inset-0 bg-[#6BCB77]/25 rounded-full blur-3xl w-52 h-52 mx-auto top-1/2 -translate-y-1/2" />
        <div className="w-24 h-24 bg-[#6BCB77] text-white rounded-3xl flex items-center justify-center shadow-xl shadow-green-500/30 relative z-10 rotate-3 transition-transform hover:rotate-0">
          <CheckCircle2 className="w-14 h-14 stroke-[2.5]" />
        </div>
      </div>

      {/* Success Header */}
      <div className="text-center mb-8 max-w-md w-full z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#6BCB77]/15 text-[#2E7D32] dark:text-[#6BCB77] text-xs font-black uppercase tracking-widest mb-3">
          Reservation Confirmed
        </div>
        <h2 className="text-2xl md:text-4xl font-black text-[#1A1A1A] dark:text-white mb-2 tracking-tight">
          You're all set!
        </h2>
        <p className="text-sm md:text-base text-[#8A817C] dark:text-[#94A3B8] font-semibold">
          Your table is booked and synchronized with the restaurant hostess desk.
        </p>
      </div>

      {/* Summary Receipt Card */}
      <div className="w-full max-w-md bg-white dark:bg-[#1E293B] rounded-[32px] border border-[#ECE7E2] dark:border-[#334155] shadow-xl shadow-slate-200/50 dark:shadow-none overflow-hidden z-10 transition-all">
        {/* Restaurant Header */}
        <div className="p-5 border-b border-[#ECE7E2] dark:border-[#334155] bg-[#F9F7F5] dark:bg-[#0F172A] flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl overflow-hidden bg-slate-200 dark:bg-slate-800 shrink-0 border border-[#ECE7E2] dark:border-[#334155] shadow-xs">
            <img
              src={booking.restaurantImage}
              alt={booking.restaurantName}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-grow min-w-0">
            <h3 className="text-lg font-black text-[#1A1A1A] dark:text-white truncate">
              {booking.restaurantName}
            </h3>
            <p className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] flex items-center gap-1 mt-1 truncate">
              <MapPin className="w-3.5 h-3.5 shrink-0 text-[#FF6B6B]" />
              <span className="truncate">{booking.restaurantAddress}</span>
            </p>
          </div>
        </div>

        {/* 2x2 Details Grid */}
        <div className="p-6 bg-white dark:bg-[#1E293B] space-y-5">
          <div className="grid grid-cols-2 gap-4">
            {/* Date */}
            <div className="flex flex-col gap-1 p-3 rounded-2xl bg-[#F9F7F5] dark:bg-[#0F172A]">
              <span className="text-[11px] font-black text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider">
                Date
              </span>
              <div className="flex items-center gap-2 text-[#1A1A1A] dark:text-white">
                <Calendar className="w-4 h-4 text-[#4D96FF] shrink-0" />
                <span className="text-sm font-extrabold truncate">
                  {formatDisplayDate(booking.date)}
                </span>
              </div>
            </div>

            {/* Time */}
            <div className="flex flex-col gap-1 p-3 rounded-2xl bg-[#F9F7F5] dark:bg-[#0F172A]">
              <span className="text-[11px] font-black text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider">
                Time
              </span>
              <div className="flex items-center gap-2 text-[#1A1A1A] dark:text-white">
                <Clock className="w-4 h-4 text-[#FF6B6B] shrink-0" />
                <span className="text-sm font-extrabold">
                  {booking.time}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Guests */}
            <div className="flex flex-col gap-1 p-3 rounded-2xl bg-[#F9F7F5] dark:bg-[#0F172A]">
              <span className="text-[11px] font-black text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider">
                Party Size
              </span>
              <div className="flex items-center gap-2 text-[#1A1A1A] dark:text-white">
                <Users className="w-4 h-4 text-[#6BCB77] shrink-0" />
                <span className="text-sm font-extrabold">
                  {booking.guests} {booking.guests === 1 ? 'Guest' : 'Guests'}
                </span>
              </div>
            </div>

            {/* Diner Name */}
            <div className="flex flex-col gap-1 p-3 rounded-2xl bg-[#F9F7F5] dark:bg-[#0F172A]">
              <span className="text-[11px] font-black text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider">
                Primary Diner
              </span>
              <div className="flex items-center gap-2 text-[#1A1A1A] dark:text-white">
                <User className="w-4 h-4 text-[#FFD93D] shrink-0" />
                <span className="text-sm font-extrabold truncate" title={booking.dinerName}>
                  {booking.dinerName}
                </span>
              </div>
            </div>
          </div>

          {booking.seatingPreference && (
            <div className="flex items-center gap-2 p-2.5 rounded-2xl bg-[#4D96FF]/10 text-xs font-extrabold text-[#4D96FF]">
              <span>Seating:</span>
              <span>{booking.seatingPreference}</span>
            </div>
          )}

          {booking.specialRequests && (
            <div className="pt-3 border-t border-[#ECE7E2] dark:border-[#334155] text-xs font-semibold text-[#8A817C] dark:text-[#94A3B8]">
              <span className="font-black text-[#1A1A1A] dark:text-white">Special Notes: </span>
              {booking.specialRequests}
            </div>
          )}
        </div>

        {/* Reference Number Footer */}
        <div className="px-6 py-4 bg-[#F9F7F5] dark:bg-[#0F172A] border-t border-[#ECE7E2] dark:border-[#334155] flex justify-between items-center">
          <span className="text-xs text-[#8A817C] dark:text-[#94A3B8] font-bold uppercase tracking-wider">
            Booking Ref
          </span>
          <span className="text-sm font-mono font-black text-[#FF6B6B] tracking-wider bg-white dark:bg-[#1E293B] px-3 py-1 rounded-xl border border-[#ECE7E2] dark:border-[#334155]">
            {booking.referenceNumber}
          </span>
        </div>
      </div>

      {/* Quick Actions Row */}
      <div className="w-full max-w-md mt-4 flex items-center justify-between gap-3 z-10">
        <button
          onClick={handleAddToCalendar}
          className="flex-1 py-3 px-4 rounded-2xl border border-[#ECE7E2] dark:border-[#334155] bg-white dark:bg-[#1E293B] text-xs font-extrabold text-[#1A1A1A] dark:text-white hover:border-[#4D96FF] transition-all flex items-center justify-center gap-2 shadow-xs"
        >
          <CalendarPlus className="w-4 h-4 text-[#4D96FF]" />
          Add to Calendar
        </button>

        <button
          onClick={handleShare}
          className="flex-1 py-3 px-4 rounded-2xl border border-[#ECE7E2] dark:border-[#334155] bg-white dark:bg-[#1E293B] text-xs font-extrabold text-[#1A1A1A] dark:text-white hover:border-[#FF6B6B] transition-all flex items-center justify-center gap-2 shadow-xs"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-[#6BCB77]" />
              Copied Link!
            </>
          ) : (
            <>
              <Share2 className="w-4 h-4 text-[#FF6B6B]" />
              Share Table
            </>
          )}
        </button>
      </div>

      {/* Primary CTA Buttons */}
      <div className="w-full max-w-md mt-6 z-10 flex flex-col gap-3">
        <button
          onClick={onBookAgain}
          className="w-full bg-[#FFD93D] hover:bg-[#F9C80E] text-[#1A1A1A] font-black text-base py-4 rounded-2xl shadow-lg shadow-yellow-200/70 dark:shadow-none active:scale-[0.98] transition-all flex items-center justify-center gap-2 group cursor-pointer"
        >
          <span>Book Another Table</span>
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
        </button>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={onReturnHome}
            className="w-full bg-white dark:bg-[#1E293B] border border-[#ECE7E2] dark:border-[#334155] text-[#1A1A1A] dark:text-white font-extrabold text-sm py-3.5 rounded-2xl hover:border-[#4D96FF] active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-xs"
          >
            <Home className="w-4 h-4 text-[#4D96FF]" />
            <span>Return Home</span>
          </button>

          <button
            onClick={onViewBookings}
            className="w-full bg-white dark:bg-[#1E293B] border border-[#ECE7E2] dark:border-[#334155] text-[#FF6B6B] font-extrabold text-sm py-3.5 rounded-2xl hover:border-[#FF6B6B] active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-xs"
          >
            <Calendar className="w-4 h-4 text-[#FF6B6B]" />
            <span>My Bookings</span>
          </button>
        </div>
      </div>
    </div>
  );
};
