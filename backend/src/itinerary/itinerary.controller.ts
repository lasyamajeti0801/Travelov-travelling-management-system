import { TravelovRouter } from '../common/router';
import { ItineraryService } from './itinerary.service';
import { AuthGuard } from '../security/security.guard';

export function registerItineraryRoutes(router: TravelovRouter): void {
  // Get Itinerary: GET /api/trips/:tripId/itinerary
  router.get(
    '/api/trips/:tripId/itinerary',
    async req => {
      return ItineraryService.getItineraryForTrip(req.params.tripId!, req.user!.userId);
    },
    AuthGuard
  );

  // Add Item: POST /api/trips/:tripId/itinerary/items
  router.post(
    '/api/trips/:tripId/itinerary/items',
    async req => {
      return ItineraryService.addItem(req.params.tripId!, req.user!.userId, req.body);
    },
    AuthGuard
  );

  // Toggle Lock: PATCH /api/trips/:tripId/itinerary/items/:itemId/lock
  router.patch(
    '/api/trips/:tripId/itinerary/items/:itemId/lock',
    async req => {
      const isLocked = Boolean(req.body.isLocked);
      await ItineraryService.toggleLock(req.params.tripId!, req.params.itemId!, req.user!.userId, isLocked);
      return { message: `Item ${isLocked ? 'locked' : 'unlocked'} successfully` };
    },
    AuthGuard
  );

  // Remove Item: DELETE /api/trips/:tripId/itinerary/items/:itemId
  router.delete(
    '/api/trips/:tripId/itinerary/items/:itemId',
    async req => {
      await ItineraryService.removeItem(req.params.tripId!, req.params.itemId!, req.user!.userId);
      return { message: 'Itinerary item removed successfully' };
    },
    AuthGuard
  );
}
