const { describe, it, expect } = require('../test-framework');
const { BookingStatus } = require('../../packages/types/src/booking.types');
const { PaymentStatus, PaymentMethodType } = require('../../packages/types/src/payment.types');
const { generateBookingReference } = require('../../packages/utilities/src/crypto.utils');

describe('Booking & Payments Integration: State Machine & Financial Ledger', () => {
  // Simulated Wallet Ledger
  class MockWalletLedger {
    constructor(initialBalance = 0) {
      this.balance = initialBalance;
      this.transactions = [];
    }

    credit(amount, description) {
      if (amount <= 0) throw new Error('Credit amount must be positive');
      this.balance += amount;
      this.transactions.push({ type: 'CREDIT', amount, balanceAfter: this.balance, description, timestamp: new Date() });
      return this.balance;
    }

    debit(amount, description) {
      if (amount <= 0) throw new Error('Debit amount must be positive');
      if (this.balance < amount) throw new Error('Insufficient wallet funds');
      this.balance -= amount;
      this.transactions.push({ type: 'DEBIT', amount, balanceAfter: this.balance, description, timestamp: new Date() });
      return this.balance;
    }
  }

  // Simulated Booking Order
  class MockBookingOrder {
    constructor(id, userId, totalAmount) {
      this.id = id;
      this.referenceCode = generateBookingReference();
      this.userId = userId;
      this.totalAmount = totalAmount;
      this.bookingStatus = BookingStatus.PENDING;
      this.paymentStatus = PaymentStatus.INITIATED;
      this.paymentMethod = null;
      this.createdAt = new Date();
    }

    confirmPayment(method) {
      if (this.bookingStatus !== BookingStatus.PENDING) {
        throw new Error(`Cannot pay for booking in status ${this.bookingStatus}`);
      }
      this.paymentMethod = method;
      this.paymentStatus = PaymentStatus.SUCCESS;
      this.bookingStatus = BookingStatus.CONFIRMED;
    }

    cancel(hoursSinceBooking, graceHours = 24, penaltyPercent = 15) {
      if (this.bookingStatus !== BookingStatus.CONFIRMED) {
        throw new Error(`Cannot cancel unconfirmed booking in status ${this.bookingStatus}`);
      }
      this.bookingStatus = BookingStatus.CANCELLED;

      let penalty = 0;
      if (hoursSinceBooking > graceHours) {
        penalty = Math.round((this.totalAmount * penaltyPercent) / 100);
      }
      const refundAmount = this.totalAmount - penalty;
      this.paymentStatus = PaymentStatus.REFUNDED;
      return { penalty, refundAmount };
    }
  }

  it('initializes wallet and records credit ledger entries', () => {
    const wallet = new MockWalletLedger(1000); // 1,000 welcome credit
    expect(wallet.balance).toBe(1000);

    wallet.credit(5000, 'Top-up via UPI');
    expect(wallet.balance).toBe(6000);
    expect(wallet.transactions.length).toBe(1);
    expect(wallet.transactions[0].type).toBe('CREDIT');
  });

  it('allows debit when balance is sufficient', () => {
    const wallet = new MockWalletLedger(10000);
    wallet.debit(4500, 'Payment for Hotel Taj Aguada');
    expect(wallet.balance).toBe(5500);
    expect(wallet.transactions[0].type).toBe('DEBIT');
  });

  it('rejects debit when balance is insufficient with informative error', () => {
    const wallet = new MockWalletLedger(2000);
    expect(() => {
      wallet.debit(5000, 'Payment for Luxury Villa');
    }).toThrow('Insufficient wallet funds');
  });

  it('transitions booking from PENDING to CONFIRMED on successful wallet payment', () => {
    const order = new MockBookingOrder('bkg-1', 'usr-1', 48900);
    expect(order.bookingStatus).toBe(BookingStatus.PENDING);
    expect(order.paymentStatus).toBe(PaymentStatus.INITIATED);

    order.confirmPayment(PaymentMethodType.TRAVELOV_WALLET);
    expect(order.bookingStatus).toBe(BookingStatus.CONFIRMED);
    expect(order.paymentStatus).toBe(PaymentStatus.SUCCESS);
    expect(order.paymentMethod).toBe(PaymentMethodType.TRAVELOV_WALLET);
  });

  it('cancels within 24h grace period with 100% refund (0 penalty)', () => {
    const order = new MockBookingOrder('bkg-2', 'usr-2', 20000);
    order.confirmPayment(PaymentMethodType.SIMULATED_UPI);

    const { penalty, refundAmount } = order.cancel(12); // Cancelled at 12h <= 24h
    expect(penalty).toBe(0);
    expect(refundAmount).toBe(20000);
    expect(order.bookingStatus).toBe(BookingStatus.CANCELLED);
    expect(order.paymentStatus).toBe(PaymentStatus.REFUNDED);
  });

  it('applies 15% cancellation penalty when cancelled after 24h grace window', () => {
    const order = new MockBookingOrder('bkg-3', 'usr-3', 40000);
    order.confirmPayment(PaymentMethodType.SIMULATED_CREDIT_CARD);

    const { penalty, refundAmount } = order.cancel(48); // Cancelled at 48h > 24h
    expect(penalty).toBe(6000); // 15% of 40,000 = 6,000
    expect(refundAmount).toBe(34000);
    expect(order.bookingStatus).toBe(BookingStatus.CANCELLED);
  });

  // Generative boundary tests for cancellations (30 tests)
  for (let hour = 1; hour <= 30; hour++) {
    it(`evaluates cancellation policy rule at elapsed hour ${hour}`, () => {
      const order = new MockBookingOrder(`bkg-sim-${hour}`, 'usr-sim', 10000);
      order.confirmPayment(PaymentMethodType.SIMULATED_NET_BANKING);
      const { penalty, refundAmount } = order.cancel(hour, 24, 10);
      if (hour <= 24) {
        expect(penalty).toBe(0);
        expect(refundAmount).toBe(10000);
      } else {
        expect(penalty).toBe(1000);
        expect(refundAmount).toBe(9000);
      }
    });
  }
});
