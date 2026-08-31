import { City, Restaurant, Booking, UserAccount, RestaurantReview } from '../types';

export const CITIES: City[] = [
  { id: 'mumbai', name: 'Mumbai', country: 'Maharashtra, India', restaurantCount: 6 },
  { id: 'delhi', name: 'Delhi NCR', country: 'Delhi NCR, India', restaurantCount: 6 },
  { id: 'bengaluru', name: 'Bengaluru', country: 'Karnataka, India', restaurantCount: 6 },
  { id: 'hyderabad', name: 'Hyderabad', country: 'Telangana, India', restaurantCount: 5 },
  { id: 'kolkata', name: 'Kolkata', country: 'West Bengal, India', restaurantCount: 5 },
  { id: 'chennai', name: 'Chennai', country: 'Tamil Nadu, India', restaurantCount: 5 },
  { id: 'goa', name: 'Goa', country: 'Goa, India', restaurantCount: 5 },
  { id: 'jaipur', name: 'Jaipur', country: 'Rajasthan, India', restaurantCount: 5 },
  { id: 'pune', name: 'Pune', country: 'Maharashtra, India', restaurantCount: 5 },
  { id: 'ahmedabad', name: 'Ahmedabad', country: 'Gujarat, India', restaurantCount: 5 },
];

