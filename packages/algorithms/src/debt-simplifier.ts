import { SimplifiedDebtSettlement } from '@travelov/types';

export interface UserNetBalance {
  userId: string;
  netBalance: number; // Positive = creditor, Negative = debtor
}

/**
 * Solves the Minimum Cash Flow Problem using a greedy creditor-debtor matching algorithm.
 * Minimizes the total number of transactions required to settle all debts among group travelers.
 */
export function simplifyGroupDebts(
  balances: Map<string, number>,
  currency = 'INR'
): SimplifiedDebtSettlement[] {
  const creditors: { userId: string; amount: number }[] = [];
  const debtors: { userId: string; amount: number }[] = [];

  for (const [userId, net] of balances.entries()) {
    const rounded = Math.round(net);
    if (rounded > 0) {
      creditors.push({ userId, amount: rounded });
    } else if (rounded < 0) {
      debtors.push({ userId, amount: -rounded });
    }
  }

  // Sort descending by magnitude to greedily eliminate largest debts first
  creditors.sort((a, b) => b.amount - a.amount);
  debtors.sort((a, b) => b.amount - a.amount);

  const settlements: SimplifiedDebtSettlement[] = [];
  let cIdx = 0;
  let dIdx = 0;

  while (cIdx < creditors.length && dIdx < debtors.length) {
    const creditor = creditors[cIdx]!;
    const debtor = debtors[dIdx]!;

    const settledAmount = Math.min(creditor.amount, debtor.amount);
    if (settledAmount > 0) {
      settlements.push({
        fromUserId: debtor.userId,
        toUserId: creditor.userId,
        amount: settledAmount,
        currency
      });
    }

    creditor.amount -= settledAmount;
    debtor.amount -= settledAmount;

    if (creditor.amount === 0) cIdx++;
    if (debtor.amount === 0) dIdx++;
  }

  return settlements;
}
