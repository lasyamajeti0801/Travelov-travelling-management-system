import { z } from './schema';
import { DayPeriod, ItineraryItemCategory } from '@travelov/types';

export const AddItineraryItemSchema = z.object({
  dayNumber: z.number().int().min(1),
  period: z.enum(Object.values(DayPeriod)),
  category: z.enum(Object.values(ItineraryItemCategory)),
  title: z.string().min(2).max(150),
  description: z.string().max(500).optional(),
  startTime: z.string().min(4).max(5), // HH:mm
  endTime: z.string().min(4).max(5),   // HH:mm
  durationMinutes: z.number().int().min(5),
  locationName: z.string().min(2),
  latitude: z.number(),
  longitude: z.number(),
  estimatedCost: z.number().min(0),
  transitMethod: z.enum(['WALK', 'CAB', 'BUS', 'AUTO_RICKSHAW', 'TRANSIT', 'NONE']).optional()
});

export const ReorderItineraryItemsSchema = z.object({
  dayNumber: z.number().int().min(1),
  orderedItemIds: z.array(z.string()).min(1)
});

export const LockItineraryItemSchema = z.object({
  itemId: z.string().min(1),
  isLocked: z.boolean()
});
