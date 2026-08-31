import React from 'react';
import { ArrowLeft, User, Calendar, Search, Moon, Sun, Utensils, LogIn, LogOut, Sparkles } from 'lucide-react';
import { ActiveTab, ScreenState, UserAccount } from '../types';

interface HeaderProps {
  screen: ScreenState;
  activeTab: ActiveTab;
  currentUser: UserAccount | null;
  onNavigateBack: () => void;
  onSelectTab: (tab: ActiveTab) => void;
  onGoHome: () => void;
  onOpenAuth: (mode?: 'login' | 'signup') => void;
  onLogout: () => void;
  bookingsCount: number;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  screen,
  activeTab,
  currentUser,
  onNavigateBack,
  onSelectTab,
  onGoHome,
  onOpenAuth,
  onLogout,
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
              className="w-10 h-10 rounded-2xl flex items-center justify-center text-[#FF6B6B] hover:bg-[#FF6B6B]/10 dark:hover:bg-[#FF6B6B]/20 transition-all active:scale-95 border border-[#ECE7E2] dark:border-[#334155] cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}

          <button
            onClick={onGoHome}
            className="flex items-center gap-2.5 text-left group cursor-pointer"
          >
            <div className="w-10 h-10 bg-[#FF6B6B] rounded-2xl flex items-center justify-center shadow-md shadow-red-200/60 dark:shadow-none group-hover:scale-105 transition-transform">
              <Utensils className="w-5 h-5 text-white stroke-[2.5]" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xl md:text-2xl text-[#1A1A1A] dark:text-white tracking-tight leading-none group-hover:text-[#FF6B6B] transition-colors">
                BookMyTable
              </span>
              <span className="text-[10px] font-bold text-[#8A817C] dark:text-[#94A3B8] tracking-wider uppercase">
                Gourmet Dining Pass
              </span>
            </div>
          </button>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-2 bg-[#F9F7F5] dark:bg-[#0F172A] p-1.5 rounded-2xl border border-[#ECE7E2] dark:border-[#334155]">
          <button
            onClick={() => onSelectTab('search')}
            className={`font-bold text-xs uppercase tracking-wider px-4 py-2 rounded-xl transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'search'
                ? 'bg-[#4D96FF] text-white shadow-md shadow-blue-200/50 dark:shadow-none'
                : 'text-[#8A817C] dark:text-[#94A3B8] hover:text-[#1A1A1A] dark:hover:text-white'
            }`}
          >
            <Search className="w-4 h-4" />
            <span>Discover</span>
          </button>

          <button
            onClick={() => onSelectTab('bookings')}
            className={`font-bold text-xs uppercase tracking-wider px-4 py-2 rounded-xl transition-all flex items-center gap-2 relative cursor-pointer ${
              activeTab === 'bookings'
                ? 'bg-[#4D96FF] text-white shadow-md shadow-blue-200/50 dark:shadow-none'
                : 'text-[#8A817C] dark:text-[#94A3B8] hover:text-[#1A1A1A] dark:hover:text-white'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>My Bookings</span>
            {bookingsCount > 0 && (
              <span className="px-1.5 py-0.2 bg-[#FF6B6B] text-white text-[10px] font-black rounded-full shadow-xs">
                {bookingsCount}
              </span>
            )}
          </button>
        </nav>

        {/* Right Section / Theme Toggle & Auth / Profile */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Dark mode toggle */}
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

          {/* User Auth or Profile Button */}
          {currentUser ? (
            <div className="flex items-center gap-2">
              <button
                onClick={() => onSelectTab('profile')}
                aria-label="User profile"
                className={`flex items-center gap-2 px-2.5 py-1.5 rounded-2xl border transition-all cursor-pointer ${
                  activeTab === 'profile'
                    ? 'border-[#FF6B6B] bg-[#FF6B6B]/10 ring-2 ring-[#FF6B6B]/30'
                    : 'border-[#ECE7E2] dark:border-[#334155] bg-white dark:bg-[#0F172A] hover:border-[#4D96FF]'
                }`}
              >
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-7 h-7 rounded-xl object-cover border border-[#ECE7E2] dark:border-[#334155]"
                />
                <span className="text-xs font-black text-[#1A1A1A] dark:text-white hidden sm:inline max-w-[100px] truncate">
                  {currentUser.name.split(' ')[0]}
                </span>
              </button>

              <button
                onClick={onLogout}
                title="Sign out"
                className="w-9 h-9 rounded-2xl bg-[#F9F7F5] dark:bg-[#0F172A] border border-[#ECE7E2] dark:border-[#334155] flex items-center justify-center text-[#8A817C] hover:text-[#FF6B6B] hover:border-[#FF6B6B] transition-all cursor-pointer"
                aria-label="Log out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => onOpenAuth('login')}
                className="px-3.5 py-2 rounded-2xl border border-[#ECE7E2] dark:border-[#334155] bg-white dark:bg-[#0F172A] text-xs font-extrabold text-[#1A1A1A] dark:text-white hover:border-[#4D96FF] transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
              >
                <LogIn className="w-3.5 h-3.5 text-[#4D96FF]" />
                <span>Sign In</span>
              </button>
              <button
                onClick={() => onOpenAuth('signup')}
                className="hidden sm:flex px-3.5 py-2 rounded-2xl bg-[#FF6B6B] hover:bg-[#ff5252] text-xs font-black text-white shadow-md shadow-red-200/50 dark:shadow-none transition-all items-center gap-1 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Sign Up</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
