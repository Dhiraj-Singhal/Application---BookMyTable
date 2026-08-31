import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { CitySelectScreen } from './components/CitySelectScreen';
import { RestaurantListScreen } from './components/RestaurantListScreen';
import { BookingScreen } from './components/BookingScreen';
import { ConfirmationScreen } from './components/ConfirmationScreen';
import { MyBookingsScreen } from './components/MyBookingsScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { INITIAL_BOOKINGS, RESTAURANTS } from './data/restaurants';
import { ActiveTab, ScreenState, Booking, Restaurant, UserProfile } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('search');
  const [screenState, setScreenState] = useState<ScreenState>({ type: 'city-select' });
  const [currentCityId, setCurrentCityId] = useState<string>('london');
  
  // Bookings state with local storage persistence
  const [bookings, setBookings] = useState<Booking[]>(() => {
    try {
      const saved = localStorage.getItem('bmt_bookings');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // fallback
    }
    return INITIAL_BOOKINGS;
  });

  // User Profile state with local storage persistence
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('bmt_user_profile');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // fallback
    }
    return {
      name: 'Aarav Sharma',
      phone: '+91 98200 12345',
      email: 'aarav.sharma@example.com',
      dietary: ['Pure Vegetarian', 'Window Seating'],
    };
  });

  // Sync user profile to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('bmt_user_profile', JSON.stringify(userProfile));
    } catch {}
  }, [userProfile]);

  // Dark mode state with persistence & system preference detection
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('bmt_theme');
      if (saved) {
        return saved === 'dark';
      }
      if (typeof window !== 'undefined' && window.matchMedia) {
        return window.matchMedia('(prefers-color-scheme: dark)').matches;
      }
    } catch {
      // fallback
    }
    return false;
  });

  // Sync dark mode class and data attribute to document element
  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      root.setAttribute('data-theme', 'dark');
      try {
        localStorage.setItem('bmt_theme', 'dark');
      } catch {}
    } else {
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'light');
      try {
        localStorage.setItem('bmt_theme', 'light');
      } catch {}
    }
  }, [isDarkMode]);

  // Sync bookings
  useEffect(() => {
    try {
      localStorage.setItem('bmt_bookings', JSON.stringify(bookings));
    } catch {}
  }, [bookings]);

  // Navigation handlers
  const handleSelectCity = (cityId: string) => {
    setCurrentCityId(cityId);
    setScreenState({ type: 'restaurant-list', cityId });
  };

  const handleSelectRestaurant = (restaurant: Restaurant, selectedTime?: string) => {
    setScreenState({
      type: 'booking-form',
      restaurant,
      initialTime: selectedTime,
    });
  };

  const handleBookingSuccess = (newBooking: Booking) => {
    setBookings((prev) => [newBooking, ...prev]);
    setScreenState({
      type: 'booking-confirmed',
      booking: newBooking,
    });
  };

  const handleCancelBooking = (bookingId: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: 'cancelled' } : b))
    );
  };

  const handleNavigateBack = () => {
    if (screenState.type === 'booking-confirmed') {
      setScreenState({ type: 'restaurant-list', cityId: currentCityId });
    } else if (screenState.type === 'booking-form') {
      setScreenState({ type: 'restaurant-list', cityId: currentCityId });
    } else if (screenState.type === 'restaurant-list') {
      setScreenState({ type: 'city-select' });
    }
  };

  const handleGoHome = () => {
    setActiveTab('search');
    setScreenState({ type: 'city-select' });
  };

  const handleSelectTab = (tab: ActiveTab) => {
    setActiveTab(tab);
  };

  const handleBookAgain = () => {
    setActiveTab('search');
    setScreenState({ type: 'restaurant-list', cityId: currentCityId });
  };

  const activeBookingsCount = bookings.filter((b) => b.status === 'confirmed').length;

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F7F5] dark:bg-[#0F172A] text-[#1A1A1A] dark:text-[#F8FAFC] transition-colors duration-200">
      {/* Top Header */}
      <Header
        screen={screenState}
        activeTab={activeTab}
        onNavigateBack={handleNavigateBack}
        onSelectTab={handleSelectTab}
        onGoHome={handleGoHome}
        bookingsCount={activeBookingsCount}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode((prev) => !prev)}
      />

      {/* Main Screen Content */}
      <main className="flex-grow pb-24 md:pb-12">
        {activeTab === 'bookings' ? (
          <MyBookingsScreen
            bookings={bookings}
            onCancelBooking={handleCancelBooking}
            onBookNewTable={() => {
              setActiveTab('search');
              setScreenState({ type: 'city-select' });
            }}
            onViewBookingDetails={(booking) => {
              setActiveTab('search');
              setScreenState({ type: 'booking-confirmed', booking });
            }}
          />
        ) : activeTab === 'profile' ? (
          <ProfileScreen
            userProfile={userProfile}
            onUpdateProfile={setUserProfile}
            isDarkMode={isDarkMode}
            onToggleDarkMode={() => setIsDarkMode((prev) => !prev)}
          />
        ) : (
          /* Search Flow Screens */
          <>
            {screenState.type === 'city-select' && (
              <CitySelectScreen onSelectCity={handleSelectCity} />
            )}

            {screenState.type === 'restaurant-list' && (
              <RestaurantListScreen
                cityId={screenState.cityId}
                onSelectRestaurant={handleSelectRestaurant}
                onBackToCities={() => setScreenState({ type: 'city-select' })}
              />
            )}

            {screenState.type === 'booking-form' && (
              <BookingScreen
                restaurant={screenState.restaurant}
                initialTime={screenState.initialTime}
                userProfile={userProfile}
                onBookingSuccess={handleBookingSuccess}
              />
            )}

            {screenState.type === 'booking-confirmed' && (
              <ConfirmationScreen
                booking={screenState.booking}
                onBookAgain={handleBookAgain}
                onReturnHome={handleGoHome}
                onViewBookings={() => setActiveTab('bookings')}
              />
            )}
          </>
        )}
      </main>

      {/* Mobile Bottom Navigation */}
      <BottomNav
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        bookingsCount={activeBookingsCount}
      />
    </div>
  );
}
