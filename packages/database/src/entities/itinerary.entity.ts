import { DayPeriod, ItineraryItemCategory } from '@travelov/types';

export class ItineraryItemEntity {
  id!: string;
  itineraryId!: string;
  dayNumber!: number;
  period!: DayPeriod;
  sortOrder!: number;
  category!: ItineraryItemCategory;
  title!: string;
  description?: string;
  referenceId?: string;
  referenceType?: string;
  startTime!: string;
  endTime!: string;
  durationMinutes!: number;
  locationName!: string;
  latitude!: number;
  longitude!: number;
  estimatedCost = 0;
  actualCost?: number;
  currency = 'INR';
  transitMethodFromPrevious?: string;
  transitDistanceMeters?: number;
  transitDurationMinutes?: number;
  isLocked = false;
  bookingId?: string;
  notes?: string;
  createdAt: Date = new Date();
  updatedAt: Date = new Date();

  constructor(partial?: Partial<ItineraryItemEntity>) {
    if (partial) {
      Object.assign(this, partial);
    }
  }
}

export class ItineraryEntity {
  id!: string;
  tripId!: string;
  version = 1;
  isCurrent = true;
  totalDays!: number;
  totalEstimatedCost = 0;
  items: ItineraryItemEntity[] = [];
  createdAt: Date = new Date();
  updatedAt: Date = new Date();

  constructor(partial?: Partial<ItineraryEntity>) {
    if (partial) {
      Object.assign(this, partial);
    }
  }
}
