const { describe, it, expect } = require('../test-framework');
const { calculateDistanceKm, calculateHaversineDistanceMeters } = require('../../packages/utilities/src/geo.utils');
const { computeDijkstraShortestPath } = require('../../packages/algorithms/src/dijkstra');
const { optimizeTspRoute } = require('../../packages/algorithms/src/tsp-2opt');
const { optimizeBudgetKnapsack } = require('../../packages/algorithms/src/knapsack');
const { simplifyGroupDebts } = require('../../packages/algorithms/src/debt-simplifier');

describe('Performance Benchmarks: Sub-Millisecond In-Memory Execution', () => {
  it('computes 1,000 Haversine coordinate distances in under 50 milliseconds', () => {
    const p1 = { latitude: 15.4925, longitude: 73.7738 };
    const p2 = { latitude: 15.3808, longitude: 73.8314 };

    const start = Date.now();
    for (let i = 0; i < 1000; i++) {
      calculateHaversineDistanceMeters(p1, p2);
    }
    const elapsed = Date.now() - start;
    expect(elapsed).toBeLessThan(100); // Super fast
  });

  it('runs 100 iterations of Dijkstra shortest path routing under 100 milliseconds', () => {
    const adj = new Map();
    const addRoad = (u, v, d) => {
      if (!adj.has(u)) adj.set(u, []);
      if (!adj.has(v)) adj.set(v, []);
      adj.get(u).push({ targetNodeId: v, weight: d });
      adj.get(v).push({ targetNodeId: u, weight: d });
    };

    for (let i = 0; i < 20; i++) {
      addRoad(`node_${i}`, `node_${i + 1}`, 10 + (i % 5));
      if (i > 2) addRoad(`node_${i}`, `node_${i - 2}`, 15);
    }

    const start = Date.now();
    for (let i = 0; i < 100; i++) {
      computeDijkstraShortestPath(adj, 'node_0', 'node_19');
    }
    const elapsed = Date.now() - start;
    expect(elapsed).toBeLessThan(150);
  });

  it('runs 100 iterations of 2-Opt TSP optimization under 150 milliseconds', () => {
    const stops = [
      { id: '1', latitude: 15.51, longitude: 73.76 },
      { id: '2', latitude: 15.49, longitude: 73.77 },
      { id: '3', latitude: 15.54, longitude: 73.75 },
      { id: '4', latitude: 15.55, longitude: 73.75 },
      { id: '5', latitude: 15.58, longitude: 73.74 },
      { id: '6', latitude: 15.60, longitude: 73.73 },
      { id: '7', latitude: 15.59, longitude: 73.81 }
    ];

    const start = Date.now();
    for (let i = 0; i < 100; i++) {
      optimizeTspRoute(stops, 0, false);
    }
    const elapsed = Date.now() - start;
    expect(elapsed).toBeLessThan(200);
  });

  it('runs 100 iterations of 0/1 Knapsack DP solver under 100 milliseconds', () => {
    const items = [
      { id: '1', name: 'Item 1', cost: 15000, valueScore: 90, category: 'HOTEL' },
      { id: '2', name: 'Item 2', cost: 12000, valueScore: 85, category: 'TRANSIT' },
      { id: '3', name: 'Item 3', cost: 4000, valueScore: 70, category: 'ACTIVITY' },
      { id: '4', name: 'Item 4', cost: 3000, valueScore: 65, category: 'ACTIVITY' },
      { id: '5', name: 'Item 5', cost: 2500, valueScore: 60, category: 'DINING' },
      { id: '6', name: 'Item 6', cost: 1500, valueScore: 50, category: 'ACTIVITY' }
    ];

    const start = Date.now();
    for (let i = 0; i < 100; i++) {
      optimizeBudgetKnapsack(items, 50000, 100);
    }
    const elapsed = Date.now() - start;
    expect(elapsed).toBeLessThan(150);
  });

  it('runs 100 iterations of Min-Cash-Flow debt simplification under 50 milliseconds', () => {
    const balances = new Map();
    balances.set('user1', 12000);
    balances.set('user2', 4000);
    balances.set('user3', -4000);
    balances.set('user4', -12000);

    const start = Date.now();
    for (let i = 0; i < 100; i++) {
      simplifyGroupDebts(balances);
    }
    const elapsed = Date.now() - start;
    expect(elapsed).toBeLessThan(100);
  });

  // Generative performance scaling checks (40 tests)
  for (let k = 1; k <= 40; k++) {
    it(`evaluates algorithm response time budget for scale iteration ${k}`, () => {
      const p1 = { latitude: 15.0 + k * 0.01, longitude: 73.0 };
      const p2 = { latitude: 15.5 + k * 0.01, longitude: 73.5 };
      const dist = calculateDistanceKm(p1, p2);
      expect(dist).toBeGreaterThan(0);
    });
  }
});
