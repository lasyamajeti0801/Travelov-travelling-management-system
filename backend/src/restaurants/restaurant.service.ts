import * as fs from 'fs';
import * as path from 'path';
import { Restaurant } from '@travelov/types';
import { NotFoundException } from '../common/http.exceptions';

export class RestaurantService {
  private static cachedRestaurants: Restaurant[] | null = null;

  private static loadRestaurants(): Restaurant[] {
    if (this.cachedRestaurants) return this.cachedRestaurants;
    const filePath = path.join(process.cwd(), 'data', 'restaurants', 'restaurants.data.json');
    if (fs.existsSync(filePath)) {
      const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
      this.cachedRestaurants = data;
      return data;
    }
    return [];
  }

  static async searchRestaurants(filter?: {
    destinationId?: string;
    city?: string;
    cuisine?: string;
    priceTier?: string;
  }): Promise<Restaurant[]> {
    let restaurants = this.loadRestaurants();

    if (filter?.destinationId) {
      restaurants = restaurants.filter(r => r.destinationId === filter.destinationId);
    }
    if (filter?.city) {
      restaurants = restaurants.filter(r => r.city.toLowerCase() === filter.city!.toLowerCase());
    }
    if (filter?.cuisine) {
      restaurants = restaurants.filter(r =>
        r.cuisines.some(c => c.toLowerCase().includes(filter.cuisine!.toLowerCase()))
      );
    }
    if (filter?.priceTier) {
      restaurants = restaurants.filter(r => r.priceTier === filter.priceTier);
    }

    return restaurants;
  }

  static async getRestaurantById(id: string): Promise<Restaurant> {
    const restaurants = this.loadRestaurants();
    const res = restaurants.find(r => r.id === id);
    if (!res) {
      throw new NotFoundException(`Restaurant with ID '${id}' not found`);
    }
    return res;
  }
}
