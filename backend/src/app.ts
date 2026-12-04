import { TravelovRouter } from './common/router';
import { RateLimiter } from './security/rate-limiter';
import { registerAuthRoutes } from './auth';
import { registerTripRoutes } from './trips';
import { registerItineraryRoutes } from './itinerary';
import { registerDestinationRoutes } from './destinations';
import { registerHotelRoutes } from './hotels';
import { registerRestaurantRoutes } from './restaurants';
import { registerPlaceRoutes } from './places';
import { registerActivityRoutes } from './activities';
import { registerTransportRoutes } from './transport';
import { registerMapRoutes } from './maps';
import { registerAiPlannerRoutes } from './ai-planner';
import { registerRecommendationRoutes } from './recommendations';
import { registerBookingRoutes } from './bookings';
import { registerPaymentRoutes } from './payments';
import { registerExpenseRoutes } from './expenses';
import { registerGroupRoutes } from './groups';
import { registerNotificationRoutes } from './notifications';
import { registerReviewRoutes } from './reviews';
import { registerAdminRoutes } from './admin';
import { registerPartnerRoutes } from './partners';
import { registerAnalyticsRoutes } from './analytics';
import { registerSearchRoutes } from './search';

export function createTravelovApp(): TravelovRouter {
  const router = new TravelovRouter();

  // 1. Attach Global Rate Limiter (120 req / 60s per client IP)
  router.use(RateLimiter(120, 60));

  // 2. Health Check Endpoint: GET /health
  router.get('/health', async () => {
    return {
      status: 'UP',
      service: 'Travelov Backend API Gateway',
      version: '1.0.0',
      uptimeSeconds: Math.floor(process.uptime()),
      timestamp: new Date().toISOString()
    };
  });

  // 3. API Catalog Endpoint: GET /api
  router.get('/api', async () => {
    return {
      name: 'TRAVELOV API Gateway',
      tagline: 'Plan • Book • Explore • Together',
      version: '1.0.0',
      status: 'ONLINE',
      registeredModules: [
        'auth',
        'trips',
        'itinerary',
        'destinations',
        'hotels',
        'restaurants',
        'places',
        'activities',
        'transport',
        'maps',
        'ai-planner',
        'recommendations',
        'bookings',
        'payments',
        'expenses',
        'groups',
        'notifications',
        'reviews',
        'admin',
        'partners',
        'analytics',
        'search'
      ]
    };
  });

  // 4. Mount All 22 Domain Route Modules
  registerAuthRoutes(router);
  registerTripRoutes(router);
  registerItineraryRoutes(router);
  registerDestinationRoutes(router);
  registerHotelRoutes(router);
  registerRestaurantRoutes(router);
  registerPlaceRoutes(router);
  registerActivityRoutes(router);
  registerTransportRoutes(router);
  registerMapRoutes(router);
  registerAiPlannerRoutes(router);
  registerRecommendationRoutes(router);
  registerBookingRoutes(router);
  registerPaymentRoutes(router);
  registerExpenseRoutes(router);
  registerGroupRoutes(router);
  registerNotificationRoutes(router);
  registerReviewRoutes(router);
  registerAdminRoutes(router);
  registerPartnerRoutes(router);
  registerAnalyticsRoutes(router);
  registerSearchRoutes(router);

  return router;
}
