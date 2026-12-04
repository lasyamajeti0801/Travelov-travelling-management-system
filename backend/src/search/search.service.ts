import { DestinationService } from '../destinations/destination.service';
import { HotelService } from '../hotels/hotel.service';
import { RestaurantService } from '../restaurants/restaurant.service';
import { PlaceService } from '../places/place.service';
import { ActivityService } from '../activities/activity.service';

export interface SearchResultItem {
  id: string;
  type: 'DESTINATION' | 'HOTEL' | 'RESTAURANT' | 'PLACE' | 'ACTIVITY';
  title: string;
  subtitle: string;
  destinationCity: string;
  ratingAverage?: number;
  priceOrCost?: number;
  imageUrl?: string;
  tags: string[];
}

export class SearchService {
  /**
   * Universal full-text search across all offline catalog entities
   */
  static async searchAll(query: string): Promise<SearchResultItem[]> {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const results: SearchResultItem[] = [];

    // 1. Search Destinations
    const destinations = await DestinationService.listDestinations();
    for (const d of destinations) {
      const match =
        d.name.toLowerCase().includes(q) ||
        d.state.toLowerCase().includes(q) ||
        d.popularFor.some(tag => tag.toLowerCase().includes(q)) ||
        d.searchTags.some(tag => tag.toLowerCase().includes(q)) ||
        d.description.toLowerCase().includes(q);

      if (match) {
        results.push({
          id: d.id,
          type: 'DESTINATION',
          title: d.name,
          subtitle: `${d.state}, India • ${d.popularFor.slice(0, 3).join(', ')}`,
          destinationCity: d.name,
          imageUrl: d.coverImageUrl,
          tags: d.popularFor
        });
      }
    }

    // 2. Search Hotels
    const hotels = await HotelService.searchHotels({});
    for (const h of hotels) {
      if (
        h.name.toLowerCase().includes(q) ||
        h.propertyType.toLowerCase().includes(q) ||
        h.city.toLowerCase().includes(q)
      ) {
        results.push({
          id: h.id,
          type: 'HOTEL',
          title: h.name,
          subtitle: `${h.city} • ${h.propertyType.replace(/_/g, ' ')}`,
          destinationCity: h.city,
          ratingAverage: h.ratingAverage,
          priceOrCost: h.minPricePerNight,
          imageUrl: h.heroImageUrl,
          tags: h.amenities.map(a => a.name)
        });
      }
    }

    // 3. Search Restaurants
    const restaurants = await RestaurantService.searchRestaurants({});
    for (const r of restaurants) {
      if (
        r.name.toLowerCase().includes(q) ||
        r.cuisines.some(c => c.toLowerCase().includes(q)) ||
        r.city.toLowerCase().includes(q)
      ) {
        results.push({
          id: r.id,
          type: 'RESTAURANT',
          title: r.name,
          subtitle: `${r.city} • ${r.cuisines.slice(0, 3).join(', ')}`,
          destinationCity: r.city,
          ratingAverage: r.ratingAverage,
          priceOrCost: r.averageCostForTwo,
          imageUrl: r.heroImageUrl,
          tags: r.cuisines
        });
      }
    }

    // 4. Search Places / Attractions
    const places = await PlaceService.searchPlaces({});
    for (const p of places) {
      if (
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      ) {
        results.push({
          id: p.id,
          type: 'PLACE',
          title: p.name,
          subtitle: `${p.category.replace(/_/g, ' ')}`,
          destinationCity: p.destinationId,
          ratingAverage: p.ratingAverage,
          priceOrCost: p.entryFeeDomestic,
          imageUrl: p.heroImageUrl,
          tags: [p.category]
        });
      }
    }

    // 5. Search Activities
    const activities = await ActivityService.searchActivities({});
    for (const a of activities) {
      if (
        a.name.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q)
      ) {
        results.push({
          id: a.id,
          type: 'ACTIVITY',
          title: a.name,
          subtitle: `${a.category.replace(/_/g, ' ')} • ${a.difficultyLevel}`,
          destinationCity: a.destinationId,
          ratingAverage: a.ratingAverage,
          priceOrCost: a.pricePerPerson,
          imageUrl: a.heroImageUrl,
          tags: [a.category]
        });
      }
    }

    return results.slice(0, 30);
  }
}
