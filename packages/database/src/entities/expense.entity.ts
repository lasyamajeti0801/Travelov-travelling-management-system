import { ExpenseCategory, SplitMethod, ExpenseSplit } from '@travelov/types';

export class ExpenseEntity {
  id!: string;
  tripId!: string;
  payerUserId!: string;
  title!: string;
  category!: ExpenseCategory;
  amount!: number;
  currency = 'INR';
  expenseDate!: Date;
  splitMethod!: SplitMethod;
  splits: ExpenseSplit[] = [];
  receiptUrl?: string;
  notes?: string;
  isSettled = false;
  createdAt: Date = new Date();
  updatedAt: Date = new Date();

  constructor(partial?: Partial<ExpenseEntity>) {
    if (partial) {
      Object.assign(this, partial);
    }
  }
}
