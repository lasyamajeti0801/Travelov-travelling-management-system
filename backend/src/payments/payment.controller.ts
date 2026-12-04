import { TravelovRouter } from '../common/router';
import { PaymentService } from './payment.service';
import { WalletService } from './wallet.service';
import { AuthGuard } from '../security/security.guard';

export function registerPaymentRoutes(router: TravelovRouter): void {
  // Get wallet status: GET /api/payments/wallet
  router.get(
    '/api/payments/wallet',
    async req => {
      return WalletService.getWallet(req.user!.userId);
    },
    AuthGuard
  );

  // Top-up wallet: POST /api/payments/wallet/topup
  router.post(
    '/api/payments/wallet/topup',
    async req => {
      const body = req.body as { amount: number; paymentMethod?: string };
      return WalletService.topUpWallet(
        req.user!.userId,
        body.amount,
        body.paymentMethod || 'Simulated UPI'
      );
    },
    AuthGuard
  );

  // Get wallet ledger audit: GET /api/payments/wallet/ledger
  router.get(
    '/api/payments/wallet/ledger',
    async req => {
      return WalletService.getLedger(req.user!.userId);
    },
    AuthGuard
  );

  // Process simulated payment: POST /api/payments/process
  router.post(
    '/api/payments/process',
    async req => {
      const ip = req.ip || '127.0.0.1';
      const userAgent = (req.headers['user-agent'] as string) || 'Travelov Client';
      return PaymentService.processPayment(req.user!.userId, req.body as any, ip, userAgent);
    },
    AuthGuard
  );

  // Get payment history: GET /api/payments/transactions
  router.get(
    '/api/payments/transactions',
    async req => {
      return PaymentService.getUserTransactions(req.user!.userId);
    },
    AuthGuard
  );

  // Validate discount coupon: POST /api/payments/coupon/validate
  router.post(
    '/api/payments/coupon/validate',
    async req => {
      const body = req.body as { code: string; bookingAmount: number };
      return PaymentService.validateCoupon(body.code, body.bookingAmount);
    },
    AuthGuard
  );
}
