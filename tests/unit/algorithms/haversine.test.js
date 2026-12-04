const { describe, it, expect } = require('../../test-framework');
const {
  calculateDistanceKm,
  calculateHaversineDistanceMeters,
  calculateBearingDegrees,
  estimateTravelTimeMinutes
} = require('../../../packages/utilities/src/geo.utils');
const {
  buildDistanceMatrix,
  findNearestPoint
} = require('../../../packages/algorithms/src/haversine');

describe('Algorithmic Engine: Haversine & Geodesic Calculations', () => {
  // Key Indian city coordinates
  const hyderabad = { latitude: 17.3850, longitude: 78.4867 };
  const goa = { latitude: 15.2993, longitude: 74.1240 };
  const mumbai = { latitude: 19.0760, longitude: 72.8777 };
  const delhi = { latitude: 28.6139, longitude: 77.2090 };
  const bengaluru = { latitude: 12.9716, longitude: 77.5946 };
  const chennai = { latitude: 13.0827, longitude: 80.2707 };
  const kolkata = { latitude: 22.5726, longitude: 88.3639 };
  const jaipur = { latitude: 26.9124, longitude: 75.7873 };
  const manali = { latitude: 32.2396, longitude: 77.1887 };
  const varanasi = { latitude: 25.3176, longitude: 82.9739 };

  it('calculates zero distance for identical coordinates (Hyderabad to Hyderabad)', () => {
    const d = calculateDistanceKm(hyderabad, hyderabad);
    expect(d).toBeCloseTo(0, 0.001);
  });

  it('calculates zero distance for identical coordinates (Goa to Goa)', () => {
    const d = calculateDistanceKm(goa, goa);
    expect(d).toBeCloseTo(0, 0.001);
  });

  it('calculates distance between Hyderabad and Goa within acceptable geodetic range (~520-560 km)', () => {
    const d = calculateDistanceKm(hyderabad, goa);
    expect(d).toBeGreaterThan(520);
    expect(d).toBeLessThan(560);
  });

  it('satisfies distance symmetry: dist(A, B) === dist(B, A)', () => {
    const d1 = calculateDistanceKm(hyderabad, goa);
    const d2 = calculateDistanceKm(goa, hyderabad);
    expect(d1).toBeCloseTo(d2, 0.0001);
  });

  it('satisfies distance symmetry between Delhi and Mumbai', () => {
    const d1 = calculateDistanceKm(delhi, mumbai);
    const d2 = calculateDistanceKm(mumbai, delhi);
    expect(d1).toBeCloseTo(d2, 0.0001);
  });

  it('calculates distance between Delhi and Mumbai (~1140-1170 km)', () => {
    const d = calculateDistanceKm(delhi, mumbai);
    expect(d).toBeGreaterThan(1140);
    expect(d).toBeLessThan(1180);
  });

  it('calculates distance between Bengaluru and Chennai (~290-310 km)', () => {
    const d = calculateDistanceKm(bengaluru, chennai);
    expect(d).toBeGreaterThan(280);
    expect(d).toBeLessThan(315);
  });

  it('calculates distance between Delhi and Jaipur (~230-250 km)', () => {
    const d = calculateDistanceKm(delhi, jaipur);
    expect(d).toBeGreaterThan(230);
    expect(d).toBeLessThan(255);
  });

  it('calculates distance between Delhi and Manali (~400-450 km direct aerial)', () => {
    const d = calculateDistanceKm(delhi, manali);
    expect(d).toBeGreaterThan(400);
    expect(d).toBeLessThan(450);
  });

  it('calculates distance between Kolkata and Varanasi (~620-660 km)', () => {
    const d = calculateDistanceKm(kolkata, varanasi);
    expect(d).toBeGreaterThan(620);
    expect(d).toBeLessThan(660);
  });

  it('satisfies triangle inequality: dist(A, C) <= dist(A, B) + dist(B, C)', () => {
    const dAC = calculateDistanceKm(delhi, bengaluru);
    const dAB = calculateDistanceKm(delhi, hyderabad);
    const dBC = calculateDistanceKm(hyderabad, bengaluru);
    expect(dAC).toBeLessThanOrEqual(dAB + dBC + 0.01);
  });

  it('satisfies triangle inequality for Mumbai -> Goa -> Bengaluru', () => {
    const dAC = calculateDistanceKm(mumbai, bengaluru);
    const dAB = calculateDistanceKm(mumbai, goa);
    const dBC = calculateDistanceKm(goa, bengaluru);
    expect(dAC).toBeLessThanOrEqual(dAB + dBC + 0.01);
  });

  it('calculateHaversineDistanceMeters converts accurately to meters', () => {
    const km = calculateDistanceKm(hyderabad, goa);
    const meters = calculateHaversineDistanceMeters(hyderabad, goa);
    expect(meters).toBeGreaterThan(km * 990);
    expect(meters).toBeLessThan(km * 1010);
  });

  it('calculates bearing from Equator Northward as approximately 0 degrees', () => {
    const p1 = { latitude: 0, longitude: 0 };
    const p2 = { latitude: 10, longitude: 0 };
    const bearing = calculateBearingDegrees(p1, p2);
    expect(bearing).toBeCloseTo(0, 0.1);
  });

  it('calculates bearing from Equator Eastward as approximately 90 degrees', () => {
    const p1 = { latitude: 0, longitude: 0 };
    const p2 = { latitude: 0, longitude: 10 };
    const bearing = calculateBearingDegrees(p1, p2);
    expect(bearing).toBeCloseTo(90, 0.1);
  });

  it('calculates bearing from Equator Southward as approximately 180 degrees', () => {
    const p1 = { latitude: 10, longitude: 0 };
    const p2 = { latitude: 0, longitude: 0 };
    const bearing = calculateBearingDegrees(p1, p2);
    expect(bearing).toBeCloseTo(180, 0.1);
  });

  it('calculates bearing from Equator Westward as approximately 270 degrees', () => {
    const p1 = { latitude: 0, longitude: 10 };
    const p2 = { latitude: 0, longitude: 0 };
    const bearing = calculateBearingDegrees(p1, p2);
    expect(bearing).toBeCloseTo(270, 0.1);
  });

  it('buildDistanceMatrix builds a symmetric NxN matrix with 0 diagonal', () => {
    const matrix = buildDistanceMatrix([hyderabad, goa, mumbai]);
    expect(matrix.length).toBe(3);
    expect(matrix[0].length).toBe(3);
    expect(matrix[0][0].distanceMeters).toBe(0);
    expect(matrix[1][1].distanceMeters).toBe(0);
    expect(matrix[2][2].distanceMeters).toBe(0);
    expect(matrix[0][1].distanceMeters).toBeCloseTo(matrix[1][0].distanceMeters, 1);
    expect(matrix[0][2].distanceMeters).toBeCloseTo(matrix[2][0].distanceMeters, 1);
  });

  it('findNearestPoint identifies closest destination candidate', () => {
    const target = { latitude: 15.5, longitude: 73.8 }; // Candolim, Goa
    const candidates = [
      { id: 'del', latitude: 28.6, longitude: 77.2 },
      { id: 'goa_p', latitude: 15.49, longitude: 73.77 },
      { id: 'mum', latitude: 19.0, longitude: 72.8 }
    ];
    const nearest = findNearestPoint(target, candidates);
    expect(nearest).toBeDefined();
    expect(nearest.nearest.id).toBe('goa_p');
  });

  it('estimates travel time realistically for Flight, Train, and Cab', () => {
    const cabTime = estimateTravelTimeMinutes(hyderabad, goa, 'CAB');
    const flightTime = estimateTravelTimeMinutes(hyderabad, goa, 'FLIGHT');
    expect(cabTime).toBeGreaterThan(flightTime);
    expect(flightTime).toBeGreaterThan(30);
  });

  // Generative boundary tests
  for (let latStep = -60; latStep <= 60; latStep += 15) {
    it(`evaluates geodetic continuity at latitude ${latStep} deg`, () => {
      const pt1 = { latitude: latStep, longitude: 0 };
      const pt2 = { latitude: latStep, longitude: 1 };
      const d = calculateDistanceKm(pt1, pt2);
      expect(d).toBeGreaterThanOrEqual(0);
      expect(d).toBeLessThan(115);
    });
  }

  for (let lonStep = 0; lonStep < 360; lonStep += 30) {
    it(`evaluates geodetic bearing at angle ${lonStep} deg`, () => {
      const rad = (lonStep * Math.PI) / 180;
      const pt1 = { latitude: 15.0, longitude: 73.0 };
      const pt2 = { latitude: 15.0 + Math.sin(rad), longitude: 73.0 + Math.cos(rad) };
      const b = calculateBearingDegrees(pt1, pt2);
      expect(b).toBeGreaterThanOrEqual(0);
      expect(b).toBeLessThan(360);
    });
  }
});
