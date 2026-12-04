export enum PlaceCategory {
  BEACH = 'BEACH',
  HISTORICAL_FORT = 'HISTORICAL_FORT',
  PALACE = 'PALACE',
  MUSEUM = 'MUSEUM',
  RELIGIOUS_TEMPLE = 'RELIGIOUS_TEMPLE',
  RELIGIOUS_CHURCH = 'RELIGIOUS_CHURCH',
  RELIGIOUS_MOSQUE = 'RELIGIOUS_MOSQUE',
  PARK_GARDEN = 'PARK_GARDEN',
  VIEWPOINT = 'VIEWPOINT',
  WATERFALL = 'WATERFALL',
  MARKET_BAZAAR = 'MARKET_BAZAAR',
  LAKE_RIVER = 'LAKE_RIVER',
  WILDLIFE_SANCTUARY = 'WILDLIFE_SANCTUARY'
}

export enum ActivityCategory {
  WATER_SPORTS = 'WATER_SPORTS',
  TREKKING_HIKING = 'TREKKING_HIKING',
  HERITAGE_WALK = 'HERITAGE_WALK',
  BOAT_CRUISE = 'BOAT_CRUISE',
  DESERT_SAFARI = 'DESERT_SAFARI',
  PARAGLIDING = 'PARAGLIDING',
  SCUBA_SNORKELING = 'SCUBA_SNORKELING',
  SPA_AYURVEDA = 'SPA_AYURVEDA',
  CULINARY_WORKSHOP = 'CULINARY_WORKSHOP',
  NIGHTLIFE_PUB_CRAWL = 'NIGHTLIFE_PUB_CRAWL',
  PHOTOGRAPHY_TOUR = 'PHOTOGRAPHY_TOUR',
  CAMPING = 'CAMPING'
}

export interface OperatingHours {
  dayOfWeek: 0 | 1 | 2 | 3 | 4 | 5 | 6; // 0=Sunday
  opensAt: string; // HH:mm
  closesAt: string; // HH:mm
  isClosed: boolean;
}

export interface TouristPlace {
  id: string;
  destinationId: string;
  name: string;
  category: PlaceCategory;
  description: string;
  historicalSignificance?: string;
  latitude: number;
  longitude: number;
  address: string;
  entryFeeDomestic: number;
  entryFeeForeigner: number;
  entryFeeCamera: number;
  estimatedDurationMinutes: number;
  ratingAverage: number;
  ratingCount: number;
  popularityScore: number; // 0-100
  bestTimeToVisitDayPeriod: 'EARLY_MORNING' | 'MORNING' | 'AFTERNOON' | 'SUNSET' | 'NIGHT';
  photographyAllowed: boolean;
  guidedToursAvailable: boolean;
  heroImageUrl: string;
  galleryUrls: string[];
  operatingHours?: OperatingHours[];
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Activity {
  id: string;
  destinationId: string;
  partnerId?: string;
  name: string;
  category: ActivityCategory;
  description: string;
  durationMinutes: number;
  pricePerPerson: number;
  ratingAverage: number;
  ratingCount: number;
  minimumAge: number;
  difficultyLevel: 'EASY' | 'MODERATE' | 'CHALLENGING' | 'EXTREME';
  includedItems: string[];
  excludedItems: string[];
  safetyGuidelines: string[];
  meetingPointAddress: string;
  latitude: number;
  longitude: number;
  maxParticipantsPerSlot: number;
  availableSlotTimes: string[]; // e.g. ["07:00", "10:30", "15:00"]
  heroImageUrl: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
