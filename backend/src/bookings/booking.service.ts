import { Booking, BookingStatus, BookingItem } from '@travelov/types';
import { CreateBookingSchema, CancelBookingSchema } from '@travelov/validation';
import { db } from '@travelov/database';
import { generateUuid, generateBookingReference } from '@travelov/utilities';
import { NotFoundException, BadRequestException, ForbiddenException } from '../common/http.exceptions';
import { AuditLoggerService } from '../security/audit-logger.service';

export class BookingService {
  static async createBooking(userId: string, body: unknown, ip: string, userAgent: string): Promise<Booking> {
    const validated = CreateBookingSchema.parse(body);

    const bookingId = generateUuid();
    const referenceCode = generateBookingReference();

    let subtotal = 0;
    const itemsToInsert: BookingItem[] = validated.items.map(item => {
      const itemPrice = item.quantity * item.unitPrice;
      subtotal += itemPrice;
      return {
        id: generateUuid(),
        bookingId,
        serviceType: item.serviceType,
        referenceId: item.referenceId,
        serviceTitle: item.serviceTitle,
        providerName: item.providerName,
        checkInOrStartTime: new Date(),
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        taxAmount: Math.round(itemPrice * 0.12),
        totalPrice: itemPrice + Math.round(itemPrice * 0.12),
        currency: 'INR'
      };
    });

    const taxAmount = itemsToInsert.reduce((sum, i) => sum + i.taxAmount, 0);
    const totalAmount = subtotal + taxAmount;

    await db.transaction(async client => {
      await client.query(
        `INSERT INTO bookings (
          id, booking_reference_code, user_id, trip_id, status, guest_details,
          subtotal_amount, tax_amount, discount_amount, total_amount, currency, created_at, updated_at
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 0, $9, 'INR', NOW(), NOW())`,
        [
          bookingId,
          referenceCode,
          userId,
          validated.tripId || null,
          BookingStatus.CONFIRMED, // Simulated instant confirmation
          JSON.stringify(validated.guestDetails),
          subtotal,
          taxAmount,
          totalAmount
        ]
      );

      for (const item of itemsToInsert) {
        await client.query(
          `INSERT INTO booking_items (
            id, booking_id, service_type, reference_id, service_title, provider_name,
            check_in_or_start_time, quantity, unit_price, tax_amount, total_price, currency
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, 'INR')`,
          [
            item.id,
            bookingId,
            item.serviceType,
            item.referenceId,
            item.serviceTitle,
            item.providerName,
            item.checkInOrStartTime,
            item.quantity,
            item.unitPrice,
            item.taxAmount,
            item.totalPrice
          ]
        );
      }

      // Record simulated payment transaction
      const txnId = generateUuid();
      await client.query(
        `INSERT INTO payment_transactions (
          id, transaction_reference, booking_id, user_id, amount, currency,
          payment_method, status, gateway_response_code, gateway_message, is_simulated, created_at, completed_at
        ) VALUES ($1, $2, $3, $4, $5, 'INR', $6, 'SUCCESS', 'SIM_SUCCESS_200', 'Simulated Payment Succeeded', true, NOW(), NOW())`,
        [
          txnId,
          `TXN-${Date.now().toString().slice(-6)}-${Math.floor(Math.random() * 900 + 100)}`,
          bookingId,
          userId,
          totalAmount,
          validated.paymentMethod
        ]
      );
    });

    await AuditLoggerService.log({
      actorUserId: userId,
      action: 'BOOKING_CREATED',
      module: 'BOOKINGS',
      targetId: bookingId,
      ipAddress: ip,
      userAgent
    });

    return this.getBookingById(bookingId, userId);
  }

  static async getUserBookings(userId: string): Promise<Booking[]> {
    const res = await db.query<Booking>(
      'SELECT * FROM bookings WHERE user_id = $1 ORDER BY created_at DESC',
      [userId]
    );
    return res.rows;
  }

  static async getBookingById(bookingId: string, userId: string): Promise<Booking> {
    const res = await db.query<Booking>(
      'SELECT * FROM bookings WHERE id = $1 LIMIT 1',
      [bookingId]
    );
    const booking = res.rows[0];
    if (!booking) {
      throw new NotFoundException(`Booking with ID '${bookingId}' not found`);
    }
    if (booking.userId !== userId) {
      throw new ForbiddenException('You do not have access to view this booking');
    }

    const itemsRes = await db.query<BookingItem>(
      'SELECT * FROM booking_items WHERE booking_id = $1',
      [bookingId]
    );
    booking.items = itemsRes.rows;
    return booking;
  }

  static async cancelBooking(bookingId: string, userId: string, body: unknown): Promise<{ message: string; refundAmount: number }> {
    const booking = await this.getBookingById(bookingId, userId);
    if (booking.status === BookingStatus.CANCELLED) {
      throw new BadRequestException('Booking is already cancelled');
    }

    const validated = CancelBookingSchema.parse({ bookingId, ...(body as Record<string, unknown>) });
    const refundAmount = Math.round(booking.totalAmount * 0.85); // 85% simulated refund

    await db.transaction(async client => {
      await client.query(
        `UPDATE bookings SET
          status = $1,
          cancellation_reason = $2,
          cancelled_at = NOW(),
          refund_amount = $3,
          updated_at = NOW()
         WHERE id = $4`,
        [BookingStatus.CANCELLED, validated.cancellationReason, refundAmount, bookingId]
      );

      // Refund credits back to user wallet
      await client.query(
        'UPDATE user_wallets SET balance = balance + $1 WHERE user_id = $2',
        [refundAmount, userId]
      );

      // Wallet ledger refund entry
      await client.query(
        `INSERT INTO wallet_ledger (
          id, wallet_id, transaction_type, amount, balance_before, balance_after, reference_id, description
        ) VALUES ($1, (SELECT id FROM user_wallets WHERE user_id = $2), 'CREDIT_REFUND', $3, 0, $3, $4, $5)`,
        [generateUuid(), userId, refundAmount, bookingId, `Refund for cancelled booking ${booking.bookingReferenceCode}`]
      );
    });

    return {
      message: `Booking ${booking.bookingReferenceCode} cancelled successfully`,
      refundAmount
    };
  }
}
