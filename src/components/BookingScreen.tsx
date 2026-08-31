import React, { useState, useEffect, useMemo } from 'react';
import {
  Calendar as CalendarIcon,
  Users,
  Star,
  MapPin,
  ArrowRight,
  User,
  Phone,
  Mail,
  FileText,
  Clock,
  Sparkles,
  Sunrise,
  Sun,
  Sunset,
  Moon,
  Check,
  RotateCcw,
} from 'lucide-react';
import { Restaurant, Booking, UserProfile, SeatingPreference } from '../types';

interface BookingScreenProps {
  restaurant: Restaurant;
  initialTime?: string;
  userProfile?: UserProfile;
  onBookingSuccess: (booking: Booking) => void;
}

type TimePeriod = 'all' | 'morning' | 'lunch' | 'dinner' | 'latenight';

const SEATING_OPTIONS: SeatingPreference[] = [
  'Indoor Dining',
  'Romantic Window',
  'Outdoor Garden Terrace',
  "Chef's Counter",
  'VIP Private Booth',
];

// Helper to convert 24h string (HH:MM) to 12h readable string (e.g. 19:30 -> 7:30 PM)
const formatTo12Hour = (time24: string): string => {
  if (!time24 || !time24.includes(':')) return time24;
  const [hourStr, minStr] = time24.split(':');
  let hour = parseInt(hourStr, 10);
  const min = minStr || '00';
  if (isNaN(hour)) return time24;
  const ampm = hour >= 12 ? 'PM' : 'AM';
  hour = hour % 12;
  hour = hour ? hour : 12;
  return `${hour}:${min} ${ampm}`;
};

// Generate full 24-hour slots every 30 minutes
const ALL_24H_SLOTS: string[] = [];
for (let h = 0; h < 24; h++) {
  const hh = h.toString().padStart(2, '0');
  ALL_24H_SLOTS.push(`${hh}:00`);
  ALL_24H_SLOTS.push(`${hh}:30`);
}

