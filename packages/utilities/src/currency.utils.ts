import { GST_RATES } from '@travelov/configuration';

/**
 * Formats a numeric amount to Indian Rupee currency format (e.g. ₹50,000 or ₹1,25,000).
 */
export function formatINR(amount: number, includeSymbol = true): string {
  const rounded = Math.round(amount);
  const formatted = rounded.toLocaleString('en-IN');
  return includeSymbol ? `₹${formatted}` : formatted;
}

/**
 * Calculates Goods and Services Tax (GST) for hotel bookings based on room tariff.
 */
export function calculateHotelGst(basePricePerNight: number): { gstRate: number; gstAmount: number; totalWithGst: number } {
  let rate = 0;
  if (basePricePerNight > 7500) {
    rate = GST_RATES.HOTEL_LUXURY;
  } else if (basePricePerNight >= 1000) {
    rate = GST_RATES.HOTEL_MID;
  } else {
    rate = GST_RATES.HOTEL_BUDGET;
  }

  const gstAmount = Math.round(basePricePerNight * rate);
  return {
    gstRate: rate,
    gstAmount,
    totalWithGst: basePricePerNight + gstAmount
  };
}

/**
 * Calculates dining GST (standard 5% for restaurants without input tax credit).
 */
export function calculateRestaurantGst(subtotal: number): { gstAmount: number; totalAmount: number } {
  const gstAmount = Math.round(subtotal * GST_RATES.RESTAURANT_STANDARD);
  return {
    gstAmount,
    totalAmount: subtotal + gstAmount
  };
}

/**
 * Applies a coupon discount to a subtotal amount with safety checks.
 */
export function applyCouponDiscount(
  subtotal: number,
  discountType: 'PERCENTAGE' | 'FIXED_AMOUNT',
  discountValue: number,
  maxDiscountAmount?: number
): { discountApplied: number; finalTotal: number } {
  let discount = 0;
  if (discountType === 'PERCENTAGE') {
    discount = Math.round((subtotal * discountValue) / 100);
    if (maxDiscountAmount && discount > maxDiscountAmount) {
      discount = maxDiscountAmount;
    }
  } else {
    discount = Math.min(subtotal, Math.round(discountValue));
  }

  const finalTotal = Math.max(0, subtotal - discount);
  return { discountApplied: discount, finalTotal };
}
