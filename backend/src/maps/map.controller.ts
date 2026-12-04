import { TravelovRouter } from '../common/router';
import { MapService } from './map.service';
import { RouteWaypoint } from '@travelov/types';

export function registerMapRoutes(router: TravelovRouter): void {
  // Calculate Distance: GET /api/maps/distance
  router.get('/api/maps/distance', async req => {
    const lat1 = parseFloat(req.query.lat1 || '0');
    const lon1 = parseFloat(req.query.lon1 || '0');
    const lat2 = parseFloat(req.query.lat2 || '0');
    const lon2 = parseFloat(req.query.lon2 || '0');

    return MapService.calculateDistance({ latitude: lat1, longitude: lon1 }, { latitude: lat2, longitude: lon2 });
  });

  // Shortest Path: GET /api/maps/shortest-path
  router.get('/api/maps/shortest-path', async req => {
    const start = req.query.start || 'dest-hyderabad';
    const end = req.query.end || 'dest-goa';
    return MapService.computeShortestPath(start, end);
  });

  // Optimize Multi-Stop Route: POST /api/maps/optimize-route
  router.post('/api/maps/optimize-route', async req => {
    const waypoints = (req.body.waypoints as RouteWaypoint[]) || [];
    return MapService.optimizeMultiStopRoute(waypoints);
  });
}
