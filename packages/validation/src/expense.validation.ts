import { z } from './schema';
import { ExpenseCategory, SplitMethod } from '@travelov/types';

export const SplitUserEntrySchema = z.object({
  userId: z.string().min(1),
  allocatedAmount: z.number().min(0).optional(),
  percentage: z.number().min(0).max(100).optional(),
  shares: z.number().int().min(1).optional()
});

export const CreateExpenseSchema = z.object({
  tripId: z.string().min(1),
  title: z.string().min(2).max(100),
  category: z.enum(Object.values(ExpenseCategory)),
  amount: z.number().positive('Expense amount must be greater than 0'),
  splitMethod: z.enum(Object.values(SplitMethod)),
  splits: z.array(SplitUserEntrySchema).min(1),
  notes: z.string().max(500).optional()
});

export const SettleExpenseSchema = z.object({
  expenseSplitId: z.string().min(1),
  settlementNotes: z.string().optional()
});
