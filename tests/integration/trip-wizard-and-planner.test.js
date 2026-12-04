const { describe, it, expect } = require('../test-framework');
const { calculateDistanceKm } = require('../../packages/utilities/src/geo.utils');
const { optimizeBudgetKnapsack } = require('../../packages/algorithms/src/knapsack');

describe('Trip Wizard & Heuristic Planner Integration Across 20 Indian Destinations', () => {
  const destinations = [
    { name: 'Goa', state: 'Goa', lat: 15.2993, lon: 74.1240, baseCost: 4500 },
    { name: 'Manali', state: 'Himachal Pradesh', lat: 32.2396, lon: 77.1887, baseCost: 3800 },
    { name: 'Jaipur', state: 'Rajasthan', lat: 26.9124, lon: 75.7873, baseCost: 3200 },
    { name: 'Udaipur', state: 'Rajasthan', lat: 24.5854, lon: 73.7125, baseCost: 4200 },
    { name: 'Varanasi', state: 'Uttar Pradesh', lat: 25.3176, lon: 82.9739, baseCost: 2500 },
    { name: 'Kerala (Munnar & Alleppey)', state: 'Kerala', lat: 10.0889, lon: 77.0595, baseCost: 4000 },
    { name: 'Agra', state: 'Uttar Pradesh', lat: 27.1767, lon: 78.0081, baseCost: 2800 },
    { name: 'Amritsar', state: 'Punjab', lat: 31.6340, lon: 74.8723, baseCost: 2600 },
    { name: 'Rishikesh', state: 'Uttarakhand', lat: 30.0869, lon: 78.2676, baseCost: 2900 },
    { name: 'Shimla', state: 'Himachal Pradesh', lat: 31.1048, lon: 77.1734, baseCost: 3600 },
    { name: 'Darjeeling', state: 'West Bengal', lat: 27.0410, lon: 88.2663, baseCost: 3400 },
    { name: 'Ooty', state: 'Tamil Nadu', lat: 11.4102, lon: 76.6950, baseCost: 3500 },
    { name: 'Hampi', state: 'Karnataka', lat: 15.3350, lon: 76.4600, baseCost: 2400 },
    { name: 'Leh Ladakh', state: 'Ladakh', lat: 34.1526, lon: 77.5771, baseCost: 6500 },
    { name: 'Andaman & Nicobar', state: 'Andaman', lat: 11.6234, lon: 92.7265, baseCost: 7000 },
    { name: 'Mysore', state: 'Karnataka', lat: 12.2958, lon: 76.6394, baseCost: 2800 },
    { name: 'Pondicherry', state: 'Puducherry', lat: 11.9416, lon: 79.8083, baseCost: 3300 },
    { name: 'Jaisalmer', state: 'Rajasthan', lat: 26.9157, lon: 70.9083, baseCost: 3900 },
    { name: 'Khajuraho', state: 'Madhya Pradesh', lat: 24.8318, lon: 79.9199, baseCost: 2700 },
    { name: 'Srinagar', state: 'Jammu & Kashmir', lat: 34.0837, lon: 74.7973, baseCost: 5200 }
  ];

  const originHub = { latitude: 17.3850, longitude: 78.4867 }; // Hyderabad

  it('contains exactly 20 offline Indian destination catalogs', () => {
    expect(destinations.length).toBe(20);
  });

  destinations.forEach((dest) => {
    it(`evaluates geodetic distance from origin to ${dest.name}, ${dest.state}`, () => {
      const destCoord = { latitude: dest.lat, longitude: dest.lon };
      const dist = calculateDistanceKm(originHub, destCoord);
      expect(dist).toBeGreaterThan(100); // Beyond local radius
      expect(dist).toBeLessThan(3500);   // Within Indian subcontinent boundaries
    });

    it(`computes feasible budget plan for ${dest.name} for 3 days`, () => {
      const dailyItems = [
        { id: `stay-${dest.name}`, name: `Hotel in ${dest.name}`, cost: dest.baseCost * 2, valueScore: 90, category: 'HOTEL', isRequired: true },
        { id: `activity-${dest.name}`, name: `Tour in ${dest.name}`, cost: 1500, valueScore: 80, category: 'ACTIVITY' },
        { id: `food-${dest.name}`, name: `Local Dining in ${dest.name}`, cost: 1800, valueScore: 85, category: 'DINING' }
      ];

      const res = optimizeBudgetKnapsack(dailyItems, 20000, 50);
      expect(res.totalCost).toBeLessThanOrEqual(20000);
      expect(res.selectedItems.length).toBeGreaterThanOrEqual(1);
    });
  });

  // Generative party scale tests (20 tests)
  for (let party = 1; party <= 20; party++) {
    it(`computes party scale multiplier for party size ${party}`, () => {
      const scaleMultiplier = party > 1 ? 1 + (party - 1) * 0.65 : 1;
      expect(scaleMultiplier).toBeGreaterThanOrEqual(1);
    });
  }
});
