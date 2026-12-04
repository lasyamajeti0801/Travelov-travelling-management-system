import { TravelovRouter } from '../common/router';
import { BookingService } from './booking.service';
import { AuthGuard } from '../security/security.guard';

export function registerBookingRoutes(router: TravelovRouter): void {
  // Create simulated booking: POST /api/bookings
  router.post(
    '/api/bookings',
    async req => {
      const ip = req.ip || '127.0.0.1';
      const userAgent = (req.headers['user-agent'] as string) || 'Travelov Client';
      return BookingService.createBooking(req.user!.userId, req.body, ip, userAgent);
    },
    AuthGuard
  );

  // List user bookings: GET /api/bookings
  router.get(
    '/api/bookings',
    async req => {
      return BookingService.getUserBookings(req.user!.userId);
    },
    AuthGuard
  );

  // Get booking details: GET /api/bookings/:id
  router.get(
    '/api/bookings/:id',
    async req => {
      return BookingService.getBookingById(req.params.id!, req.user!.userId);
    },
    AuthGuard
  );

  // Cancel booking: POST /api/bookings/:id/cancel
  router.post(
    '/api/bookings/:id/cancel',
    async req => {
      return BookingService.cancelBooking(req.params.id!, req.user!.userId, req.body);
    },
    AuthGuard
  );
}
