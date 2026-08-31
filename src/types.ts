export interface TimeSlot {
  time: string;
  available: boolean;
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

export interface Booking {
  id: string;
  referenceNumber: string;
  restaurantId: string;
  restaurantName: string;
  restaurantImage: string;
  restaurantAddress: string;
  restaurantCuisine: string;
  date: string;
  time: string;
  guests: number;
  dinerName: string;
  dinerPhone: string;
  dinerEmail?: string;
  specialRequests?: string;
  createdAt: string;
  status: 'confirmed' | 'cancelled' | 'completed';
}

export type ActiveTab = 'search' | 'bookings' | 'profile';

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
