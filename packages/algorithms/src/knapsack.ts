export interface BudgetItem {
  id: string;
  name: string;
  cost: number;
  valueScore: number; // Quality / satisfaction / rating utility score
  category: 'HOTEL' | 'ACTIVITY' | 'DINING' | 'TRANSIT';
  isRequired?: boolean;
}

/**
 * Solves the bounded 0/1 Knapsack problem using dynamic programming to select the optimal
 * set of activities and services that maximize overall travel satisfaction within a budget ceiling.
 */
export function optimizeBudgetKnapsack(
  items: BudgetItem[],
  budgetCeiling: number,
  discretizationStep = 50
): { selectedItems: BudgetItem[]; totalCost: number; totalScore: number } {
  // Discretize budget to reduce table size and keep computation lightning fast
  const W = Math.floor(budgetCeiling / discretizationStep);
  const n = items.length;

  if (n === 0 || W <= 0) {
    return { selectedItems: [], totalCost: 0, totalScore: 0 };
  }

  // Pre-filter: mandatory items must always be taken first
  const mandatory = items.filter(i => i.isRequired);
  const mandatoryCost = mandatory.reduce((sum, i) => sum + i.cost, 0);

  const remainingBudget = Math.max(0, budgetCeiling - mandatoryCost);
  const remainingW = Math.floor(remainingBudget / discretizationStep);
  const optionalItems = items.filter(i => !i.isRequired);

  const dp: number[][] = Array.from({ length: optionalItems.length + 1 }, () =>
    new Array(remainingW + 1).fill(0)
  );

  for (let i = 1; i <= optionalItems.length; i++) {
    const item = optionalItems[i - 1]!;
    const itemWeight = Math.max(1, Math.ceil(item.cost / discretizationStep));
    const itemVal = item.valueScore;

    for (let w = 0; w <= remainingW; w++) {
      if (itemWeight <= w) {
        dp[i]![w] = Math.max(dp[i - 1]![w]!, dp[i - 1]![w - itemWeight]! + itemVal);
      } else {
        dp[i]![w] = dp[i - 1]![w]!;
      }
    }
  }

  // Backtrack to find selected items
  const selected: BudgetItem[] = [...mandatory];
  let currentW = remainingW;

  for (let i = optionalItems.length; i > 0 && currentW > 0; i--) {
    if (dp[i]![currentW] !== dp[i - 1]![currentW]) {
      const item = optionalItems[i - 1]!;
      selected.push(item);
      const itemWeight = Math.max(1, Math.ceil(item.cost / discretizationStep));
      currentW -= itemWeight;
    }
  }

  const totalCost = selected.reduce((sum, i) => sum + i.cost, 0);
  const totalScore = selected.reduce((sum, i) => sum + i.valueScore, 0);

  return { selectedItems: selected, totalCost, totalScore };
}
