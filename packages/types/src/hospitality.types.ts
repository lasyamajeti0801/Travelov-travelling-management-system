export enum HotelPropertyType {
  RESORT = 'RESORT',
  HOTEL = 'HOTEL',
  HERITAGE_HAVELI = 'HERITAGE_HAVELI',
  BOUTIQUE = 'BOUTIQUE',
  HOMESTAY = 'HOMESTAY',
  HOSTEL = 'HOSTEL',
  VILLA = 'VILLA',
  BEACH_HUT = 'BEACH_HUT'
}

export enum HotelStarRating {
  ONE_STAR = 1,
  TWO_STAR = 2,
  THREE_STAR = 3,
  FOUR_STAR = 4,
  FIVE_STAR = 5
}

export interface HotelAmenity {
  id: string;
  name: string;
  iconName: string;
  category: 'GENERAL' | 'ROOM' | 'WELLNESS' | 'DINING' | 'BUSINESS';
}

export interface HotelRoom {
  id: string;
  hotelId: string;
  name: string;
  roomType: 'STANDARD' | 'DELUXE' | 'SUPERIOR' | 'SUITE' | 'VILLA_ROOM' | 'DORM_BED';
  maxOccupancyAdults: number;
  maxOccupancyChildren: number;
  bedConfiguration: string;
  basePricePerNight: number;
  taxPercentage: number;
  hasFreeBreakfast: boolean;
  hasFreeCancellation: boolean;
  cancellationDeadlineHours: number;
  amenityNames: string[];
  totalInventory: number;
  availableInventory: number;
  photoUrls: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Hotel {
  id: string;
  destinationId: string;
  partnerId?: string;
  name: string;
  propertyType: HotelPropertyType;
  starRating: HotelStarRating;
  ratingAverage: number;
  ratingCount: number;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  latitude: number;
  longitude: number;
  description: string;
  checkInTime: string;
  checkOutTime: string;
  minPricePerNight: number;
  maxPricePerNight: number;
  heroImageUrl: string;
  galleryUrls: string[];
  amenities: HotelAmenity[];
  rooms?: HotelRoom[];
  policies: string[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export enum RestaurantPriceTier {
  BUDGET = '₹',         // Under 300 per person
  MODERATE = '₹₹',      // 300 - 800 per person
  EXPENSIVE = '₹₹₹',    // 800 - 1800 per person
  FINE_DINING = '₹₹₹₹'  // 1800+ per person
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  category: 'STARTER' | 'MAIN_COURSE' | 'BREAD_RICE' | 'DESSERT' | 'BEVERAGE' | 'SPECIAL';
  name: string;
  description?: string;
  price: number;
  isVegetarian: boolean;
  isVegan: boolean;
  isHalal: boolean;
  isJainFriendly: boolean;
  isGlutenFree: boolean;
  isChefSpecial: boolean;
  spicinessLevel: 0 | 1 | 2 | 3;
}

export interface Restaurant {
  id: string;
  destinationId: string;
  partnerId?: string;
  name: string;
  tagline?: string;
  cuisines: string[];
  priceTier: RestaurantPriceTier;
  averageCostForTwo: number;
  ratingAverage: number;
  ratingCount: number;
  address: string;
  city: string;
  latitude: number;
  longitude: number;
  openingTime: string; // HH:mm
  closingTime: string; // HH:mm
  peakMealTypes: ('BREAKFAST' | 'LUNCH' | 'DINNER' | 'LATE_NIGHT')[];
  features: string[]; // e.g. "Outdoor Seating", "Live Music", "Sea View"
  heroImageUrl: string;
  menu?: MenuItem[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
