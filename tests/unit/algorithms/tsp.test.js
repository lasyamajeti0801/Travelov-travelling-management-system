const { describe, it, expect } = require('../../test-framework');
const {
  optimizeTspRoute,
  calculateTourDistanceMeters
} = require('../../../packages/algorithms/src/tsp-2opt');

describe('Algorithmic Engine: 2-Opt Traveling Salesperson (TSP) Tour Optimization', () => {
  // Candidate POIs in North Goa
  const hotelCandolim = { id: 'hotel', latitude: 15.5173, longitude: 73.7634 };
  const fortAguada = { id: 'aguada', latitude: 15.4925, longitude: 73.7738 };
  const calanguteBeach = { id: 'calangute', latitude: 15.5439, longitude: 73.7554 };
  const bagaBeach = { id: 'baga', latitude: 15.5553, longitude: 73.7517 };
  const anjunaFlea = { id: 'anjuna', latitude: 15.5841, longitude: 73.7439 };
  const chaporaFort = { id: 'chapora', latitude: 15.6056, longitude: 73.7369 };
  const mapusaMarket = { id: 'mapusa', latitude: 15.5925, longitude: 73.8150 };

  it('handles 1 stop trivially without errors', () => {
    const res = optimizeTspRoute([hotelCandolim]);
    expect(res.optimizedOrder.length).toBe(1);
    expect(res.optimizedDistanceMeters).toBe(0);
  });

  it('handles 2 stops trivially', () => {
    const res = optimizeTspRoute([hotelCandolim, fortAguada]);
    expect(res.optimizedOrder.length).toBe(2);
    expect(res.optimizedDistanceMeters).toBeGreaterThan(0);
    expect(res.initialDistanceMeters).toBe(res.optimizedDistanceMeters);
  });

  it('handles 3 stops directly', () => {
    const res = optimizeTspRoute([hotelCandolim, fortAguada, calanguteBeach]);
    expect(res.optimizedOrder.length).toBe(3);
    expect(res.optimizedDistanceMeters).toBeGreaterThan(0);
  });

  it('2-Opt produces optimized tour <= initial unoptimized permutation for 5 stops', () => {
    // Deliberately scrambled order (Candolim -> Chapora -> Aguada -> Baga -> Calangute)
    const scrambled = [hotelCandolim, chaporaFort, fortAguada, bagaBeach, calanguteBeach];
    const res = optimizeTspRoute(scrambled, 0, false);

    expect(res.optimizedOrder.length).toBe(5);
    expect(res.optimizedOrder[0].id).toBe('hotel'); // Fixed start preserved!
    expect(res.optimizedDistanceMeters).toBeLessThanOrEqual(res.initialDistanceMeters);
  });

  it('2-Opt produces optimized tour <= initial permutation for 7 stops', () => {
    const scrambled = [hotelCandolim, chaporaFort, mapusaMarket, fortAguada, anjunaFlea, calanguteBeach, bagaBeach];
    const res = optimizeTspRoute(scrambled, 0, false);

    expect(res.optimizedOrder.length).toBe(7);
    expect(res.optimizedOrder[0].id).toBe('hotel');
    expect(res.optimizedDistanceMeters).toBeLessThanOrEqual(res.initialDistanceMeters);
  });

  it('preserves all original items in the optimized output (set equality)', () => {
    const items = [hotelCandolim, chaporaFort, fortAguada, bagaBeach, calanguteBeach];
    const res = optimizeTspRoute(items, 0, false);

    const originalIds = new Set(items.map(i => i.id));
    const resultIds = new Set(res.optimizedOrder.map(i => i.id));

    expect(resultIds.size).toBe(originalIds.size);
    for (const id of originalIds) {
      expect(resultIds.has(id)).toBe(true);
    }
  });

  it('calculateTourDistanceMeters sums distances along the path correctly', () => {
    const d = calculateTourDistanceMeters([hotelCandolim, fortAguada, calanguteBeach]);
    expect(d).toBeGreaterThan(5000);
    expect(d).toBeLessThan(15000);
  });

  // Generative testing across scrambled arrays
  for (let seed = 1; seed <= 30; seed++) {
    it(`guarantees tour optimization efficiency under permutation seed ${seed}`, () => {
      const allPoints = [hotelCandolim, fortAguada, calanguteBeach, bagaBeach, anjunaFlea, chaporaFort, mapusaMarket];
      // Deterministic pseudo-shuffle based on seed
      const shuffled = [...allPoints].sort((a, b) => {
        return ((a.latitude * 1000 + seed) % 7) - ((b.latitude * 1000 + seed) % 7);
      });
      // Ensure hotel is at index 0
      const hotelIdx = shuffled.findIndex(p => p.id === 'hotel');
      if (hotelIdx > 0) {
        const tmp = shuffled[0];
        shuffled[0] = shuffled[hotelIdx];
        shuffled[hotelIdx] = tmp;
      }

      const res = optimizeTspRoute(shuffled, 0, false);
      expect(res.optimizedOrder.length).toBe(7);
      expect(res.optimizedDistanceMeters).toBeLessThanOrEqual(res.initialDistanceMeters);
    });
  }
});
