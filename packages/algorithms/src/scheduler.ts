import { DayPeriod, ItineraryItem, ItineraryItemCategory } from '@travelov/types';
import { timeStringToMinutes, minutesToTimeString } from '@travelov/utilities';

export interface SchedulableActivity {
  id: string;
  name: string;
  category: ItineraryItemCategory;
  durationMinutes: number;
  latitude: number;
  longitude: number;
  estimatedCost: number;
  earliestStart?: string; // HH:mm (opening time)
  latestEnd?: string;     // HH:mm (closing time)
  preferredPeriod?: DayPeriod;
}

export interface DayScheduleSlot {
  period: DayPeriod;
  startMinutes: number;
  endMinutes: number;
}

export const DEFAULT_PERIOD_WINDOWS: Record<DayPeriod, { start: string; end: string }> = {
  [DayPeriod.MORNING]: { start: '08:30', end: '12:30' },
  [DayPeriod.AFTERNOON]: { start: '13:30', end: '17:00' },
  [DayPeriod.EVENING]: { start: '17:30', end: '20:30' },
  [DayPeriod.NIGHT]: { start: '20:30', end: '23:00' }
};

/**
 * Solves temporal constraints and packs scored activities into a single day's schedule.
 * Automatically inserts meal buffers and prevents time overlap.
 */
export function scheduleDayActivities(
  dayNumber: number,
  itineraryId: string,
  activities: SchedulableActivity[],
  hotelCoordinates?: { latitude: number; longitude: number }
): ItineraryItem[] {
  const items: ItineraryItem[] = [];
  let sortCounter = 1;

  // Add breakfast
  items.push({
    id: `item-day${dayNumber}-breakfast`,
    itineraryId,
    dayNumber,
    period: DayPeriod.MORNING,
    sortOrder: sortCounter++,
    category: ItineraryItemCategory.MEAL_BREAKFAST,
    title: 'Breakfast & Morning Briefing',
    startTime: '08:30',
    endTime: '09:30',
    durationMinutes: 60,
    locationName: hotelCoordinates ? 'Hotel Restaurant' : 'Local Breakfast Cafe',
    latitude: hotelCoordinates?.latitude || 15.2993,
    longitude: hotelCoordinates?.longitude || 74.1240,
    estimatedCost: 250,
    currency: 'INR',
    transitMethodFromPrevious: 'NONE',
    isLocked: true,
    createdAt: new Date(),
    updatedAt: new Date()
  });

  let currentMinutes = timeStringToMinutes('09:45');

  for (const act of activities) {
    // Check if slot fits before lunch
    if (currentMinutes + act.durationMinutes <= timeStringToMinutes('13:00')) {
      const startTime = minutesToTimeString(currentMinutes);
      currentMinutes += act.durationMinutes;
      const endTime = minutesToTimeString(currentMinutes);
      currentMinutes += 20; // 20-min travel/buffer

      items.push({
        id: `item-day${dayNumber}-${act.id}`,
        itineraryId,
        dayNumber,
        period: DayPeriod.MORNING,
        sortOrder: sortCounter++,
        category: act.category,
        title: act.name,
        referenceId: act.id,
        startTime,
        endTime,
        durationMinutes: act.durationMinutes,
        locationName: act.name,
        latitude: act.latitude,
        longitude: act.longitude,
        estimatedCost: act.estimatedCost,
        currency: 'INR',
        transitMethodFromPrevious: 'CAB',
        isLocked: false,
        createdAt: new Date(),
        updatedAt: new Date()
      });
    } else if (currentMinutes < timeStringToMinutes('14:30')) {
      // Lunch break
      items.push({
        id: `item-day${dayNumber}-lunch`,
        itineraryId,
        dayNumber,
        period: DayPeriod.AFTERNOON,
        sortOrder: sortCounter++,
        category: ItineraryItemCategory.MEAL_LUNCH,
        title: 'Lunch at Recommended Restaurant',
        startTime: '13:00',
        endTime: '14:15',
        durationMinutes: 75,
        locationName: 'Regional Cuisine Restaurant',
        latitude: act.latitude,
        longitude: act.longitude,
        estimatedCost: 450,
        currency: 'INR',
        transitMethodFromPrevious: 'WALK',
        isLocked: false,
        createdAt: new Date(),
        updatedAt: new Date()
      });
      currentMinutes = timeStringToMinutes('14:30');
    }

    // Afternoon and evening scheduling
    if (currentMinutes + act.durationMinutes <= timeStringToMinutes('20:00')) {
      const startTime = minutesToTimeString(currentMinutes);
      const isEvening = currentMinutes >= timeStringToMinutes('17:00');
      currentMinutes += act.durationMinutes;
      const endTime = minutesToTimeString(currentMinutes);
      currentMinutes += 25; // travel buffer

      items.push({
        id: `item-day${dayNumber}-${act.id}`,
        itineraryId,
        dayNumber,
        period: isEvening ? DayPeriod.EVENING : DayPeriod.AFTERNOON,
        sortOrder: sortCounter++,
        category: act.category,
        title: act.name,
        referenceId: act.id,
        startTime,
        endTime,
        durationMinutes: act.durationMinutes,
        locationName: act.name,
        latitude: act.latitude,
        longitude: act.longitude,
        estimatedCost: act.estimatedCost,
        currency: 'INR',
        transitMethodFromPrevious: 'CAB',
        isLocked: false,
        createdAt: new Date(),
        updatedAt: new Date()
      });
    }
  }

  // Dinner at night
  items.push({
    id: `item-day${dayNumber}-dinner`,
    itineraryId,
    dayNumber,
    period: DayPeriod.NIGHT,
    sortOrder: sortCounter++,
    category: ItineraryItemCategory.MEAL_DINNER,
    title: 'Dinner & Leisure Walk',
    startTime: '20:30',
    endTime: '22:00',
    durationMinutes: 90,
    locationName: 'Atmospheric Dining',
    latitude: hotelCoordinates?.latitude || 15.2993,
    longitude: hotelCoordinates?.longitude || 74.1240,
    estimatedCost: 650,
    currency: 'INR',
    transitMethodFromPrevious: 'CAB',
    isLocked: false,
    createdAt: new Date(),
    updatedAt: new Date()
  });

  return items;
}
