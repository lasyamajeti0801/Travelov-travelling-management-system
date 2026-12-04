import * as fs from 'fs';
import * as path from 'path';
import { Destination } from '@travelov/types';
import { redis } from '@travelov/database';
import { NotFoundException } from '../common/http.exceptions';

export class DestinationService {
  private static cachedDestinations: Destination[] | null = null;

  private static loadLocalDestinations(): Destination[] {
    if (this.cachedDestinations) return this.cachedDestinations;
    const filePath = path.join(process.cwd(), 'data', 'destinations', 'destinations.data.json');
    if (fs.existsSync(filePath)) {
      const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
      this.cachedDestinations = data;
      return data;
    }
    return [];
  }

  static async listDestinations(filter?: {
    category?: string;
    state?: string;
    budgetTier?: string;
    search?: string;
  }): Promise<Destination[]> {
    let destinations = this.loadLocalDestinations();

    if (filter?.category) {
      destinations = destinations.filter(d => d.category === filter.category);
    }
    if (filter?.state) {
      destinations = destinations.filter(d => d.state.toLowerCase() === filter.state!.toLowerCase());
    }
    if (filter?.budgetTier) {
      destinations = destinations.filter(d => d.idealBudgetTier === filter.budgetTier);
    }
    if (filter?.search) {
      const query = filter.search.toLowerCase();
      destinations = destinations.filter(d =>
        d.name.toLowerCase().includes(query) ||
        d.state.toLowerCase().includes(query) ||
        d.searchTags?.some(t => t.toLowerCase().includes(query))
      );
    }

    return destinations;
  }

  static async getDestinationById(id: string): Promise<Destination> {
    const destinations = this.loadLocalDestinations();
    const dest = destinations.find(d => d.id === id || d.name.toLowerCase() === id.toLowerCase());
    if (!dest) {
      throw new NotFoundException(`Destination with ID '${id}' not found`);
    }
    return dest;
  }
}
