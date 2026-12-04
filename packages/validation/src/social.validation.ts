import { z } from './schema';
import { ReviewTargetType } from '@travelov/types';

export const CreatePollOptionSchema = z.object({
  text: z.string().min(1).max(200),
  referenceId: z.string().optional(),
  referenceType: z.string().optional()
});

export const CreatePollSchema = z.object({
  title: z.string().min(3).max(200),
  description: z.string().max(500).optional(),
  options: z.array(CreatePollOptionSchema).min(2, 'A poll must have at least 2 options'),
  isMultiChoice: z.boolean().optional(),
  isAnonymous: z.boolean().optional(),
  expiresInHours: z.number().int().min(1).max(720).optional()
});

export const VotePollSchema = z.object({
  optionId: z.string().min(1)
});

export const SendChatMessageSchema = z.object({
  content: z.string().min(1).max(2000),
  messageType: z.enum(['TEXT', 'IMAGE', 'ITINERARY_SUGGESTION', 'POLL_SHARE', 'SYSTEM_EVENT']).optional()
});

export const CreateReviewSchema = z.object({
  targetType: z.enum(Object.values(ReviewTargetType)),
  targetId: z.string().min(1),
  ratingOverall: z.number().int().min(1).max(5),
  ratingCleanliness: z.number().int().min(1).max(5).optional(),
  ratingService: z.number().int().min(1).max(5).optional(),
  ratingValueForMoney: z.number().int().min(1).max(5).optional(),
  ratingLocation: z.number().int().min(1).max(5).optional(),
  title: z.string().min(3).max(150),
  content: z.string().min(10).max(3000),
  travelerType: z.enum(['SOLO', 'COUPLE', 'FAMILY', 'FRIENDS', 'BUSINESS']).optional(),
  visitMonthYear: z.string().min(4).max(30),
  photoUrls: z.array(z.string()).optional()
});
