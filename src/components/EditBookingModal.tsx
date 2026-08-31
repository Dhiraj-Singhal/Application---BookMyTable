import React, { useState } from 'react';
import {
  X,
  Calendar as CalendarIcon,
  Clock,
  Users,
  Utensils,
  MapPin,
  Save,
  Check,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { Booking, SeatingPreference } from '../types';

interface EditBookingModalProps {
  booking: Booking;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedBooking: Booking) => void;
}

const SEATING_OPTIONS: SeatingPreference[] = [
  'Indoor Dining',
  'Romantic Window',
  'Outdoor Garden Terrace',
  "Chef's Counter",
  'VIP Private Booth',
];

export const EditBookingModal: React.FC<EditBookingModalProps> = ({
  booking,
  isOpen,
  onClose,
  onSave,
}) => {
  const [date, setDate] = useState(booking.date);
  const [time, setTime] = useState(booking.time);
  const [guests, setGuests] = useState(booking.guests);
  const [seatingPreference, setSeatingPreference] = useState<SeatingPreference>(
    booking.seatingPreference || 'Indoor Dining'
  );
  const [phone, setPhone] = useState(booking.dinerPhone);
  const [specialRequests, setSpecialRequests] = useState(
    booking.specialRequests || ''
  );
  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleAdjustMinutes = (delta: number) => {
    const [h, m] = (time || '19:30').split(':').map((v) => parseInt(v, 10) || 0);
    let total = h * 60 + m + delta;
    if (total < 0) total += 24 * 60;
    total = total % (24 * 60);
    const newH = Math.floor(total / 60).toString().padStart(2, '0');
    const newM = (total % 60).toString().padStart(2, '0');
    setTime(`${newH}:${newM}`);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: Booking = {
      ...booking,
      date,
      time,
      guests,
      seatingPreference,
      dinerPhone: phone,
      specialRequests,
      updatedAt: new Date().toISOString(),
    };

    setSavedSuccess(true);
    setTimeout(() => {
      onSave(updated);
      setSavedSuccess(false);
      onClose();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-white dark:bg-[#1E293B] max-w-lg w-full rounded-[32px] border border-[#ECE7E2] dark:border-[#334155] shadow-2xl overflow-hidden relative my-6">
        {/* Header */}
        <div className="p-6 bg-[#F9F7F5] dark:bg-[#0F172A] border-b border-[#ECE7E2] dark:border-[#334155] flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-[#4D96FF] animate-pulse" />
              <span className="text-xs font-black uppercase tracking-widest text-[#4D96FF]">
                Reschedule & Update
              </span>
            </div>
            <h3 className="text-xl font-black text-[#1A1A1A] dark:text-white">
              Modify Reservation
            </h3>
            <p className="text-xs text-[#8A817C] dark:text-[#94A3B8] font-bold mt-0.5">
              Ref: <span className="font-mono text-[#FF6B6B]">{booking.referenceNumber}</span> • {booking.restaurantName}
            </p>
          </div>

          <button
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full bg-white dark:bg-[#1E293B] border border-[#ECE7E2] dark:border-[#334155] flex items-center justify-center text-[#8A817C] dark:text-[#94A3B8] hover:text-[#1A1A1A] dark:hover:text-white transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Edit Form */}
        <form onSubmit={handleFormSubmit} className="p-6 flex flex-col gap-4 max-h-[75vh] overflow-y-auto">
          {savedSuccess && (
            <div className="p-3 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-2xl text-xs font-bold text-[#6BCB77] flex items-center gap-2">
              <Check className="w-4 h-4" />
              <span>Reservation updated successfully! Table synchronized.</span>
            </div>
          )}

          {/* Date & Guests */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider block mb-1">
                Reservation Date
              </label>
              <div className="relative">
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-4 py-2.5 bg-[#F9F7F5] dark:bg-[#0F172A] border border-[#ECE7E2] dark:border-[#334155] rounded-2xl text-xs font-bold text-[#1A1A1A] dark:text-white focus:outline-none focus:border-[#4D96FF] cursor-pointer"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider block mb-1">
                Party Size (Guests)
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="w-full px-4 py-2.5 bg-[#F9F7F5] dark:bg-[#0F172A] border border-[#ECE7E2] dark:border-[#334155] rounded-2xl text-xs font-bold text-[#1A1A1A] dark:text-white focus:outline-none focus:border-[#4D96FF] cursor-pointer"
              >
                {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12].map((num) => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? 'Person' : 'People'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 24-Hour Time Slot Selection */}
          <div className="p-3.5 bg-[#F9F7F5] dark:bg-[#0F172A] rounded-2xl border border-[#ECE7E2] dark:border-[#334155] flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-[#1A1A1A] dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#FF6B6B]" />
                24-Hour Reservation Time
              </label>
              <span className="text-xs font-black text-[#FF6B6B] font-mono bg-white dark:bg-[#1E293B] px-2.5 py-0.5 rounded-lg border border-[#ECE7E2] dark:border-[#334155]">
                {time}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="px-3.5 py-2 rounded-xl bg-white dark:bg-[#1E293B] border border-[#ECE7E2] dark:border-[#334155] text-xs font-black text-[#1A1A1A] dark:text-white focus:border-[#FF6B6B] outline-none cursor-pointer flex-1"
              />
              <button
                type="button"
                onClick={() => handleAdjustMinutes(-15)}
                className="px-2.5 py-2 rounded-xl bg-white dark:bg-[#1E293B] border border-[#ECE7E2] dark:border-[#334155] text-[11px] font-bold text-[#1A1A1A] dark:text-white hover:border-[#4D96FF]"
              >
                -15m
              </button>
              <button
                type="button"
                onClick={() => handleAdjustMinutes(15)}
                className="px-2.5 py-2 rounded-xl bg-white dark:bg-[#1E293B] border border-[#ECE7E2] dark:border-[#334155] text-[11px] font-bold text-[#1A1A1A] dark:text-white hover:border-[#4D96FF]"
              >
                +15m
              </button>
              <button
                type="button"
                onClick={() => handleAdjustMinutes(30)}
                className="px-2.5 py-2 rounded-xl bg-white dark:bg-[#1E293B] border border-[#ECE7E2] dark:border-[#334155] text-[11px] font-bold text-[#1A1A1A] dark:text-white hover:border-[#4D96FF]"
              >
                +30m
              </button>
            </div>
          </div>

          {/* Seating Preference */}
          <div>
            <label className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider block mb-1.5">
              Seating Area Preference
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {SEATING_OPTIONS.map((seat) => {
                const isSelected = seatingPreference === seat;
                return (
                  <button
                    key={seat}
                    type="button"
                    onClick={() => setSeatingPreference(seat)}
                    className={`p-2.5 rounded-xl text-xs font-bold text-left transition-all border cursor-pointer ${
                      isSelected
                        ? 'bg-[#4D96FF] text-white border-[#4D96FF] shadow-xs'
                        : 'bg-[#F9F7F5] dark:bg-[#0F172A] border-[#ECE7E2] dark:border-[#334155] text-[#1A1A1A] dark:text-white hover:border-[#4D96FF]'
                    }`}
                  >
                    {seat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Contact Phone & Special Requests */}
          <div>
            <label className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider block mb-1">
              Contact Phone Number
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-4 py-2.5 bg-[#F9F7F5] dark:bg-[#0F172A] border border-[#ECE7E2] dark:border-[#334155] rounded-2xl text-xs font-bold text-[#1A1A1A] dark:text-white focus:outline-none focus:border-[#4D96FF] transition-all"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider block mb-1">
              Special Requests & Notes
            </label>
            <textarea
              rows={2}
              value={specialRequests}
              onChange={(e) => setSpecialRequests(e.target.value)}
              placeholder="e.g. Birthday anniversary, high chair needed, Jain prep..."
              className="w-full px-4 py-2.5 bg-[#F9F7F5] dark:bg-[#0F172A] border border-[#ECE7E2] dark:border-[#334155] rounded-2xl text-xs font-medium text-[#1A1A1A] dark:text-white focus:outline-none focus:border-[#4D96FF] transition-all"
            />
          </div>

          {/* Footer Actions */}
          <div className="pt-3 border-t border-[#ECE7E2] dark:border-[#334155] flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-2xl text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] hover:text-[#1A1A1A] dark:hover:text-white transition-all cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-2xl bg-[#4D96FF] hover:bg-[#3d85ee] text-white text-xs font-black shadow-md shadow-blue-200/50 dark:shadow-none flex items-center gap-2 active:scale-95 transition-all cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>Save & Reschedule</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
