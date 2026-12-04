import { TravelovRouter } from '../common/router';
import { ActivityService } from './activity.service';

export function registerActivityRoutes(router: TravelovRouter): void {
  // Search Activities: GET /api/activities
  router.get('/api/activities', async req => {
    return ActivityService.searchActivities({
      destinationId: req.query.destinationId,
      category: req.query.category,
      maxPrice: req.query.maxPrice ? parseInt(req.query.maxPrice, 10) : undefined
    });
  });

  // Get Activity: GET /api/activities/:id
  router.get('/api/activities/:id', async req => {
    return ActivityService.getActivityById(req.params.id!);
  });
}
