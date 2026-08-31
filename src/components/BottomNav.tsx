import React from 'react';
import { Search, Calendar, User } from 'lucide-react';
import { ActiveTab } from '../types';

interface BottomNavProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  bookingsCount: number;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onSelectTab,
  bookingsCount,
}) => {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 w-full h-[72px] bg-white/95 dark:bg-[#1E293B]/95 backdrop-blur-md border-t border-[#ECE7E2] dark:border-[#334155] z-50 flex items-center justify-around px-4 shadow-xl transition-colors duration-200">
      {/* Search Tab */}
      <button
        onClick={() => onSelectTab('search')}
        className={`flex flex-col items-center justify-center w-20 py-1 transition-all active:scale-90 ${
          activeTab === 'search'
            ? 'text-[#FF6B6B] font-black'
            : 'text-[#8A817C] dark:text-[#94A3B8] hover:text-[#FF6B6B]'
        }`}
      >
        <Search className={`w-5 h-5 mb-1 ${activeTab === 'search' ? 'stroke-[2.5]' : 'stroke-2'}`} />
        <span className="text-[11px] leading-tight tracking-wider uppercase font-extrabold">
          Explore
        </span>
      </button>

      {/* My Bookings Tab */}
      <button
        onClick={() => onSelectTab('bookings')}
        className={`flex flex-col items-center justify-center w-20 py-1 relative transition-all active:scale-90 ${
          activeTab === 'bookings'
            ? 'text-[#4D96FF] font-black'
            : 'text-[#8A817C] dark:text-[#94A3B8] hover:text-[#4D96FF]'
        }`}
      >
        <div className="relative">
          <Calendar className={`w-5 h-5 mb-1 ${activeTab === 'bookings' ? 'stroke-[2.5]' : 'stroke-2'}`} />
          {bookingsCount > 0 && (
            <span className="absolute -top-1 -right-2.5 min-w-4 h-4 px-1 bg-[#FF6B6B] text-white text-[10px] font-black rounded-full flex items-center justify-center shadow-xs">
              {bookingsCount}
            </span>
          )}
        </div>
        <span className="text-[11px] leading-tight tracking-wider uppercase font-extrabold">
          Bookings
        </span>
      </button>

      {/* Profile Tab */}
      <button
        onClick={() => onSelectTab('profile')}
        className={`flex flex-col items-center justify-center w-20 py-1 transition-all active:scale-90 ${
          activeTab === 'profile'
            ? 'text-[#6BCB77] font-black'
            : 'text-[#8A817C] dark:text-[#94A3B8] hover:text-[#6BCB77]'
        }`}
      >
        <User className={`w-5 h-5 mb-1 ${activeTab === 'profile' ? 'stroke-[2.5]' : 'stroke-2'}`} />
        <span className="text-[11px] leading-tight tracking-wider uppercase font-extrabold">
          Profile
        </span>
      </button>
    </nav>
  );
};
