export enum BookingStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  CANCELLED = 'CANCELLED',
  COMPLETED = 'COMPLETED',
  REFUNDED = 'REFUNDED',
  FAILED = 'FAILED'
}

export enum BookingServiceType {
  HOTEL = 'HOTEL',
  FLIGHT = 'FLIGHT',
  TRAIN = 'TRAIN',
  BUS = 'BUS',
  CAB = 'CAB',
  ACTIVITY = 'ACTIVITY',
  RESTAURANT_RESERVATION = 'RESTAURANT_RESERVATION'
}

export interface BookingGuestDetails {
  primaryContactName: string;
  primaryContactEmail: string;
  primaryContactPhone: string;
  guestCount: number;
  guestNames: string[];
  specialRequests?: string;
}

export interface BookingItem {
  id: string;
  bookingId: string;
  serviceType: BookingServiceType;
  referenceId: string; // Foreign key to hotel_room, transit_schedule, activity, restaurant
  serviceTitle: string;
  providerName: string;
  checkInOrStartTime: Date;
  checkOutOrEndTime?: Date;
  quantity: number;
  unitPrice: number;
  taxAmount: number;
  totalPrice: number;
  currency: string;
  metadata?: Record<string, unknown>;
}

export interface Booking {
  id: string;
  bookingReferenceCode: string; // e.g. "TRV-2026-X8K9"
  userId: string;
  tripId?: string;
  status: BookingStatus;
  guestDetails: BookingGuestDetails;
  items: BookingItem[];
  subtotalAmount: number;
  taxAmount: number;
  discountAmount: number;
  totalAmount: number;
  currency: string;
  paymentTransactionId?: string;
  cancellationReason?: string;
  cancelledAt?: Date;
  refundAmount?: number;
  createdAt: Date;
  updatedAt: Date;
}
