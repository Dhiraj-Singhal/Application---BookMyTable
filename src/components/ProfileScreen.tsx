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
} from 'lucide-react';
import { UserProfile } from '../types';

interface ProfileScreenProps {
  userProfile: UserProfile;
  onUpdateProfile: (profile: UserProfile) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  userProfile,
  onUpdateProfile,
  isDarkMode,
  onToggleDarkMode,
}) => {
  const [name, setName] = useState(userProfile.name);
  const [phone, setPhone] = useState(userProfile.phone);
  const [email, setEmail] = useState(userProfile.email);
  const [dietary, setDietary] = useState<string[]>(userProfile.dietary);
  const [saved, setSaved] = useState(false);

  // Sync state if props change from outside
  useEffect(() => {
    setName(userProfile.name);
    setPhone(userProfile.phone);
    setEmail(userProfile.email);
    setDietary(userProfile.dietary);
  }, [userProfile]);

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
  ];

  const toggleDietary = (opt: string) => {
    const nextDietary = dietary.includes(opt)
      ? dietary.filter((d) => d !== opt)
      : [...dietary, opt];
    setDietary(nextDietary);
    onUpdateProfile({
      name,
      phone,
      email,
      dietary: nextDietary,
    });
  };

  const handleNameChange = (val: string) => {
    setName(val);
    onUpdateProfile({
      name: val,
      phone,
      email,
      dietary,
    });
  };

  const handlePhoneChange = (val: string) => {
    setPhone(val);
    onUpdateProfile({
      name,
      phone: val,
      email,
      dietary,
    });
  };

  const handleEmailChange = (val: string) => {
    setEmail(val);
    onUpdateProfile({
      name,
      phone,
      email: val,
      dietary,
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      name: name.trim() || 'Aarav Sharma',
      phone: phone.trim() || '+91 98200 12345',
      email: email.trim(),
      dietary,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="w-full max-w-[760px] mx-auto px-4 sm:px-6 py-6 md:py-8 flex flex-col gap-6">
      {/* Profile Header */}
      <div className="flex items-center gap-5 bg-white dark:bg-[#1E293B] p-6 sm:p-7 rounded-[32px] border border-[#ECE7E2] dark:border-[#334155] shadow-lg shadow-slate-200/40 dark:shadow-none">
        <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-[#FF6B6B] shrink-0 shadow-md">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAw-GbW0o1NM14SRttoL5T2llIFp3qUlnIang4DYa4BC1G2koT8Q1WjdpKCDI1dpbyICckXReqbvR_pw33EZDctzqKASZ_keCyu3kS_MfpIYg_reT09acX9hcUkJh3ZbD2gqd_PttljBF5PdKHE12LLX4suziZvw8_oKviBaEi0SM0mFDJcakug4yiG1EIAJnjYQ1qaBxVrmWGSKHWaFtzfjOySO47lDH6jpuELFWg20l_7c-qmDYI"
            alt={name || 'User Profile'}
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-[#6BCB77]"></span>
            <span className="text-[11px] font-black uppercase tracking-widest text-[#6BCB77]">VIP Gourmet Diner</span>
          </div>
          <h2 className="text-xl md:text-2xl font-black text-[#1A1A1A] dark:text-white">
            {name || 'Aarav Sharma'}
          </h2>
          <p className="text-xs md:text-sm text-[#8A817C] dark:text-[#94A3B8] font-semibold mt-0.5">
            Mumbai, India • 18 Completed Table Reservations
          </p>
          <span className="inline-flex items-center gap-1.5 mt-2.5 text-[11px] font-extrabold text-[#2E7D32] dark:text-[#6BCB77] bg-[#6BCB77]/15 px-3 py-0.5 rounded-full">
            <ShieldCheck className="w-3.5 h-3.5" /> Verified Profile
          </span>
        </div>
      </div>

      {/* Form Settings */}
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
              Used for table confirmations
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
                onChange={(e) => handleNameChange(e.target.value)}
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
                onChange={(e) => handlePhoneChange(e.target.value)}
                placeholder="+91 98200 12345"
                className="w-full px-4 py-3 rounded-2xl border border-[#ECE7E2] dark:border-[#334155] bg-[#F9F7F5] dark:bg-[#0F172A] text-sm font-bold text-[#1A1A1A] dark:text-white outline-none focus:ring-4 focus:ring-[#4D96FF]/15 focus:border-[#4D96FF] transition-all"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-[#4D96FF]" />
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => handleEmailChange(e.target.value)}
              placeholder="e.g. aarav.sharma@example.com"
              className="w-full px-4 py-3 rounded-2xl border border-[#ECE7E2] dark:border-[#334155] bg-[#F9F7F5] dark:bg-[#0F172A] text-sm font-bold text-[#1A1A1A] dark:text-white outline-none focus:ring-4 focus:ring-[#4D96FF]/15 focus:border-[#4D96FF] transition-all"
            />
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
            These will be automatically attached to your restaurant booking notes.
          </p>

          <div className="flex flex-wrap gap-2.5 mt-2">
            {dietaryOptions.map((option) => {
              const isSelected = dietary.includes(option);
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => toggleDietary(option)}
                  className={`px-4 py-2 rounded-2xl text-xs font-extrabold transition-all active:scale-95 flex items-center gap-1.5 border ${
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

        {/* App Appearance */}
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
          className="w-full bg-[#FFD93D] hover:bg-[#F9C80E] text-[#1A1A1A] font-black text-base py-4 rounded-2xl shadow-lg shadow-yellow-200/70 dark:shadow-none active:scale-[0.98] transition-all flex items-center justify-center gap-2"
        >
          {saved ? (
            <>
              <Check className="w-5 h-5" />
              <span>Saved Preferences Successfully!</span>
            </>
          ) : (
            <>
              <Save className="w-5 h-5" />
              <span>Save Preferences</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};
