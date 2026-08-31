import React, { useState, useEffect } from 'react';
import {
  User,
  Phone,
  Mail,
  Moon,
  Sun,
  ShieldCheck,
  Heart,
  Save,
  Check,
  Bell,
  UtensilsCrossed,
  MapPin,
  LogOut,
  LogIn,
  Sparkles,
  Award,
  CalendarCheck,
} from 'lucide-react';
import { UserAccount, UserProfile } from '../types';
import { DEFAULT_USERS, CITIES } from '../data/restaurants';

interface ProfileScreenProps {
  currentUser: UserAccount | null;
  userProfile: UserProfile;
  bookingsCount: number;
  onUpdateProfile: (profile: UserProfile, updatedAccount?: UserAccount) => void;
  onOpenAuth: (mode?: 'login' | 'signup') => void;
  onSwitchUser: (user: UserAccount) => void;
  onLogout: () => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  currentUser,
  userProfile,
  bookingsCount,
  onUpdateProfile,
  onOpenAuth,
  onSwitchUser,
  onLogout,
  isDarkMode,
  onToggleDarkMode,
}) => {
  const [name, setName] = useState(currentUser?.name || userProfile.name);
  const [phone, setPhone] = useState(currentUser?.phone || userProfile.phone);
  const [email, setEmail] = useState(currentUser?.email || userProfile.email);
  const [city, setCity] = useState(currentUser?.city || 'Mumbai');
  const [dietary, setDietary] = useState<string[]>(
    currentUser?.dietary || userProfile.dietary || ['Pure Vegetarian']
  );
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setName(currentUser?.name || userProfile.name);
    setPhone(currentUser?.phone || userProfile.phone);
    setEmail(currentUser?.email || userProfile.email);
    setCity(currentUser?.city || 'Mumbai');
    setDietary(currentUser?.dietary || userProfile.dietary || ['Pure Vegetarian']);
  }, [currentUser, userProfile]);

  const dietaryOptions = [
    'Pure Vegetarian',
    'Jain Friendly',
    'Vegan',
    'Halal',
    'Gluten-Free',
    'No Peanuts',
    'Window Seating',
    'Outdoor Garden',
    'Quiet Table',
    'Chef Counter',
  ];

  const toggleDietary = (opt: string) => {
    const nextDietary = dietary.includes(opt)
      ? dietary.filter((d) => d !== opt)
      : [...dietary, opt];
    setDietary(nextDietary);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedProfile: UserProfile = {
      name: name.trim() || 'Aarav Sharma',
      phone: phone.trim() || '+91 98200 12345',
      email: email.trim(),
      dietary,
    };

    let updatedAccount: UserAccount | undefined = undefined;
    if (currentUser) {
      updatedAccount = {
        ...currentUser,
        name: name.trim() || currentUser.name,
        phone: phone.trim() || currentUser.phone,
        email: email.trim() || currentUser.email,
        city: city,
        dietary: dietary,
      };
    }

    onUpdateProfile(updatedProfile, updatedAccount);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="w-full max-w-[760px] mx-auto px-4 sm:px-6 py-6 md:py-8 flex flex-col gap-6">
      {/* User Account Banner */}
      {currentUser ? (
        <div className="bg-white dark:bg-[#1E293B] p-6 sm:p-7 rounded-[32px] border border-[#ECE7E2] dark:border-[#334155] shadow-lg shadow-slate-200/40 dark:shadow-none flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-[#FF6B6B] shrink-0 shadow-md">
              <img
                src={currentUser.avatar}
                alt={currentUser.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 rounded-full bg-[#6BCB77]"></span>
                <span className="text-[11px] font-black uppercase tracking-widest text-[#6BCB77]">
                  {currentUser.membershipLevel}
                </span>
              </div>
              <h2 className="text-xl md:text-2xl font-black text-[#1A1A1A] dark:text-white">
                {currentUser.name}
              </h2>
              <p className="text-xs md:text-sm text-[#8A817C] dark:text-[#94A3B8] font-semibold mt-0.5">
                {currentUser.city}, India • {bookingsCount} Active/Saved Reservations
              </p>
              <div className="flex items-center gap-2 mt-2">
                <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#2E7D32] dark:text-[#6BCB77] bg-[#6BCB77]/15 px-2.5 py-0.5 rounded-full">
                  <ShieldCheck className="w-3.5 h-3.5" /> Authenticated
                </span>
                <span className="text-[11px] font-bold text-[#8A817C] dark:text-[#94A3B8]">
                  {currentUser.email}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={onLogout}
            className="px-4 py-2.5 rounded-2xl border border-rose-200 dark:border-rose-900/40 text-xs font-bold text-[#FF6B6B] hover:bg-[#FF6B6B]/10 transition-all flex items-center justify-center gap-1.5 self-start sm:self-center cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      ) : (
        <div className="bg-gradient-to-br from-[#4D96FF]/10 to-[#FF6B6B]/10 dark:from-[#1E293B] dark:to-[#0F172A] p-6 sm:p-7 rounded-[32px] border border-[#ECE7E2] dark:border-[#334155] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#4D96FF] text-white flex items-center justify-center shadow-lg shadow-blue-200/50 dark:shadow-none">
              <User className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-xl font-black text-[#1A1A1A] dark:text-white">
                Guest Diner Mode
              </h2>
              <p className="text-xs text-[#8A817C] dark:text-[#94A3B8] font-medium mt-0.5">
                Sign in to sync your bookings across devices & access VIP table concierge.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onOpenAuth('login')}
              className="px-5 py-3 rounded-2xl bg-[#4D96FF] hover:bg-[#3d85ee] text-white text-xs font-black shadow-md shadow-blue-200/50 dark:shadow-none transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>Sign In</span>
            </button>
            <button
              onClick={() => onOpenAuth('signup')}
              className="px-5 py-3 rounded-2xl bg-[#FF6B6B] hover:bg-[#ff5252] text-white text-xs font-black shadow-md shadow-red-200/50 dark:shadow-none transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Sign Up</span>
            </button>
          </div>
        </div>
      )}

      {/* Switch Account / Quick Profiles */}
      <div className="bg-white dark:bg-[#1E293B] p-6 rounded-[32px] border border-[#ECE7E2] dark:border-[#334155] shadow-xs">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-[#FFD93D]" />
            <h3 className="text-xs font-black text-[#1A1A1A] dark:text-white uppercase tracking-wider">
              Quick Switch Diner Profile
            </h3>
          </div>
          <span className="text-[11px] text-[#8A817C] dark:text-[#94A3B8] font-semibold">
            One-click switch
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {DEFAULT_USERS.map((user) => {
            const isCurrent = currentUser?.id === user.id;
            return (
              <button
                key={user.id}
                type="button"
                onClick={() => onSwitchUser(user)}
                className={`p-3 rounded-2xl border transition-all flex items-center gap-2.5 text-left cursor-pointer ${
                  isCurrent
                    ? 'bg-[#4D96FF]/10 border-[#4D96FF] ring-2 ring-[#4D96FF]/20'
                    : 'bg-[#F9F7F5] dark:bg-[#0F172A] border-[#ECE7E2] dark:border-[#334155] hover:border-[#4D96FF]'
                }`}
              >
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-9 h-9 rounded-xl object-cover"
                />
                <div className="min-w-0">
                  <span className="text-xs font-black text-[#1A1A1A] dark:text-white block truncate">
                    {user.name}
                  </span>
                  <span className="text-[10px] font-bold text-[#8A817C] dark:text-[#94A3B8] block truncate">
                    {user.city}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Profile Form Settings (CRUD: Update User Profile) */}
      <form onSubmit={handleSave} className="flex flex-col gap-6">
        {/* Reservation Contact */}
        <div className="bg-white dark:bg-[#1E293B] p-6 sm:p-7 rounded-[32px] border border-[#ECE7E2] dark:border-[#334155] shadow-xs flex flex-col gap-5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-[#1A1A1A] dark:text-white flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-xl bg-[#4D96FF]/15 text-[#4D96FF] flex items-center justify-center">
                <User className="w-4 h-4" />
              </div>
              Reservation Contact
            </h3>
            <span className="text-xs font-semibold text-[#8A817C] dark:text-[#94A3B8]">
              Attached to table confirmations
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[#4D96FF]" />
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Aarav Sharma"
                className="w-full px-4 py-3 rounded-2xl border border-[#ECE7E2] dark:border-[#334155] bg-[#F9F7F5] dark:bg-[#0F172A] text-sm font-bold text-[#1A1A1A] dark:text-white outline-none focus:ring-4 focus:ring-[#4D96FF]/15 focus:border-[#4D96FF] transition-all"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#4D96FF]" />
                Phone Number
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98200 12345"
                className="w-full px-4 py-3 rounded-2xl border border-[#ECE7E2] dark:border-[#334155] bg-[#F9F7F5] dark:bg-[#0F172A] text-sm font-bold text-[#1A1A1A] dark:text-white outline-none focus:ring-4 focus:ring-[#4D96FF]/15 focus:border-[#4D96FF] transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#4D96FF]" />
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. aarav.sharma@example.com"
                className="w-full px-4 py-3 rounded-2xl border border-[#ECE7E2] dark:border-[#334155] bg-[#F9F7F5] dark:bg-[#0F172A] text-sm font-bold text-[#1A1A1A] dark:text-white outline-none focus:ring-4 focus:ring-[#4D96FF]/15 focus:border-[#4D96FF] transition-all"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#4D96FF]" />
                Primary City
              </label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-[#ECE7E2] dark:border-[#334155] bg-[#F9F7F5] dark:bg-[#0F172A] text-sm font-bold text-[#1A1A1A] dark:text-white outline-none focus:ring-4 focus:ring-[#4D96FF]/15 focus:border-[#4D96FF] transition-all cursor-pointer"
              >
                {CITIES.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Dining Preferences */}
        <div className="bg-white dark:bg-[#1E293B] p-6 sm:p-7 rounded-[32px] border border-[#ECE7E2] dark:border-[#334155] shadow-xs flex flex-col gap-3.5">
          <h3 className="text-base font-extrabold text-[#1A1A1A] dark:text-white flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-xl bg-[#FF6B6B]/15 text-[#FF6B6B] flex items-center justify-center">
              <UtensilsCrossed className="w-4 h-4" />
            </div>
            Dietary & Seating Preferences
          </h3>
          <p className="text-xs text-[#8A817C] dark:text-[#94A3B8] font-medium">
            Pre-selected preferences for fast 1-click reservations.
          </p>

          <div className="flex flex-wrap gap-2.5 mt-2">
            {dietaryOptions.map((option) => {
              const isSelected = dietary.includes(option);
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => toggleDietary(option)}
                  className={`px-4 py-2 rounded-2xl text-xs font-extrabold transition-all active:scale-95 flex items-center gap-1.5 border cursor-pointer ${
                    isSelected
                      ? 'bg-[#FF6B6B] text-white border-[#FF6B6B] shadow-md shadow-red-200/50 dark:shadow-none'
                      : 'bg-[#F9F7F5] dark:bg-[#0F172A] border-[#ECE7E2] dark:border-[#334155] text-[#1A1A1A] dark:text-white hover:border-[#FF6B6B]'
                  }`}
                >
                  {isSelected && <Check className="w-3.5 h-3.5" />}
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        {/* Appearance Theme */}
        <div className="bg-white dark:bg-[#1E293B] p-6 sm:p-7 rounded-[32px] border border-[#ECE7E2] dark:border-[#334155] shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-extrabold text-[#1A1A1A] dark:text-white flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-xl bg-[#FFD93D]/25 text-amber-600 flex items-center justify-center">
                {isDarkMode ? <Moon className="w-4 h-4 text-[#FFD93D]" /> : <Sun className="w-4 h-4 text-amber-500" />}
              </div>
              Appearance Theme
            </h3>
            <p className="text-xs text-[#8A817C] dark:text-[#94A3B8] font-medium mt-0.5">
              Switch between Vibrant Light canvas and Deep Twilight
            </p>
          </div>

          <div className="flex items-center bg-[#F9F7F5] dark:bg-[#0F172A] p-1 rounded-2xl border border-[#ECE7E2] dark:border-[#334155] self-start sm:self-auto">
            <button
              type="button"
              onClick={() => { if (isDarkMode) onToggleDarkMode(); }}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                !isDarkMode
                  ? 'bg-white text-[#1A1A1A] shadow-xs border border-[#ECE7E2]'
                  : 'text-[#8A817C] hover:text-[#1A1A1A] dark:text-[#94A3B8] dark:hover:text-white'
              }`}
            >
              <Sun className="w-3.5 h-3.5 text-amber-500" />
              <span>Light</span>
            </button>
            <button
              type="button"
              onClick={() => { if (!isDarkMode) onToggleDarkMode(); }}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                isDarkMode
                  ? 'bg-[#1E293B] text-white shadow-xs border border-[#334155]'
                  : 'text-[#8A817C] hover:text-[#1A1A1A] dark:text-[#94A3B8] dark:hover:text-white'
              }`}
            >
              <Moon className="w-3.5 h-3.5 text-[#FFD93D]" />
              <span>Dark</span>
            </button>
          </div>
        </div>

        {/* Save Button */}
        <button
          type="submit"
          className="w-full bg-[#FFD93D] hover:bg-[#F9C80E] text-[#1A1A1A] font-black text-base py-4 rounded-2xl shadow-lg shadow-yellow-200/70 dark:shadow-none active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
        >
          {saved ? (
            <>
              <Check className="w-5 h-5" />
              <span>Profile Updated Successfully!</span>
            </>
          ) : (
            <>
              <Save className="w-5 h-5" />
              <span>Save & Update Profile</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};
