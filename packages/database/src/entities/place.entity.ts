import { PlaceCategory, ActivityCategory } from '@travelov/types';

export class TouristPlaceEntity {
  id!: string;
  destinationId!: string;
  name!: string;
  category!: PlaceCategory;
  description!: string;
  historicalSignificance?: string;
  latitude!: number;
  longitude!: number;
  address!: string;
  entryFeeDomestic = 0;
  entryFeeForeigner = 0;
  entryFeeCamera = 0;
  estimatedDurationMinutes = 90;
  ratingAverage = 4.2;
  ratingCount = 0;
  popularityScore = 80;
  bestTimeToVisitDayPeriod = 'MORNING';
  photographyAllowed = true;
  guidedToursAvailable = false;
  heroImageUrl!: string;
  galleryUrls: string[] = [];
  isActive = true;
  createdAt: Date = new Date();
  updatedAt: Date = new Date();

  constructor(partial?: Partial<TouristPlaceEntity>) {
    if (partial) {
      Object.assign(this, partial);
    }
  }
}

export class ActivityEntity {
  id!: string;
  destinationId!: string;
  partnerId?: string;
  name!: string;
  category!: ActivityCategory;
  description!: string;
  durationMinutes!: number;
  pricePerPerson!: number;
  ratingAverage = 4.5;
  ratingCount = 0;
  minimumAge = 5;
  difficultyLevel = 'EASY';
  includedItems: string[] = [];
  excludedItems: string[] = [];
  safetyGuidelines: string[] = [];
  meetingPointAddress!: string;
  latitude!: number;
  longitude!: number;
  maxParticipantsPerSlot = 20;
  availableSlotTimes: string[] = [];
  heroImageUrl!: string;
  isActive = true;
  createdAt: Date = new Date();
  updatedAt: Date = new Date();

  constructor(partial?: Partial<ActivityEntity>) {
    if (partial) {
      Object.assign(this, partial);
    }
  }
}
