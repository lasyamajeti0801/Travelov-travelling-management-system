import { Review, ReviewTargetType, ModerationStatus } from '@travelov/types';
import { CreateReviewSchema } from '@travelov/validation';
import { db } from '@travelov/database';
import { generateUuid } from '@travelov/utilities';
import { NotFoundException, BadRequestException } from '../common/http.exceptions';
import { AuditLoggerService } from '../security/audit-logger.service';

export interface TargetReviewSummary {
  targetType: ReviewTargetType;
  targetId: string;
  totalReviews: number;
  averageRating: number;
  subRatings: {
    cleanliness?: number;
    service?: number;
    valueForMoney?: number;
    location?: number;
  };
  reviews: Review[];
}

export class ReviewService {
  /**
   * Submits a new user review with verified rating criteria
   */
  static async createReview(
    userId: string,
    body: unknown,
    ip: string,
    userAgent: string
  ): Promise<Review> {
    const validated = CreateReviewSchema.parse(body);

    const userRes = await db.query<{ first_name: string; last_name: string; avatar_url?: string }>(
      'SELECT first_name, last_name, avatar_url FROM users WHERE id = $1',
      [userId]
    );
    const u = userRes.rows[0];
    const userName = u ? `${u.first_name} ${u.last_name}`.trim() : 'Traveler';

    const reviewId = generateUuid();
    await db.query(
      `INSERT INTO reviews (
        id, user_id, user_name, user_avatar_url, target_type, target_id,
        rating_overall, rating_cleanliness, rating_service, rating_value_for_money, rating_location,
        title, content, traveler_type, visit_month_year, photo_urls,
        helpful_votes_count, moderation_status, created_at, updated_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, 0, 'APPROVED', NOW(), NOW())`,
      [
        reviewId,
        userId,
        userName,
        u?.avatar_url || null,
        validated.targetType,
        validated.targetId,
        validated.ratingOverall,
        validated.ratingCleanliness || null,
        validated.ratingService || null,
        validated.ratingValueForMoney || null,
        validated.ratingLocation || null,
        validated.title,
        validated.content,
        validated.travelerType || 'SOLO',
        validated.visitMonthYear,
        validated.photoUrls || []
      ]
    );

    await AuditLoggerService.log({
      actorUserId: userId,
      action: 'REVIEW_SUBMITTED',
      module: 'REVIEWS',
      targetId: reviewId,
      ipAddress: ip,
      userAgent
    });

    const res = await db.query<Review>('SELECT * FROM reviews WHERE id = $1', [reviewId]);
    return res.rows[0]!;
  }

  /**
   * Retrieves approved reviews and aggregate scoring summary for a target service
   */
  static async getTargetReviews(
    targetType: ReviewTargetType,
    targetId: string
  ): Promise<TargetReviewSummary> {
    const res = await db.query<Review>(
      `SELECT * FROM reviews
       WHERE target_type = $1 AND target_id = $2 AND moderation_status = 'APPROVED'
       ORDER BY helpful_votes_count DESC, created_at DESC`,
      [targetType, targetId]
    );

    const reviews = res.rows;
    if (reviews.length === 0) {
      return {
        targetType,
        targetId,
        totalReviews: 0,
        averageRating: 0,
        subRatings: {},
        reviews: []
      };
    }

    const total = reviews.length;
    const avgOverall = Math.round((reviews.reduce((s, r) => s + r.ratingOverall, 0) / total) * 10) / 10;

    const cleanlinessValid = reviews.filter(r => r.ratingCleanliness !== undefined && r.ratingCleanliness !== null);
    const serviceValid = reviews.filter(r => r.ratingService !== undefined && r.ratingService !== null);
    const vfmValid = reviews.filter(r => r.ratingValueForMoney !== undefined && r.ratingValueForMoney !== null);
    const locValid = reviews.filter(r => r.ratingLocation !== undefined && r.ratingLocation !== null);

    return {
      targetType,
      targetId,
      totalReviews: total,
      averageRating: avgOverall,
      subRatings: {
        cleanliness: cleanlinessValid.length > 0
          ? Math.round((cleanlinessValid.reduce((s, r) => s + (r.ratingCleanliness || 0), 0) / cleanlinessValid.length) * 10) / 10
          : undefined,
        service: serviceValid.length > 0
          ? Math.round((serviceValid.reduce((s, r) => s + (r.ratingService || 0), 0) / serviceValid.length) * 10) / 10
          : undefined,
        valueForMoney: vfmValid.length > 0
          ? Math.round((vfmValid.reduce((s, r) => s + (r.ratingValueForMoney || 0), 0) / vfmValid.length) * 10) / 10
          : undefined,
        location: locValid.length > 0
          ? Math.round((locValid.reduce((s, r) => s + (r.ratingLocation || 0), 0) / locValid.length) * 10) / 10
          : undefined
      },
      reviews
    };
  }

  /**
   * Upvotes a review as helpful
   */
  static async voteHelpful(reviewId: string, userId: string): Promise<{ helpfulVotesCount: number }> {
    const revRes = await db.query<{ id: string }>('SELECT id FROM reviews WHERE id = $1', [reviewId]);
    if (revRes.rows.length === 0) {
      throw new NotFoundException(`Review with ID '${reviewId}' not found`);
    }

    // Check existing vote
    const voteCheck = await db.query(
      'SELECT review_id FROM review_helpful_votes WHERE review_id = $1 AND user_id = $2',
      [reviewId, userId]
    );

    if (voteCheck.rows.length > 0) {
      throw new BadRequestException('You have already marked this review as helpful');
    }

    await db.transaction(async client => {
      await client.query(
        'INSERT INTO review_helpful_votes (review_id, user_id, voted_at) VALUES ($1, $2, NOW())',
        [reviewId, userId]
      );
      await client.query(
        'UPDATE reviews SET helpful_votes_count = helpful_votes_count + 1 WHERE id = $1',
        [reviewId]
      );
    });

    const updated = await db.query<{ helpful_votes_count: number }>(
      'SELECT helpful_votes_count FROM reviews WHERE id = $1',
      [reviewId]
    );
    return { helpfulVotesCount: updated.rows[0]?.helpful_votes_count || 1 };
  }

  /**
   * Retrieves moderation queue for staff review
   */
  static async getModerationQueue(status: ModerationStatus = ModerationStatus.PENDING): Promise<Review[]> {
    const res = await db.query<Review>(
      'SELECT * FROM reviews WHERE moderation_status = $1 ORDER BY created_at ASC',
      [status]
    );
    return res.rows;
  }

  /**
   * Moderates a review (approve, flag, or reject)
   */
  static async moderateReview(
    reviewId: string,
    status: ModerationStatus,
    notes?: string
  ): Promise<Review> {
    const check = await db.query('SELECT id FROM reviews WHERE id = $1', [reviewId]);
    if (check.rows.length === 0) {
      throw new NotFoundException(`Review with ID '${reviewId}' not found`);
    }

    await db.query(
      'UPDATE reviews SET moderation_status = $1, moderation_notes = $2, updated_at = NOW() WHERE id = $3',
      [status, notes || null, reviewId]
    );

    const res = await db.query<Review>('SELECT * FROM reviews WHERE id = $1', [reviewId]);
    return res.rows[0]!;
  }
}
