import { TravelovRouter } from '../common/router';
import { TransportService } from './transport.service';
import { TransportMode } from '@travelov/types';

export function registerTransportRoutes(router: TravelovRouter): void {
  // Search Transit: GET /api/transport/search
  router.get('/api/transport/search', async req => {
    return TransportService.searchTransit({
      originCity: req.query.originCity,
      destinationCity: req.query.destinationCity,
      mode: req.query.mode as TransportMode,
      maxFare: req.query.maxFare ? parseInt(req.query.maxFare, 10) : undefined
    });
  });

  // Get Schedule: GET /api/transport/schedules/:id
  router.get('/api/transport/schedules/:id', async req => {
    return TransportService.getScheduleById(req.params.id!);
  });

  // Compare Fares: GET /api/transport/compare
  router.get('/api/transport/compare', async req => {
    const origin = req.query.originCity || 'Hyderabad';
    const dest = req.query.destinationCity || 'Goa';
    return TransportService.compareFares(origin, dest);
  });
}
