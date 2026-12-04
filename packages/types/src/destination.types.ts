export enum DestinationCategory {
  BEACH = 'BEACH',
  HILL_STATION = 'HILL_STATION',
  HERITAGE_CULTURAL = 'HERITAGE_CULTURAL',
  METROPOLITAN = 'METROPOLITAN',
  PILGRIMAGE = 'PILGRIMAGE',
  WILDLIFE_NATURE = 'WILDLIFE_NATURE',
  ADVENTURE = 'ADVENTURE',
  BACKWATERS = 'BACKWATERS'
}

export interface GeoCoordinates {
  latitude: number;
  longitude: number;
}

export interface WeatherProfile {
  month: number; // 1-12
  avgTempMin: number;
  avgTempMax: number;
  rainfallMm: number;
  seasonName: 'WINTER' | 'SUMMER' | 'MONSOON' | 'POST_MONSOON';
  isPeakSeason: boolean;
}

export interface Destination {
  id: string;
  name: string;
  state: string;
  country: string;
  category: DestinationCategory;
  tagline: string;
  description: string;
  latitude: number;
  longitude: number;
  altitudeMeters?: number;
  popularFor: string[];
  bestTimeToVisit: string;
  recommendedDurationDays: number;
  idealBudgetTier: 'BUDGET' | 'MID_RANGE' | 'LUXURY';
  averageDailyCostPerPerson: number;
  airportCode?: string;
  nearestRailwayStation?: string;
  coverImageUrl: string;
  galleryUrls: string[];
  weatherProfiles?: WeatherProfile[];
  isActive: boolean;
  searchTags: string[];
  createdAt: Date;
  updatedAt: Date;
}
