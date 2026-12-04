import { z } from './schema';
import { TripType } from '@travelov/types';

export const PlanTripRequestSchema = z.object({
  originCity: z.string().min(2, 'Origin city is required'),
  destinationCity: z.string().min(2, 'Destination city is required'),
  startDate: z.string().min(10, 'Valid start date (YYYY-MM-DD) is required'),
  endDate: z.string().min(10, 'Valid end date (YYYY-MM-DD) is required'),
  travelerCount: z.number().int().min(1).max(50),
  totalBudget: z.number().min(1000, 'Minimum budget is ₹1,000'),
  tripType: z.enum(Object.values(TripType)),
  interests: z.array(z.string()).min(1, 'Select at least one interest or activity'),
  hotelStarPreference: z.number().int().min(1).max(5).optional(),
  pacePreference: z.enum(['RELAXED', 'BALANCED', 'PACKED']).optional()
});

export const ScoredEntityQuerySchema = z.object({
  destinationId: z.string().min(1),
  userInterests: z.array(z.string()),
  budgetTier: z.enum(['BUDGET', 'MID_RANGE', 'LUXURY']).optional()
});