export const BookingScreen: React.FC<BookingScreenProps> = ({
  restaurant,
  initialTime,
  userProfile,
  onBookingSuccess,
}) => {
  // Format today's date in YYYY-MM-DD for input
  const todayStr = new Date().toISOString().split('T')[0];

  const [date, setDate] = useState(todayStr);
  const [guests, setGuests] = useState<number>(2);
  const [seatingPreference, setSeatingPreference] = useState<SeatingPreference>('Indoor Dining');
  const [selectedTime, setSelectedTime] = useState<string>(
    initialTime || restaurant.slots.find((s) => s.available)?.time || '19:30'
  );
  const [customTimeInput, setCustomTimeInput] = useState<string>(
    initialTime || '19:30'
  );
  const [timePeriod, setTimePeriod] = useState<TimePeriod>('dinner');

  // Contact info initialized from userProfile
  const [name, setName] = useState(userProfile?.name || 'Aarav Sharma');
  const [phone, setPhone] = useState(userProfile?.phone || '+91 98200 12345');
  const [email, setEmail] = useState(userProfile?.email || 'aarav.sharma@example.com');
  const [notes, setNotes] = useState(
    userProfile?.dietary && userProfile.dietary.length > 0
      ? `Preferences: ${userProfile.dietary.join(', ')}`
      : ''
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Sync state if userProfile changes
  useEffect(() => {
    if (userProfile) {
      setName(userProfile.name);
      setPhone(userProfile.phone);
      setEmail(userProfile.email);
    }
  }, [userProfile]);

  // Filter 24h slots according to period
  const displaySlots = useMemo(() => {
    return ALL_24H_SLOTS.filter((time) => {
      const hour = parseInt(time.split(':')[0], 10);
      if (timePeriod === 'morning') return hour >= 6 && hour < 12;
      if (timePeriod === 'lunch') return hour >= 12 && hour < 17;
      if (timePeriod === 'dinner') return hour >= 17 && hour < 23;
      if (timePeriod === 'latenight') return hour >= 23 || hour < 6;
      return true; // 'all'
    });
  }, [timePeriod]);

  // Handle custom time change from time input or text
  const handleCustomTimeChange = (newTime: string) => {
    setCustomTimeInput(newTime);
    setSelectedTime(newTime);
  };

  // Adjust time by minutes
  const adjustMinutes = (deltaMinutes: number) => {
    const current = selectedTime || '19:00';
    const [h, m] = current.split(':').map((v) => parseInt(v, 10) || 0);
    let totalMinutes = h * 60 + m + deltaMinutes;
    if (totalMinutes < 0) totalMinutes += 24 * 60;
    totalMinutes = totalMinutes % (24 * 60);

    const newH = Math.floor(totalMinutes / 60).toString().padStart(2, '0');
    const newM = (totalMinutes % 60).toString().padStart(2, '0');
    const newTime = `${newH}:${newM}`;
    setSelectedTime(newTime);
    setCustomTimeInput(newTime);
  };

  const setTimeNow = () => {
    const now = new Date();
    const hh = now.getHours().toString().padStart(2, '0');
    const mm = (Math.ceil(now.getMinutes() / 15) * 15 % 60).toString().padStart(2, '0');
    const newTime = `${hh}:${mm}`;
    setSelectedTime(newTime);
    setCustomTimeInput(newTime);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!name.trim()) {
      setErrorMessage('Please enter your full name.');
      return;
    }
    if (!phone.trim()) {
      setErrorMessage('Please enter your contact phone number.');
      return;
    }
    if (!selectedTime || !selectedTime.trim()) {
      setErrorMessage('Please select or enter a reservation time.');
      return;
    }

    setIsSubmitting(true);

    // Simulate instant reservation booking
    setTimeout(() => {
      const randomRef = `#BMT-${Math.floor(10000 + Math.random() * 90000)}`;

      const newBooking: Booking = {
        id: `bmt-${Date.now()}`,
        referenceNumber: randomRef,
        restaurantId: restaurant.id,
        restaurantName: restaurant.name,
        restaurantImage: restaurant.imageUrl,
        restaurantAddress: restaurant.address,
        restaurantCuisine: restaurant.cuisine,
        date: date,
        time: selectedTime,
        guests: guests,
        seatingPreference: seatingPreference,
        dinerName: name.trim(),
        dinerPhone: phone.trim(),
        dinerEmail: email.trim() || undefined,
        specialRequests: notes.trim() || undefined,
        createdAt: new Date().toISOString(),
        status: 'confirmed',
      };

      setIsSubmitting(false);
      onBookingSuccess(newBooking);
    }, 450);
  };

  return (
    <div className="w-full max-w-[1120px] mx-auto px-4 sm:px-6 py-6 md:py-8">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Column: Restaurant Info & Hero Photo */}
        <div className="md:col-span-5 flex flex-col gap-4">
          <div className="rounded-[32px] overflow-hidden shadow-lg shadow-slate-200/50 dark:shadow-none relative h-64 md:h-[400px] bg-slate-900 group border border-[#ECE7E2] dark:border-[#334155]">
            <img
              src={restaurant.imageUrl}
              alt={restaurant.name}
              className="object-cover w-full h-full absolute inset-0 group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-[#1A1A1A]/40 to-transparent flex flex-col justify-end p-6 md:p-8">
              <span className="text-xs font-black uppercase tracking-widest text-[#FFD93D] mb-1">
                Selected Venue
              </span>
              <h1 className="text-2xl md:text-3xl font-black text-white mb-2 leading-tight">
                {restaurant.name}
              </h1>
              <div className="flex items-center gap-2 text-white/90 text-sm">
                <span className="flex items-center gap-1 bg-[#FFD93D] text-[#1A1A1A] px-2.5 py-0.5 rounded-lg text-xs font-black shadow-xs">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  {restaurant.rating.toFixed(1)}
                </span>
                <span>•</span>
                <span className="font-bold text-white">{restaurant.cuisine}</span>
                <span>•</span>
                <span className="font-bold text-white/80">{restaurant.priceLevel}</span>
              </div>
            </div>
          </div>

          {/* Location details card */}
          <div className="bg-white dark:bg-[#1E293B] p-6 rounded-[28px] border border-[#ECE7E2] dark:border-[#334155] shadow-xs">
            <h3 className="text-base font-extrabold text-[#1A1A1A] dark:text-white mb-2 flex items-center gap-2">
              <div className="w-7 h-7 rounded-xl bg-[#4D96FF]/15 text-[#4D96FF] flex items-center justify-center">
                <MapPin className="w-4 h-4" />
              </div>
              Location & Amenities
            </h3>
            <p className="text-sm text-[#8A817C] dark:text-[#94A3B8] font-medium leading-relaxed">
              {restaurant.address}
            </p>
            <div className="mt-4 pt-4 border-t border-[#ECE7E2] dark:border-[#334155] flex flex-wrap gap-2">
              {restaurant.features.map((feat, idx) => {
                const colors = [
                  'bg-[#FF6B6B]/10 text-[#FF6B6B] dark:text-[#ff9292]',
                  'bg-[#4D96FF]/10 text-[#4D96FF] dark:text-[#7bb3ff]',
                  'bg-[#6BCB77]/10 text-[#2E7D32] dark:text-[#6BCB77]',
                ];
                return (
                  <span
                    key={feat}
                    className={`text-xs px-3 py-1 rounded-xl font-bold ${colors[idx % colors.length]}`}
                  >
                    {feat}
                  </span>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Complete Booking Form */}
        <div className="md:col-span-7 bg-white dark:bg-[#1E293B] rounded-[32px] border border-[#ECE7E2] dark:border-[#334155] shadow-lg shadow-slate-200/40 dark:shadow-none p-6 sm:p-8 flex flex-col gap-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-[#6BCB77] animate-pulse"></span>
              <span className="text-xs font-black uppercase tracking-widest text-[#6BCB77]">
                24-Hour Instant Reservation
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-[#1A1A1A] dark:text-white tracking-tight">
              Complete your booking
            </h2>
            <p className="text-xs md:text-sm text-[#8A817C] dark:text-[#94A3B8] font-medium mt-1">
              Guaranteed instant table reservation with direct restaurant sync. Available 24/7.
            </p>
          </div>

          {errorMessage && (
            <div className="p-3.5 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 rounded-2xl text-xs font-bold">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Date & Guests Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Date */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="booking-date"
                  className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider flex items-center gap-1.5"
                >
                  <CalendarIcon className="w-3.5 h-3.5 text-[#4D96FF]" />
                  Reservation Date
                </label>
                <div className="relative">
                  <input
                    id="booking-date"
                    type="date"
                    required
                    min={todayStr}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl border border-[#ECE7E2] dark:border-[#334155] bg-[#F9F7F5] dark:bg-[#0F172A] text-[#1A1A1A] dark:text-white text-sm font-bold focus:ring-4 focus:ring-[#4D96FF]/15 focus:border-[#4D96FF] transition-all outline-none"
                  />
                </div>
              </div>

              {/* No. of seats */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="booking-seats"
                  className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider flex items-center gap-1.5"
                >
                  <Users className="w-3.5 h-3.5 text-[#4D96FF]" />
                  Party Size
                </label>
                <div className="relative">
                  <select
                    id="booking-seats"
                    required
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full px-4 py-3 rounded-2xl border border-[#ECE7E2] dark:border-[#334155] bg-[#F9F7F5] dark:bg-[#0F172A] text-[#1A1A1A] dark:text-white text-sm font-bold focus:ring-4 focus:ring-[#4D96FF]/15 focus:border-[#4D96FF] transition-all outline-none cursor-pointer"
                  >
                    <option value={1}>1 Person (Solo Dining)</option>
                    <option value={2}>2 People (Table for 2)</option>
                    <option value={3}>3 People (Table for 3)</option>
                    <option value={4}>4 People (Table for 4)</option>
                    <option value={5}>5 People (Table for 5)</option>
                    <option value={6}>6 People (Table for 6)</option>
                    <option value={8}>8+ People (Large Party / Banquet)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Seating Preference Selector */}
            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider">
                Seating Area Preference
              </label>
              <div className="flex flex-wrap gap-2">
                {SEATING_OPTIONS.map((seat) => {
                  const isSelected = seatingPreference === seat;
                  return (
                    <button
                      key={seat}
                      type="button"
                      onClick={() => setSeatingPreference(seat)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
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

            {/* 24-HOUR TIME SELECTION SECTION */}
            <div className="flex flex-col gap-3.5 bg-[#F9F7F5] dark:bg-[#0F172A] p-4 sm:p-5 rounded-3xl border border-[#ECE7E2] dark:border-[#334155]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-xl bg-[#FF6B6B]/15 text-[#FF6B6B] flex items-center justify-center">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-[#1A1A1A] dark:text-white uppercase tracking-wider">
                      Select 24-Hour Time Slot
                    </label>
                    <span className="block text-[11px] text-[#8A817C] dark:text-[#94A3B8]">
                      Pick standard slots or enter any custom time below
                    </span>
                  </div>
                </div>

                {/* Selected Time Pill Badge */}
                <div className="flex items-center gap-1.5 self-start sm:self-auto bg-white dark:bg-[#1E293B] border border-[#FF6B6B]/40 px-3.5 py-1.5 rounded-2xl shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-[#FF6B6B] animate-ping" />
                  <span className="text-xs font-black text-[#FF6B6B]">
                    {selectedTime} ({formatTo12Hour(selectedTime)})
                  </span>
                </div>
              </div>

              {/* Day Period Tabs */}
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
                <button
                  type="button"
                  onClick={() => setTimePeriod('dinner')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                    timePeriod === 'dinner'
                      ? 'bg-[#FF6B6B] text-white shadow-xs'
                      : 'bg-white dark:bg-[#1E293B] text-[#1A1A1A] dark:text-white border border-[#ECE7E2] dark:border-[#334155] hover:border-[#FF6B6B]'
                  }`}
                >
                  <Sunset className="w-3.5 h-3.5" />
                  <span>Dinner & Evening (17:00-22:30)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setTimePeriod('lunch')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                    timePeriod === 'lunch'
                      ? 'bg-[#4D96FF] text-white shadow-xs'
                      : 'bg-white dark:bg-[#1E293B] text-[#1A1A1A] dark:text-white border border-[#ECE7E2] dark:border-[#334155] hover:border-[#4D96FF]'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" />
                  <span>Lunch & Afternoon (12:00-16:30)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setTimePeriod('morning')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                    timePeriod === 'morning'
                      ? 'bg-[#FFD93D] text-[#1A1A1A] shadow-xs'
                      : 'bg-white dark:bg-[#1E293B] text-[#1A1A1A] dark:text-white border border-[#ECE7E2] dark:border-[#334155] hover:border-[#FFD93D]'
                  }`}
                >
                  <Sunrise className="w-3.5 h-3.5 text-amber-600" />
                  <span>Morning & Breakfast (06:00-11:30)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setTimePeriod('latenight')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                    timePeriod === 'latenight'
                      ? 'bg-purple-600 text-white shadow-xs'
                      : 'bg-white dark:bg-[#1E293B] text-[#1A1A1A] dark:text-white border border-[#ECE7E2] dark:border-[#334155] hover:border-purple-500'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5" />
                  <span>Late Night (23:00-05:30)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setTimePeriod('all')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                    timePeriod === 'all'
                      ? 'bg-[#1A1A1A] dark:bg-white text-white dark:text-[#1A1A1A] shadow-xs'
                      : 'bg-white dark:bg-[#1E293B] text-[#1A1A1A] dark:text-white border border-[#ECE7E2] dark:border-[#334155]'
                  }`}
                >
                  <span>All 24 Hours</span>
                </button>
              </div>

              {/* Slot Buttons Horizontal Scroll / Grid */}
              <div className="flex gap-2 overflow-x-auto no-scrollbar py-1">
                {displaySlots.map((time) => {
                  const isSelected = selectedTime === time;
                  return (
                    <button
                      key={time}
                      type="button"
                      onClick={() => handleCustomTimeChange(time)}
                      className={`px-3.5 py-2 rounded-2xl border text-xs font-extrabold min-w-[72px] shrink-0 transition-all active:scale-95 text-center cursor-pointer ${
                        isSelected
                          ? 'bg-[#FF6B6B] text-white border-[#FF6B6B] shadow-md shadow-red-200/50 dark:shadow-none ring-2 ring-[#FF6B6B]/30'
                          : 'bg-white dark:bg-[#1E293B] border-[#ECE7E2] dark:border-[#334155] text-[#1A1A1A] dark:text-white hover:border-[#FF6B6B]'
                      }`}
                    >
                      <div>{time}</div>
                      <div className={`text-[10px] font-medium opacity-80 ${isSelected ? 'text-white' : 'text-[#8A817C] dark:text-[#94A3B8]'}`}>
                        {formatTo12Hour(time).split(' ')[1]}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Custom Time Entry Input Box (Open to ANY 24h time) */}
              <div className="mt-1 pt-3 border-t border-[#ECE7E2] dark:border-[#334155] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-[#1A1A1A] dark:text-white">
                    Custom Time:
                  </span>
                  <div className="relative">
                    <input
                      type="time"
                      value={customTimeInput}
                      onChange={(e) => handleCustomTimeChange(e.target.value)}
                      className="px-3.5 py-1.5 rounded-xl border border-[#ECE7E2] dark:border-[#334155] bg-white dark:bg-[#1E293B] text-[#1A1A1A] dark:text-white text-xs font-extrabold focus:ring-2 focus:ring-[#FF6B6B] outline-none cursor-pointer"
                    />
                  </div>
                  <span className="text-xs text-[#8A817C] dark:text-[#94A3B8] font-medium">
                    (24h format)
                  </span>
                </div>

                {/* Quick adjustments (+15m, -15m, Now) */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => adjustMinutes(-15)}
                    className="px-2.5 py-1 rounded-xl bg-white dark:bg-[#1E293B] border border-[#ECE7E2] dark:border-[#334155] text-[11px] font-bold text-[#1A1A1A] dark:text-white hover:border-[#4D96FF] transition-all cursor-pointer"
                  >
                    -15m
                  </button>
                  <button
                    type="button"
                    onClick={() => adjustMinutes(15)}
                    className="px-2.5 py-1 rounded-xl bg-white dark:bg-[#1E293B] border border-[#ECE7E2] dark:border-[#334155] text-[11px] font-bold text-[#1A1A1A] dark:text-white hover:border-[#4D96FF] transition-all cursor-pointer"
                  >
                    +15m
                  </button>
                  <button
                    type="button"
                    onClick={() => adjustMinutes(30)}
                    className="px-2.5 py-1 rounded-xl bg-white dark:bg-[#1E293B] border border-[#ECE7E2] dark:border-[#334155] text-[11px] font-bold text-[#1A1A1A] dark:text-white hover:border-[#4D96FF] transition-all cursor-pointer"
                  >
                    +30m
                  </button>
                  <button
                    type="button"
                    onClick={setTimeNow}
                    className="px-2.5 py-1 rounded-xl bg-white dark:bg-[#1E293B] border border-[#ECE7E2] dark:border-[#334155] text-[11px] font-bold text-[#4D96FF] hover:bg-[#4D96FF]/10 transition-all flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Now</span>
                  </button>
                </div>
              </div>
            </div>

            <hr className="border-[#ECE7E2] dark:border-[#334155] my-1" />

            {/* Guest Contact Details */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold text-[#1A1A1A] dark:text-white flex items-center gap-2">
                  <User className="w-4 h-4 text-[#4D96FF]" />
                  Reservation Contact
                </h3>
                <span className="text-xs font-semibold text-[#8A817C] dark:text-[#94A3B8]">
                  Direct SMS & Email Confirmation
                </span>
              </div>

              {/* Full Name */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="diner-name"
                  className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider flex items-center gap-1.5"
                >
                  <User className="w-3.5 h-3.5 text-[#4D96FF]" />
                  Full Name *
                </label>
                <input
                  id="diner-name"
                  type="text"
                  required
                  placeholder="e.g. Aarav Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-[#ECE7E2] dark:border-[#334155] bg-[#F9F7F5] dark:bg-[#0F172A] text-[#1A1A1A] dark:text-white text-sm font-bold focus:ring-4 focus:ring-[#4D96FF]/15 focus:border-[#4D96FF] transition-all outline-none"
                />
              </div>

              {/* Phone Number */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="diner-phone"
                  className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-[#4D96FF]" />
                  Phone Number *
                </label>
                <input
                  id="diner-phone"
                  type="tel"
                  required
                  placeholder="+91 98200 12345"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-[#ECE7E2] dark:border-[#334155] bg-[#F9F7F5] dark:bg-[#0F172A] text-[#1A1A1A] dark:text-white text-sm font-bold focus:ring-4 focus:ring-[#4D96FF]/15 focus:border-[#4D96FF] transition-all outline-none"
                />
              </div>

              {/* Email Address */}
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center">
                  <label
                    htmlFor="diner-email"
                    className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider flex items-center gap-1.5"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#4D96FF]" />
                    Email Address
                  </label>
                  <span className="text-xs text-[#8A817C] dark:text-[#94A3B8] font-medium">(Optional)</span>
                </div>
                <input
                  id="diner-email"
                  type="email"
                  placeholder="aarav.sharma@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-[#ECE7E2] dark:border-[#334155] bg-[#F9F7F5] dark:bg-[#0F172A] text-[#1A1A1A] dark:text-white text-sm font-bold focus:ring-4 focus:ring-[#4D96FF]/15 focus:border-[#4D96FF] transition-all outline-none"
                />
              </div>

              {/* Special Requests (Optional) */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="special-notes"
                  className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider flex items-center gap-1.5"
                >
                  <FileText className="w-3.5 h-3.5 text-[#6BCB77]" />
                  Special Request or Dietary Notes
                </label>
                <input
                  id="special-notes"
                  type="text"
                  placeholder="e.g. Window booth, birthday celebration, Pure Veg / Jain prep..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-[#ECE7E2] dark:border-[#334155] bg-[#F9F7F5] dark:bg-[#0F172A] text-[#1A1A1A] dark:text-white text-xs font-bold focus:ring-4 focus:ring-[#4D96FF]/15 focus:border-[#4D96FF] transition-all outline-none"
                />
              </div>
            </div>

            {/* Action Submit Button with Vibrant Styling */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-3 bg-[#FFD93D] hover:bg-[#F9C80E] text-[#1A1A1A] font-black text-base py-4 px-6 rounded-2xl shadow-lg shadow-yellow-200/70 dark:shadow-none active:scale-[0.98] transition-all flex items-center justify-center gap-2 group cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-[#1A1A1A] border-t-transparent rounded-full animate-spin" />
                  <span>CONFIRMING TABLE...</span>
                </>
              ) : (
                <>
                  <span>CONFIRM TABLE RESERVATION</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
