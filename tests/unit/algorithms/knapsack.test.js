const { describe, it, expect } = require('../../test-framework');
const { optimizeBudgetKnapsack } = require('../../../packages/algorithms/src/knapsack');

describe('Algorithmic Engine: 0/1 Knapsack Dynamic Programming Budget Solver', () => {
  const sampleItems = [
    { id: 'hotel', name: 'Deluxe Beach Resort', cost: 16000, valueScore: 90, category: 'HOTEL', isRequired: true },
    { id: 'flight', name: 'IndiGo Roundtrip Flight', cost: 14000, valueScore: 95, category: 'TRANSIT', isRequired: true },
    { id: 'scuba', name: 'Grande Island Scuba Diving', cost: 3500, valueScore: 85, category: 'ACTIVITY' },
    { id: 'cruise', name: 'Sunset Catamaran Cruise', cost: 1800, valueScore: 70, category: 'ACTIVITY' },
    { id: 'heritage', name: 'Old Goa Guided Heritage Walk', cost: 900, valueScore: 65, category: 'ACTIVITY' },
    { id: 'spice', name: 'Spice Farm Tour & Organic Lunch', cost: 1200, valueScore: 60, category: 'ACTIVITY' },
    { id: 'seafood', name: 'Specialty Coastal Seafood Dinner', cost: 2500, valueScore: 75, category: 'DINING' },
    { id: 'club', name: 'Tito’s Lane VIP Pass', cost: 3000, valueScore: 50, category: 'ACTIVITY' }
  ];

  it('returns empty result when item list is empty', () => {
    const res = optimizeBudgetKnapsack([], 50000);
    expect(res.selectedItems.length).toBe(0);
    expect(res.totalCost).toBe(0);
    expect(res.totalScore).toBe(0);
  });

  it('returns empty result when budget is 0 and no mandatory items exist', () => {
    const optional = sampleItems.filter(i => !i.isRequired);
    const res = optimizeBudgetKnapsack(optional, 0);
    expect(res.selectedItems.length).toBe(0);
    expect(res.totalCost).toBe(0);
  });

  it('always includes mandatory items (hotel + flight = ₹30,000)', () => {
    const res = optimizeBudgetKnapsack(sampleItems, 50000);
    const selectedIds = res.selectedItems.map(i => i.id);
    expect(selectedIds).toContain('hotel');
    expect(selectedIds).toContain('flight');
  });

  it('never exceeds the specified budget ceiling (₹50,000)', () => {
    const res = optimizeBudgetKnapsack(sampleItems, 50000);
    expect(res.totalCost).toBeLessThanOrEqual(50000);
  });

  it('maximizes value score: picks high efficiency items (scuba + cruise + heritage)', () => {
    const res = optimizeBudgetKnapsack(sampleItems, 50000);
    const selectedIds = res.selectedItems.map(i => i.id);
    // Scuba has score 85, Cruise 70, Heritage 65 - these should be prioritized over low-efficiency Tito's club (50 for 3000)
    expect(selectedIds).toContain('scuba');
    expect(selectedIds).toContain('cruise');
    expect(selectedIds).toContain('heritage');
  });

  it('packs all items when budget exceeds total sum of all items', () => {
    const res = optimizeBudgetKnapsack(sampleItems, 100000);
    expect(res.selectedItems.length).toBe(sampleItems.length);
  });

  it('handles tight budget where only mandatory items fit (₹30,000)', () => {
    const res = optimizeBudgetKnapsack(sampleItems, 30000);
    expect(res.selectedItems.length).toBe(2);
    expect(res.totalCost).toBe(30000);
  });

  // Generative boundary tests across stepped budget ceilings (₹31,000 to ₹60,000)
  for (let b = 31000; b <= 55000; b += 1000) {
    it(`guarantees Knapsack cost invariant for budget ₹${b}`, () => {
      const res = optimizeBudgetKnapsack(sampleItems, b, 50);
      expect(res.totalCost).toBeLessThanOrEqual(b);
      // Mandatory items must be present
      const hasHotel = res.selectedItems.some(i => i.id === 'hotel');
      const hasFlight = res.selectedItems.some(i => i.id === 'flight');
      expect(hasHotel).toBe(true);
      expect(hasFlight).toBe(true);
      // No duplicate items selected
      const ids = res.selectedItems.map(i => i.id);
      const uniqueIds = new Set(ids);
      expect(ids.length).toBe(uniqueIds.size);
    });
  }
});
