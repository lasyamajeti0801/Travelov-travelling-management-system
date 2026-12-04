const { describe, it, expect } = require('../../test-framework');
const { simplifyGroupDebts } = require('../../../packages/algorithms/src/debt-simplifier');

describe('Algorithmic Engine: Min-Cash-Flow Group Debt Simplification', () => {
  it('returns empty settlements array when all members have zero net balance', () => {
    const balances = new Map();
    balances.set('userA', 0);
    balances.set('userB', 0);
    balances.set('userC', 0);

    const settlements = simplifyGroupDebts(balances);
    expect(settlements.length).toBe(0);
  });

  it('settles 2-person debt in exactly 1 transaction', () => {
    const balances = new Map();
    balances.set('userA', 1500);  // Creditor
    balances.set('userB', -1500); // Debtor

    const settlements = simplifyGroupDebts(balances);
    expect(settlements.length).toBe(1);
    expect(settlements[0].fromUserId).toBe('userB');
    expect(settlements[0].toUserId).toBe('userA');
    expect(settlements[0].amount).toBe(1500);
  });

  it('eliminates circular debt completely without unnecessary transfers', () => {
    // If A paid for B, B paid for C, C paid for A equally, net balances are all 0!
    const balances = new Map();
    balances.set('userA', 0);
    balances.set('userB', 0);
    balances.set('userC', 0);

    const settlements = simplifyGroupDebts(balances);
    expect(settlements.length).toBe(0);
  });

  it('optimally resolves 4-traveler Goa trip expenses (48,000 total)', () => {
    // 4 friends: Rahul, Priya, Amit, Sneha
    // Total ₹48,000, ₹12,000/person
    // Rahul paid 24,000 (net +12,000)
    // Priya paid 16,000 (net +4,000)
    // Amit paid 8,000 (net -4,000)
    // Sneha paid 0 (net -12,000)
    const balances = new Map();
    balances.set('Rahul', 12000);
    balances.set('Priya', 4000);
    balances.set('Amit', -4000);
    balances.set('Sneha', -12000);

    const settlements = simplifyGroupDebts(balances);
    expect(settlements.length).toBe(2);

    // Sneha (debtor 12000) pays Rahul (creditor 12000)
    const snehaTransfer = settlements.find(s => s.fromUserId === 'Sneha');
    expect(snehaTransfer).toBeDefined();
    expect(snehaTransfer.toUserId).toBe('Rahul');
    expect(snehaTransfer.amount).toBe(12000);

    // Amit (debtor 4000) pays Priya (creditor 4000)
    const amitTransfer = settlements.find(s => s.fromUserId === 'Amit');
    expect(amitTransfer).toBeDefined();
    expect(amitTransfer.toUserId).toBe('Priya');
    expect(amitTransfer.amount).toBe(4000);
  });

  it('preserves total currency flow conservation (sum of settlements === sum of positive balances)', () => {
    const balances = new Map();
    balances.set('user1', 3500);
    balances.set('user2', 2500);
    balances.set('user3', -4000);
    balances.set('user4', -2000);

    const settlements = simplifyGroupDebts(balances);
    const totalTransferred = settlements.reduce((acc, s) => acc + s.amount, 0);
    expect(totalTransferred).toBe(6000);
  });

  // Generative testing across variable group sizes (3 to 10 persons)
  for (let n = 3; n <= 15; n++) {
    it(`guarantees Min-Cash-Flow resolution for group of ${n} members`, () => {
      const balances = new Map();
      let sum = 0;
      for (let i = 1; i < n; i++) {
        const val = ((i * 350) % 2000) - 1000;
        balances.set(`member_${i}`, val);
        sum += val;
      }
      balances.set(`member_${n}`, -sum); // Ensure sum is 0

      const settlements = simplifyGroupDebts(balances);
      // Min-cash-flow guarantees at most N-1 transactions
      expect(settlements.length).toBeLessThanOrEqual(n - 1);
    });
  }
});
