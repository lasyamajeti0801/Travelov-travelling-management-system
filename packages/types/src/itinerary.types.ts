export enum DayPeriod {
  MORNING = 'MORNING',
  AFTERNOON = 'AFTERNOON',
  EVENING = 'EVENING',
  NIGHT = 'NIGHT'
}

export enum ItineraryItemCategory {
  TRANSIT_DEPARTURE = 'TRANSIT_DEPARTURE',
  TRANSIT_ARRIVAL = 'TRANSIT_ARRIVAL',
  HOTEL_CHECKIN = 'HOTEL_CHECKIN',
  HOTEL_CHECKOUT = 'HOTEL_CHECKOUT',
  MEAL_BREAKFAST = 'MEAL_BREAKFAST',
  MEAL_LUNCH = 'MEAL_LUNCH',
  MEAL_DINNER = 'MEAL_DINNER',
  ATTRACTION = 'ATTRACTION',
  ACTIVITY = 'ACTIVITY',
  SHOPPING = 'SHOPPING',
  LEISURE = 'LEISURE',
  NIGHTLIFE = 'NIGHTLIFE',
  CUSTOM = 'CUSTOM'
}

export interface ItineraryItem {
  id: string;
  itineraryId: string;
  dayNumber: number;
  period: DayPeriod;
  sortOrder: number;
  category: ItineraryItemCategory;
  title: string;
  description?: string;
  referenceId?: string; // Foreign key to tourist_place, activity, restaurant, hotel
  referenceType?: 'PLACE' | 'ACTIVITY' | 'RESTAURANT' | 'HOTEL' | 'TRANSIT' | 'CUSTOM';
  startTime: string; // HH:mm
  endTime: string;   // HH:mm
  durationMinutes: number;
  locationName: string;
  latitude: number;
  longitude: number;
  estimatedCost: number;
  actualCost?: number;
  currency: string;
  transitMethodFromPrevious?: 'WALK' | 'CAB' | 'BUS' | 'AUTO_RICKSHAW' | 'TRANSIT' | 'NONE';
  transitDistanceMeters?: number;
  transitDurationMinutes?: number;
  isLocked: boolean; // Locked by user so AI planner won't shuffle/replace it
  bookingId?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface DayPlan {
  dayNumber: number;
  date: string; // YYYY-MM-DD
  theme?: string;
  estimatedDayCost: number;
  totalTravelMinutes: number;
  totalSightseeingMinutes: number;
  items: ItineraryItem[];
}

export interface Itinerary {
  id: string;
  tripId: string;
  version: number;
  isCurrent: boolean;
  totalDays: number;
  totalEstimatedCost: number;
  dayPlans: DayPlan[];
  createdAt: Date;
  updatedAt: Date;
}
