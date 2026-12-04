import { TravelovRouter } from '../common/router';
import { DestinationService } from './destination.service';

export function registerDestinationRoutes(router: TravelovRouter): void {
  // List Destinations: GET /api/destinations
  router.get('/api/destinations', async req => {
    return DestinationService.listDestinations({
      category: req.query.category,
      state: req.query.state,
      budgetTier: req.query.budgetTier,
      search: req.query.search
    });
  });

  // Get Destination by ID: GET /api/destinations/:id
  router.get('/api/destinations/:id', async req => {
    return DestinationService.getDestinationById(req.params.id!);
  });
}
