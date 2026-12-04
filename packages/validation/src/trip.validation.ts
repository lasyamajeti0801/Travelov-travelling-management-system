import { z } from './schema';
import { TripType } from '@travelov/types';

export const CreateTripSchema = z.object({
  title: z.string().min(3, 'Trip title must be at least 3 characters').max(100),
  description: z.string().max(1000).optional(),
  originCity: z.string().min(2, 'Origin city is required'),
  destinationCity: z.string().min(2, 'Destination city is required'),
  startDate: z.string().min(10, 'Valid start date (YYYY-MM-DD) is required'),
  endDate: z.string().min(10, 'Valid end date (YYYY-MM-DD) is required'),
  travelerCount: z.number().int().min(1, 'At least 1 traveler is required').max(50),
  totalBudget: z.number().min(1000, 'Minimum budget of ₹1,000 is required'),
  tripType: z.enum(Object.values(TripType)),
  interests: z.array(z.string()).min(1, 'Select at least one interest/activity preference')
});

export const UpdateTripSchema = z.object({
  title: z.string().min(3).max(100).optional(),
  description: z.string().max(1000).optional(),
  startDate: z.string().min(10).optional(),
  endDate: z.string().min(10).optional(),
  travelerCount: z.number().int().min(1).max(50).optional(),
  totalBudget: z.number().min(1000).optional()
});

export const InviteMemberSchema = z.object({
  email: z.string().email('Valid invitee email is required'),
  role: z.enum(['CO_ORGANIZER', 'MEMBER', 'VIEWER'])
});
