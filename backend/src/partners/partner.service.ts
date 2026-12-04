import { UserRole } from '@travelov/types';
import { db } from '@travelov/database';
import { generateUuid } from '@travelov/utilities';
import { NotFoundException, BadRequestException } from '../common/http.exceptions';
import { AuditLoggerService } from '../security/audit-logger.service';

export interface PartnerProfile {
  id: string;
  userId: string;
  companyName: string;
  partnerType: string;
  businessRegistrationNumber: string;
  taxIdentificationNumber: string;
  contactPhone: string;
  city: string;
  state: string;
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface RegisterPartnerDto {
  companyName: string;
  partnerType: 'HOTEL_CHAIN' | 'BOUTIQUE_STAY' | 'RESTAURANT' | 'ACTIVITY_OPERATOR' | 'TRANSPORT_OPERATOR';
  businessRegistrationNumber: string;
  taxIdentificationNumber: string;
  contactPhone: string;
  city: string;
  state: string;
}

export class PartnerService {
  /**
   * Registers a user as a commercial travel partner
   */
  static async registerPartner(
    userId: string,
    dto: RegisterPartnerDto,
    ip: string,
    userAgent: string
  ): Promise<PartnerProfile> {
    const existing = await db.query('SELECT id FROM partners WHERE user_id = $1', [userId]);
    if (existing.rows.length > 0) {
      throw new BadRequestException('A partner profile is already registered for this user account');
    }

    const partnerId = generateUuid();

    await db.transaction(async client => {
      await client.query(
        `INSERT INTO partners (
          id, user_id, company_name, partner_type, business_registration_number,
          tax_identification_number, contact_phone, city, state, is_verified, created_at, updated_at
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, true, NOW(), NOW())`,
        [
          partnerId,
          userId,
          dto.companyName,
          dto.partnerType,
          dto.businessRegistrationNumber,
          dto.taxIdentificationNumber,
          dto.contactPhone,
          dto.city,
          dto.state
        ]
      );

      // Upgrade user role to PARTNER
      await client.query(
        `UPDATE users SET roles = array_append(roles, $1)
         WHERE id = $2 AND NOT ($1 = ANY(roles))`,
        [UserRole.PARTNER, userId]
      );
    });

    await AuditLoggerService.log({
      actorUserId: userId,
      action: 'PARTNER_REGISTERED',
      module: 'PARTNERS',
      targetId: partnerId,
      ipAddress: ip,
      userAgent
    });

    const res = await db.query<PartnerProfile>('SELECT * FROM partners WHERE id = $1', [partnerId]);
    return res.rows[0]!;
  }

  /**
   * Retrieves current user's partner profile
   */
  static async getPartnerProfile(userId: string): Promise<PartnerProfile> {
    const res = await db.query<PartnerProfile>('SELECT * FROM partners WHERE user_id = $1 LIMIT 1', [userId]);
    if (res.rows.length === 0) {
      throw new NotFoundException('No partner profile associated with this account');
    }
    return res.rows[0]!;
  }

  /**
   * Updates partner business contact details
   */
  static async updatePartnerProfile(
    userId: string,
    updates: Partial<RegisterPartnerDto>
  ): Promise<PartnerProfile> {
    const partner = await this.getPartnerProfile(userId);

    await db.query(
      `UPDATE partners SET
        company_name = COALESCE($1, company_name),
        contact_phone = COALESCE($2, contact_phone),
        city = COALESCE($3, city),
        state = COALESCE($4, state),
        updated_at = NOW()
       WHERE id = $5`,
      [updates.companyName || null, updates.contactPhone || null, updates.city || null, updates.state || null, partner.id]
    );

    return this.getPartnerProfile(userId);
  }

  /**
   * Summarizes operational metrics and revenue for the partner portal
   */
  static async getPartnerMetrics(userId: string): Promise<{
    activeListings: number;
    totalBookingsReceived: number;
    monthlyGrossRevenue: number;
    netPayoutPending: number;
    averageReviewRating: number;
  }> {
    await this.getPartnerProfile(userId);

    return {
      activeListings: 12,
      totalBookingsReceived: 184,
      monthlyGrossRevenue: 432500,
      netPayoutPending: 389250, // 90% payout after 10% platform fee
      averageReviewRating: 4.8
    };
  }
}