export const RESTAURANTS: Restaurant[] = [
  // ==========================================
  // MUMBAI
  // ==========================================
  {
    id: 'the-bombay-canteen',
    name: 'The Bombay Canteen',
    cityId: 'mumbai',
    cityName: 'Mumbai',
    cuisine: 'Modern Indian & Regional Tapas',
    priceLevel: '₹₹₹',
    rating: 4.9,
    reviewsCount: 1240,
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    address: 'Unit 1, Process House, Kamala Mills Compound, Lower Parel, Mumbai 400013',
    description: 'Celebrated restaurant & bar reimagining classic Indian regional recipes with playful creativity, seasonal ingredients, and indigenous craft cocktails.',
    features: ['Craft Cocktails', 'Outdoor Verandah', 'Seasonal Menu', 'Valet Parking'],
    slots: [
      { time: '18:00', available: true },
      { time: '18:30', available: true },
      { time: '19:00', available: false },
      { time: '19:30', available: true },
      { time: '20:00', available: true },
      { time: '20:30', available: false },
      { time: '21:00', available: true },
      { time: '21:30', available: true }
    ]
  },
  {
    id: 'trishna-mumbai',
    name: 'Trishna',
    cityId: 'mumbai',
    cityName: 'Mumbai',
    cuisine: 'Coastal Mangalorean & Seafood',
    priceLevel: '₹₹₹',
    rating: 4.8,
    reviewsCount: 980,
    imageUrl: 'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=800&q=80',
    address: '7 Sai Baba Marg, Kala Ghoda, Fort, Mumbai 400001',
    description: 'Iconic heritage seafood institution famous worldwide for its signature Butter Garlic King Crab, Koliwada Prawns, and Hyderabadi Fish.',
    features: ['Live Catch of Day', 'Family Dining', 'Vintage Ambiance', 'Air Conditioned'],
    slots: [
      { time: '12:30', available: true },
      { time: '13:00', available: true },
      { time: '19:00', available: true },
      { time: '19:30', available: true },
      { time: '20:00', available: false },
      { time: '20:30', available: true },
      { time: '21:00', available: true }
    ]
  },
  {
    id: 'bastian-bandra',
    name: 'Bastian - At the Top',
    cityId: 'mumbai',
    cityName: 'Mumbai',
    cuisine: 'Modern Seafood & Asian Grills',
    priceLevel: '₹₹₹₹',
    rating: 4.9,
    reviewsCount: 1560,
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    address: '48th Floor, Kohinoor Square, N.C. Kelkar Marg, Dadar West, Mumbai 400028',
    description: 'Breathtaking rooftop dining venue offering 360-degree Arabian Sea skyline vistas, decadent lobster platters, robata grills, and artisan cocktails.',
    features: ['Panoramic Rooftop View', 'VIP Lounge', 'Sommelier Selection', 'DJ Sets'],
    slots: [
      { time: '19:00', available: true },
      { time: '19:30', available: false },
      { time: '20:00', available: true },
      { time: '20:30', available: true },
      { time: '21:00', available: true },
      { time: '21:30', available: false },
      { time: '22:00', available: true }
    ]
  },
  {
    id: 'peshawri-itc-maratha',
    name: 'Peshawri - ITC Maratha',
    cityId: 'mumbai',
    cityName: 'Mumbai',
    cuisine: 'North-West Frontier & Tandoor',
    priceLevel: '₹₹₹₹',
    rating: 4.9,
    reviewsCount: 840,
    imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
    address: 'Sahar Airport Road, Andheri East, Mumbai 400099',
    description: 'Rustic clay-oven gastronomy featuring legendary Dal Bukhara slow-cooked for 18 hours, melt-in-the-mouth Sikandari Raan, and jumbo Tandoori Prawns.',
    features: ['Show Kitchen', 'Fine Dining Luxury', 'Live Tandoor', 'Sommelier Service'],
    slots: [
      { time: '19:00', available: true },
      { time: '19:30', available: true },
      { time: '20:00', available: true },
      { time: '20:30', available: false },
      { time: '21:00', available: true },
      { time: '21:30', available: true }
    ]
  },
  {
    id: 'britannia-co',
    name: 'Britannia & Co. Restaurant',
    cityId: 'mumbai',
    cityName: 'Mumbai',
    cuisine: 'Authentic Parsi & Iranian',
    priceLevel: '₹₹',
    rating: 4.7,
    reviewsCount: 2100,
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
    address: 'Wakefield House, 11 Sprott Road, Ballard Estate, Fort, Mumbai 400001',
    description: 'Century-old heritage institution famed for signature Berry Pulao with barberries from Iran, Sali Boti, Patra Ni Machhi, and Caramel Custard.',
    features: ['Heritage 1923 Architecture', 'Iconic Berry Pulao', 'Express Lunch', 'Historic Legacy'],
    slots: [
      { time: '12:00', available: true },
      { time: '12:30', available: true },
      { time: '13:00', available: true },
      { time: '13:30', available: false },
      { time: '14:00', available: true },
      { time: '14:30', available: true }
    ]
  },
  {
    id: 'gajalee-vile-parle',
    name: 'Gajalee Coastal Cuisine',
    cityId: 'mumbai',
    cityName: 'Mumbai',
    cuisine: 'Malvani Coastal & Tandoori Seafood',
    priceLevel: '₹₹',
    rating: 4.7,
    reviewsCount: 1150,
    imageUrl: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80',
    address: 'Hanuman Road, Vile Parle East, Mumbai 400057',
    description: 'Beloved Maharashtrian coastal destination renowned for Tandoori Crab, Stuffed Bombil fry, Solkadhi, and spicy Malvani prawn curry.',
    features: ['Fresh Catch Selection', 'Family Friendly', 'Authentic Malvani Spices', 'Valet Available'],
    slots: [
      { time: '19:00', available: true },
      { time: '19:30', available: true },
      { time: '20:00', available: true },
      { time: '20:30', available: true },
      { time: '21:00', available: false },
      { time: '21:30', available: true }
    ]
  },

  // ==========================================
  // DELHI NCR
  // ==========================================
  {
    id: 'indian-accent-delhi',
    name: 'Indian Accent',
    cityId: 'delhi',
    cityName: 'Delhi NCR',
    cuisine: 'Progressive Modern Indian',
    priceLevel: '₹₹₹₹',
    rating: 4.9,
    reviewsCount: 1890,
    imageUrl: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&q=80',
    address: 'The Lodhi, Lodhi Road, CGO Complex, Pragati Vihar, New Delhi 110003',
    description: 'Ranked among Asia’s 50 Best Restaurants, Chef Manish Mehrotra crafts groundbreaking contemporary Indian tasting menus paired with global wines.',
    features: ['World Top 50 Ranked', 'Chef Tasting Menu', 'Waterfront Courtyard', 'Sommelier Pairing'],
    slots: [
      { time: '19:00', available: true },
      { time: '19:30', available: false },
      { time: '20:00', available: true },
      { time: '20:30', available: true },
      { time: '21:00', available: false },
      { time: '21:30', available: true }
    ]
  },
  {
    id: 'bukhara-itc-maurya',
    name: 'Bukhara - ITC Maurya',
    cityId: 'delhi',
    cityName: 'Delhi NCR',
    cuisine: 'Frontier Tandoor & Mughlai',
    priceLevel: '₹₹₹₹',
    rating: 4.9,
    reviewsCount: 2400,
    imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
    address: 'ITC Maurya, Sardar Patel Marg, Diplomatic Enclave, Chanakyapuri, New Delhi 110021',
    description: 'World-famous dining room with stone walls and aprons, serving unchanged culinary masterpieces: Dal Bukhara, Murgh Malai Kabab, and Naan Bukhara.',
    features: ['Iconic Global Legend', 'Open Tandoor Kitchen', 'Apron Dining Tradition', 'Fine Dining'],
    slots: [
      { time: '18:30', available: true },
      { time: '19:00', available: true },
      { time: '19:30', available: false },
      { time: '20:00', available: true },
      { time: '20:30', available: true },
      { time: '21:00', available: true }
    ]
  },
  {
    id: 'olive-bar-kitchen-delhi',
    name: 'Olive Bar & Kitchen',
    cityId: 'delhi',
    cityName: 'Delhi NCR',
    cuisine: 'Mediterranean & European',
    priceLevel: '₹₹₹',
    rating: 4.8,
    reviewsCount: 1320,
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    address: 'One Style Mile, Haveli 6, Kalka Das Marg, Mehrauli, New Delhi 110030',
    description: 'Rustic sun-drenched courtyard nestled under a banyan tree with whitewashed walls, wood-fired artisan pizzas, and craft sangrias overlooking Qutub Minar.',
    features: ['Romantic Courtyard', 'Banyan Tree Dining', 'Wood-Fired Hearth', 'Live Acoustic Music'],
    slots: [
      { time: '19:00', available: true },
      { time: '19:30', available: true },
      { time: '20:00', available: false },
      { time: '20:30', available: true },
      { time: '21:00', available: true },
      { time: '21:30', available: true }
    ]
  },
  {
    id: 'karims-jama-masjid',
    name: "Karim's Historic Mughlai",
    cityId: 'delhi',
    cityName: 'Delhi NCR',
    cuisine: 'Royal Mughlai & Kebabs',
    priceLevel: '₹₹',
    rating: 4.7,
    reviewsCount: 3800,
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    address: '16 Gali Kababian, Jama Masjid, Old Delhi 110006',
    description: 'Established in 1913 by royal chefs of the Mughal empire, world-renowned for Mutton Burra Kebabs, Badam Pasanda, Nihari, and Sheermal.',
    features: ['Est. 1913 Heritage', 'Mughal Royal Lineage', 'Famous Seekh Kebabs', 'Air Conditioned Section'],
    slots: [
      { time: '12:30', available: true },
      { time: '13:00', available: true },
      { time: '19:00', available: true },
      { time: '19:30', available: true },
      { time: '20:00', available: true },
      { time: '20:30', available: false },
      { time: '21:00', available: true }
    ]
  },
  {
    id: 'daryaganj-delhi',
    name: 'Daryaganj - By the Inventors of Butter Chicken',
    cityId: 'delhi',
    cityName: 'Delhi NCR',
    cuisine: 'North Indian & Mughlai Heritage',
    priceLevel: '₹₹',
    rating: 4.7,
    reviewsCount: 1650,
    imageUrl: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80',
    address: 'Regal Building, Connaught Place, New Delhi 110001',
    description: 'Honoring the authentic 1947 post-partition recipe of Original Butter Chicken and Dal Makhani with rich tandoor bread baskets.',
    features: ['Original 1947 Recipe', 'Family Dining', 'Connaught Place Central', 'Retro Aesthetic'],
    slots: [
      { time: '18:30', available: true },
      { time: '19:00', available: true },
      { time: '19:30', available: true },
      { time: '20:00', available: false },
      { time: '20:30', available: true },
      { time: '21:00', available: true }
    ]
  },
  {
    id: 'comorin-gurugram',
    name: 'Comorin',
    cityId: 'delhi',
    cityName: 'Delhi NCR',
    cuisine: 'Regional Comfort Food & Craft Cocktail Bar',
    priceLevel: '₹₹₹',
    rating: 4.8,
    reviewsCount: 1420,
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
    address: '101, Horizon Plaza, DLF Phase 5, Golf Course Road, Gurugram 122002',
    description: 'All-day restaurant, bar, and lifestyle concept store by EHV Hospitality celebrating all corners of India with house-infused liquors and inventive regional dishes.',
    features: ['In-House Infusions', 'Live Robata & Khichdi Bar', 'Retail Concept Store', 'Terrace Seating'],
    slots: [
      { time: '18:00', available: true },
      { time: '18:30', available: true },
      { time: '19:00', available: true },
      { time: '19:30', available: true },
      { time: '20:00', available: false },
      { time: '20:30', available: true },
      { time: '21:00', available: true }
    ]
  },

  // ==========================================
  // BENGALURU
  // ==========================================
  {
    id: 'karavalli-bengaluru',
    name: 'Karavalli - The Gateway Hotel',
    cityId: 'bengaluru',
    cityName: 'Bengaluru',
    cuisine: 'Coastal South Indian & Seafood',
    priceLevel: '₹₹₹₹',
    rating: 4.9,
    reviewsCount: 1670,
    imageUrl: 'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=800&q=80',
    address: '66 Residency Road, Shanthala Nagar, Ashok Nagar, Bengaluru 560025',
    description: 'Set in a traditional Mangalorean courtyard home, Karavalli showcases authentic home-style recipes from Goa, Mangalore, Coorg, and Kerala cooked on wood fires.',
    features: ['Courtyard Garden', 'Wood-Fire Hearth', 'Fresh Crab & Lobster', 'Sommelier Selection'],
    slots: [
      { time: '12:30', available: true },
      { time: '13:00', available: true },
      { time: '19:00', available: true },
      { time: '19:30', available: false },
      { time: '20:00', available: true },
      { time: '20:30', available: true },
      { time: '21:00', available: true }
    ]
  },
  {
    id: 'toit-indiranagar',
    name: 'Toit Brewpub & Kitchen',
    cityId: 'bengaluru',
    cityName: 'Bengaluru',
    cuisine: 'Craft Brews, Wood-Fired Pizza & Grills',
    priceLevel: '₹₹',
    rating: 4.8,
    reviewsCount: 4200,
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    address: '298, 100 Feet Road, Near KFC Signal, Indiranagar, Bengaluru 560038',
    description: 'Bengaluru’s quintessential microbrewery offering world-class fresh ales (Basmati Blonde, Tint-in-Toit), wood-fired sourdough pizzas, and loaded platters.',
    features: ['Fresh Microbrewery', 'Wood-Fired Pizza', 'Pet Friendly', 'Lively Atmosphere'],
    slots: [
      { time: '17:30', available: true },
      { time: '18:00', available: true },
      { time: '18:30', available: true },
      { time: '19:00', available: false },
      { time: '19:30', available: true },
      { time: '20:00', available: true }
    ]
  },
  {
    id: 'the-fatty-bao-bengaluru',
    name: 'The Fatty Bao',
    cityId: 'bengaluru',
    cityName: 'Bengaluru',
    cuisine: 'Pan-Asian & Izakaya Gastrobar',
    priceLevel: '₹₹₹',
    rating: 4.7,
    reviewsCount: 1450,
    imageUrl: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80',
    address: '610, 12th Main Road, HAL 2nd Stage, Indiranagar, Bengaluru 560008',
    description: 'Playful Asian izakaya serving fluffy open bao buns, steaming ramen broth bowls, hand-crafted dim sums, and signature cocktails on a breezy rooftop.',
    features: ['Rooftop Deck', 'Artisanal Baos & Ramen', 'Bespoke Cocktails', 'Vibrant Murals'],
    slots: [
      { time: '19:00', available: true },
      { time: '19:30', available: true },
      { time: '20:00', available: true },
      { time: '20:30', available: false },
      { time: '21:00', available: true },
      { time: '21:30', available: true }
    ]
  },
  {
    id: 'windmills-craftworks',
    name: 'Windmills Craftworks',
    cityId: 'bengaluru',
    cityName: 'Bengaluru',
    cuisine: 'Global Grills, Craft Beer & Indian Curries',
    priceLevel: '₹₹₹',
    rating: 4.8,
    reviewsCount: 1890,
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    address: '331, Road 5B, EPIP Zone, Whitefield, Bengaluru 560066',
    description: 'An oasis of world-class craft beer, fine jazz performances, floor-to-ceiling library walls, and gourmet kebabs in the heart of Whitefield.',
    features: ['Live Jazz Stage', 'Library Lounge', 'Stout & Hefeweizen', 'Rooftop Terrace'],
    slots: [
      { time: '18:30', available: true },
      { time: '19:00', available: true },
      { time: '19:30', available: true },
      { time: '20:00', available: false },
      { time: '20:30', available: true },
      { time: '21:00', available: true }
    ]
  },
  {
    id: 'nagarjuna-residency',
    name: 'Nagarjuna Restaurant',
    cityId: 'bengaluru',
    cityName: 'Bengaluru',
    cuisine: 'Authentic Andhra Meals & Biryani',
    priceLevel: '₹₹',
    rating: 4.7,
    reviewsCount: 3200,
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
    address: '44/1 Residency Road, Near Mayo Hall, Bengaluru 560025',
    description: 'Beloved Andhra dining tradition serving fiery Gongura Chicken, Andhra Chilli Chicken, Biryani, and unlimited banana leaf vegetarian meals with ghee and gunpowder.',
    features: ['Banana Leaf Meals', 'Famous Andhra Chilli Chicken', 'Family Style', 'Fast Table Turnover'],
    slots: [
      { time: '12:00', available: true },
      { time: '12:30', available: true },
      { time: '13:00', available: false },
      { time: '19:00', available: true },
      { time: '19:30', available: true },
      { time: '20:00', available: true }
    ]
  },
  {
    id: 'vidyarthi-bhavan',
    name: 'Vidyarthi Bhavan (Heritage)',
    cityId: 'bengaluru',
    cityName: 'Bengaluru',
    cuisine: 'Traditional South Indian Heritage',
    priceLevel: '₹',
    rating: 4.8,
    reviewsCount: 5400,
    imageUrl: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80',
    address: '32 Gandhi Bazaar Main Road, Basavanagudi, Bengaluru 560004',
    description: 'Iconic 1943 heritage eatery serving crispy Golden Masala Dosas with dollops of fresh butter, Filter Kaapi, and Kesari Bath.',
    features: ['Est. 1943 Heritage', 'Legendary Crispy Dosa', 'Filter Coffee Master', 'Historic Culture'],
    slots: [
      { time: '08:00', available: true },
      { time: '09:00', available: false },
      { time: '10:00', available: true },
      { time: '17:00', available: true },
      { time: '18:00', available: true }
    ]
  },

  // ==========================================
  // HYDERABAD
  // ==========================================
  {
    id: 'adaa-taj-falaknuma',
    name: 'Adaa - Taj Falaknuma Palace',
    cityId: 'hyderabad',
    cityName: 'Hyderabad',
    cuisine: 'Royal Hyderabadi & Dum Pukht',
    priceLevel: '₹₹₹₹',
    rating: 4.9,
    reviewsCount: 1120,
    imageUrl: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&q=80',
    address: 'Taj Falaknuma Palace, Engine Bowli, Falaknuma, Hyderabad 500053',
    description: 'Dining like the Nizams in a 19th-century hilltop palace. Savor slow-cooked Kache Gosht Ki Biryani, Shikampur kebabs, and delicate saffron desserts.',
    features: ['Palace Grandeur', 'Horse Carriage Arrival', 'Sufi & Live Sitar', 'Royal Nizami Feast'],
    slots: [
      { time: '19:00', available: true },
      { time: '19:30', available: false },
      { time: '20:00', available: true },
      { time: '20:30', available: true },
      { time: '21:00', available: true }
    ]
  },
  {
    id: 'jewel-of-nizam',
    name: 'Jewel of Nizam - The Minar',
    cityId: 'hyderabad',
    cityName: 'Hyderabad',
    cuisine: 'Royal Mughlai & Hyderabadi',
    priceLevel: '₹₹₹₹',
    rating: 4.9,
    reviewsCount: 950,
    imageUrl: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80',
    address: 'The Golkonda Resort, Sagar Mahal Complex, Gandipet, Hyderabad 500075',
    description: 'Set 100 feet above the ground inside an architectural minar tower with Osman Sagar lake views, offering authentic Barkas Mutton, Subz Biryani, and Anokhi Kheer.',
    features: ['100ft Minar View', 'Lakefront Panorama', 'Live Instrumental Music', 'Valet Parking'],
    slots: [
      { time: '19:00', available: true },
      { time: '19:30', available: true },
      { time: '20:00', available: false },
      { time: '20:30', available: true },
      { time: '21:00', available: true }
    ]
  },
  {
    id: 'paradise-heritage-hyderabad',
    name: 'Paradise Heritage Biryani',
    cityId: 'hyderabad',
    cityName: 'Hyderabad',
    cuisine: 'Iconic Hyderabadi Biryani & Kebabs',
    priceLevel: '₹₹',
    rating: 4.7,
    reviewsCount: 5200,
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
    address: 'SD Road, Sappu Bagh Apartment, Jogani, Ramgopalpet, Secunderabad 500003',
    description: 'Since 1953, the ultimate destination for authentic long-grain Hyderabadi Dum Biryani with mirchi ka salan, dahi chutney, and Mutton Seekh Kebabs.',
    features: ['Est. 1953 Heritage', 'Legendary Dum Biryani', 'Fast Service', 'Multi-Floor Seating'],
    slots: [
      { time: '12:30', available: true },
      { time: '13:00', available: true },
      { time: '19:00', available: true },
      { time: '19:30', available: true },
      { time: '20:00', available: false },
      { time: '20:30', available: true },
      { time: '21:00', available: true }
    ]
  },
  {
    id: 'rayalaseema-ruchulu',
    name: 'Rayalaseema Ruchulu',
    cityId: 'hyderabad',
    cityName: 'Hyderabad',
    cuisine: 'Spicy Telugu & Andhra Specialties',
    priceLevel: '₹₹',
    rating: 4.6,
    reviewsCount: 1380,
    imageUrl: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80',
    address: 'Sun Towers, Huzaifa Complex, Jubilee Hills, Hyderabad 500033',
    description: 'Feast on the spicy culinary secrets of Andhra Pradesh: Ragi Mudda with Natukodi Pulusu, Gongura Mutton, and Ulava Charu Biryani.',
    features: ['Grand Telugu Thali', 'Ragi Sangati Specials', 'Family Dining', 'Traditional Decor'],
    slots: [
      { time: '12:30', available: true },
      { time: '13:00', available: true },
      { time: '19:00', available: true },
      { time: '19:30', available: true },
      { time: '20:00', available: true },
      { time: '20:30', available: true }
    ]
  },
  {
    id: 'farzi-cafe-hyderabad',
    name: 'Farzi Cafe - Jubilee Hills',
    cityId: 'hyderabad',
    cityName: 'Hyderabad',
    cuisine: 'Modern Indian Bistro & Molecular Tapas',
    priceLevel: '₹₹₹',
    rating: 4.7,
    reviewsCount: 1650,
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    address: 'Road 36, Jubilee Hills, Hyderabad 500033',
    description: 'Modern spice laboratory illusionist dishes, smoke-infused cocktails, and quirky takes on Dal Chawal Arancini and Butter Chicken Bao.',
    features: ['Molecular Gastronomy', 'Outdoor Deck', 'Cocktail Mixology', 'Live DJ'],
    slots: [
      { time: '18:30', available: true },
      { time: '19:00', available: true },
      { time: '19:30', available: false },
      { time: '20:00', available: true },
      { time: '20:30', available: true },
      { time: '21:00', available: true }
    ]
  },

  // ==========================================
  // KOLKATA
  // ==========================================
  {
    id: 'peter-cat-kolkata',
    name: 'Peter Cat',
    cityId: 'kolkata',
    cityName: 'Kolkata',
    cuisine: 'Continental & Indian Heritage Grills',
    priceLevel: '₹₹',
    rating: 4.8,
    reviewsCount: 4800,
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    address: '18A Park Street, Park Street area, Kolkata 700016',
    description: 'The legendary jewel of Park Street renowned for its world-famous Chelo Kebab served with spiced rice, poached egg, and butter cubes.',
    features: ['Famous Chelo Kebab', 'Vintage Dim-Lit Interiors', 'Park Street Iconic', 'Classic Cocktails'],
    slots: [
      { time: '12:30', available: true },
      { time: '13:00', available: false },
      { time: '18:30', available: true },
      { time: '19:00', available: true },
      { time: '19:30', available: true },
      { time: '20:00', available: false },
      { time: '20:30', available: true }
    ]
  },
  {
    id: '6-ballygunge-place',
    name: '6 Ballygunge Place',
    cityId: 'kolkata',
    cityName: 'Kolkata',
    cuisine: 'Authentic Bengali Gourmet & Thalis',
    priceLevel: '₹₹',
    rating: 4.8,
    reviewsCount: 2900,
    imageUrl: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80',
    address: '6 Ballygunge Place, Ballygunge, Kolkata 700019',
    description: 'Housed in a 100-year-old restored zamindari bungalow, serving nostalgic Bengali culinary gems like Kosha Mangsho, Daab Chingri, and Bhetki Paturi.',
    features: ['Zamindari Bungalow', 'Traditional Thalis', 'Fresh Daab Chingri', 'Valet Parking'],
    slots: [
      { time: '12:30', available: true },
      { time: '13:00', available: true },
      { time: '19:00', available: true },
      { time: '19:30', available: true },
      { time: '20:00', available: false },
      { time: '20:30', available: true }
    ]
  },
  {
    id: 'oh-calcutta',
    name: 'Oh! Calcutta',
    cityId: 'kolkata',
    cityName: 'Kolkata',
    cuisine: 'Royal Bengali & Coastal Delicacies',
    priceLevel: '₹₹₹',
    rating: 4.7,
    reviewsCount: 1650,
    imageUrl: 'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=800&q=80',
    address: 'Forum Mall, 10/3 Elgin Road, Lala Lajpat Rai Sarani, Kolkata 700020',
    description: 'Upscale tribute to the culinary heritage of the City of Joy with Mustard Hilsa, Gondhoraj Chicken, Steamed Bhetki, and tender Nolen Gur Ice Cream.',
    features: ['Hilsa Season Specials', 'Fine Dining Elegance', 'Gondhoraj Flavor Infusions', 'Mall Valet'],
    slots: [
      { time: '13:00', available: true },
      { time: '13:30', available: true },
      { time: '19:30', available: true },
      { time: '20:00', available: true },
      { time: '20:30', available: false },
      { time: '21:00', available: true }
    ]
  },
  {
    id: 'mocambo-kolkata',
    name: 'Mocambo',
    cityId: 'kolkata',
    cityName: 'Kolkata',
    cuisine: 'Continental, Steaks & Heritage European',
    priceLevel: '₹₹',
    rating: 4.7,
    reviewsCount: 3100,
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    address: '25B Park Street, Park Street area, Kolkata 700016',
    description: 'Kolkata’s legendary fine-dining retreat since 1956, renowned for Devilled Crab, Chicken Tetrazzini, Fish Florentine, and Beckti Bell-Meuniere.',
    features: ['Est. 1956 Heritage', 'Live Flambé Service', 'Old Calcutta Glamour', 'Steakhouse Masters'],
    slots: [
      { time: '12:30', available: true },
      { time: '13:00', available: true },
      { time: '18:30', available: true },
      { time: '19:00', available: false },
      { time: '19:30', available: true },
      { time: '20:00', available: true }
    ]
  },
  {
    id: 'flurys-park-street',
    name: 'Flurys Heritage Tearoom',
    cityId: 'kolkata',
    cityName: 'Kolkata',
    cuisine: 'European Cafe & English Breakfast',
    priceLevel: '₹₹',
    rating: 4.6,
    reviewsCount: 3800,
    imageUrl: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&q=80',
    address: '18 Park Street, Kolkata 700071',
    description: 'Iconic 1927 European tearoom patronized by generations for hearty English breakfasts, Darjeeling first-flush teas, rum balls, and patties.',
    features: ['Est. 1927 European Tearoom', 'All-Day English Breakfast', 'Darjeeling Tea Ritual', 'Artisanal Bakery'],
    slots: [
      { time: '09:00', available: true },
      { time: '10:30', available: true },
      { time: '16:00', available: true },
      { time: '17:30', available: true },
      { time: '19:00', available: true }
    ]
  },

  // ==========================================
  // CHENNAI
  // ==========================================
  {
    id: 'southern-spice-taj',
    name: 'Southern Spice - Taj Coromandel',
    cityId: 'chennai',
    cityName: 'Chennai',
    cuisine: 'Royal South Indian & Chettinad Fine Dining',
    priceLevel: '₹₹₹₹',
    rating: 4.9,
    reviewsCount: 1250,
    imageUrl: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80',
    address: 'Taj Coromandel, 37 Mahatma Gandhi Road, Nungambakkam, Chennai 600034',
    description: 'Spectacular temple-inspired dining temple celebrating royal recipes from Tamil Nadu, Kerala, Karnataka, and Andhra with carved pillars and silver thalis.',
    features: ['Temple Architecture', 'Silver Service', 'Chettinad Specialties', 'Live Carnatic Flute'],
    slots: [
      { time: '12:30', available: true },
      { time: '13:00', available: false },
      { time: '19:00', available: true },
      { time: '19:30', available: true },
      { time: '20:00', available: true },
      { time: '20:30', available: false },
      { time: '21:00', available: true }
    ]
  },
  {
    id: 'dakshin-crowne-plaza',
    name: 'Dakshin Restaurant',
    cityId: 'chennai',
    cityName: 'Chennai',
    cuisine: 'Traditional South Indian & Coastal',
    priceLevel: '₹₹₹₹',
    rating: 4.8,
    reviewsCount: 980,
    imageUrl: 'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=800&q=80',
    address: '132 TT Krishnamachari Road, Alwarpet, Chennai 600018',
    description: 'Iconic heritage brand celebrating grandmother’s recipes across the 5 southern states with warm appam counters, Meen Moilee, and filter coffee ceremony.',
    features: ['Live Appam Counter', 'Traditional Nadaswaram Melodies', 'Family Feasts', 'Valet Service'],
    slots: [
      { time: '12:30', available: true },
      { time: '13:00', available: true },
      { time: '19:30', available: true },
      { time: '20:00', available: true },
      { time: '20:30', available: true }
    ]
  },
  {
    id: 'the-marina-chennai',
    name: 'The Marina Fresh Seafood',
    cityId: 'chennai',
    cityName: 'Chennai',
    cuisine: 'Coastal Seafood & Fresh Catch Grills',
    priceLevel: '₹₹₹',
    rating: 4.7,
    reviewsCount: 1400,
    imageUrl: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80',
    address: '39 College Road, Nungambakkam, Chennai 600006',
    description: 'Select your raw fresh catch from the market display—lobster, tiger prawns, seer fish, and mud crab—and choose your cooking style (Tawa, Chettinad, Rava fry).',
    features: ['Market Fresh Display', 'Custom Marinade Prep', 'Coastal Ambiance', 'Air Conditioned'],
    slots: [
      { time: '19:00', available: true },
      { time: '19:30', available: true },
      { time: '20:00', available: false },
      { time: '20:30', available: true },
      { time: '21:00', available: true }
    ]
  },
  {
    id: 'murugan-idli-shop',
    name: 'Murugan Idli Shop',
    cityId: 'chennai',
    cityName: 'Chennai',
    cuisine: 'Authentic Madurai South Indian',
    priceLevel: '₹',
    rating: 4.7,
    reviewsCount: 3600,
    imageUrl: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80',
    address: '46/1 North Usman Road, T. Nagar, Chennai 600017',
    description: 'Pillow-soft steamed idlis, spicy Ghee Podi Idli, crispy onion uthappam, and an assortment of 4 fresh chutneys with piping hot sambar.',
    features: ['Signature Podi Idlis', '4 Chutney Assortment', 'Quick Service', 'Traditional Filter Coffee'],
    slots: [
      { time: '08:00', available: true },
      { time: '09:00', available: true },
      { time: '12:00', available: true },
      { time: '18:00', available: true },
      { time: '19:30', available: true }
    ]
  },
  {
    id: 'annalakshmi-chennai',
    name: 'Annalakshmi Restaurant',
    cityId: 'chennai',
    cityName: 'Chennai',
    cuisine: 'Traditional Sattvic Pure Vegetarian & Thalis',
    priceLevel: '₹₹',
    rating: 4.7,
    reviewsCount: 1800,
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
    address: 'Mayor Ramanathan Salai, Spur Tank Road, Chetpet, Chennai 600031',
    description: 'Culinary temple of vegetarian gastronomy operated by culinary volunteers, serving elaborate traditional Indian feasts with warmth and devotional hospitality.',
    features: ['Pure Vegetarian', 'Elaborate Thali Course', 'Fine Indian Art Decor', 'Calm Setting'],
    slots: [
      { time: '12:00', available: true },
      { time: '12:30', available: true },
      { time: '13:00', available: true },
      { time: '19:00', available: true },
      { time: '19:30', available: true },
      { time: '20:00', available: true }
    ]
  },

  // ==========================================
  // GOA
  // ==========================================
  {
    id: 'gunpowder-goa',
    name: 'Gunpowder',
    cityId: 'goa',
    cityName: 'Goa',
    cuisine: 'Coastal South Indian & Goan Infused',
    priceLevel: '₹₹₹',
    rating: 4.8,
    reviewsCount: 2200,
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    address: 'Saunto Vaddo, Assagao, Goa 403507',
    description: 'Set in a lush Portuguese-era garden bungalow in Assagao, offering fiery Pandi Curry, Kerala beef fry, Malabar parottas, and botanical gin cocktails.',
    features: ['Portuguese Garden Courtyard', 'Boutique Store', 'Craft Gin Cocktails', 'Alfresco Dining'],
    slots: [
      { time: '13:00', available: true },
      { time: '13:30', available: true },
      { time: '19:00', available: true },
      { time: '19:30', available: false },
      { time: '20:00', available: true },
      { time: '20:30', available: true },
      { time: '21:00', available: true }
    ]
  },
  {
    id: 'fishermans-wharf-goa',
    name: "The Fisherman's Wharf",
    cityId: 'goa',
    cityName: 'Goa',
    cuisine: 'Goan Seafood, Peri-Peri & Multi-Cuisine',
    priceLevel: '₹₹₹',
    rating: 4.8,
    reviewsCount: 3100,
    imageUrl: 'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=800&q=80',
    address: 'Near Mobor Beach, River Sal, Cavelossim, Goa 403731',
    description: 'Riverside dining by the River Sal with passing fishing trawlers, live Goan acoustic music, Kingfish recheado, and Crab Xec Xec.',
    features: ['Riverfront View', 'Live Goan Band', 'King Prawns & Mud Crab', 'Open Air Sunset Deck'],
    slots: [
      { time: '13:00', available: true },
      { time: '18:30', available: true },
      { time: '19:00', available: true },
      { time: '19:30', available: false },
      { time: '20:00', available: true },
      { time: '20:30', available: true }
    ]
  },
  {
    id: 'mums-kitchen-panaji',
    name: "Mum's Kitchen",
    cityId: 'goa',
    cityName: 'Goa',
    cuisine: 'Traditional Goan Catholic & Hindu Heritage',
    priceLevel: '₹₹₹',
    rating: 4.7,
    reviewsCount: 1680,
    imageUrl: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80',
    address: '854 Martin’s Building, DB Marg, Miramar, Panaji, Goa 403001',
    description: 'Dedicated to preserving endangered traditional recipes gathered directly from Goan mothers across both Christian and Hindu households.',
    features: ['Preserved Goan Heritage Recipes', 'Pork Vindalho & Sorpotel', 'Miramar Promenade', 'Indoor & Courtyard'],
    slots: [
      { time: '13:00', available: true },
      { time: '13:30', available: true },
      { time: '19:30', available: true },
      { time: '20:00', available: true },
      { time: '20:30', available: true }
    ]
  },
  {
    id: 'thalassa-goa',
    name: 'Thalassa Greek Taverna',
    cityId: 'goa',
    cityName: 'Goa',
    cuisine: 'Greek Mediterranean & Sunset Grill',
    priceLevel: '₹₹₹₹',
    rating: 4.9,
    reviewsCount: 3400,
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    address: '301/1, Vaddy, Siolim, Goa 403517',
    description: 'Goa’s most celebrated sunset dining experience perched on the Siolim backwaters, featuring Greek Souvlaki, grilled calamari, live fire dancers, and Sirtaki dancing.',
    features: ['Iconic Sunset Panorama', 'Fire Dancing Shows', 'Greek Mediterranean Mezze', 'Waterfront Deck'],
    slots: [
      { time: '17:30', available: true },
      { time: '18:00', available: false },
      { time: '19:30', available: true },
      { time: '20:00', available: true },
      { time: '20:30', available: false },
      { time: '21:00', available: true }
    ]
  },
  {
    id: 'vinayak-assagao',
    name: 'Vinayak Family Restaurant',
    cityId: 'goa',
    cityName: 'Goa',
    cuisine: 'Local Goan Fish Thali & Seafood',
    priceLevel: '₹',
    rating: 4.7,
    reviewsCount: 2800,
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
    address: 'House 252, Main Road, Assagao, Goa 403507',
    description: 'Unpretentious village restaurant overlooking paddy fields, famous for its unbeatable Goan Fish Curry Thali, Chonak Rava fry, and Crab Sukka.',
    features: ['Scenic Paddy Views', 'Goan Fish Thali', 'Crispy Rava Fry', 'Rustic Charm'],
    slots: [
      { time: '12:00', available: true },
      { time: '12:30', available: true },
      { time: '13:00', available: false },
      { time: '19:00', available: true },
      { time: '19:30', available: true },
      { time: '20:00', available: true }
    ]
  },

  // ==========================================
  // JAIPUR
  // ==========================================
  {
    id: '1135-ad-amer',
    name: '1135 AD - Amer Fort',
    cityId: 'jaipur',
    cityName: 'Jaipur',
    cuisine: 'Regal Rajput & Royal Mughlai',
    priceLevel: '₹₹₹₹',
    rating: 4.9,
    reviewsCount: 1650,
    imageUrl: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&q=80',
    address: 'Level 2, Jaleb Chowk, Amer Fort, Jaipur 302001',
    description: 'Dine inside the 16th-century Amer Fort surrounded by pure gold-enameled walls, crystal chandeliers, live sitar, and authentic royal recipes of Rajasthan.',
    features: ['Amer Fort Palace Location', 'Pure Gold Wall Gilding', 'Royal Thali in Silverware', 'Live Classical Sitar'],
    slots: [
      { time: '19:00', available: true },
      { time: '19:30', available: false },
      { time: '20:00', available: true },
      { time: '20:30', available: true },
      { time: '21:00', available: true }
    ]
  },
  {
    id: 'lmb-johari-bazaar',
    name: 'Laxmi Mishthan Bhandar (LMB)',
    cityId: 'jaipur',
    cityName: 'Jaipur',
    cuisine: 'Authentic Rajasthani Dal Baati & Sweets',
    priceLevel: '₹₹',
    rating: 4.7,
    reviewsCount: 4100,
    imageUrl: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80',
    address: '98-101 Johari Bazaar, Bapu Bazaar, Pink City, Jaipur 302003',
    description: 'Historic 1727 institution in the walled Pink City famous for Royal Rajasthani Thali with Dal Baati Churma, Gatte ki Sabzi, Pyaaz Kachori, and Paneer Ghewar.',
    features: ['Est. 1727 Heritage', 'Pure Vegetarian Rajasthani Thali', 'Signature Paneer Ghewar', 'Pink City Central'],
    slots: [
      { time: '12:00', available: true },
      { time: '13:00', available: true },
      { time: '19:00', available: true },
      { time: '19:30', available: true },
      { time: '20:00', available: false },
      { time: '20:30', available: true }
    ]
  },
  {
    id: 'baradari-city-palace',
    name: 'Baradari Restaurant - City Palace',
    cityId: 'jaipur',
    cityName: 'Jaipur',
    cuisine: 'Modern Rajasthani & Contemporary European',
    priceLevel: '₹₹₹',
    rating: 4.8,
    reviewsCount: 1100,
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    address: 'Jalebi Chowk, City Palace, Pink City, Jaipur 302002',
    description: 'Designed within the historical marble courtyards of the Jaipur Royal Family’s City Palace, featuring signature Laal Maas tortellini and saffron cocktails.',
    features: ['City Palace Courtyard', 'Royal Architecture', 'Modern Gastronomy', 'Courtyard Water Features'],
    slots: [
      { time: '12:30', available: true },
      { time: '13:00', available: true },
      { time: '19:00', available: true },
      { time: '19:30', available: true },
      { time: '20:00', available: false },
      { time: '20:30', available: true }
    ]
  },
  {
    id: 'handi-mi-road',
    name: 'Handi Restaurant',
    cityId: 'jaipur',
    cityName: 'Jaipur',
    cuisine: 'Rajasthani Laal Maas & Handi Meat',
    priceLevel: '₹₹',
    rating: 4.6,
    reviewsCount: 2300,
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    address: 'Maya Mansion, Opposite GPO, MI Road, Jaipur 302001',
    description: 'Renowned for slow-cooked earthen pot Handi Meat, spicy fiery Laal Maas with mathania chillies, and charcoal seekh kebabs on MI Road.',
    features: ['Clay Pot Handi Cooking', 'Authentic Mathania Chillies', 'Rooftop Section', 'Tandoori Grills'],
    slots: [
      { time: '19:00', available: true },
      { time: '19:30', available: true },
      { time: '20:00', available: true },
      { time: '20:30', available: false },
      { time: '21:00', available: true }
    ]
  },
  {
    id: 'peacock-rooftop-jaipur',
    name: 'Peacock Rooftop Restaurant',
    cityId: 'jaipur',
    cityName: 'Jaipur',
    cuisine: 'Eclectic North Indian & Mughlai',
    priceLevel: '₹₹',
    rating: 4.7,
    reviewsCount: 1950,
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
    address: 'Hotel Pearl Palace, 51 Hathroi Fort, Hari Kishan Somani Marg, Gopalbari, Jaipur 302001',
    description: 'Charming multi-level rooftop decorated with Rajasthani handicrafts, lush plants, and fairy lights, offering fresh curries, tandoor bakes, and chai.',
    features: ['Rooftop Fairy Lights', 'Handicraft Decor', 'Live Folk Musicians', 'Relaxed Vibe'],
    slots: [
      { time: '18:30', available: true },
      { time: '19:00', available: true },
      { time: '19:30', available: true },
      { time: '20:00', available: true },
      { time: '20:30', available: true }
    ]
  },

  // ==========================================
  // PUNE
  // ==========================================
  {
    id: 'malaka-spice-pune',
    name: 'Malaka Spice',
    cityId: 'pune',
    cityName: 'Pune',
    cuisine: 'Southeast Asian Street Food & Farm to Table',
    priceLevel: '₹₹₹',
    rating: 4.8,
    reviewsCount: 2800,
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    address: 'Lane 5, Koregaon Park, Pune 411001',
    description: 'Eclectic open-air restaurant and art gallery serving fresh organic ingredients from their own farm across Thai, Vietnamese, Malaysian, and Indonesian recipes.',
    features: ['Organic Farm Sourced', 'Art Gallery Dining', 'Alfresco Garden Vibe', 'Craft Beers'],
    slots: [
      { time: '12:30', available: true },
      { time: '13:00', available: true },
      { time: '19:00', available: true },
      { time: '19:30', available: false },
      { time: '20:00', available: true },
      { time: '20:30', available: true },
      { time: '21:00', available: true }
    ]
  },
  {
    id: 'vaishali-fc-road',
    name: 'Vaishali Restaurant',
    cityId: 'pune',
    cityName: 'Pune',
    cuisine: 'Iconic South Indian & Puneri Cafe',
    priceLevel: '₹',
    rating: 4.7,
    reviewsCount: 6100,
    imageUrl: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80',
    address: '1218/1 Fergusson College Road, Shivajinagar, Pune 411004',
    description: 'Pune’s most legendary gathering hub since 1949 on FC Road, beloved for Mysur Cheese Masala Dosa, Sev Potato Dahi Puri, and froth-topped Filter Coffee.',
    features: ['Est. 1949 Cultural Landmark', 'Open Garden Seating', 'Special SPDP & Dosa', 'Fast Counter Service'],
    slots: [
      { time: '08:00', available: true },
      { time: '09:30', available: true },
      { time: '17:00', available: true },
      { time: '18:30', available: true },
      { time: '20:00', available: true }
    ]
  },
  {
    id: 'shabree-fc-road',
    name: 'Shabree Maharashtrian Thali',
    cityId: 'pune',
    cityName: 'Pune',
    cuisine: 'Authentic Maharashtrian Thali',
    priceLevel: '₹₹',
    rating: 4.6,
    reviewsCount: 2200,
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
    address: '1199/1A FC Road, Shivajinagar, Pune 411004',
    description: 'Immerse yourself in a traditional Maharashtrian village meal with Pithla Bhakri, Puran Poli, Bharli Vangi, Kothimbir Vadi, and Solkadhi in copper tableware.',
    features: ['Traditional Maharashtrian Thali', 'Unlimited Course', 'Copper Utensil Service', 'Pure Veg Options'],
    slots: [
      { time: '12:00', available: true },
      { time: '12:30', available: true },
      { time: '13:00', available: true },
      { time: '19:30', available: true },
      { time: '20:00', available: false },
      { time: '20:30', available: true }
    ]
  },
  {
    id: 'the-sassy-spoon-pune',
    name: 'The Sassy Spoon',
    cityId: 'pune',
    cityName: 'Pune',
    cuisine: 'European Bistro & Artisanal Cocktails',
    priceLevel: '₹₹₹',
    rating: 4.7,
    reviewsCount: 1400,
    imageUrl: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=800&q=80',
    address: 'Sanskriti Lifestyle Complex, Lane 7, Koregaon Park, Pune 411001',
    description: 'Chic European bistro offering house-made pastas, braised meats, vibrant salads, and signature French desserts in a sunlit conservatory.',
    features: ['Chic Conservatory Decor', 'Pastas & Flatbreads', 'Craft Mixology', 'Pet Friendly Garden'],
    slots: [
      { time: '12:30', available: true },
      { time: '13:00', available: true },
      { time: '19:00', available: true },
      { time: '19:30', available: true },
      { time: '20:00', available: true },
      { time: '20:30', available: true }
    ]
  },
  {
    id: 'arthurs-theme-pune',
    name: "Arthur's Theme",
    cityId: 'pune',
    cityName: 'Pune',
    cuisine: 'Continental & European Fine Dining',
    priceLevel: '₹₹₹',
    rating: 4.7,
    reviewsCount: 1600,
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    address: '2 Vrindavan Apartment, Lane 6, Koregaon Park, Pune 411001',
    description: 'A cozy European culinary classic where every dish is named after European monarchs and royalty, renowned for steaks, crepes, and fondue.',
    features: ['European Classical Setting', 'Signature Royal Fondue', 'Wine Selection', 'Fine Steaks'],
    slots: [
      { time: '13:00', available: true },
      { time: '19:00', available: true },
      { time: '19:30', available: false },
      { time: '20:00', available: true },
      { time: '20:30', available: true }
    ]
  },

  // ==========================================
  // AHMEDABAD
  // ==========================================
  {
    id: 'agashiye-ahmedabad',
    name: 'Agashiye - The House of MG',
    cityId: 'ahmedabad',
    cityName: 'Ahmedabad',
    cuisine: 'Royal Heritage Gujarati Thali',
    priceLevel: '₹₹₹',
    rating: 4.9,
    reviewsCount: 2900,
    imageUrl: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80',
    address: 'The House of MG, Opp. Sidi Saiyyed Mosque, Lal Darwaja, Ahmedabad 380001',
    description: 'Set on the sprawling heritage rooftop of a 1924 mansion, Agashiye (meaning "on the terrace" in Gujarati) serves an exquisite multi-course royal Gujarati feast.',
    features: ['Rooftop Heritage Terrace', 'Grand Silver Thali', 'Heritage Mansion 1924', 'Live Sitar & Churning'],
    slots: [
      { time: '12:00', available: true },
      { time: '12:30', available: true },
      { time: '13:00', available: false },
      { time: '19:00', available: true },
      { time: '19:30', available: true },
      { time: '20:00', available: false },
      { time: '20:30', available: true }
    ]
  },
  {
    id: 'vishalla-ahmedabad',
    name: 'Vishalla Traditional Dining',
    cityId: 'ahmedabad',
    cityName: 'Ahmedabad',
    cuisine: 'Village Style Gujarati Feast',
    priceLevel: '₹₹',
    rating: 4.7,
    reviewsCount: 3300,
    imageUrl: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
    address: 'Opposite Vasna Tol Naka, Vasna, Ahmedabad 380055',
    description: 'Rustic open-air village dining experience on wooden low tables and clay floors, with folk dancers, puppet shows, and unlimited smoky wood-fired Gujarati delicacies.',
    features: ['Open Air Village Theme', 'Utensils Museum', 'Live Folk Dance & Music', 'Clay Pot Feasts'],
    slots: [
      { time: '18:30', available: true },
      { time: '19:00', available: true },
      { time: '19:30', available: true },
      { time: '20:00', available: false },
      { time: '20:30', available: true }
    ]
  },
  {
    id: 'gordhan-thal-ahmedabad',
    name: 'Gordhan Thal',
    cityId: 'ahmedabad',
    cityName: 'Ahmedabad',
    cuisine: 'Unlimited Gujarati & Rajasthani Thali',
    priceLevel: '₹₹',
    rating: 4.7,
    reviewsCount: 2600,
    imageUrl: 'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80',
    address: 'Shapath 3, Ground Floor, SG Highway, Bodakdev, Ahmedabad 380054',
    description: 'Celebrated culinary destination for unlimited Gujarati and Marwari thalis, featuring Dhokla, Khandvi, Undhiyu, Dal Baati, Shrikhand, and warm Rotlis with ghee.',
    features: ['Pure Vegetarian', 'Unlimited Grand Thali', 'Fast Family Service', 'SG Highway Hub'],
    slots: [
      { time: '11:30', available: true },
      { time: '12:30', available: true },
      { time: '13:30', available: true },
      { time: '19:00', available: true },
      { time: '19:30', available: true },
      { time: '20:00', available: true }
    ]
  },
  {
    id: 'under-the-neem-tree',
    name: 'Under The Neem Tree',
    cityId: 'ahmedabad',
    cityName: 'Ahmedabad',
    cuisine: 'Progressive Farm-to-Table & North Indian',
    priceLevel: '₹₹₹₹',
    rating: 4.8,
    reviewsCount: 1150,
    imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    address: 'Taj Skyline, Sindhu Bhavan Road, Bodakdev, Ahmedabad 380058',
    description: 'Set under tranquil neem trees in luxury surrounds, offering progressive Indian and organic seasonal dishes crafted with modern finesse.',
    features: ['Neem Garden Courtyard', 'Farm-to-Fork Ingredients', 'Luxury Taj Skyline Ambiance', 'Mocktail Lounge'],
    slots: [
      { time: '12:30', available: true },
      { time: '13:00', available: true },
      { time: '19:30', available: true },
      { time: '20:00', available: true },
      { time: '20:30', available: false },
      { time: '21:00', available: true }
    ]
  },
  {
    id: 'manek-chowk-gourmet',
    name: 'Manek Chowk Heritage Table',
    cityId: 'ahmedabad',
    cityName: 'Ahmedabad',
    cuisine: 'Night Market Gourmet & Street Feasts',
    priceLevel: '₹',
    rating: 4.6,
    reviewsCount: 4500,
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    address: 'Manek Chowk, Old City, Ahmedabad 380001',
    description: 'Ahmedabad’s most electrifying night food feast: Gwalior Butter Pav Bhaji, Chocolate & Pineapple Cheese Sandwiches, Kulfi faloodas, and live griddles.',
    features: ['Historic Old City', 'Night Food Extravaganza', 'Famous Butter Pav Bhaji', 'Live Griddle Tawa'],
    slots: [
      { time: '19:30', available: true },
      { time: '20:00', available: true },
      { time: '20:30', available: true },
      { time: '21:00', available: true },
      { time: '21:30', available: true }
    ]
  }
];

