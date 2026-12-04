import { TravelovRouter } from '../common/router';
import { GroupService } from './group.service';
import { AuthGuard } from '../security/security.guard';

export function registerGroupRoutes(router: TravelovRouter): void {
  // Create poll: POST /api/trips/:tripId/polls
  router.post(
    '/api/trips/:tripId/polls',
    async req => {
      return GroupService.createPoll(req.params.tripId!, req.user!.userId, req.body);
    },
    AuthGuard
  );

  // List trip polls: GET /api/trips/:tripId/polls
  router.get(
    '/api/trips/:tripId/polls',
    async req => {
      return GroupService.getTripPolls(req.params.tripId!, req.user!.userId);
    },
    AuthGuard
  );

  // Get single poll: GET /api/trips/:tripId/polls/:pollId
  router.get(
    '/api/trips/:tripId/polls/:pollId',
    async req => {
      return GroupService.getPollById(req.params.pollId!, req.params.tripId!, req.user!.userId);
    },
    AuthGuard
  );

  // Vote on poll: POST /api/trips/:tripId/polls/:pollId/vote
  router.post(
    '/api/trips/:tripId/polls/:pollId/vote',
    async req => {
      return GroupService.vote(req.params.tripId!, req.params.pollId!, req.user!.userId, req.body);
    },
    AuthGuard
  );

  // Close poll: POST /api/trips/:tripId/polls/:pollId/close
  router.post(
    '/api/trips/:tripId/polls/:pollId/close',
    async req => {
      return GroupService.closePoll(req.params.tripId!, req.params.pollId!, req.user!.userId);
    },
    AuthGuard
  );

  // Send chat message: POST /api/trips/:tripId/chat
  router.post(
    '/api/trips/:tripId/chat',
    async req => {
      return GroupService.sendChatMessage(req.params.tripId!, req.user!.userId, req.body);
    },
    AuthGuard
  );

  // Get chat messages: GET /api/trips/:tripId/chat
  router.get(
    '/api/trips/:tripId/chat',
    async req => {
      const limit = parseInt(req.query.limit || '50', 10);
      return GroupService.getChatMessages(req.params.tripId!, req.user!.userId, limit);
    },
    AuthGuard
  );
}
