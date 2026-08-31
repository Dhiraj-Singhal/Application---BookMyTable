import React from 'react';
import { ArrowLeft, User, Calendar, Search, Moon, Sun, Utensils } from 'lucide-react';
import { ActiveTab, ScreenState } from '../types';

interface HeaderProps {
  screen: ScreenState;
  activeTab: ActiveTab;
  onNavigateBack: () => void;
  onSelectTab: (tab: ActiveTab) => void;
  onGoHome: () => void;
  bookingsCount: number;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  screen,
  activeTab,
  onNavigateBack,
  onSelectTab,
  onGoHome,
  bookingsCount,
  isDarkMode,
  onToggleDarkMode,
}) => {
  const showBack = screen.type !== 'city-select' && activeTab === 'search';

  return (
    <header className="sticky top-0 z-50 w-full bg-white dark:bg-[#1E293B] border-b border-[#ECE7E2] dark:border-[#334155] transition-colors duration-200 shadow-xs">
      <div className="max-w-[1120px] mx-auto h-18 px-4 sm:px-6 flex items-center justify-between">
        {/* Left Section */}
        <div className="flex items-center gap-3">
          {showBack && (
            <button
              onClick={onNavigateBack}
              aria-label="Go back"
              className="w-10 h-10 rounded-2xl flex items-center justify-center text-[#FF6B6B] hover:bg-[#FF6B6B]/10 dark:hover:bg-[#FF6B6B]/20 transition-all active:scale-95 border border-[#ECE7E2] dark:border-[#334155]"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          
          <button
            onClick={onGoHome}
            className="flex items-center gap-2.5 text-left group"
          >
            <div className="w-10 h-10 bg-[#FF6B6B] rounded-2xl flex items-center justify-center shadow-md shadow-red-200/60 dark:shadow-none group-hover:scale-105 transition-transform">
              <Utensils className="w-5 h-5 text-white stroke-[2.5]" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xl md:text-2xl text-[#1A1A1A] dark:text-white tracking-tight leading-none group-hover:text-[#FF6B6B] transition-colors">
                BookMyTable
              </span>
              <span className="text-[11px] font-bold text-[#8A817C] dark:text-[#94A3B8] tracking-wider uppercase">
                Instant Dining
              </span>
            </div>
          </button>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-3 bg-[#F9F7F5] dark:bg-[#0F172A] p-1.5 rounded-2xl border border-[#ECE7E2] dark:border-[#334155]">
          <button
            onClick={() => onSelectTab('search')}
            className={`font-bold text-sm px-4 py-2 rounded-xl transition-all flex items-center gap-2 ${
              activeTab === 'search'
                ? 'bg-[#4D96FF] text-white shadow-md shadow-blue-200/50 dark:shadow-none'
                : 'text-[#8A817C] dark:text-[#94A3B8] hover:text-[#1A1A1A] dark:hover:text-white'
            }`}
          >
            <Search className="w-4 h-4" />
            <span>Search</span>
          </button>

          <button
            onClick={() => onSelectTab('bookings')}
            className={`font-bold text-sm px-4 py-2 rounded-xl transition-all flex items-center gap-2 relative ${
              activeTab === 'bookings'
                ? 'bg-[#4D96FF] text-white shadow-md shadow-blue-200/50 dark:shadow-none'
                : 'text-[#8A817C] dark:text-[#94A3B8] hover:text-[#1A1A1A] dark:hover:text-white'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>My Bookings</span>
            {bookingsCount > 0 && (
              <span className="px-2 py-0.5 bg-[#FF6B6B] text-white text-xs font-black rounded-full shadow-xs">
                {bookingsCount}
              </span>
            )}
          </button>
        </nav>

        {/* Right Section / User Avatar & Theme Toggle */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleDarkMode}
            title={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-10 h-10 rounded-2xl bg-white dark:bg-[#0F172A] border border-[#ECE7E2] dark:border-[#334155] flex items-center justify-center text-[#1A1A1A] dark:text-[#FFD93D] hover:bg-[#F9F7F5] dark:hover:bg-[#1E293B] hover:border-[#FF6B6B] dark:hover:border-[#FFD93D] active:scale-95 transition-all shadow-xs cursor-pointer"
            aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDarkMode ? (
              <Sun className="w-5 h-5 text-[#FFD93D] transition-transform duration-200 hover:rotate-45" />
            ) : (
              <Moon className="w-5 h-5 text-[#1A1A1A] transition-transform duration-200 hover:-rotate-12" />
            )}
          </button>

          <button
            onClick={() => onSelectTab('profile')}
            aria-label="User profile"
            className={`w-11 h-11 rounded-2xl overflow-hidden border-2 transition-all p-0.5 cursor-pointer ${
              activeTab === 'profile'
                ? 'border-[#FF6B6B] ring-2 ring-[#FF6B6B]/30 shadow-md shadow-red-200/50'
                : 'border-[#ECE7E2] dark:border-[#334155] hover:border-[#4D96FF]'
            }`}
          >
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAw-GbW0o1NM14SRttoL5T2llIFp3qUlnIang4DYa4BC1G2koT8Q1WjdpKCDI1dpbyICckXReqbvR_pw33EZDctzqKASZ_keCyu3kS_MfpIYg_reT09acX9hcUkJh3ZbD2gqd_PttljBF5PdKHE12LLX4suziZvw8_oKviBaEi0SM0mFDJcakug4yiG1EIAJnjYQ1qaBxVrmWGSKHWaFtzfjOySO47lDH6jpuELFWg20l_7c-qmDYI"
              alt="User Profile"
              className="w-full h-full object-cover rounded-xl"
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
            <div className="w-full h-full bg-[#ECE7E2] dark:bg-[#334155] flex items-center justify-center text-[#8A817C]">
              <User className="w-5 h-5" />
            </div>
          </button>
        </div>
      </div>
    </header>
  );
};
