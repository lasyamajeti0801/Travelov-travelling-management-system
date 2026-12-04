import * as fs from 'fs';
import * as path from 'path';
import { TouristPlace } from '@travelov/types';
import { NotFoundException } from '../common/http.exceptions';

export class PlaceService {
  private static cachedPlaces: TouristPlace[] | null = null;

  private static loadPlaces(): TouristPlace[] {
    if (this.cachedPlaces) return this.cachedPlaces;
    const filePath = path.join(process.cwd(), 'data', 'attractions', 'places.data.json');
    if (fs.existsSync(filePath)) {
      const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
      this.cachedPlaces = data;
      return data;
    }
    return [];
  }

  static async searchPlaces(filter?: {
    destinationId?: string;
    category?: string;
    maxDurationMinutes?: number;
  }): Promise<TouristPlace[]> {
    let places = this.loadPlaces();

    if (filter?.destinationId) {
      places = places.filter(p => p.destinationId === filter.destinationId);
    }
    if (filter?.category) {
      places = places.filter(p => p.category === filter.category);
    }
    if (filter?.maxDurationMinutes) {
      places = places.filter(p => p.estimatedDurationMinutes <= filter.maxDurationMinutes!);
    }

    return places;
  }

  static async getPlaceById(id: string): Promise<TouristPlace> {
    const places = this.loadPlaces();
    const place = places.find(p => p.id === id);
    if (!place) {
      throw new NotFoundException(`Tourist place with ID '${id}' not found`);
    }
    return place;
  }
}
