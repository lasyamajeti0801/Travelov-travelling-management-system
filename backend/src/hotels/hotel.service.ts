import * as fs from 'fs';
import * as path from 'path';
import { Hotel, HotelRoom } from '@travelov/types';
import { NotFoundException } from '../common/http.exceptions';

export class HotelService {
  private static cachedHotels: Hotel[] | null = null;

  private static loadHotels(): Hotel[] {
    if (this.cachedHotels) return this.cachedHotels;
    const filePath = path.join(process.cwd(), 'data', 'hotels', 'hotels.data.json');
    if (fs.existsSync(filePath)) {
      const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
      this.cachedHotels = data;
      return data;
    }
    return [];
  }

  static async searchHotels(filter?: {
    destinationId?: string;
    city?: string;
    minStarRating?: number;
    maxPricePerNight?: number;
    propertyType?: string;
  }): Promise<Hotel[]> {
    let hotels = this.loadHotels();

    if (filter?.destinationId) {
      hotels = hotels.filter(h => h.destinationId === filter.destinationId);
    }
    if (filter?.city) {
      hotels = hotels.filter(h => h.city.toLowerCase() === filter.city!.toLowerCase());
    }
    if (filter?.minStarRating) {
      hotels = hotels.filter(h => h.starRating >= filter.minStarRating!);
    }
    if (filter?.maxPricePerNight) {
      hotels = hotels.filter(h => h.minPricePerNight <= filter.maxPricePerNight!);
    }
    if (filter?.propertyType) {
      hotels = hotels.filter(h => h.propertyType === filter.propertyType);
    }

    return hotels;
  }

  static async getHotelById(hotelId: string): Promise<Hotel> {
    const hotels = this.loadHotels();
    const hotel = hotels.find(h => h.id === hotelId);
    if (!hotel) {
      throw new NotFoundException(`Hotel with ID '${hotelId}' not found`);
    }
    return hotel;
  }

  static async getRoomsForHotel(hotelId: string): Promise<HotelRoom[]> {
    await this.getHotelById(hotelId);
    // Generate realistic room options for this hotel
    const hotel = (await this.getHotelById(hotelId));
    return [
      {
        id: `room-${hotelId}-std`,
        hotelId,
        name: 'Deluxe Heritage Room',
        roomType: 'DELUXE',
        maxOccupancyAdults: 2,
        maxOccupancyChildren: 1,
        bedConfiguration: '1 King Bed',
        basePricePerNight: hotel.minPricePerNight,
        taxPercentage: 12.0,
        hasFreeBreakfast: true,
        hasFreeCancellation: true,
        cancellationDeadlineHours: 24,
        amenityNames: ['Air Conditioning', 'Flat-screen TV', 'Mini Bar', 'Tea/Coffee Maker'],
        totalInventory: 12,
        availableInventory: 7,
        photoUrls: [hotel.heroImageUrl],
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: `room-${hotelId}-ste`,
        hotelId,
        name: 'Executive Panoramic Suite',
        roomType: 'SUITE',
        maxOccupancyAdults: 3,
        maxOccupancyChildren: 2,
        bedConfiguration: '1 King Bed + 1 Sofa Bed',
        basePricePerNight: Math.round(hotel.minPricePerNight * 1.6),
        taxPercentage: 18.0,
        hasFreeBreakfast: true,
        hasFreeCancellation: true,
        cancellationDeadlineHours: 48,
        amenityNames: ['Balcony View', 'Bathtub', 'Espresso Machine', 'Lounge Access'],
        totalInventory: 5,
        availableInventory: 2,
        photoUrls: [hotel.heroImageUrl],
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];
  }
}
