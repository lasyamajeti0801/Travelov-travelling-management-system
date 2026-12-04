import {
  Expense,
  ExpenseSplit,
  SplitMethod,
  BalanceSummary,
  SimplifiedDebtSettlement
} from '@travelov/types';
import { CreateExpenseSchema } from '@travelov/validation';
import { simplifyGroupDebts } from '@travelov/algorithms';
import { db } from '@travelov/database';
import { generateUuid } from '@travelov/utilities';
import {
  NotFoundException,
  BadRequestException,
  ForbiddenException
} from '../common/http.exceptions';
import { AuditLoggerService } from '../security/audit-logger.service';

export class ExpenseService {
  /**
   * Verifies if a user is a member or organizer of the trip
   */
  private static async verifyTripAccess(tripId: string, userId: string): Promise<void> {
    const res = await db.query(
      `SELECT 1 FROM trips WHERE id = $1 AND (organizer_id = $2 OR id IN (
        SELECT trip_id FROM trip_members WHERE trip_id = $1 AND user_id = $2
      ))`,
      [tripId, userId]
    );

    if (res.rows.length === 0) {
      throw new ForbiddenException('You do not have access to manage expenses for this trip');
    }
  }

  /**
   * Records a new group trip expense with calculated splits
   */
  static async createExpense(
    userId: string,
    body: unknown,
    ip: string,
    userAgent: string
  ): Promise<Expense> {
    const validated = CreateExpenseSchema.parse(body);
    await this.verifyTripAccess(validated.tripId, userId);

    const expenseId = generateUuid();
    const splitCount = validated.splits.length;

    // Calculate individual allocations based on split method
    const calculatedSplits: Array<{
      id: string;
      userId: string;
      allocatedAmount: number;
      percentage?: number;
      shares?: number;
    }> = [];

    if (validated.splitMethod === SplitMethod.EQUAL) {
      const perPerson = Math.floor((validated.amount / splitCount) * 100) / 100;
      let remainder = Math.round((validated.amount - perPerson * splitCount) * 100) / 100;

      for (let i = 0; i < splitCount; i++) {
        const item = validated.splits[i]!;
        // Distribute penny round-off to first debtor
        const alloc = i === 0 ? perPerson + remainder : perPerson;
        calculatedSplits.push({
          id: generateUuid(),
          userId: item.userId,
          allocatedAmount: alloc,
          percentage: Math.round((alloc / validated.amount) * 10000) / 100
        });
      }
    } else if (validated.splitMethod === SplitMethod.PERCENTAGE) {
      let allocatedTotal = 0;
      for (const item of validated.splits) {
        const pct = item.percentage ?? 0;
        const alloc = Math.round(((validated.amount * pct) / 100) * 100) / 100;
        allocatedTotal += alloc;
        calculatedSplits.push({
          id: generateUuid(),
          userId: item.userId,
          allocatedAmount: alloc,
          percentage: pct
        });
      }
      if (Math.abs(allocatedTotal - validated.amount) > 1.0) {
        throw new BadRequestException('Split percentages must total approximately 100% of the expense amount');
      }
    } else if (validated.splitMethod === SplitMethod.EXACT_AMOUNT) {
      const sumExact = validated.splits.reduce((sum, s) => sum + (s.allocatedAmount ?? 0), 0);
      if (Math.abs(sumExact - validated.amount) > 0.01) {
        throw new BadRequestException(`Sum of exact splits (₹${sumExact}) must match total expense (₹${validated.amount})`);
      }
      for (const item of validated.splits) {
        calculatedSplits.push({
          id: generateUuid(),
          userId: item.userId,
          allocatedAmount: item.allocatedAmount ?? 0,
          percentage: Math.round(((item.allocatedAmount ?? 0) / validated.amount) * 10000) / 100
        });
      }
    } else if (validated.splitMethod === SplitMethod.SHARES) {
      const totalShares = validated.splits.reduce((sum, s) => sum + (s.shares ?? 1), 0);
      for (const item of validated.splits) {
        const shares = item.shares ?? 1;
        const alloc = Math.round(((validated.amount * shares) / totalShares) * 100) / 100;
        calculatedSplits.push({
          id: generateUuid(),
          userId: item.userId,
          allocatedAmount: alloc,
          shares
        });
      }
    }

    await db.transaction(async client => {
      await client.query(
        `INSERT INTO expenses (
          id, trip_id, payer_user_id, title, category, amount, currency,
          expense_date, split_method, notes, is_settled, created_at, updated_at
        ) VALUES ($1, $2, $3, $4, $5, $6, 'INR', CURRENT_DATE, $7, $8, false, NOW(), NOW())`,
        [
          expenseId,
          validated.tripId,
          userId,
          validated.title,
          validated.category,
          validated.amount,
          validated.splitMethod,
          validated.notes || null
        ]
      );

      for (const split of calculatedSplits) {
        // If the payer is one of the split recipients, mark their share as paid immediately
        const isPaid = split.userId === userId;
        await client.query(
          `INSERT INTO expense_splits (
            id, expense_id, user_id, allocated_amount, percentage, shares, is_paid, settled_at
          ) VALUES ($1, $2, $3, $4, $5, $6, $7, ${isPaid ? 'NOW()' : 'NULL'})`,
          [
            split.id,
            expenseId,
            split.userId,
            split.allocatedAmount,
            split.percentage || null,
            split.shares || null,
            isPaid
          ]
        );
      }
    });

    await AuditLoggerService.log({
      actorUserId: userId,
      action: 'EXPENSE_RECORDED',
      module: 'EXPENSES',
      targetId: expenseId,
      ipAddress: ip,
      userAgent
    });

    return this.getExpenseById(expenseId, userId);
  }

