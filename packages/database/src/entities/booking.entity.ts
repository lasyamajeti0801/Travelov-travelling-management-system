import { BookingStatus, BookingGuestDetails, BookingItem } from '@travelov/types';

export class BookingEntity {
  id!: string;
  bookingReferenceCode!: string;
  userId!: string;
  tripId?: string;
  status: BookingStatus = BookingStatus.PENDING;
  guestDetails!: BookingGuestDetails;
  items: BookingItem[] = [];
  subtotalAmount!: number;
  taxAmount!: number;
  discountAmount = 0;
  totalAmount!: number;
  currency = 'INR';
  paymentTransactionId?: string;
  cancellationReason?: string;
  cancelledAt?: Date;
  refundAmount = 0;
  createdAt: Date = new Date();
  updatedAt: Date = new Date();

  constructor(partial?: Partial<BookingEntity>) {
    if (partial) {
      Object.assign(this, partial);
    }
  }
}
