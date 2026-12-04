import { PaymentStatus, PaymentMethodType } from '@travelov/types';

export class PaymentTransactionEntity {
  id!: string;
  transactionReference!: string;
  bookingId!: string;
  userId!: string;
  amount!: number;
  currency = 'INR';
  paymentMethod!: PaymentMethodType;
  paymentMethodDetails?: Record<string, unknown>;
  status: PaymentStatus = PaymentStatus.PROCESSING;
  gatewayResponseCode = 'SIM_SUCCESS_200';
  gatewayMessage = 'Simulated Transaction Approved';
  failureReason?: string;
  isSimulated = true;
  createdAt: Date = new Date();
  completedAt?: Date;

  constructor(partial?: Partial<PaymentTransactionEntity>) {
    if (partial) {
      Object.assign(this, partial);
    }
  }
}

export class UserWalletEntity {
  id!: string;
  userId!: string;
  balance = 0;
  currency = 'INR';
  lockedAmount = 0;
  isActive = true;
  createdAt: Date = new Date();
  updatedAt: Date = new Date();

  constructor(partial?: Partial<UserWalletEntity>) {
    if (partial) {
      Object.assign(this, partial);
    }
  }

  get availableBalance(): number {
    return Math.max(0, this.balance - this.lockedAmount);
  }
}