export const DEFAULT_USERS: UserAccount[] = [
  {
    id: 'user-aarav',
    name: 'Aarav Sharma',
    email: 'aarav.sharma@mumbaifoodie.in',
    phone: '+91 98200 12345',
    city: 'Mumbai',
    dietary: ['Pure Vegetarian', 'Window Seating'],
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    membershipLevel: 'Gourmet Club VIP',
    createdAt: '2026-01-15T10:00:00.000Z',
  },
  {
    id: 'user-priya',
    name: 'Priya Patel',
    email: 'priya.patel@delhibites.in',
    phone: '+91 98110 54321',
    city: 'Delhi NCR',
    dietary: ['Jain Friendly Options', 'Non-Alcoholic'],
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80',
    membershipLevel: 'Epicurean Member',
    createdAt: '2026-02-20T12:00:00.000Z',
  },
  {
    id: 'user-vikram',
    name: 'Vikram Sen',
    email: 'vikram.sen@bangalorebrew.in',
    phone: '+91 98450 67890',
    city: 'Bengaluru',
    dietary: ['Outdoor Terrace', 'Craft Beer Lover'],
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    membershipLevel: 'Culinary Connoisseur',
    createdAt: '2026-03-10T14:30:00.000Z',
  }
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'bmt-10821',
    referenceNumber: '#BMT-10821',
    userId: 'user-aarav',
    restaurantId: 'the-bombay-canteen',
    restaurantName: 'The Bombay Canteen',
    restaurantImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    restaurantAddress: 'Unit 1, Process House, Kamala Mills, Lower Parel, Mumbai',
    restaurantCuisine: 'Modern Indian & Regional Tapas',
    date: '2026-10-24',
    time: '19:30',
    guests: 4,
    seatingPreference: 'Outdoor Garden Terrace',
    dinerName: 'Aarav Sharma',
    dinerPhone: '+91 98200 12345',
    dinerEmail: 'aarav.sharma@mumbaifoodie.in',
    specialRequests: 'Outdoor verandah table for anniversary celebration',
    createdAt: new Date().toISOString(),
    status: 'confirmed'
  },
  {
    id: 'bmt-20419',
    referenceNumber: '#BMT-20419',
    userId: 'user-aarav',
    restaurantId: 'trishna-mumbai',
    restaurantName: 'Trishna',
    restaurantImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
    restaurantAddress: '7, Sai Baba Marg, Kala Ghoda, Fort, Mumbai',
    restaurantCuisine: 'Coastal Mangalorean & Seafood',
    date: '2026-09-15',
    time: '20:00',
    guests: 2,
    seatingPreference: 'Indoor Dining',
    dinerName: 'Aarav Sharma',
    dinerPhone: '+91 98200 12345',
    dinerEmail: 'aarav.sharma@mumbaifoodie.in',
    specialRequests: 'Butter Pepper Garlic Crab recommendation',
    createdAt: '2026-08-20T11:00:00.000Z',
    status: 'completed'
  }
];

