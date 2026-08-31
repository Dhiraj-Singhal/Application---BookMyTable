import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Building2, Utensils, Wine, Coffee, Sparkles, MapPin } from 'lucide-react';
import { CITIES } from '../data/restaurants';
import { City } from '../types';

interface CitySelectScreenProps {
  onSelectCity: (cityId: string) => void;
}

export const CitySelectScreen: React.FC<CitySelectScreenProps> = ({ onSelectCity }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCityPick = (city: City) => {
    setSelectedCity(city);
    setIsOpen(false);
    setIsLoading(true);

    // Smooth responsive transition to restaurant list
    setTimeout(() => {
      onSelectCity(city.id);
      setIsLoading(false);
    }, 280);
  };

  return (
    <div className="relative min-h-[calc(100vh-140px)] flex flex-col items-center justify-center px-5 py-12 md:py-20 overflow-hidden bg-[#F9F7F5] dark:bg-[#0F172A] transition-colors">
      {/* Background Vibrant Glow Accents */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#4D96FF]/10 dark:bg-[#4D96FF]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#FF6B6B]/10 dark:bg-[#FF6B6B]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#FFD93D]/10 dark:bg-[#FFD93D]/5 rounded-full blur-3xl pointer-events-none" />

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-xl mx-auto flex flex-col items-center text-center">
        {/* Playful Category Pill */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white dark:bg-[#1E293B] border border-[#ECE7E2] dark:border-[#334155] shadow-xs mb-6">
          <span className="w-2.5 h-2.5 bg-[#6BCB77] rounded-full animate-pulse"></span>
          <span className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A] dark:text-white">
            Instant Table Reservations
          </span>
        </div>

        <h2 className="text-3xl md:text-5xl font-black text-[#1A1A1A] dark:text-white mb-3 tracking-tight">
          I want my table in
        </h2>
        <p className="text-sm md:text-base text-[#8A817C] dark:text-[#94A3B8] font-medium mb-8 max-w-md">
          Discover top culinary destinations with instant seat confirmation.
        </p>

        {/* Custom Dropdown */}
        <div className="relative w-full max-w-md" ref={dropdownRef}>
          <button
            type="button"
            aria-expanded={isOpen}
            aria-haspopup="listbox"
            onClick={() => setIsOpen(!isOpen)}
            disabled={isLoading}
            className={`w-full flex items-center justify-between bg-white dark:bg-[#1E293B] border border-[#ECE7E2] dark:border-[#334155] rounded-[24px] px-6 py-4.5 min-h-[68px] shadow-lg shadow-slate-200/50 dark:shadow-none hover:border-[#4D96FF] focus:outline-none focus:ring-4 focus:ring-[#4D96FF]/20 transition-all group ${
              isLoading ? 'opacity-60 scale-95' : 'hover:scale-[1.01]'
            }`}
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-2xl bg-[#4D96FF]/10 dark:bg-[#4D96FF]/20 flex items-center justify-center text-[#4D96FF]">
                <MapPin className="w-5 h-5" />
              </div>
              <span
                className={`text-lg md:text-xl font-bold transition-colors ${
                  selectedCity
                    ? 'text-[#FF6B6B]'
                    : 'text-[#1A1A1A] dark:text-white'
                }`}
              >
                {selectedCity ? selectedCity.name : 'Select a destination city'}
              </span>
            </div>

            <ChevronDown
              className={`w-5 h-5 text-[#8A817C] dark:text-[#94A3B8] group-hover:text-[#4D96FF] transition-transform duration-200 ${
                isOpen ? 'rotate-180 text-[#4D96FF]' : ''
              }`}
            />
          </button>

          {/* Dropdown Menu */}
          {isOpen && (
            <ul
              role="listbox"
              className="absolute z-50 w-full mt-3 bg-white dark:bg-[#1E293B] border border-[#ECE7E2] dark:border-[#334155] rounded-[24px] shadow-2xl max-h-72 overflow-y-auto divide-y divide-[#ECE7E2] dark:divide-[#334155] animate-in fade-in slide-in-from-top-2 duration-150 text-left p-2"
            >
              {CITIES.map((city) => (
                <li
                  key={city.id}
                  role="option"
                  aria-selected={selectedCity?.id === city.id}
                  onClick={() => handleCityPick(city)}
                  className="px-5 py-3.5 rounded-2xl cursor-pointer hover:bg-[#F9F7F5] dark:hover:bg-[#0F172A] transition-colors flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-8 h-8 rounded-xl bg-[#F9F7F5] dark:bg-[#0F172A] border border-[#ECE7E2] dark:border-[#334155] flex items-center justify-center text-[#8A817C] group-hover:text-[#FF6B6B] group-hover:border-[#FF6B6B]/30 transition-colors">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-bold text-base text-[#1A1A1A] dark:text-white group-hover:text-[#FF6B6B] transition-colors">
                        {city.name}
                      </div>
                      <div className="text-xs text-[#8A817C] dark:text-[#94A3B8] font-medium">
                        {city.country}
                      </div>
                    </div>
                  </div>

                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#6BCB77]/15 text-[#2E7D32] dark:text-[#6BCB77] group-hover:bg-[#6BCB77] group-hover:text-white transition-colors">
                    {city.restaurantCount} spots
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Quick City Pills for Easy One-Tap Discovery */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 max-w-lg">
          <span className="text-xs font-extrabold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider mr-1">
            Top Picks:
          </span>
          {CITIES.map((city, idx) => {
            const pillColors = [
              'hover:bg-[#FF6B6B] hover:border-[#FF6B6B] hover:text-white',
              'hover:bg-[#4D96FF] hover:border-[#4D96FF] hover:text-white',
              'hover:bg-[#6BCB77] hover:border-[#6BCB77] hover:text-white',
              'hover:bg-[#FFD93D] hover:border-[#FFD93D] hover:text-[#1A1A1A]',
            ];
            return (
              <button
                key={city.id}
                onClick={() => handleCityPick(city)}
                className={`px-4 py-2 rounded-2xl text-sm font-bold border border-[#ECE7E2] dark:border-[#334155] bg-white dark:bg-[#1E293B] text-[#1A1A1A] dark:text-white ${pillColors[idx % pillColors.length]} transition-all active:scale-95 shadow-sm`}
              >
                {city.name}
              </button>
            );
          })}
        </div>

        {/* Vibrant Contextual Feature Cards */}
        <div className="mt-14 grid grid-cols-3 gap-3.5 w-full max-w-lg">
          <div className="bg-white dark:bg-[#1E293B] border border-[#ECE7E2] dark:border-[#334155] rounded-[24px] p-4 flex flex-col items-center text-center shadow-xs hover:border-[#FF6B6B]/40 transition-colors">
            <div className="w-10 h-10 rounded-2xl bg-[#FF6B6B]/15 flex items-center justify-center text-[#FF6B6B] mb-2">
              <Utensils className="w-5 h-5" />
            </div>
            <span className="text-xs font-extrabold text-[#1A1A1A] dark:text-white">Fine Dining</span>
            <span className="text-[11px] text-[#8A817C] dark:text-[#94A3B8]">Michelin Starred</span>
          </div>

          <div className="bg-white dark:bg-[#1E293B] border border-[#ECE7E2] dark:border-[#334155] rounded-[24px] p-4 flex flex-col items-center text-center shadow-xs hover:border-[#4D96FF]/40 transition-colors">
            <div className="w-10 h-10 rounded-2xl bg-[#4D96FF]/15 flex items-center justify-center text-[#4D96FF] mb-2">
              <Wine className="w-5 h-5" />
            </div>
            <span className="text-xs font-extrabold text-[#1A1A1A] dark:text-white">Cocktails & Wine</span>
            <span className="text-[11px] text-[#8A817C] dark:text-[#94A3B8]">Sommelier curated</span>
          </div>

          <div className="bg-white dark:bg-[#1E293B] border border-[#ECE7E2] dark:border-[#334155] rounded-[24px] p-4 flex flex-col items-center text-center shadow-xs hover:border-[#6BCB77]/40 transition-colors">
            <div className="w-10 h-10 rounded-2xl bg-[#6BCB77]/15 flex items-center justify-center text-[#6BCB77] mb-2">
              <Coffee className="w-5 h-5" />
            </div>
            <span className="text-xs font-extrabold text-[#1A1A1A] dark:text-white">Casual Bistro</span>
            <span className="text-[11px] text-[#8A817C] dark:text-[#94A3B8]">Cozy spots</span>
          </div>
        </div>

        {/* Value Props Bar */}
        <div className="mt-10 pt-6 border-t border-[#ECE7E2] dark:border-[#334155] w-full max-w-sm flex items-center justify-around text-xs font-bold text-[#8A817C] dark:text-[#94A3B8]">
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#FFD93D]" /> Instant Confirmation
          </span>
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#6BCB77]" /> Zero Booking Fee
          </span>
        </div>
      </div>
    </div>
  );
};
