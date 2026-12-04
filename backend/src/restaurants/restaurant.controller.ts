import { TravelovRouter } from '../common/router';
import { RestaurantService } from './restaurant.service';

export function registerRestaurantRoutes(router: TravelovRouter): void {
  // Search Restaurants: GET /api/restaurants
  router.get('/api/restaurants', async req => {
    return RestaurantService.searchRestaurants({
      destinationId: req.query.destinationId,
      city: req.query.city,
      cuisine: req.query.cuisine,
      priceTier: req.query.priceTier
    });
  });

  // Get Restaurant: GET /api/restaurants/:id
  router.get('/api/restaurants/:id', async req => {
    return RestaurantService.getRestaurantById(req.params.id!);
  });
}
