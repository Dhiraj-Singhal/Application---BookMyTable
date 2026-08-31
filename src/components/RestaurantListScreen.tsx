import React, { useState, useMemo } from 'react';
import {
  Star,
  MapPin,
  Search as SearchIcon,
  SlidersHorizontal,
  Clock,
  Sparkles,
  Utensils,
  ChevronRight,
  Eye,
  Info,
} from 'lucide-react';
import { RESTAURANTS, CITIES } from '../data/restaurants';
import { Restaurant } from '../types';

interface RestaurantListScreenProps {
  cityId: string;
  onSelectRestaurant: (restaurant: Restaurant, selectedTime?: string) => void;
  onViewRestaurantDetails?: (restaurant: Restaurant) => void;
  onBackToCities: () => void;
}

type FilterCategory = 'all' | 'top-rated' | 'available-now' | 'fine-dining' | 'casual';

export const RestaurantListScreen: React.FC<RestaurantListScreenProps> = ({
  cityId,
  onSelectRestaurant,
  onViewRestaurantDetails,
  onBackToCities,
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState<string>('all');

  const currentCity = useMemo(() => {
    return (
      CITIES.find((c) => c.id === cityId) || {
        name: 'Mumbai',
        id: 'mumbai',
        country: 'Maharashtra, India',
        restaurantCount: 6,
      }
    );
  }, [cityId]);

  const cityRestaurants = useMemo(() => {
    const list = RESTAURANTS.filter((r) => r.cityId === cityId);
    if (list.length === 0) {
      return RESTAURANTS;
    }
    return list;
  }, [cityId]);

  // Extract unique cuisines
  const availableCuisines = useMemo(() => {
    const set = new Set<string>();
    cityRestaurants.forEach((r) => set.add(r.cuisine));
    return Array.from(set);
  }, [cityRestaurants]);

  // Filtered restaurants
  const filteredRestaurants = useMemo(() => {
    return cityRestaurants.filter((restaurant) => {
      // Search filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = restaurant.name.toLowerCase().includes(query);
        const matchesCuisine = restaurant.cuisine.toLowerCase().includes(query);
        const matchesAddress = restaurant.address.toLowerCase().includes(query);
        if (!matchesName && !matchesCuisine && !matchesAddress) return false;
      }

      // Cuisine filter
      if (selectedCuisine !== 'all' && restaurant.cuisine !== selectedCuisine) {
        return false;
      }

      // Category filter
      if (activeFilter === 'top-rated' && restaurant.rating < 4.7) {
        return false;
      }
      if (activeFilter === 'available-now') {
        const hasOpenSlots = restaurant.slots.some((s) => s.available);
        if (!hasOpenSlots) return false;
      }
      if (
        activeFilter === 'fine-dining' &&
        restaurant.priceLevel !== '₹₹₹' &&
        restaurant.priceLevel !== '₹₹₹₹'
      ) {
        return false;
      }

      return true;
    });
  }, [cityRestaurants, searchQuery, selectedCuisine, activeFilter]);

  return (
    <div className="w-full max-w-[1120px] mx-auto px-4 sm:px-6 py-6 md:py-8 flex flex-col gap-6">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <button
              onClick={onBackToCities}
              className="text-xs font-black uppercase tracking-widest text-[#4D96FF] hover:underline cursor-pointer flex items-center gap-1"
            >
              <span>Cities</span>
              <ChevronRight className="w-3 h-3" />
            </button>
            <span className="text-xs font-black uppercase tracking-widest text-[#FF6B6B]">
              {currentCity.name}
            </span>
          </div>
          <h2 className="text-2xl md:text-4xl font-black text-[#1A1A1A] dark:text-white tracking-tight">
            Gourmet Venues in {currentCity.name}
          </h2>
          <p className="text-xs sm:text-sm text-[#8A817C] dark:text-[#94A3B8] mt-1 font-semibold">
            Showing {filteredRestaurants.length} verified culinary destinations with live hostess desk reservation
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <SearchIcon className="w-4 h-4 text-[#8A817C] dark:text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Search ${currentCity.name} restaurants, cuisines...`}
            className="w-full pl-10 pr-4 py-2.5 bg-white dark:bg-[#1E293B] border border-[#ECE7E2] dark:border-[#334155] rounded-2xl text-xs font-bold text-[#1A1A1A] dark:text-white placeholder-[#8A817C] focus:outline-none focus:border-[#FF6B6B] focus:ring-4 focus:ring-[#FF6B6B]/15 transition-all shadow-xs"
          />
        </div>
      </div>

      {/* Category Pills & Cuisine Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1 border-t border-[#ECE7E2] dark:border-[#334155]">
        {/* Quick Filter Categories */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all border shrink-0 cursor-pointer ${
              activeFilter === 'all'
                ? 'bg-[#1A1A1A] dark:bg-white text-white dark:text-[#1A1A1A] border-[#1A1A1A] dark:border-white shadow-xs'
                : 'border-[#ECE7E2] dark:border-[#334155] bg-white dark:bg-[#1E293B] text-[#8A817C] dark:text-[#94A3B8] hover:border-[#4D96FF]'
            }`}
          >
            All Venues
          </button>
          <button
            onClick={() => setActiveFilter('top-rated')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all border shrink-0 cursor-pointer ${
              activeFilter === 'top-rated'
                ? 'bg-[#FFD93D] text-[#1A1A1A] border-[#FFD93D] shadow-xs'
                : 'border-[#ECE7E2] dark:border-[#334155] bg-white dark:bg-[#1E293B] text-[#8A817C] dark:text-[#94A3B8] hover:border-[#FFD93D]'
            }`}
          >
            ⭐ Top Rated (4.7+)
          </button>
          <button
            onClick={() => setActiveFilter('available-now')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all border shrink-0 cursor-pointer ${
              activeFilter === 'available-now'
                ? 'bg-[#6BCB77] text-white border-[#6BCB77] shadow-xs'
                : 'border-[#ECE7E2] dark:border-[#334155] bg-white dark:bg-[#1E293B] text-[#8A817C] dark:text-[#94A3B8] hover:border-[#6BCB77]'
            }`}
          >
            🟢 Open Slots Today
          </button>
          <button
            onClick={() => setActiveFilter('fine-dining')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all border shrink-0 cursor-pointer ${
              activeFilter === 'fine-dining'
                ? 'bg-[#FF6B6B] text-white border-[#FF6B6B] shadow-xs'
                : 'border-[#ECE7E2] dark:border-[#334155] bg-white dark:bg-[#1E293B] text-[#8A817C] dark:text-[#94A3B8] hover:border-[#FF6B6B]'
            }`}
          >
            ✨ Luxury & Fine Dining
          </button>
        </div>

        {/* Cuisine Dropdown */}
        {availableCuisines.length > 1 && (
          <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
            <span className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8] uppercase">
              Cuisine:
            </span>
            <select
              value={selectedCuisine}
              onChange={(e) => setSelectedCuisine(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-white dark:bg-[#1E293B] border border-[#ECE7E2] dark:border-[#334155] text-xs font-bold text-[#1A1A1A] dark:text-white outline-none cursor-pointer"
            >
              <option value="all">All Cuisines ({availableCuisines.length})</option>
              {availableCuisines.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Restaurant Grid */}
      {filteredRestaurants.length === 0 ? (
        <div className="w-full py-16 bg-white dark:bg-[#1E293B] rounded-[32px] border border-[#ECE7E2] dark:border-[#334155] text-center flex flex-col items-center justify-center p-8">
          <Utensils className="w-12 h-12 text-[#8A817C] mb-3 opacity-40" />
          <h3 className="text-lg font-black text-[#1A1A1A] dark:text-white">
            No restaurants matched your filters
          </h3>
          <p className="text-xs text-[#8A817C] dark:text-[#94A3B8] mt-1 mb-4">
            Try resetting your search query or selecting "All Venues".
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCuisine('all');
              setActiveFilter('all');
            }}
            className="px-5 py-2.5 rounded-2xl bg-[#FF6B6B] text-white text-xs font-black"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRestaurants.map((restaurant) => (
            <article
              key={restaurant.id}
              className="group bg-white dark:bg-[#1E293B] rounded-[28px] overflow-hidden border border-[#ECE7E2] dark:border-[#334155] hover:border-[#4D96FF]/60 hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-none transition-all duration-300 flex flex-col"
            >
              {/* Photo Area */}
              <div
                className="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-100 dark:bg-slate-800 cursor-pointer"
                onClick={() =>
                  onViewRestaurantDetails
                    ? onViewRestaurantDetails(restaurant)
                    : onSelectRestaurant(restaurant)
                }
              >
                <img
                  src={restaurant.imageUrl}
                  alt={restaurant.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />

                {/* Rating Badge */}
                <div className="absolute top-3 right-3 bg-[#FFD93D] text-[#1A1A1A] px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md shadow-yellow-500/20 font-black text-xs">
                  <Star className="w-3.5 h-3.5 fill-[#1A1A1A] text-[#1A1A1A]" />
                  <span>{restaurant.rating.toFixed(1)}</span>
                  <span className="text-[10px] opacity-75 font-semibold">
                    ({restaurant.reviewsCount})
                  </span>
                </div>

                {/* Price Tag */}
                <div className="absolute top-3 left-3 bg-black/65 backdrop-blur-xs text-white text-[11px] font-black px-2.5 py-1 rounded-xl">
                  {restaurant.priceLevel}
                </div>

                {/* City Tag */}
                <div className="absolute bottom-3 left-3 bg-[#1A1A1A]/80 backdrop-blur-xs text-white text-[11px] font-bold px-2.5 py-1 rounded-xl flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#FF6B6B]" />
                  {restaurant.cityName}
                </div>
              </div>

              {/* Card Details */}
              <div className="p-5 flex flex-col gap-2.5 flex-grow">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3
                      onClick={() =>
                        onViewRestaurantDetails
                          ? onViewRestaurantDetails(restaurant)
                          : onSelectRestaurant(restaurant)
                      }
                      className="text-lg font-black text-[#1A1A1A] dark:text-white group-hover:text-[#FF6B6B] transition-colors leading-snug cursor-pointer truncate"
                    >
                      {restaurant.name}
                    </h3>

                    {onViewRestaurantDetails && (
                      <button
                        onClick={() => onViewRestaurantDetails(restaurant)}
                        className="text-[11px] font-bold text-[#4D96FF] hover:underline flex items-center gap-0.5 shrink-0 cursor-pointer"
                        title="View reviews & details"
                      >
                        <Info className="w-3.5 h-3.5" />
                        <span>Details</span>
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs font-bold text-[#4D96FF] bg-[#4D96FF]/10 px-2 py-0.5 rounded-lg truncate">
                      {restaurant.cuisine}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-[#8A817C] dark:text-[#94A3B8] font-medium line-clamp-2">
                  {restaurant.description}
                </p>

                {/* Features Preview */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {restaurant.features.slice(0, 2).map((f) => (
                    <span
                      key={f}
                      className="text-[10px] font-bold text-[#1A1A1A] dark:text-slate-300 bg-[#F9F7F5] dark:bg-[#0F172A] border border-[#ECE7E2] dark:border-[#334155] px-2 py-0.5 rounded-md truncate"
                    >
                      • {f}
                    </span>
                  ))}
                </div>

                {/* Available Times Chips (Direct 1-Click Booking) */}
                <div className="mt-auto pt-3 border-t border-[#ECE7E2] dark:border-[#334155]">
                  <div className="text-[11px] font-extrabold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider mb-2 flex items-center justify-between">
                    <span>Reserve Time Slot</span>
                    <span className="text-[#6BCB77] font-black flex items-center gap-1">
                      <Clock className="w-3 h-3" /> Instant Sync
                    </span>
                  </div>
                  <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
                    {restaurant.slots.slice(0, 5).map((slot) => {
                      if (slot.available) {
                        return (
                          <button
                            key={slot.time}
                            onClick={() => onSelectRestaurant(restaurant, slot.time)}
                            className="px-3 py-1.5 rounded-xl bg-[#FF6B6B] hover:bg-[#ff5252] text-white text-xs font-extrabold whitespace-nowrap transition-all active:scale-95 shadow-xs cursor-pointer"
                            title={`Book table for ${slot.time}`}
                          >
                            {slot.time}
                          </button>
                        );
                      } else {
                        return (
                          <button
                            key={slot.time}
                            disabled
                            className="px-2.5 py-1.5 rounded-xl border border-[#ECE7E2] dark:border-[#334155] text-[#8A817C] dark:text-[#94A3B8] text-xs font-medium whitespace-nowrap bg-[#F9F7F5] dark:bg-[#0F172A] opacity-40 cursor-not-allowed"
                            title="Time slot fully booked"
                          >
                            {slot.time}
                          </button>
                        );
                      }
                    })}
                    <button
                      onClick={() => onSelectRestaurant(restaurant)}
                      className="px-2.5 py-1.5 rounded-xl bg-[#4D96FF]/10 text-[#4D96FF] text-xs font-black whitespace-nowrap hover:bg-[#4D96FF] hover:text-white transition-all cursor-pointer"
                    >
                      + 24h
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
