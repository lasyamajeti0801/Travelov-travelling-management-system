import { TravelovRouter } from '../common/router';
import { SearchService } from './search.service';

export function registerSearchRoutes(router: TravelovRouter): void {
  // Universal search: GET /api/search?q=...
  router.get(
    '/api/search',
    async req => {
      const q = req.query.q || '';
      return SearchService.searchAll(q);
    }
  );
}
