export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface RestaurantReview {
  id: string;
  restaurantId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  date: string;
  visitType: 'Dinner' | 'Lunch' | 'Celebration' | 'Casual' | 'Business';
}

export interface Restaurant {
  id: string;
  name: string;
  cityId: string;
  cityName: string;
  cuisine: string;
  priceLevel: '₹' | '₹₹' | '₹₹₹' | '₹₹₹₹';
  rating: number;
  reviewsCount: number;
  imageUrl: string;
  address: string;
  description: string;
  features: string[];
  slots: TimeSlot[];
}

export interface City {
  id: string;
  name: string;
  country: string;
  restaurantCount: number;
}

export type SeatingPreference = 'Indoor Dining' | 'Romantic Window' | 'Outdoor Garden Terrace' | 'Chef\'s Counter' | 'VIP Private Booth';

export interface Booking {
  id: string;
  referenceNumber: string;
  userId?: string;
  restaurantId: string;
  restaurantName: string;
  restaurantImage: string;
  restaurantAddress: string;
  restaurantCuisine: string;
  date: string;
  time: string;
  guests: number;
  seatingPreference?: SeatingPreference;
  dinerName: string;
  dinerPhone: string;
  dinerEmail?: string;
  specialRequests?: string;
  createdAt: string;
  updatedAt?: string;
  status: 'confirmed' | 'cancelled' | 'completed';
}

export type ActiveTab = 'search' | 'bookings' | 'profile';

export interface UserAccount {
  id: string;
  name: string;
  email: string;
  phone: string;
  city: string;
  dietary: string[];
  avatar: string;
  membershipLevel: 'Gourmet Club VIP' | 'Epicurean Member' | 'Culinary Connoisseur';
  createdAt: string;
}

export interface UserProfile {
  name: string;
  phone: string;
  email: string;
  dietary: string[];
}

export type ScreenState = 
  | { type: 'city-select' }
  | { type: 'restaurant-list'; cityId: string }
  | { type: 'booking-form'; restaurant: Restaurant; initialTime?: string }
  | { type: 'booking-confirmed'; booking: Booking };

