import React, { useState, useMemo } from 'react';
import { Star, MapPin, Search as SearchIcon, SlidersHorizontal, Clock } from 'lucide-react';
import { RESTAURANTS, CITIES } from '../data/restaurants';
import { Restaurant } from '../types';

interface RestaurantListScreenProps {
  cityId: string;
  onSelectRestaurant: (restaurant: Restaurant, selectedTime?: string) => void;
  onBackToCities: () => void;
}

type FilterCategory = 'all' | 'top-rated' | 'available-now' | 'fine-dining' | 'casual';

export const RestaurantListScreen: React.FC<RestaurantListScreenProps> = ({
  cityId,
  onSelectRestaurant,
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState<string>('all');

  const currentCity = useMemo(() => {
    return CITIES.find((c) => c.id === cityId) || { name: 'Mumbai', id: 'mumbai', country: 'Maharashtra, India', restaurantCount: 6 };
  }, [cityId]);

  const cityRestaurants = useMemo(() => {
    const list = RESTAURANTS.filter((r) => r.cityId === cityId);
    if (list.length === 0) {
      // Fallback to all restaurants if a custom city is selected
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
      if (activeFilter === 'fine-dining' && (restaurant.priceLevel !== '₹₹₹' && restaurant.priceLevel !== '₹₹₹₹')) {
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
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF6B6B] animate-pulse"></span>
            <span className="text-xs font-black uppercase tracking-widest text-[#FF6B6B]">
              Explore Restaurants
            </span>
          </div>
          <h2 className="text-2xl md:text-4xl font-extrabold text-[#1A1A1A] dark:text-white tracking-tight">
            Dining in {currentCity.name}
          </h2>
          <p className="text-sm text-[#8A817C] dark:text-[#94A3B8] mt-1 font-semibold">
            Found <span className="text-[#4D96FF] font-bold">{filteredRestaurants.length}</span> top-rated table destinations
          </p>
        </div>

        {/* Quick Search bar */}
        <div className="relative w-full md:w-80">
          <SearchIcon className="w-4 h-4 text-[#8A817C] dark:text-[#94A3B8] absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search restaurant or cuisine..."
            className="w-full pl-11 pr-4 py-2.5 text-sm bg-white dark:bg-[#1E293B] border border-[#ECE7E2] dark:border-[#334155] rounded-2xl text-[#1A1A1A] dark:text-white placeholder-[#8A817C] focus:outline-none focus:border-[#4D96FF] focus:ring-4 focus:ring-[#4D96FF]/15 transition-all shadow-xs"
          />
        </div>
      </div>

      {/* Filter Chips Scrollbar */}
      <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1">
        <button
          onClick={() => {
            setActiveFilter('all');
            setSelectedCuisine('all');
          }}
          className={`px-4 py-2 rounded-2xl border text-xs font-bold uppercase tracking-wider whitespace-nowrap active:scale-95 transition-all ${
            activeFilter === 'all' && selectedCuisine === 'all'
              ? 'bg-[#1A1A1A] dark:bg-white text-white dark:text-[#1A1A1A] border-[#1A1A1A] dark:border-white shadow-md shadow-slate-300/40 dark:shadow-none'
              : 'border-[#ECE7E2] dark:border-[#334155] bg-white dark:bg-[#1E293B] text-[#1A1A1A] dark:text-white hover:border-[#4D96FF]'
          }`}
        >
          All Cuisines
        </button>

        <button
          onClick={() => setActiveFilter(activeFilter === 'top-rated' ? 'all' : 'top-rated')}
          className={`px-4 py-2 rounded-2xl border text-xs font-bold uppercase tracking-wider whitespace-nowrap active:scale-95 transition-all flex items-center gap-1.5 ${
            activeFilter === 'top-rated'
              ? 'bg-[#FFD93D] text-[#1A1A1A] border-[#FFD93D] shadow-md shadow-yellow-200/50'
              : 'border-[#ECE7E2] dark:border-[#334155] bg-white dark:bg-[#1E293B] text-[#1A1A1A] dark:text-white hover:border-[#FFD93D]'
          }`}
        >
          <Star className="w-3.5 h-3.5 fill-current text-amber-500" />
          Top Rated
        </button>

        <button
          onClick={() => setActiveFilter(activeFilter === 'available-now' ? 'all' : 'available-now')}
          className={`px-4 py-2 rounded-2xl border text-xs font-bold uppercase tracking-wider whitespace-nowrap active:scale-95 transition-all flex items-center gap-1.5 ${
            activeFilter === 'available-now'
              ? 'bg-[#6BCB77] text-white border-[#6BCB77] shadow-md shadow-green-200/50'
              : 'border-[#ECE7E2] dark:border-[#334155] bg-white dark:bg-[#1E293B] text-[#1A1A1A] dark:text-white hover:border-[#6BCB77]'
          }`}
        >
          <Clock className="w-3.5 h-3.5" />
          Available Now
        </button>

        {availableCuisines.map((cuisine) => (
          <button
            key={cuisine}
            onClick={() => {
              setSelectedCuisine(selectedCuisine === cuisine ? 'all' : cuisine);
              setActiveFilter('all');
            }}
            className={`px-4 py-2 rounded-2xl border text-xs font-bold uppercase tracking-wider whitespace-nowrap active:scale-95 transition-all ${
              selectedCuisine === cuisine
                ? 'bg-[#4D96FF] text-white border-[#4D96FF] shadow-md shadow-blue-200/50'
                : 'border-[#ECE7E2] dark:border-[#334155] bg-white dark:bg-[#1E293B] text-[#1A1A1A] dark:text-white hover:border-[#4D96FF]'
            }`}
          >
            {cuisine}
          </button>
        ))}
      </div>

      {/* Restaurant Grid */}
      {filteredRestaurants.length === 0 ? (
        <div className="w-full py-16 bg-white dark:bg-[#1E293B] rounded-[32px] border border-[#ECE7E2] dark:border-[#334155] text-center flex flex-col items-center justify-center p-8 shadow-xs">
          <div className="w-16 h-16 rounded-3xl bg-[#FF6B6B]/15 text-[#FF6B6B] flex items-center justify-center mb-4">
            <SlidersHorizontal className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-[#1A1A1A] dark:text-white mb-1">
            No restaurants match your filters
          </h3>
          <p className="text-sm text-[#8A817C] dark:text-[#94A3B8] mb-6 max-w-sm">
            Try adjusting your search keywords or switching cuisine categories.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setActiveFilter('all');
              setSelectedCuisine('all');
            }}
            className="px-6 py-3 rounded-2xl bg-[#FF6B6B] hover:bg-[#ff5252] text-white text-sm font-bold shadow-lg shadow-red-200/60 dark:shadow-none transition-all active:scale-95"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRestaurants.map((restaurant) => (
            <article
              key={restaurant.id}
              className="flex flex-col bg-white dark:bg-[#1E293B] rounded-[28px] border border-[#ECE7E2] dark:border-[#334155] overflow-hidden hover:shadow-xl hover:border-[#4D96FF]/40 transition-all duration-300 group"
            >
              {/* Card Image */}
              <div
                className="w-full h-50 sm:h-54 relative overflow-hidden cursor-pointer"
                onClick={() => onSelectRestaurant(restaurant)}
              >
                <img
                  src={restaurant.imageUrl}
                  alt={restaurant.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                
                {/* Rating Badge */}
                <div className="absolute top-3 right-3 bg-[#FFD93D] text-[#1A1A1A] px-3 py-1 rounded-full flex items-center gap-1 shadow-md shadow-yellow-500/20">
                  <Star className="w-3.5 h-3.5 fill-[#1A1A1A] text-[#1A1A1A]" />
                  <span className="text-xs font-black">
                    {restaurant.rating.toFixed(1)}
                  </span>
                </div>

                {/* City Tag */}
                <div className="absolute bottom-3 left-3 bg-[#1A1A1A]/80 backdrop-blur-xs text-white text-[11px] font-bold px-2.5 py-1 rounded-xl flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#FF6B6B]" />
                  {restaurant.cityName}
                </div>
              </div>

              {/* Card Details */}
              <div className="p-5 flex flex-col gap-2.5 flex-grow">
                <div
                  className="cursor-pointer"
                  onClick={() => onSelectRestaurant(restaurant)}
                >
                  <h3 className="text-lg md:text-xl font-bold text-[#1A1A1A] dark:text-white group-hover:text-[#FF6B6B] transition-colors leading-snug">
                    {restaurant.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs font-bold text-[#4D96FF] bg-[#4D96FF]/10 px-2 py-0.5 rounded-lg">
                      {restaurant.cuisine}
                    </span>
                    <span className="text-xs font-bold text-[#8A817C] dark:text-[#94A3B8]">
                      {restaurant.priceLevel}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-[#8A817C] dark:text-[#94A3B8] font-medium line-clamp-2">
                  {restaurant.description}
                </p>

                {/* Available Times Chips */}
                <div className="mt-auto pt-3 border-t border-[#ECE7E2] dark:border-[#334155]">
                  <div className="text-[11px] font-extrabold text-[#8A817C] dark:text-[#94A3B8] uppercase tracking-wider mb-2 flex items-center justify-between">
                    <span>Available Tables</span>
                    <span className="text-[#6BCB77] font-black">Instant</span>
                  </div>
                  <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
                    {restaurant.slots.map((slot) => {
                      if (slot.available) {
                        return (
                          <button
                            key={slot.time}
                            onClick={() => onSelectRestaurant(restaurant, slot.time)}
                            className="px-3.5 py-1.5 rounded-xl bg-[#FF6B6B] hover:bg-[#ff5252] text-white text-xs font-extrabold whitespace-nowrap transition-all active:scale-95 shadow-md shadow-red-200/50 dark:shadow-none"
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
                            className="px-3.5 py-1.5 rounded-xl border border-[#ECE7E2] dark:border-[#334155] text-[#8A817C] dark:text-[#94A3B8] text-xs font-medium whitespace-nowrap bg-[#F9F7F5] dark:bg-[#0F172A] opacity-60 cursor-not-allowed"
                            title="Time slot fully booked"
                          >
                            {slot.time}
                          </button>
                        );
                      }
                    })}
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
