import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from './firebase';
import { Booking, RestaurantReview, UserAccount, UserProfile } from '../types';
import { DEFAULT_USERS, INITIAL_BOOKINGS, INITIAL_REVIEWS } from '../data/restaurants';

// ==========================================
// USER ACCOUNTS & PROFILES (Firestore `users`)
// ==========================================

export async function saveUserToFirestore(user: UserAccount): Promise<void> {
  try {
    const userRef = doc(db, 'users', user.id);
    await setDoc(userRef, {
      ...user,
      updatedAt: new Date().toISOString(),
    }, { merge: true });
  } catch (err) {
    console.error('Firestore saveUser error:', err);
  }
}

export async function findUserByEmailInFirestore(email: string): Promise<UserAccount | null> {
  try {
    const usersRef = collection(db, 'users');
    const q = query(usersRef, where('email', '==', email.toLowerCase().trim()));
    const snapshot = await getDocs(q);
    if (!snapshot.empty) {
      return snapshot.docs[0].data() as UserAccount;
    }
  } catch (err) {
    console.error('Firestore findUser error:', err);
  }
  return null;
}

export async function seedInitialUsersIfEmpty(): Promise<void> {
  try {
    const usersRef = collection(db, 'users');
    const snapshot = await getDocs(usersRef);
    if (snapshot.empty) {
      for (const user of DEFAULT_USERS) {
        await setDoc(doc(db, 'users', user.id), {
          ...user,
          updatedAt: new Date().toISOString(),
        });
      }
    }
  } catch (err) {
    console.error('Firestore seed users error:', err);
  }
}

// ==========================================
// BOOKINGS (Firestore `bookings`)
// ==========================================

export function subscribeToUserBookings(
  userId: string | undefined,
  callback: (bookings: Booking[]) => void
): () => void {
  try {
    const bookingsRef = collection(db, 'bookings');
    let q = query(bookingsRef, orderBy('createdAt', 'desc'));
    if (userId && userId !== 'guest') {
      q = query(bookingsRef, where('userId', '==', userId), orderBy('createdAt', 'desc'));
    }

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        if (!snapshot.empty) {
          const loaded = snapshot.docs.map((d) => d.data() as Booking);
          callback(loaded);
        } else {
          // If Firestore is empty or no user docs, fallback can be handled
          callback([]);
        }
      },
      (err) => {
        console.warn('Firestore bookings subscription warning (falling back):', err);
      }
    );

    return unsubscribe;
  } catch (err) {
    console.error('Failed to setup bookings listener:', err);
    return () => {};
  }
}

export async function createBookingInFirestore(booking: Booking): Promise<void> {
  try {
    const docRef = doc(db, 'bookings', booking.id);
    await setDoc(docRef, booking);
  } catch (err) {
    console.error('Firestore createBooking error:', err);
    throw err;
  }
}

export async function updateBookingInFirestore(booking: Booking): Promise<void> {
  try {
    const docRef = doc(db, 'bookings', booking.id);
    await setDoc(docRef, {
      ...booking,
      updatedAt: new Date().toISOString(),
    }, { merge: true });
  } catch (err) {
    console.error('Firestore updateBooking error:', err);
    throw err;
  }
}

export async function cancelBookingInFirestore(bookingId: string): Promise<void> {
  try {
    const docRef = doc(db, 'bookings', bookingId);
    await updateDoc(docRef, {
      status: 'cancelled',
      updatedAt: new Date().toISOString(),
    });
  } catch (err) {
    console.error('Firestore cancelBooking error:', err);
    throw err;
  }
}

export async function deleteBookingFromFirestore(bookingId: string): Promise<void> {
  try {
    const docRef = doc(db, 'bookings', bookingId);
    await deleteDoc(docRef);
  } catch (err) {
    console.error('Firestore deleteBooking error:', err);
    throw err;
  }
}

export async function seedInitialBookingsIfEmpty(): Promise<void> {
  try {
    const bookingsRef = collection(db, 'bookings');
    const snapshot = await getDocs(bookingsRef);
    if (snapshot.empty) {
      for (const booking of INITIAL_BOOKINGS) {
        await setDoc(doc(db, 'bookings', booking.id), booking);
      }
    }
  } catch (err) {
    console.error('Firestore seed bookings error:', err);
  }
}

// ==========================================
// REVIEWS (Firestore `reviews`)
// ==========================================

export function subscribeToReviews(callback: (reviews: RestaurantReview[]) => void): () => void {
  try {
    const reviewsRef = collection(db, 'reviews');
    const q = query(reviewsRef, orderBy('date', 'desc'));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        if (!snapshot.empty) {
          const loaded = snapshot.docs.map((d) => d.data() as RestaurantReview);
          callback(loaded);
        } else {
          callback(INITIAL_REVIEWS);
        }
      },
      (err) => {
        console.warn('Firestore reviews listener warning:', err);
      }
    );

    return unsubscribe;
  } catch (err) {
    console.error('Failed to setup reviews listener:', err);
    return () => {};
  }
}

export async function saveReviewToFirestore(review: RestaurantReview): Promise<void> {
  try {
    const docRef = doc(db, 'reviews', review.id);
    await setDoc(docRef, review, { merge: true });
  } catch (err) {
    console.error('Firestore saveReview error:', err);
    throw err;
  }
}

export async function deleteReviewFromFirestore(reviewId: string): Promise<void> {
  try {
    const docRef = doc(db, 'reviews', reviewId);
    await deleteDoc(docRef);
  } catch (err) {
    console.error('Firestore deleteReview error:', err);
    throw err;
  }
}

export async function seedInitialReviewsIfEmpty(): Promise<void> {
  try {
    const reviewsRef = collection(db, 'reviews');
    const snapshot = await getDocs(reviewsRef);
    if (snapshot.empty) {
      for (const rev of INITIAL_REVIEWS) {
        await setDoc(doc(db, 'reviews', rev.id), rev);
      }
    }
  } catch (err) {
    console.error('Firestore seed reviews error:', err);
  }
}

// ==========================================
// SAVED RESTAURANTS FAVORITES (Firestore `saved_restaurants`)
// ==========================================

export async function getSavedRestaurantsFromFirestore(userId: string): Promise<string[]> {
  try {
    const docRef = doc(db, 'saved_restaurants', userId);
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      const data = snap.data();
      return (data.restaurantIds as string[]) || [];
    }
  } catch (err) {
    console.error('Firestore getSavedRestaurants error:', err);
  }
  return [];
}

export async function updateSavedRestaurantsInFirestore(userId: string, restaurantIds: string[]): Promise<void> {
  try {
    const docRef = doc(db, 'saved_restaurants', userId);
    await setDoc(docRef, {
      userId,
      restaurantIds,
      updatedAt: new Date().toISOString(),
    }, { merge: true });
  } catch (err) {
    console.error('Firestore updateSavedRestaurants error:', err);
  }
}
