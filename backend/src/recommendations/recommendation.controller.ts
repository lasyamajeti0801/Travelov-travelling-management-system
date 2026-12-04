import { TravelovRouter } from '../common/router';
import { RecommendationService } from './recommendation.service';

export function registerRecommendationRoutes(router: TravelovRouter): void {
  // Recommended Destinations: GET /api/recommendations/destinations
  router.get('/api/recommendations/destinations', async req => {
    const interests = req.query.interests ? req.query.interests.split(',') : [];
    const budgetTier = (req.query.budgetTier as 'BUDGET' | 'MID_RANGE' | 'LUXURY') || 'MID_RANGE';
    return RecommendationService.getRecommendedDestinations(interests, budgetTier);
  });

  // Recommended Activities: GET /api/recommendations/activities
  router.get('/api/recommendations/activities', async req => {
    const destId = req.query.destinationId || 'dest-goa';
    const interests = req.query.interests ? req.query.interests.split(',') : [];
    return RecommendationService.getRecommendedActivities(destId, interests);
  });
}