  /**
   * Fetches single expense with split details
   */
  static async getExpenseById(expenseId: string, userId: string): Promise<Expense> {
    const res = await db.query<Expense>(
      'SELECT * FROM expenses WHERE id = $1 LIMIT 1',
      [expenseId]
    );
    const expense = res.rows[0];
    if (!expense) {
      throw new NotFoundException(`Expense with ID '${expenseId}' not found`);
    }

    await this.verifyTripAccess(expense.tripId, userId);

    const splitsRes = await db.query<ExpenseSplit>(
      'SELECT * FROM expense_splits WHERE expense_id = $1',
      [expenseId]
    );
    expense.splits = splitsRes.rows;
    return expense;
  }

  /**
   * Lists all expenses for a trip
   */
  static async getTripExpenses(tripId: string, userId: string): Promise<Expense[]> {
    await this.verifyTripAccess(tripId, userId);

    const expensesRes = await db.query<Expense>(
      'SELECT * FROM expenses WHERE trip_id = $1 ORDER BY expense_date DESC, created_at DESC',
      [tripId]
    );

    const expenses = expensesRes.rows;
    for (const exp of expenses) {
      const splitsRes = await db.query<ExpenseSplit>(
        'SELECT * FROM expense_splits WHERE expense_id = $1',
        [exp.id]
      );
      exp.splits = splitsRes.rows;
    }

    return expenses;
  }

  /**
   * Aggregates trip finances: category breakdown, net member balances, and simplified settlements
   */
  static async getTripExpenseSummary(tripId: string, userId: string): Promise<{
    tripId: string;
    totalSpent: number;
    categoryBreakdown: Record<string, number>;
    balances: BalanceSummary[];
    settlements: SimplifiedDebtSettlement[];
  }> {
    await this.verifyTripAccess(tripId, userId);

    const expenses = await this.getTripExpenses(tripId, userId);

    let totalSpent = 0;
    const categoryBreakdown: Record<string, number> = {};
    const paidByUser = new Map<string, number>();
    const owedByUser = new Map<string, number>();
    const allUsers = new Set<string>();

    for (const exp of expenses) {
      const amount = Number(exp.amount);
      totalSpent += amount;

      categoryBreakdown[exp.category] = (categoryBreakdown[exp.category] || 0) + amount;
      paidByUser.set(exp.payerUserId, (paidByUser.get(exp.payerUserId) || 0) + amount);
      allUsers.add(exp.payerUserId);

      for (const split of exp.splits) {
        allUsers.add(split.userId);
        const splitAmount = Number(split.allocatedAmount);
        owedByUser.set(split.userId, (owedByUser.get(split.userId) || 0) + splitAmount);
      }
    }

    // Compute balance summaries and net balances for TSP/Min-Cash-Flow engine
    const balances: BalanceSummary[] = [];
    const netBalanceMap = new Map<string, number>();

    for (const uId of allUsers) {
      const paid = paidByUser.get(uId) || 0;
      const owed = owedByUser.get(uId) || 0;
      const net = paid - owed;

      balances.push({
        userId: uId,
        totalPaid: Math.round(paid * 100) / 100,
        totalOwed: Math.round(owed * 100) / 100,
        netBalance: Math.round(net * 100) / 100
      });

      netBalanceMap.set(uId, net);
    }

    // Solve minimum cash flow settlement transactions using algorithmic debt simplifier
    const settlements = simplifyGroupDebts(netBalanceMap, 'INR');

    return {
      tripId,
      totalSpent: Math.round(totalSpent * 100) / 100,
      categoryBreakdown,
      balances,
      settlements
    };
  }

  /**
   * Mark an individual split as settled
   */
  static async settleSplit(splitId: string, userId: string): Promise<{ message: string }> {
    const splitRes = await db.query<{ id: string; trip_id: string; payer_user_id: string }>(
      `SELECT es.*, e.trip_id, e.payer_user_id
       FROM expense_splits es
       JOIN expenses e ON es.expense_id = e.id
       WHERE es.id = $1`,
      [splitId]
    );

    const split = splitRes.rows[0];
    if (!split) {
      throw new NotFoundException(`Expense split with ID '${splitId}' not found`);
    }

    await this.verifyTripAccess(split.trip_id, userId);

    await db.query(
      'UPDATE expense_splits SET is_paid = true, settled_at = NOW() WHERE id = $1',
      [splitId]
    );

    return { message: 'Expense split settled successfully' };
  }

  /**
   * Delete an expense
   */
  static async deleteExpense(expenseId: string, userId: string): Promise<{ message: string }> {
    const res = await db.query<{ payer_user_id: string; trip_id: string }>(
      'SELECT payer_user_id, trip_id FROM expenses WHERE id = $1',
      [expenseId]
    );
    const exp = res.rows[0];
    if (!exp) {
      throw new NotFoundException(`Expense '${expenseId}' not found`);
    }

    if (exp.payer_user_id !== userId) {
      throw new ForbiddenException('Only the member who paid this expense can delete it');
    }

    await db.query('DELETE FROM expenses WHERE id = $1', [expenseId]);
    return { message: 'Expense deleted successfully' };
  }
}
