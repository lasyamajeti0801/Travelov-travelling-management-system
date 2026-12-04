import { TravelovRouter } from '../common/router';
import { PlaceService } from './place.service';

export function registerPlaceRoutes(router: TravelovRouter): void {
  // Search Places: GET /api/places
  router.get('/api/places', async req => {
    return PlaceService.searchPlaces({
      destinationId: req.query.destinationId,
      category: req.query.category,
      maxDurationMinutes: req.query.maxDuration ? parseInt(req.query.maxDuration, 10) : undefined
    });
  });

  // Get Place: GET /api/places/:id
  router.get('/api/places/:id', async req => {
    return PlaceService.getPlaceById(req.params.id!);
  });
}
