import { Destination, Activity, ScoredDestination, ScoredActivity } from '@travelov/types';
import { DestinationService } from '../destinations/destination.service';
import { ActivityService } from '../activities/activity.service';
import { calculateAffinityScore } from '@travelov/algorithms';

export class RecommendationService {
  static async getRecommendedDestinations(userInterests: string[] = [], budgetTier: 'BUDGET' | 'MID_RANGE' | 'LUXURY' = 'MID_RANGE'): Promise<ScoredDestination[]> {
    const all = await DestinationService.listDestinations();

    const scored = all.map(dest => {
      const scoreRes = calculateAffinityScore(
        {
          category: dest.category,
          ratingAverage: 4.5,
          ratingCount: 150,
          pricePerUnit: dest.averageDailyCostPerPerson,
          tags: [...dest.popularFor, ...dest.searchTags]
        },
        {
          targetInterests: userInterests.length > 0 ? userInterests : ['Beaches', 'Food'],
          budgetTier,
          importanceWeights: { interestMatch: 0.5, ratingQuality: 0.25, budgetAffinity: 0.15, popularity: 0.1 }
        }
      );

      const matchReasons: string[] = [];
      if (scoreRes.componentScores['interestMatch']! > 70) {
        matchReasons.push('Strong match for your preferred travel interests');
      }
      if (dest.idealBudgetTier === budgetTier) {
        matchReasons.push(`Ideal fit for your ${budgetTier.toLowerCase()} budget preference`);
      }
      matchReasons.push(`Recommended season: ${dest.bestTimeToVisit}`);

      return {
        destination: dest,
        relevanceScore: scoreRes.totalScore,
        matchReasons
      };
    });

    return scored.sort((a, b) => b.relevanceScore - a.relevanceScore);
  }

  static async getRecommendedActivities(destinationId: string, userInterests: string[] = []): Promise<ScoredActivity[]> {
    const activities = await ActivityService.searchActivities({ destinationId });

    const scored = activities.map(act => {
      const scoreRes = calculateAffinityScore(
        {
          category: act.category,
          ratingAverage: act.ratingAverage,
          ratingCount: act.ratingCount,
          pricePerUnit: act.pricePerPerson,
          tags: [act.category, act.difficultyLevel, ...act.includedItems]
        },
        {
          targetInterests: userInterests,
          budgetTier: 'MID_RANGE',
          importanceWeights: { interestMatch: 0.45, ratingQuality: 0.35, budgetAffinity: 0.1, popularity: 0.1 }
        }
      );

      return {
        activity: act,
        matchScore: scoreRes.totalScore
      };
    });

    return scored.sort((a, b) => b.matchScore - a.matchScore);
  }
}
