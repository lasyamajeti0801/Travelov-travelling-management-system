import { TravelovRouter } from '../common/router';
import { HotelService } from './hotel.service';

export function registerHotelRoutes(router: TravelovRouter): void {
  // Search Hotels: GET /api/hotels
  router.get('/api/hotels', async req => {
    return HotelService.searchHotels({
      destinationId: req.query.destinationId,
      city: req.query.city,
      minStarRating: req.query.minStarRating ? parseInt(req.query.minStarRating, 10) : undefined,
      maxPricePerNight: req.query.maxPrice ? parseInt(req.query.maxPrice, 10) : undefined,
      propertyType: req.query.propertyType
    });
  });

  // Get Hotel: GET /api/hotels/:id
  router.get('/api/hotels/:id', async req => {
    return HotelService.getHotelById(req.params.id!);
  });

  // Get Rooms: GET /api/hotels/:id/rooms
  router.get('/api/hotels/:id/rooms', async req => {
    return HotelService.getRoomsForHotel(req.params.id!);
  });
}
