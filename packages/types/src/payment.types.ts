export enum PaymentStatus {
  INITIATED = 'INITIATED',
  PROCESSING = 'PROCESSING',
  SUCCESS = 'SUCCESS',
  FAILED = 'FAILED',
  REFUNDED = 'REFUNDED',
  PARTIALLY_REFUNDED = 'PARTIALLY_REFUNDED'
}

export enum PaymentMethodType {
  SIMULATED_UPI = 'SIMULATED_UPI',
  SIMULATED_CREDIT_CARD = 'SIMULATED_CREDIT_CARD',
  SIMULATED_DEBIT_CARD = 'SIMULATED_DEBIT_CARD',
  SIMULATED_NET_BANKING = 'SIMULATED_NET_BANKING',
  TRAVELOV_WALLET = 'TRAVELOV_WALLET'
}

export interface PaymentTransaction {
  id: string;
  transactionReference: string; // e.g. "TXN-8829-91823"
  bookingId: string;
  userId: string;
  amount: number;
  currency: string;
  paymentMethod: PaymentMethodType;
  paymentMethodDetails?: {
    maskedIdentifier?: string; // e.g. "user@okhdfcbank" or "**** **** **** 4242"
    bankName?: string;
  };
  status: PaymentStatus;
  gatewayResponseCode: string; // e.g. "SIM_SUCCESS_200"
  gatewayMessage: string;
  failureReason?: string;
  isSimulated: true;
  createdAt: Date;
  completedAt?: Date;
}

export interface UserWallet {
  id: string;
  userId: string;
  balance: number;
  currency: string;
  lockedAmount: number; // In escrow for active pending bookings
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface WalletLedgerEntry {
  id: string;
  walletId: string;
  transactionType: 'CREDIT_TOPUP' | 'DEBIT_BOOKING' | 'CREDIT_REFUND' | 'CREDIT_CASHBACK' | 'DEBIT_EXPENSE_TRANSFER';
  amount: number;
  balanceBefore: number;
  balanceAfter: number;
  referenceId?: string;
  description: string;
  createdAt: Date;
}

export interface Coupon {
  id: string;
  code: string; // e.g. "EXPLOREINDIA15"
  discountType: 'PERCENTAGE' | 'FIXED_AMOUNT';
  discountValue: number;
  maxDiscountAmount?: number;
  minBookingAmount: number;
  validFrom: Date;
  validUntil: Date;
  usageLimitPerUser: number;
  totalUsageCount: number;
  isActive: boolean;
}
