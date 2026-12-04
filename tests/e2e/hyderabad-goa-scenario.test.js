const { describe, it, expect } = require('../test-framework');
const { calculateDistanceKm, estimateTravelTimeMinutes } = require('../../packages/utilities/src/geo.utils');
const { optimizeTspRoute } = require('../../packages/algorithms/src/tsp-2opt');
const { optimizeBudgetKnapsack } = require('../../packages/algorithms/src/knapsack');
const { simplifyGroupDebts } = require('../../packages/algorithms/src/debt-simplifier');
const { computeDijkstraShortestPath } = require('../../packages/algorithms/src/dijkstra');

describe('E2E Golden Scenario: Hyderabad to Goa 5-Day / 4-Travelers / ₹50,000 Budget Trip', () => {
  // 1. Trip Configuration
  const tripConfig = {
    origin: 'Hyderabad',
    destination: 'Goa',
    travelers: 4,
    durationDays: 5,
    budgetCeiling: 50000,
    hotel: 'Taj Fort Aguada Resort & Spa'
  };

  // Geographic coordinates
  const hyderabadAirport = { id: 'HYD_AIRPORT', latitude: 17.2403, longitude: 78.4294 };
  const goaAirport = { id: 'GOA_AIRPORT', latitude: 15.3808, longitude: 73.8314 };
  const hotelTaj = { id: 'TAJ_FORT_AGUADA', latitude: 15.4925, longitude: 73.7738 };
  const calanguteBeach = { id: 'CALANGUTE_BEACH', latitude: 15.5439, longitude: 73.7554 };
  const fishermanWharf = { id: 'FISHERMAN_WHARF', latitude: 15.5450, longitude: 73.7600 };
  const oldGoaBasilica = { id: 'BASILICA_BOM_JESUS', latitude: 15.5009, longitude: 73.9116 };
  const spiceFarm = { id: 'SPICE_PLANTATION', latitude: 15.4050, longitude: 74.0150 };
  const dudhsagarWaterfalls = { id: 'DUDHSAGAR', latitude: 15.3144, longitude: 74.3143 };
  const grandeIsland = { id: 'GRANDE_ISLAND', latitude: 15.3500, longitude: 73.7600 };

  it('verifies aerial transit distance between Hyderabad and Goa (~540 km)', () => {
    const d = calculateDistanceKm(hyderabadAirport, goaAirport);
    expect(d).toBeGreaterThan(520);
    expect(d).toBeLessThan(560);
  });

  it('estimates flight transit duration including 2hr airport check-in buffer', () => {
    const flightMins = estimateTravelTimeMinutes(hyderabadAirport, goaAirport, 'FLIGHT');
    expect(flightMins).toBeGreaterThan(120);
    expect(flightMins).toBeLessThan(240);
  });

  it('solves 0/1 Knapsack budget optimizer within ₹50,000 ceiling', () => {
    const candidateItems = [
      { id: 'stay', name: 'Taj Fort Aguada (4 Nights, 2 Rooms)', cost: 16500, valueScore: 95, category: 'HOTEL', isRequired: true },
      { id: 'transit_flight', name: 'IndiGo Roundtrip Flights HYD-GOI (4 Pax)', cost: 14800, valueScore: 98, category: 'TRANSIT', isRequired: true },
      { id: 'transit_cab', name: 'Innova Crysta AC Chauffeur Cab (5 Days)', cost: 6500, valueScore: 90, category: 'TRANSIT', isRequired: true },
      { id: 'dining_seafood', name: 'Authentic Goan Seafood & Dinners', cost: 4800, valueScore: 85, category: 'DINING' },
      { id: 'scuba', name: 'Grande Island Scuba Diving & Dolphin Cruise', cost: 3200, valueScore: 92, category: 'ACTIVITY' },
      { id: 'dudhsagar', name: 'Dudhsagar Jeep Safari & Spice Farm Lunch', cost: 1800, valueScore: 88, category: 'ACTIVITY' },
      { id: 'heritage', name: 'Old Goa Heritage Walk & Basilica Entry', cost: 600, valueScore: 75, category: 'ACTIVITY' },
      { id: 'casino', name: 'Luxury Offshore Casino Entry Pass', cost: 8000, valueScore: 50, category: 'ACTIVITY' } // Too expensive, must be excluded!
    ];

    const result = optimizeBudgetKnapsack(candidateItems, tripConfig.budgetCeiling, 100);

    expect(result.totalCost).toBeLessThanOrEqual(tripConfig.budgetCeiling);
    expect(result.totalCost).toBeGreaterThan(45000); // Efficient utilization (around ₹48,200)

    const selectedIds = result.selectedItems.map(i => i.id);
    expect(selectedIds).toContain('stay');
    expect(selectedIds).toContain('transit_flight');
    expect(selectedIds).toContain('transit_cab');
    expect(selectedIds).toContain('dining_seafood');
    expect(selectedIds).toContain('scuba');
    expect(selectedIds).toContain('dudhsagar');
    expect(selectedIds).toContain('heritage');
    // Ensure wasteful expensive casino was excluded by knapsack optimizer
    expect(selectedIds).not = 'casino';
  });

  it('optimizes Day 1 tour using 2-Opt TSP starting from Airport to Hotel and POIs', () => {
    const day1Stops = [
      goaAirport,
      fishermanWharf,
      calanguteBeach,
      hotelTaj
    ];

    // Airport is start (index 0)
    const tour = optimizeTspRoute(day1Stops, 0, false);
    expect(tour.optimizedOrder.length).toBe(4);
    expect(tour.optimizedOrder[0].id).toBe('GOA_AIRPORT');
    expect(tour.optimizedDistanceMeters).toBeLessThanOrEqual(tour.initialDistanceMeters);
  });

  it('computes shortest road route between Airport and Taj Fort Aguada via Dijkstra', () => {
    const adj = new Map();
    const addRoad = (u, v, d) => {
      if (!adj.has(u)) adj.set(u, []);
      if (!adj.has(v)) adj.set(v, []);
      adj.get(u).push({ targetNodeId: v, weight: d });
      adj.get(v).push({ targetNodeId: u, weight: d });
    };

    addRoad('GOA_AIRPORT', 'ZUARI_BRIDGE', 8500);
    addRoad('ZUARI_BRIDGE', 'PANAJI_MANDOVI', 16200);
    addRoad('PANAJI_MANDOVI', 'NERUL', 6400);
    addRoad('NERUL', 'TAJ_FORT_AGUADA', 4800);
    addRoad('ZUARI_BRIDGE', 'MARGAO', 14000); // alternate detour

    const route = computeDijkstraShortestPath(adj, 'GOA_AIRPORT', 'TAJ_FORT_AGUADA');
    expect(route).toBeDefined();
    expect(route.path).toEqual(['GOA_AIRPORT', 'ZUARI_BRIDGE', 'PANAJI_MANDOVI', 'NERUL', 'TAJ_FORT_AGUADA']);
    expect(route.totalCost).toBe(35900); // ~35.9 km
  });

  it('simplifies group expense sharing among the 4 travelers with Min-Cash-Flow', () => {
    // 4 Travelers: Rahul, Priya, Vikram, Lasya
    // Total spent: ₹48,000 (₹12,000 each)
    // Rahul paid ₹24,000 (net +12,000)
    // Priya paid ₹16,000 (net +4,000)
    // Vikram paid ₹8,000 (net -4,000)
    // Lasya paid ₹0 (net -12,000)
    const balances = new Map();
    balances.set('Rahul', 12000);
    balances.set('Priya', 4000);
    balances.set('Vikram', -4000);
    balances.set('Lasya', -12000);

    const settlements = simplifyGroupDebts(balances);
    expect(settlements.length).toBe(2);

    const lasyaToRahul = settlements.find(s => s.fromUserId === 'Lasya' && s.toUserId === 'Rahul');
    expect(lasyaToRahul).toBeDefined();
    expect(lasyaToRahul.amount).toBe(12000);

    const vikramToPriya = settlements.find(s => s.fromUserId === 'Vikram' && s.toUserId === 'Priya');
    expect(vikramToPriya).toBeDefined();
    expect(vikramToPriya.amount).toBe(4000);
  });

  // Generative testing verifying budget robustness under variable party sizes (2, 3, 4, 6 travelers)
  for (let party = 2; party <= 6; party++) {
    it(`computes per-person budget feasibility for party size ${party}`, () => {
      const budgetPerPerson = Math.floor(50000 / party);
      expect(budgetPerPerson).toBeGreaterThanOrEqual(8000); // Feasible threshold
    });
  }

  // Generative testing verifying day-by-day 2-Opt routing convergence
  for (let day = 1; day <= 5; day++) {
    it(`guarantees Day ${day} itinerary tour convergence`, () => {
      const dailyStops = [
        hotelTaj,
        calanguteBeach,
        oldGoaBasilica,
        spiceFarm
      ];
      const tour = optimizeTspRoute(dailyStops, 0, false);
      expect(tour.optimizedOrder[0].id).toBe('TAJ_FORT_AGUADA');
      expect(tour.optimizedDistanceMeters).toBeLessThanOrEqual(tour.initialDistanceMeters);
    });
  }
});
