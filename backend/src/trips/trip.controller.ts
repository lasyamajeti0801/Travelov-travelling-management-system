import { TravelovRouter } from '../common/router';
import { TripService } from './trip.service';
import { AuthGuard } from '../security/security.guard';

export function registerTripRoutes(router: TravelovRouter): void {
  // Create Trip: POST /api/trips
  router.post(
    '/api/trips',
    async req => {
      return TripService.createTrip(req.user!.userId, req.body);
    },
    AuthGuard
  );

  // List User Trips: GET /api/trips
  router.get(
    '/api/trips',
    async req => {
      return TripService.getUserTrips(req.user!.userId);
    },
    AuthGuard
  );

  // Get Trip: GET /api/trips/:id
  router.get(
    '/api/trips/:id',
    async req => {
      return TripService.getTripById(req.params.id!, req.user!.userId);
    },
    AuthGuard
  );

  // Update Trip: PUT /api/trips/:id
  router.put(
    '/api/trips/:id',
    async req => {
      return TripService.updateTrip(req.params.id!, req.user!.userId, req.body);
    },
    AuthGuard
  );

  // Delete Trip: DELETE /api/trips/:id
  router.delete(
    '/api/trips/:id',
    async req => {
      await TripService.deleteTrip(req.params.id!, req.user!.userId);
      return { message: 'Trip deleted successfully' };
    },
    AuthGuard
  );

  // Duplicate Trip: POST /api/trips/:id/duplicate
  router.post(
    '/api/trips/:id/duplicate',
    async req => {
      return TripService.duplicateTrip(req.params.id!, req.user!.userId);
    },
    AuthGuard
  );

  // Invite Member: POST /api/trips/:id/invite
  router.post(
    '/api/trips/:id/invite',
    async req => {
      return TripService.inviteMember(req.params.id!, req.user!.userId, req.body);
    },
    AuthGuard
  );

  // List Members: GET /api/trips/:id/members
  router.get(
    '/api/trips/:id/members',
    async req => {
      return TripService.getTripMembers(req.params.id!, req.user!.userId);
    },
    AuthGuard
  );
}
