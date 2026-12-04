export interface ScorableAttribute {
  category: string;
  ratingAverage: number;
  ratingCount: number;
  popularityScore?: number;
  pricePerUnit: number;
  tags: string[];
}

export interface PreferenceProfile {
  targetInterests: string[];
  budgetTier: 'BUDGET' | 'MID_RANGE' | 'LUXURY';
  importanceWeights: {
    interestMatch: number; // e.g. 0.45
    ratingQuality: number; // e.g. 0.30
    budgetAffinity: number;// e.g. 0.15
    popularity: number;    // e.g. 0.10
  };
}

/**
 * Computes a normalized 0-100 composite affinity score for an entity based on traveler profile.
 */
export function calculateAffinityScore(
  entity: ScorableAttribute,
  profile: PreferenceProfile
): { totalScore: number; componentScores: Record<string, number> } {
  const { importanceWeights } = profile;

  // 1. Interest Match: Jaccard-style overlap of tags vs target interests
  let interestScore = 0;
  if (profile.targetInterests.length > 0 && entity.tags.length > 0) {
    const targetSet = new Set(profile.targetInterests.map(t => t.toLowerCase()));
    let matches = 0;
    for (const tag of entity.tags) {
      if (targetSet.has(tag.toLowerCase()) || [...targetSet].some(t => tag.toLowerCase().includes(t))) {
        matches++;
      }
    }
    interestScore = Math.min(100, Math.round((matches / Math.max(1, profile.targetInterests.length)) * 100));
  } else {
    interestScore = 50;
  }

  // 2. Rating Quality: Bayesian smoothed score out of 100
  // Prior: global mean of 4.0 with confidence weight 10
  const priorMean = 4.0;
  const priorWeight = 10;
  const bayesianRating =
    (priorWeight * priorMean + entity.ratingCount * entity.ratingAverage) /
    (priorWeight + entity.ratingCount);
  const ratingScore = Math.min(100, Math.max(0, Math.round((bayesianRating / 5) * 100)));

  // 3. Budget Affinity: alignment with user's selected spending tier
  let budgetScore = 70;
  if (profile.budgetTier === 'BUDGET') {
    budgetScore = entity.pricePerUnit < 1500 ? 95 : (entity.pricePerUnit < 3500 ? 70 : 40);
  } else if (profile.budgetTier === 'MID_RANGE') {
    budgetScore = entity.pricePerUnit >= 1500 && entity.pricePerUnit <= 6000 ? 95 : 70;
  } else if (profile.budgetTier === 'LUXURY') {
    budgetScore = entity.pricePerUnit > 5000 ? 95 : 65;
  }

  // 4. Popularity score (0-100)
  const popularityScore = entity.popularityScore || Math.min(100, Math.round(entity.ratingCount * 1.5));

  // Weighted sum
  const totalScore = Math.round(
    interestScore * importanceWeights.interestMatch +
    ratingScore * importanceWeights.ratingQuality +
    budgetScore * importanceWeights.budgetAffinity +
    popularityScore * importanceWeights.popularity
  );

  return {
    totalScore: Math.min(100, Math.max(0, totalScore)),
    componentScores: {
      interestMatch: interestScore,
      ratingQuality: ratingScore,
      budgetAffinity: budgetScore,
      popularity: popularityScore
    }
  };
}
