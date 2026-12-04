import { TravelovRouter } from '../common/router';
import { AiPlannerService } from './ai-planner.service';

export function registerAiPlannerRoutes(router: TravelovRouter): void {
  // Plan Trip: POST /api/ai-planner/plan
  router.post('/api/ai-planner/plan', async req => {
    return AiPlannerService.planTrip(req.body);
  });
}
