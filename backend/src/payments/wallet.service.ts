import { UserWallet, WalletLedgerEntry } from '@travelov/types';
import { db } from '@travelov/database';
import { generateUuid } from '@travelov/utilities';
import { BadRequestException } from '../common/http.exceptions';

export class WalletService {
  /**
   * Retrieves or initializes the user's Travelov Wallet
   */
  static async getWallet(userId: string): Promise<UserWallet> {
    const res = await db.query<UserWallet>(
      'SELECT * FROM user_wallets WHERE user_id = $1 LIMIT 1',
      [userId]
    );

    if (res.rows.length > 0) {
      return res.rows[0]!;
    }

    // Initialize new wallet with ₹2,500 promotional Travelov Credits
    const walletId = generateUuid();
    const initialBonus = 2500;

    await db.transaction(async client => {
      await client.query(
        `INSERT INTO user_wallets (id, user_id, balance, currency, locked_amount, is_active, created_at, updated_at)
         VALUES ($1, $2, $3, 'INR', 0, true, NOW(), NOW())`,
        [walletId, userId, initialBonus]
      );

      await client.query(
        `INSERT INTO wallet_ledger (id, wallet_id, transaction_type, amount, balance_before, balance_after, reference_id, description)
         VALUES ($1, $2, 'CREDIT_TOPUP', $3, 0, $3, 'WELCOME_BONUS', 'Travelov Welcome Bonus Credits')`,
        [generateUuid(), walletId, initialBonus]
      );
    });

    const created = await db.query<UserWallet>(
      'SELECT * FROM user_wallets WHERE id = $1',
      [walletId]
    );
    return created.rows[0]!;
  }

  /**
   * Tops up the user's wallet with funds
   */
  static async topUpWallet(userId: string, amount: number, paymentMethod: string): Promise<UserWallet> {
    if (amount <= 0 || amount > 100000) {
      throw new BadRequestException('Top-up amount must be between ₹1 and ₹1,00,000');
    }

    const wallet = await this.getWallet(userId);
    const balanceBefore = Number(wallet.balance);
    const balanceAfter = balanceBefore + amount;

    await db.transaction(async client => {
      await client.query(
        'UPDATE user_wallets SET balance = $1, updated_at = NOW() WHERE id = $2',
        [balanceAfter, wallet.id]
      );

      await client.query(
        `INSERT INTO wallet_ledger (id, wallet_id, transaction_type, amount, balance_before, balance_after, reference_id, description)
         VALUES ($1, $2, 'CREDIT_TOPUP', $3, $4, $5, $6, $7)`,
        [
          generateUuid(),
          wallet.id,
          amount,
          balanceBefore,
          balanceAfter,
          `TOPUP-${Date.now().toString().slice(-6)}`,
          `Wallet top-up via ${paymentMethod}`
        ]
      );
    });

    return this.getWallet(userId);
  }

  /**
   * Fetches wallet ledger audit history
   */
  static async getLedger(userId: string): Promise<WalletLedgerEntry[]> {
    const wallet = await this.getWallet(userId);
    const res = await db.query<WalletLedgerEntry>(
      'SELECT * FROM wallet_ledger WHERE wallet_id = $1 ORDER BY created_at DESC LIMIT 50',
      [wallet.id]
    );
    return res.rows;
  }
}
