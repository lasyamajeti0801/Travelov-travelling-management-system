import { HotelPropertyType, HotelStarRating } from '@travelov/types';

export class HotelEntity {
  id!: string;
  destinationId!: string;
  partnerId?: string;
  name!: string;
  propertyType!: HotelPropertyType;
  starRating!: HotelStarRating;
  ratingAverage = 4.0;
  ratingCount = 0;
  address!: string;
  city!: string;
  state!: string;
  postalCode?: string;
  latitude!: number;
  longitude!: number;
  description!: string;
  checkInTime = '14:00';
  checkOutTime = '11:00';
  minPricePerNight!: number;
  maxPricePerNight!: number;
  heroImageUrl!: string;
  galleryUrls: string[] = [];
  amenities: Record<string, unknown> = {};
  policies: string[] = [];
  isActive = true;
  createdAt: Date = new Date();
  updatedAt: Date = new Date();

  constructor(partial?: Partial<HotelEntity>) {
    if (partial) {
      Object.assign(this, partial);
    }
  }
}
