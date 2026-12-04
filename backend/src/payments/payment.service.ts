import {
  PaymentTransaction,
  PaymentMethodType
} from '@travelov/types';
import { db } from '@travelov/database';
import { generateUuid } from '@travelov/utilities';
import { BadRequestException, NotFoundException } from '../common/http.exceptions';
import { WalletService } from './wallet.service';
import { AuditLoggerService } from '../security/audit-logger.service';

export interface ProcessPaymentDto {
  bookingId: string;
  amount: number;
  paymentMethod: PaymentMethodType;
  paymentDetails?: {
    maskedIdentifier?: string;
    bankName?: string;
  };
}

export class PaymentService {
  /**
   * Processes a simulated payment for a booking
   */
  static async processPayment(
    userId: string,
    dto: ProcessPaymentDto,
    ip: string,
    userAgent: string
  ): Promise<PaymentTransaction> {
    const { bookingId, amount, paymentMethod, paymentDetails } = dto;

    if (amount <= 0) {
      throw new BadRequestException('Payment amount must be greater than zero');
    }

    const bookingRes = await db.query(
      'SELECT id, total_amount, user_id FROM bookings WHERE id = $1',
      [bookingId]
    );
    if (bookingRes.rows.length === 0) {
      throw new NotFoundException(`Booking with ID '${bookingId}' not found`);
    }

    const txnId = generateUuid();
    const txnRef = `TXN-${paymentMethod.replace('SIMULATED_', '')}-${Date.now().toString().slice(-6)}-${Math.floor(Math.random() * 900 + 100)}`;

    if (paymentMethod === PaymentMethodType.TRAVELOV_WALLET) {
      const wallet = await WalletService.getWallet(userId);
      if (Number(wallet.balance) < amount) {
        throw new BadRequestException(
          `Insufficient wallet balance. Available: ₹${wallet.balance}, Required: ₹${amount}`
        );
      }

      await db.transaction(async client => {
        // Deduct from wallet
        const balanceBefore = Number(wallet.balance);
        const balanceAfter = balanceBefore - amount;

        await client.query(
          'UPDATE user_wallets SET balance = $1, updated_at = NOW() WHERE id = $2',
          [balanceAfter, wallet.id]
        );

        // Record wallet ledger
        await client.query(
          `INSERT INTO wallet_ledger (id, wallet_id, transaction_type, amount, balance_before, balance_after, reference_id, description)
           VALUES ($1, $2, 'DEBIT_BOOKING', $3, $4, $5, $6, $7)`,
          [
            generateUuid(),
            wallet.id,
            amount,
            balanceBefore,
            balanceAfter,
            bookingId,
            `Payment for booking #${bookingId.slice(0, 8)}`
          ]
        );

        // Record payment transaction
        await client.query(
          `INSERT INTO payment_transactions (
            id, transaction_reference, booking_id, user_id, amount, currency,
            payment_method, payment_method_details, status, gateway_response_code,
            gateway_message, is_simulated, created_at, completed_at
          ) VALUES ($1, $2, $3, $4, $5, 'INR', $6, $7, 'SUCCESS', 'SIM_SUCCESS_200', 'Travelov Wallet Debit Success', true, NOW(), NOW())`,
          [
            txnId,
            txnRef,
            bookingId,
            userId,
            amount,
            paymentMethod,
            JSON.stringify(paymentDetails || { maskedIdentifier: 'Travelov Wallet' })
          ]
        );
      });
    } else {
      // Deterministic simulated card/UPI/net-banking processing
      await db.query(
        `INSERT INTO payment_transactions (
          id, transaction_reference, booking_id, user_id, amount, currency,
          payment_method, payment_method_details, status, gateway_response_code,
          gateway_message, is_simulated, created_at, completed_at
        ) VALUES ($1, $2, $3, $4, $5, 'INR', $6, $7, 'SUCCESS', 'SIM_SUCCESS_200', 'Simulated Gateway Authorization Approved', true, NOW(), NOW())`,
        [
          txnId,
          txnRef,
          bookingId,
          userId,
          amount,
          paymentMethod,
          JSON.stringify(paymentDetails || { maskedIdentifier: 'simulated@upi' })
        ]
      );
    }

    await AuditLoggerService.log({
      actorUserId: userId,
      action: 'PAYMENT_PROCESSED',
      module: 'PAYMENTS',
      targetId: txnId,
      ipAddress: ip,
      userAgent
    });

    const res = await db.query<PaymentTransaction>(
      'SELECT * FROM payment_transactions WHERE id = $1',
      [txnId]
    );
    return res.rows[0]!;
  }

  /**
   * Retrieves all payment transactions for a user
   */
  static async getUserTransactions(userId: string): Promise<PaymentTransaction[]> {
    const res = await db.query<PaymentTransaction>(
      'SELECT * FROM payment_transactions WHERE user_id = $1 ORDER BY created_at DESC',
      [userId]
    );
    return res.rows;
  }

  /**
   * Validates promotional coupons
   */
  static async validateCoupon(
    code: string,
    bookingAmount: number
  ): Promise<{ valid: boolean; discountAmount: number; finalAmount: number; message: string }> {
    const cleanCode = code.trim().toUpperCase();

    // Built-in verified travel coupons
    const systemCoupons: Record<
      string,
      { type: 'PERCENT' | 'FLAT'; value: number; maxDiscount: number; minAmount: number }
    > = {
      EXPLOREINDIA15: { type: 'PERCENT', value: 15, maxDiscount: 2500, minAmount: 5000 },
      FIRSTTRIP: { type: 'FLAT', value: 500, maxDiscount: 500, minAmount: 2000 },
      GOAHOLIDAY: { type: 'PERCENT', value: 10, maxDiscount: 1500, minAmount: 4000 },
      GROUPTRAVEL: { type: 'PERCENT', value: 12, maxDiscount: 3500, minAmount: 10000 }
    };

    const coupon = systemCoupons[cleanCode];
    if (!coupon) {
      throw new BadRequestException(`Coupon code '${code}' is invalid or expired`);
    }

    if (bookingAmount < coupon.minAmount) {
      throw new BadRequestException(
        `Coupon '${cleanCode}' requires a minimum booking value of ₹${coupon.minAmount}`
      );
    }

    let discountAmount = 0;
    if (coupon.type === 'PERCENT') {
      discountAmount = Math.min(
        Math.round((bookingAmount * coupon.value) / 100),
        coupon.maxDiscount
      );
    } else {
      discountAmount = Math.min(coupon.value, bookingAmount);
    }

    const finalAmount = Math.max(0, bookingAmount - discountAmount);

    return {
      valid: true,
      discountAmount,
      finalAmount,
      message: `Coupon '${cleanCode}' applied successfully! You saved ₹${discountAmount}.`
    };
  }
}
