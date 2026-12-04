export enum ExpenseCategory {
  TRANSPORT = 'TRANSPORT',
  HOTEL = 'HOTEL',
  FOOD_DINING = 'FOOD_DINING',
  ACTIVITIES = 'ACTIVITIES',
  SHOPPING = 'SHOPPING',
  LOCAL_CAB_AUTO = 'LOCAL_CAB_AUTO',
  EMERGENCY = 'EMERGENCY',
  MISCELLANEOUS = 'MISCELLANEOUS'
}

export enum SplitMethod {
  EQUAL = 'EQUAL',
  EXACT_AMOUNT = 'EXACT_AMOUNT',
  PERCENTAGE = 'PERCENTAGE',
  SHARES = 'SHARES'
}

export interface TripBudget {
  id: string;
  tripId: string;
  totalAllocated: number;
  transportBudget: number;
  hotelBudget: number;
  foodBudget: number;
  activityBudget: number;
  localTransportBudget: number;
  emergencyBudget: number;
  miscBudget: number;
  currency: string;
  updatedAt: Date;
}

export interface ExpenseSplit {
  id: string;
  expenseId: string;
  userId: string;
  allocatedAmount: number;
  percentage?: number;
  shares?: number;
  isPaid: boolean;
  settledAt?: Date;
}

export interface Expense {
  id: string;
  tripId: string;
  payerUserId: string;
  title: string;
  category: ExpenseCategory;
  amount: number;
  currency: string;
  expenseDate: Date;
  splitMethod: SplitMethod;
  splits: ExpenseSplit[];
  receiptUrl?: string;
  notes?: string;
  isSettled: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface BalanceSummary {
  userId: string;
  totalPaid: number;
  totalOwed: number;
  netBalance: number; // Positive means user is owed money; negative means user owes others
}

export interface SimplifiedDebtSettlement {
  fromUserId: string;
  toUserId: string;
  amount: number;
  currency: string;
}