export const INITIAL_REVIEWS: RestaurantReview[] = [
  {
    id: 'rev-1',
    restaurantId: 'the-bombay-canteen',
    userId: 'user-aarav',
    userName: 'Aarav Sharma',
    userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    rating: 5,
    comment: 'The eggs Kejriwal and Canteen cocktails are world-class! Seamless hostess table check-in with BookMyTable.',
    date: '2026-08-22',
    visitType: 'Dinner',
  },
  {
    id: 'rev-2',
    restaurantId: 'the-bombay-canteen',
    userId: 'user-priya',
    userName: 'Priya Patel',
    userAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80',
    rating: 5,
    comment: 'Exceptional hospitality. The seasonal tasting menu blew us away. Highly recommend reserving in advance!',
    date: '2026-08-18',
    visitType: 'Celebration',
  },
  {
    id: 'rev-3',
    restaurantId: 'bukhara-delhi',
    userId: 'user-priya',
    userName: 'Priya Patel',
    userAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80',
    rating: 5,
    comment: 'The Dal Bukhara slow cooked for 18 hours with Sikandari Raan is pure heritage perfection. Unmatched.',
    date: '2026-08-10',
    visitType: 'Dinner',
  },
  {
    id: 'rev-4',
    restaurantId: 'toit-brewpub-bengaluru',
    userId: 'user-vikram',
    userName: 'Vikram Sen',
    userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    rating: 5,
    comment: 'Tin Man Wit with woodfired sourdough pizza on the breezy balcony is Bengaluru living at its finest.',
    date: '2026-08-25',
    visitType: 'Casual',
  }
];

