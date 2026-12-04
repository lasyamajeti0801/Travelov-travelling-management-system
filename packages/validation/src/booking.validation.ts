import { z } from './schema';
import { BookingServiceType, PaymentMethodType } from '@travelov/types';

export const BookingGuestSchema = z.object({
  primaryContactName: z.string().min(2),
  primaryContactEmail: z.string().email(),
  primaryContactPhone: z.string().min(10),
  guestCount: z.number().int().min(1),
  guestNames: z.array(z.string()).min(1),
  specialRequests: z.string().max(500).optional()
});

export const CreateBookingItemSchema = z.object({
  serviceType: z.enum(Object.values(BookingServiceType)),
  referenceId: z.string().min(1),
  serviceTitle: z.string().min(2),
  providerName: z.string().min(2),
  quantity: z.number().int().min(1),
  unitPrice: z.number().min(0)
});

export const CreateBookingSchema = z.object({
  tripId: z.string().optional(),
  guestDetails: BookingGuestSchema,
  items: z.array(CreateBookingItemSchema).min(1),
  couponCode: z.string().optional(),
  paymentMethod: z.enum(Object.values(PaymentMethodType))
});

export const CancelBookingSchema = z.object({
  bookingId: z.string().min(1),
  cancellationReason: z.string().min(5, 'Please provide a valid cancellation reason')
});
