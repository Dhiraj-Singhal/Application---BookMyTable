import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { AuthScreen } from './components/AuthScreen';
import { CitySelectScreen } from './components/CitySelectScreen';
import { RestaurantListScreen } from './components/RestaurantListScreen';
import { BookingScreen } from './components/BookingScreen';
import { ConfirmationScreen } from './components/ConfirmationScreen';
import { MyBookingsScreen } from './components/MyBookingsScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { AuthModal } from './components/AuthModal';
import { EditBookingModal } from './components/EditBookingModal';
import { ReviewModal } from './components/ReviewModal';
import { RestaurantDetailModal } from './components/RestaurantDetailModal';
import {
  INITIAL_BOOKINGS,
  DEFAULT_USERS,
  INITIAL_REVIEWS,
  RESTAURANTS,
} from './data/restaurants';
import {
  ActiveTab,
  ScreenState,
  Booking,
  Restaurant,
  UserProfile,
  UserAccount,
  RestaurantReview,
} from './types';
import {
  subscribeToUserBookings,
  createBookingInFirestore,
  updateBookingInFirestore,
  cancelBookingInFirestore,
  deleteBookingFromFirestore,
  subscribeToReviews,
  saveReviewToFirestore,
  deleteReviewFromFirestore,
  getSavedRestaurantsFromFirestore,
  updateSavedRestaurantsInFirestore,
  seedInitialUsersIfEmpty,
  seedInitialBookingsIfEmpty,
  seedInitialReviewsIfEmpty,
} from './lib/firestoreService';
import { CheckCircle2, Info, X } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('search');
  const [screenState, setScreenState] = useState<ScreenState>({ type: 'city-select' });
  const [currentCityId, setCurrentCityId] = useState<string>('mumbai');

  // Toast Notification state
  const [toastMessage, setToastMessage] = useState<{ text: string; type: 'success' | 'info' } | null>(
    null
  );

  const showToast = (text: string, type: 'success' | 'info' = 'success') => {
    setToastMessage({ text, type });
    setTimeout(() => {
      setToastMessage((current) => (current?.text === text ? null : current));
    }, 3500);
  };

  // ==========================================
  // INITIALIZE FIRESTORE SEED DATA
  // ==========================================
  useEffect(() => {
    seedInitialUsersIfEmpty();
    seedInitialBookingsIfEmpty();
    seedInitialReviewsIfEmpty();
  }, []);

  // ==========================================
  // AUTHENTICATION STATE & INITIAL SCREEN GATE
  // ==========================================
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() => {
    try {
      const saved = localStorage.getItem('bmt_active_user');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {}
    return null;
  });

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'signup'>('login');

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem('bmt_active_user', JSON.stringify(currentUser));
      } else {
        localStorage.removeItem('bmt_active_user');
      }
    } catch {}
  }, [currentUser]);

  const handleLoginSuccess = (user: UserAccount) => {
    setCurrentUser(user);
    setUserProfile({
      name: user.name,
      phone: user.phone,
      email: user.email,
      dietary: user.dietary,
    });
    setActiveTab('search');
    setScreenState({ type: 'city-select' });
    showToast(`Welcome, ${user.name}! Cloud Firestore connected.`);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab('search');
    setScreenState({ type: 'city-select' });
    showToast('Signed out of BookMyTable', 'info');
  };

  const handleOpenAuth = (mode: 'login' | 'signup' = 'login') => {
    setAuthModalMode(mode);
    setIsAuthModalOpen(true);
  };

  // ==========================================
  // CORE ENTITY CRUD: BOOKINGS & FIRESTORE SYNC
  // ==========================================
  const [bookings, setBookings] = useState<Booking[]>(() => {
    try {
      const saved = localStorage.getItem('bmt_bookings');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {}
    return INITIAL_BOOKINGS;
  });

  useEffect(() => {
    try {
      localStorage.setItem('bmt_bookings', JSON.stringify(bookings));
    } catch {}
  }, [bookings]);

  // Subscribe to real-time Cloud Firestore updates for user's bookings
  useEffect(() => {
    const unsubscribe = subscribeToUserBookings(currentUser?.id, (firestoreBookings) => {
      if (firestoreBookings && firestoreBookings.length > 0) {
        setBookings(firestoreBookings);
      }
    });
    return () => unsubscribe();
  }, [currentUser?.id]);

  // Modal for Updating / Rescheduling a Booking (CRUD: Update)
  const [editingBooking, setEditingBooking] = useState<Booking | null>(null);

  // CREATE Booking (Cloud Firestore + local optimistic)
  const handleBookingSuccess = async (newBooking: Booking) => {
    const bookingWithUser: Booking = {
      ...newBooking,
      userId: currentUser?.id || 'guest',
    };
    
    setBookings((prev) => [bookingWithUser, ...prev]);
    setScreenState({
      type: 'booking-confirmed',
      booking: bookingWithUser,
    });

    try {
      await createBookingInFirestore(bookingWithUser);
    } catch (err) {
      console.warn('Firestore booking note:', err);
    }

    showToast(`Reservation confirmed at ${newBooking.restaurantName}! Ref: ${newBooking.referenceNumber}`);
  };

  // UPDATE Booking (Cloud Firestore + local update)
  const handleSaveUpdatedBooking = async (updatedBooking: Booking) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === updatedBooking.id ? updatedBooking : b))
    );

    try {
      await updateBookingInFirestore(updatedBooking);
    } catch (err) {
      console.warn('Firestore update booking error:', err);
    }

    showToast(`Reservation rescheduled for ${updatedBooking.date} at ${updatedBooking.time}!`);
  };

  // DELETE Booking (Cancel: Soft-delete / status update in Firestore)
  const handleCancelBooking = async (bookingId: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: 'cancelled' } : b))
    );

    try {
      await cancelBookingInFirestore(bookingId);
    } catch (err) {
      console.warn('Firestore cancel booking error:', err);
    }

    showToast('Reservation cancelled. Table released to live queue.', 'info');
  };

  // DELETE Booking (Permanent remove from history in Firestore)
  const handleDeleteBooking = async (bookingId: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== bookingId));

    try {
      await deleteBookingFromFirestore(bookingId);
    } catch (err) {
      console.warn('Firestore delete booking error:', err);
    }

    showToast('Reservation removed from history.', 'info');
  };

  // ==========================================
  // REVIEWS STATE & CRUD WITH FIRESTORE
  // ==========================================
  const [reviews, setReviews] = useState<RestaurantReview[]>(() => {
    try {
      const saved = localStorage.getItem('bmt_reviews');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {}
    return INITIAL_REVIEWS;
  });

  useEffect(() => {
    try {
      localStorage.setItem('bmt_reviews', JSON.stringify(reviews));
    } catch {}
  }, [reviews]);

  // Real-time Firestore subscription for reviews
  useEffect(() => {
    const unsubscribe = subscribeToReviews((firestoreReviews) => {
      if (firestoreReviews && firestoreReviews.length > 0) {
        setReviews(firestoreReviews);
      }
    });
    return () => unsubscribe();
  }, []);

  const [reviewModalState, setReviewModalState] = useState<{
    isOpen: boolean;
    restaurantId: string;
    restaurantName: string;
    existingReview?: RestaurantReview | null;
  }>({
    isOpen: false,
    restaurantId: '',
    restaurantName: '',
    existingReview: null,
  });

  const handleOpenReviewModal = (restaurant: Restaurant, existingReview?: RestaurantReview) => {
    if (!currentUser) {
      handleOpenAuth('login');
      return;
    }
    setReviewModalState({
      isOpen: true,
      restaurantId: restaurant.id,
      restaurantName: restaurant.name,
      existingReview: existingReview || null,
    });
  };

  const handleOpenReviewForBooking = (booking: Booking) => {
    const r = RESTAURANTS.find((item) => item.id === booking.restaurantId) || {
      id: booking.restaurantId,
      name: booking.restaurantName,
    };
    const existing = reviews.find(
      (rev) => rev.restaurantId === booking.restaurantId && rev.userId === currentUser?.id
    );
    if (!currentUser) {
      handleOpenAuth('login');
      return;
    }
    setReviewModalState({
      isOpen: true,
      restaurantId: booking.restaurantId,
      restaurantName: booking.restaurantName,
      existingReview: existing || null,
    });
  };

  const handleSaveReview = async (review: RestaurantReview) => {
    setReviews((prev) => {
      const exists = prev.some((r) => r.id === review.id);
      if (exists) {
        return prev.map((r) => (r.id === review.id ? review : r));
      }
      return [review, ...prev];
    });

    try {
      await saveReviewToFirestore(review);
    } catch (err) {
      console.warn('Firestore save review error:', err);
    }

    showToast('Review and rating published successfully!');
  };

  const handleDeleteReview = async (reviewId: string) => {
    setReviews((prev) => prev.filter((r) => r.id !== reviewId));

    try {
      await deleteReviewFromFirestore(reviewId);
    } catch (err) {
      console.warn('Firestore delete review error:', err);
    }

    showToast('Review removed.', 'info');
  };

  // ==========================================
  // RESTAURANT DETAIL MODAL & SAVED RESTAURANTS (FIRESTORE)
  // ==========================================
  const [selectedDetailRestaurant, setSelectedDetailRestaurant] = useState<Restaurant | null>(null);

  const [savedRestaurantIds, setSavedRestaurantIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('bmt_saved_restaurants');
      if (saved) return JSON.parse(saved);
    } catch {}
    return ['the-bombay-canteen'];
  });

  // Sync saved favorites from Firestore on user login
  useEffect(() => {
    if (currentUser?.id) {
      getSavedRestaurantsFromFirestore(currentUser.id).then((ids) => {
        if (ids && ids.length > 0) {
          setSavedRestaurantIds(ids);
        }
      });
    }
  }, [currentUser?.id]);

  const handleToggleSaveRestaurant = async (restaurantId: string) => {
    const next = savedRestaurantIds.includes(restaurantId)
      ? savedRestaurantIds.filter((id) => id !== restaurantId)
      : [...savedRestaurantIds, restaurantId];

    setSavedRestaurantIds(next);

    try {
      localStorage.setItem('bmt_saved_restaurants', JSON.stringify(next));
      if (currentUser?.id) {
        await updateSavedRestaurantsInFirestore(currentUser.id, next);
      }
    } catch {}

    showToast(
      next.includes(restaurantId)
        ? 'Saved to your favorite culinary spots!'
        : 'Removed from saved favorites.',
      'info'
    );
  };

  // ==========================================
  // USER PROFILE CONTACT STATE
  // ==========================================
  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('bmt_user_profile');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {}
    return {
      name: currentUser?.name || 'Aarav Sharma',
      phone: currentUser?.phone || '+91 98200 12345',
      email: currentUser?.email || 'aarav.sharma@mumbaifoodie.in',
      dietary: currentUser?.dietary || ['Pure Vegetarian', 'Window Seating'],
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem('bmt_user_profile', JSON.stringify(userProfile));
    } catch {}
  }, [userProfile]);

  const handleUpdateProfile = (profile: UserProfile, updatedAccount?: UserAccount) => {
    setUserProfile(profile);
    if (updatedAccount) {
      setCurrentUser(updatedAccount);
    }
    showToast('Profile & reservation contact updated!');
  };

  // ==========================================
  // DARK / LIGHT THEME STATE & PERSISTENCE
  // ==========================================
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('bmt_theme');
      if (saved) {
        return saved === 'dark';
      }
      if (typeof window !== 'undefined' && window.matchMedia) {
        return window.matchMedia('(prefers-color-scheme: dark)').matches;
      }
    } catch {}
    return false;
  });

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

  // ==========================================
  // NAVIGATION HANDLERS (CORE BUSINESS FLOW)
  // ==========================================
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

  // ==========================================
  // STEP 1: INITIAL SIGN UP & LOGIN SCREEN GATE
  // ==========================================
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-[#F9F7F5] dark:bg-[#0F172A] text-[#1A1A1A] dark:text-[#F8FAFC]">
        {/* Toast Notification Alert */}
        {toastMessage && (
          <div className="fixed top-20 right-4 sm:right-6 z-50 animate-bounce">
            <div className="bg-[#1A1A1A] text-white dark:bg-white dark:text-[#1A1A1A] px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-white/10 dark:border-black/10">
              {toastMessage.type === 'success' ? (
                <CheckCircle2 className="w-5 h-5 text-[#6BCB77] shrink-0" />
              ) : (
                <Info className="w-5 h-5 text-[#4D96FF] shrink-0" />
              )}
              <span className="text-xs font-bold">{toastMessage.text}</span>
              <button
                onClick={() => setToastMessage(null)}
                className="text-white/60 hover:text-white dark:text-black/60 dark:hover:text-black ml-1 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        <AuthScreen
          onLoginSuccess={handleLoginSuccess}
          isDarkMode={isDarkMode}
          onToggleDarkMode={() => setIsDarkMode((prev) => !prev)}
        />
      </div>
    );
  }

  // ==========================================
  // STEP 2+: AUTHENTICATED USER FLOW
  // (City Selection -> Restaurants -> 24h Booking -> Confirmation & Bookings)
  // ==========================================
  return (
    <div className="min-h-screen flex flex-col bg-[#F9F7F5] dark:bg-[#0F172A] text-[#1A1A1A] dark:text-[#F8FAFC] transition-colors duration-200">
      {/* Toast Notification Alert */}
      {toastMessage && (
        <div className="fixed top-20 right-4 sm:right-6 z-50 animate-bounce">
          <div className="bg-[#1A1A1A] text-white dark:bg-white dark:text-[#1A1A1A] px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-white/10 dark:border-black/10">
            {toastMessage.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-[#6BCB77] shrink-0" />
            ) : (
              <Info className="w-5 h-5 text-[#4D96FF] shrink-0" />
            )}
            <span className="text-xs font-bold">{toastMessage.text}</span>
            <button
              onClick={() => setToastMessage(null)}
              className="text-white/60 hover:text-white dark:text-black/60 dark:hover:text-black ml-1 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Top Header */}
      <Header
        screen={screenState}
        activeTab={activeTab}
        currentUser={currentUser}
        onNavigateBack={handleNavigateBack}
        onSelectTab={handleSelectTab}
        onGoHome={handleGoHome}
        onOpenAuth={handleOpenAuth}
        onLogout={handleLogout}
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
            onDeleteBooking={handleDeleteBooking}
            onEditBooking={(b) => setEditingBooking(b)}
            onBookNewTable={() => {
              setActiveTab('search');
              setScreenState({ type: 'city-select' });
            }}
            onViewBookingDetails={(booking) => {
              setActiveTab('search');
              setScreenState({ type: 'booking-confirmed', booking });
            }}
            onOpenReviewForBooking={handleOpenReviewForBooking}
          />
        ) : activeTab === 'profile' ? (
          <ProfileScreen
            currentUser={currentUser}
            userProfile={userProfile}
            bookingsCount={bookings.length}
            onUpdateProfile={handleUpdateProfile}
            onOpenAuth={handleOpenAuth}
            onLogout={handleLogout}
            isDarkMode={isDarkMode}
            onToggleDarkMode={() => setIsDarkMode((prev) => !prev)}
          />
        ) : (
          /* Search & Reservation Flow Screens */
          <>
            {screenState.type === 'city-select' && (
              <CitySelectScreen onSelectCity={handleSelectCity} />
            )}

            {screenState.type === 'restaurant-list' && (
              <RestaurantListScreen
                cityId={screenState.cityId}
                onSelectRestaurant={handleSelectRestaurant}
                onViewRestaurantDetails={(r) => setSelectedDetailRestaurant(r)}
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

      {/* Mobile Bottom Navigation Bar */}
      <BottomNav
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        bookingsCount={activeBookingsCount}
      />

      {/* Auth Modal (For fast profile switching / profile details) */}
      <AuthModal
        isOpen={isAuthModalOpen}
        initialMode={authModalMode}
        onClose={() => setIsAuthModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* Edit / Reschedule Booking Modal (CRUD: Update) */}
      {editingBooking && (
        <EditBookingModal
          booking={editingBooking}
          isOpen={true}
          onClose={() => setEditingBooking(null)}
          onSave={handleSaveUpdatedBooking}
        />
      )}

      {/* Restaurant Review Modal (CRUD: Create / Update / Delete) */}
      <ReviewModal
        isOpen={reviewModalState.isOpen}
        restaurantId={reviewModalState.restaurantId}
        restaurantName={reviewModalState.restaurantName}
        existingReview={reviewModalState.existingReview}
        currentUser={currentUser}
        onClose={() =>
          setReviewModalState((prev) => ({ ...prev, isOpen: false }))
        }
        onSaveReview={handleSaveReview}
        onDeleteReview={handleDeleteReview}
        onRequireAuth={() => handleOpenAuth('login')}
      />

      {/* Restaurant Detail Modal */}
      {selectedDetailRestaurant && (
        <RestaurantDetailModal
          restaurant={selectedDetailRestaurant}
          reviews={reviews}
          currentUser={currentUser}
          isSaved={savedRestaurantIds.includes(selectedDetailRestaurant.id)}
          isOpen={true}
          onClose={() => setSelectedDetailRestaurant(null)}
          onSelectSlotToBook={(restaurant, slotTime) => {
            setSelectedDetailRestaurant(null);
            handleSelectRestaurant(restaurant, slotTime);
          }}
          onOpenReviewModal={handleOpenReviewModal}
          onToggleSave={handleToggleSaveRestaurant}
        />
      )}
    </div>
  );
}
