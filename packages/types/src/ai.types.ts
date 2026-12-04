import { TripType } from './trip.types';
import { Destination } from './destination.types';
import { Hotel } from './hospitality.types';
import { Restaurant } from './hospitality.types';
import { TouristPlace, Activity } from './places.types';
import { TransitSchedule } from './transport.types';
import { DayPlan } from './itinerary.types';

export interface PlannerInput {
  originCity: string;
  destinationCity: string;
  startDate: string; // YYYY-MM-DD
  endDate: string;   // YYYY-MM-DD
  durationDays: number;
  travelerCount: number;
  totalBudget: number;
  tripType: TripType;
  interests: string[]; // e.g. ["Beaches", "Adventure", "Food", "Nightlife", "Heritage"]
  preferredTransportModes?: string[];
  hotelStarPreference?: number;
  dietaryRestrictions?: string[];
  pacePreference?: 'RELAXED' | 'BALANCED' | 'PACKED';
}

export interface BudgetBreakdown {
  totalEstimatedCost: number;
  perPersonCost: number;
  transport: number;
  hotel: number;
  food: number;
  activities: number;
  localTransport: number;
  remainingBuffer: number;
}

export interface ScoredDestination {
  destination: Destination;
  relevanceScore: number; // 0-100
  matchReasons: string[];
}

export interface ScoredPlace {
  place: TouristPlace;
  matchScore: number;
  recommendedSlot: 'MORNING' | 'AFTERNOON' | 'EVENING' | 'NIGHT';
}

export interface ScoredActivity {
  activity: Activity;
  matchScore: number;
}

export interface GeneratedPlanResult {
  destination: Destination;
  summary: {
    durationDays: number;
    travelerCount: number;
    totalBudget: number;
    budgetBreakdown: BudgetBreakdown;
  };
  recommendedTransport: {
    outbound: TransitSchedule[];
    returnTransit: TransitSchedule[];
  };
  recommendedHotels: Hotel[];
  recommendedRestaurants: Restaurant[];
  dayPlans: DayPlan[];
  optimizationMetrics: {
    totalDistanceTraveledKm: number;
    totalTransitHours: number;
    activityCoveragePercentage: number;
    budgetUtilizationPercentage: number;
    scoringExecutionMs: number;
  };
}
