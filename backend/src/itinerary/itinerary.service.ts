import { Itinerary, ItineraryItem, DayPlan, DayPeriod } from '@travelov/types';
import { AddItineraryItemSchema, ReorderItineraryItemsSchema, LockItineraryItemSchema } from '@travelov/validation';
import { db } from '@travelov/database';
import { generateUuid, calculateHaversineDistanceMeters, estimateTravelTimeMinutes } from '@travelov/utilities';
import { NotFoundException } from '../common/http.exceptions';
import { TripService } from '../trips/trip.service';

export class ItineraryService {
  static async getItineraryForTrip(tripId: string, userId: string): Promise<Itinerary> {
    const trip = await TripService.getTripById(tripId, userId);

    const itinRes = await db.query<Itinerary>(
      'SELECT * FROM itineraries WHERE trip_id = $1 AND is_current = true LIMIT 1',
      [tripId]
    );

    let itinerary = itinRes.rows[0];
    if (!itinerary) {
      // Create empty initial itinerary if none exists
      const id = generateUuid();
      await db.query(
        'INSERT INTO itineraries (id, trip_id, version, is_current, total_days, total_estimated_cost) VALUES ($1, $2, 1, true, $3, 0)',
        [id, tripId, trip.durationDays]
      );
      itinerary = {
        id,
        tripId,
        version: 1,
        isCurrent: true,
        totalDays: trip.durationDays,
        totalEstimatedCost: 0,
        dayPlans: [],
        createdAt: new Date(),
        updatedAt: new Date()
      };
    }

    // Load items
    const itemsRes = await db.query<ItineraryItem>(
      'SELECT * FROM itinerary_items WHERE itinerary_id = $1 ORDER BY day_number ASC, sort_order ASC',
      [itinerary.id]
    );
    const items = itemsRes.rows;

    // Group items into day plans
    const dayPlans: DayPlan[] = [];
    for (let day = 1; day <= trip.durationDays; day++) {
      const dayItems = items.filter(i => i.dayNumber === day);
      const dayCost = dayItems.reduce((sum, i) => sum + (i.estimatedCost || 0), 0);
      const transitMinutes = dayItems.reduce((sum, i) => sum + (i.transitDurationMinutes || 0), 0);

      const d = new Date(trip.startDate);
      d.setDate(d.getDate() + (day - 1));

      dayPlans.push({
        dayNumber: day,
        date: d.toISOString().split('T')[0]!,
        theme: `Day ${day} in ${trip.destinationCity}`,
        estimatedDayCost: dayCost,
        totalTravelMinutes: transitMinutes,
        totalSightseeingMinutes: dayItems.reduce((sum, i) => sum + (i.durationMinutes || 0), 0),
        items: dayItems
      });
    }

    itinerary.dayPlans = dayPlans;
    itinerary.totalEstimatedCost = dayPlans.reduce((sum, dp) => sum + dp.estimatedDayCost, 0);
    return itinerary;
  }

  static async addItem(tripId: string, userId: string, body: unknown): Promise<ItineraryItem> {
    const itinerary = await this.getItineraryForTrip(tripId, userId);
    const validated = AddItineraryItemSchema.parse(body);

    const itemId = generateUuid();
    // Get max sort order for day
    const sortRes = await db.query<{ max_sort: number }>(
      'SELECT COALESCE(MAX(sort_order), 0) as max_sort FROM itinerary_items WHERE itinerary_id = $1 AND day_number = $2',
      [itinerary.id, validated.dayNumber]
    );
    const nextSort = (sortRes.rows[0]?.max_sort || 0) + 1;

    await db.query(
      `INSERT INTO itinerary_items (
        id, itinerary_id, day_number, period, sort_order, category, title, description,
        start_time, end_time, duration_minutes, location_name, latitude, longitude,
        estimated_cost, currency, transit_method_from_previous, is_locked, created_at, updated_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, 'INR', $16, false, NOW(), NOW())`,
      [
        itemId,
        itinerary.id,
        validated.dayNumber,
        validated.period,
        nextSort,
        validated.category,
        validated.title,
        validated.description || null,
        validated.startTime,
        validated.endTime,
        validated.durationMinutes,
        validated.locationName,
        validated.latitude,
        validated.longitude,
        validated.estimatedCost,
        validated.transitMethod || 'CAB'
      ]
    );

    const itemRes = await db.query<ItineraryItem>('SELECT * FROM itinerary_items WHERE id = $1', [itemId]);
    return itemRes.rows[0]!;
  }

  static async toggleLock(tripId: string, itemId: string, userId: string, isLocked: boolean): Promise<void> {
    await TripService.getTripById(tripId, userId);
    await db.query('UPDATE itinerary_items SET is_locked = $1 WHERE id = $2', [isLocked, itemId]);
  }

  static async removeItem(tripId: string, itemId: string, userId: string): Promise<void> {
    await TripService.getTripById(tripId, userId);
    await db.query('DELETE FROM itinerary_items WHERE id = $1', [itemId]);
  }
}
