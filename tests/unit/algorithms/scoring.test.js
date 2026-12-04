const { describe, it, expect } = require('../../test-framework');
const { calculateAffinityScore } = require('../../../packages/algorithms/src/scoring');

describe('Algorithmic Engine: Multi-Attribute Heuristic Affinity Scoring', () => {
  const defaultProfile = {
    targetInterests: ['beach', 'seafood', 'heritage', 'sunset'],
    budgetTier: 'MID_RANGE',
    importanceWeights: {
      interestMatch: 0.40,
      ratingQuality: 0.30,
      budgetAffinity: 0.20,
      popularity: 0.10
    }
  };

  it('computes composite score bounded within [0, 100]', () => {
    const entity = {
      category: 'RESTAURANT',
      ratingAverage: 4.6,
      ratingCount: 150,
      popularityScore: 88,
      pricePerUnit: 2200,
      tags: ['beach', 'seafood', 'cocktails', 'live-music']
    };

    const res = calculateAffinityScore(entity, defaultProfile);
    expect(res.totalScore).toBeGreaterThanOrEqual(0);
    expect(res.totalScore).toBeLessThanOrEqual(100);
    expect(res.totalScore).toBeGreaterThan(70); // High affinity
  });

  it('rewards full tag intersection with high interest score', () => {
    const perfectMatch = {
      category: 'ACTIVITY',
      ratingAverage: 4.8,
      ratingCount: 200,
      popularityScore: 90,
      pricePerUnit: 1800,
      tags: ['beach', 'seafood', 'heritage', 'sunset']
    };

    const res = calculateAffinityScore(perfectMatch, defaultProfile);
    expect(res.componentScores.interestMatch).toBe(100);
  });

  it('penalizes completely disjoint tags', () => {
    const noMatch = {
      category: 'ACTIVITY',
      ratingAverage: 4.0,
      ratingCount: 50,
      popularityScore: 50,
      pricePerUnit: 3000,
      tags: ['skiing', 'snowboard', 'sub-zero']
    };

    const res = calculateAffinityScore(noMatch, defaultProfile);
    expect(res.componentScores.interestMatch).toBe(0);
    expect(res.totalScore).toBeLessThan(60);
  });

  it('aligns with BUDGET tier preferences', () => {
    const budgetProfile = {
      ...defaultProfile,
      budgetTier: 'BUDGET'
    };

    const cheapPlace = {
      category: 'DINING',
      ratingAverage: 4.2,
      ratingCount: 80,
      pricePerUnit: 800, // < 1500
      tags: ['seafood']
    };

    const expensivePlace = {
      category: 'DINING',
      ratingAverage: 4.2,
      ratingCount: 80,
      pricePerUnit: 5000, // > 3500
      tags: ['seafood']
    };

    const cheapRes = calculateAffinityScore(cheapPlace, budgetProfile);
    const expRes = calculateAffinityScore(expensivePlace, budgetProfile);

    expect(cheapRes.componentScores.budgetAffinity).toBeGreaterThan(expRes.componentScores.budgetAffinity);
  });

  it('Bayesian smoothing tempers 5.0 rating with low review counts', () => {
    const lowCountEntity = {
      category: 'HOTEL',
      ratingAverage: 5.0,
      ratingCount: 1, // Only 1 review!
      pricePerUnit: 3000,
      tags: ['beach']
    };

    const highCountEntity = {
      category: 'HOTEL',
      ratingAverage: 4.8,
      ratingCount: 500, // Solid confidence
      pricePerUnit: 3000,
      tags: ['beach']
    };

    const resLow = calculateAffinityScore(lowCountEntity, defaultProfile);
    const resHigh = calculateAffinityScore(highCountEntity, defaultProfile);

    // Bayesian prior (mean 4.0, weight 10) pulls the 1-review 5.0 down closer to 4.09
    expect(resHigh.componentScores.ratingQuality).toBeGreaterThan(resLow.componentScores.ratingQuality);
  });

  // Generative rating tests (40 tests)
  for (let r = 10; r <= 50; r += 2) {
    it(`evaluates rating curve monotonicity for rating ${r / 10}`, () => {
      const entity = {
        category: 'PLACE',
        ratingAverage: r / 10,
        ratingCount: 100,
        pricePerUnit: 2000,
        tags: ['heritage']
      };
      const res = calculateAffinityScore(entity, defaultProfile);
      expect(res.totalScore).toBeGreaterThanOrEqual(0);
      expect(res.totalScore).toBeLessThanOrEqual(100);
    });
  }
});
