import { TravelovRouter } from '../common/router';
import { ExpenseService } from './expense.service';
import { AuthGuard } from '../security/security.guard';

export function registerExpenseRoutes(router: TravelovRouter): void {
  // Create expense: POST /api/expenses
  router.post(
    '/api/expenses',
    async req => {
      const ip = req.ip || '127.0.0.1';
      const userAgent = (req.headers['user-agent'] as string) || 'Travelov Client';
      return ExpenseService.createExpense(req.user!.userId, req.body, ip, userAgent);
    },
    AuthGuard
  );

  // Get single expense: GET /api/expenses/:id
  router.get(
    '/api/expenses/:id',
    async req => {
      return ExpenseService.getExpenseById(req.params.id!, req.user!.userId);
    },
    AuthGuard
  );

  // List all trip expenses: GET /api/trips/:tripId/expenses
  router.get(
    '/api/trips/:tripId/expenses',
    async req => {
      return ExpenseService.getTripExpenses(req.params.tripId!, req.user!.userId);
    },
    AuthGuard
  );

  // Get trip expense summary, balances & Min-Cash-Flow settlements: GET /api/trips/:tripId/expenses/summary
  router.get(
    '/api/trips/:tripId/expenses/summary',
    async req => {
      return ExpenseService.getTripExpenseSummary(req.params.tripId!, req.user!.userId);
    },
    AuthGuard
  );

  // Settle individual split: POST /api/expenses/splits/:splitId/settle
  router.post(
    '/api/expenses/splits/:splitId/settle',
    async req => {
      return ExpenseService.settleSplit(req.params.splitId!, req.user!.userId);
    },
    AuthGuard
  );

  // Delete expense: DELETE /api/expenses/:id
  router.delete(
    '/api/expenses/:id',
    async req => {
      return ExpenseService.deleteExpense(req.params.id!, req.user!.userId);
    },
    AuthGuard
  );
}
