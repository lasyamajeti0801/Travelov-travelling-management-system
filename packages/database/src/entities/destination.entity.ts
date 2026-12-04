import { DestinationCategory } from '@travelov/types';

export class DestinationEntity {
  id!: string;
  name!: string;
  state!: string;
  country = 'India';
  category!: DestinationCategory;
  tagline!: string;
  description!: string;
  latitude!: number;
  longitude!: number;
  altitudeMeters?: number;
  popularFor: string[] = [];
  bestTimeToVisit!: string;
  recommendedDurationDays = 4;
  idealBudgetTier: 'BUDGET' | 'MID_RANGE' | 'LUXURY' = 'MID_RANGE';
  averageDailyCostPerPerson!: number;
  airportCode?: string;
  nearestRailwayStation?: string;
  coverImageUrl!: string;
  galleryUrls: string[] = [];
  isActive = true;
  searchTags: string[] = [];
  createdAt: Date = new Date();
  updatedAt: Date = new Date();

  constructor(partial?: Partial<DestinationEntity>) {
    if (partial) {
      Object.assign(this, partial);
    }
  }
}
