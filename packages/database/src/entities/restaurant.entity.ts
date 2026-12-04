import { RestaurantPriceTier } from '@travelov/types';

export class RestaurantEntity {
  id!: string;
  destinationId!: string;
  partnerId?: string;
  name!: string;
  tagline?: string;
  cuisines: string[] = [];
  priceTier!: RestaurantPriceTier;
  averageCostForTwo!: number;
  ratingAverage = 4.0;
  ratingCount = 0;
  address!: string;
  city!: string;
  latitude!: number;
  longitude!: number;
  openingTime!: string;
  closingTime!: string;
  peakMealTypes: string[] = [];
  features: string[] = [];
  heroImageUrl!: string;
  isActive = true;
  createdAt: Date = new Date();
  updatedAt: Date = new Date();

  constructor(partial?: Partial<RestaurantEntity>) {
    if (partial) {
      Object.assign(this, partial);
    }
  }
}
