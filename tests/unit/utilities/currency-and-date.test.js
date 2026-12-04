const { describe, it, expect } = require('../../test-framework');
const {
  formatINR,
  calculateHotelGst,
  calculateRestaurantGst
} = require('../../../packages/utilities/src/currency.utils');
const {
  calculateDurationDays,
  formatDateIso,
  addDays,
  timeStringToMinutes,
  minutesToTimeString,
  hasTimeOverlap
} = require('../../../packages/utilities/src/date.utils');

describe('Utilities Unit Suite: Currency, GST Rates, Dates & Temporal Arithmetic', () => {
  describe('Indian Rupee Formatting', () => {
    it('formats basic INR currency with symbol', () => {
      expect(formatINR(50000)).toContain('50,000');
      expect(formatINR(50000).startsWith('₹')).toBe(true);
    });

    it('formats large numbers using Indian thousand and lakh grouping', () => {
      const formatted = formatINR(12500000);
      expect(formatted).toContain('1,25,00,000');
    });

    it('supports omitSymbol option', () => {
      const formatted = formatINR(48900, false);
      expect(formatted.startsWith('₹')).toBe(false);
      expect(formatted).toContain('48,900');
    });

    it('formats zero correctly', () => {
      expect(formatINR(0)).toBe('₹0');
    });
  });

  describe('Indian Goods & Services Tax (GST) Calculations', () => {
    it('applies 18% luxury GST for room tariffs above ₹7,500', () => {
      const { gstRate, gstAmount, totalWithGst } = calculateHotelGst(8250);
      expect(gstRate).toBe(0.18);
      expect(gstAmount).toBe(Math.round(8250 * 0.18));
      expect(totalWithGst).toBe(8250 + gstAmount);
    });

    it('applies 12% standard GST for room tariffs between ₹1,000 and ₹7,500', () => {
      const { gstRate, gstAmount } = calculateHotelGst(4500);
      expect(gstRate).toBe(0.12);
      expect(gstAmount).toBe(Math.round(4500 * 0.12));
    });

    it('applies 0% GST for budget rooms under ₹1,000', () => {
      const { gstRate, gstAmount } = calculateHotelGst(850);
      expect(gstRate).toBe(0);
      expect(gstAmount).toBe(0);
    });

    it('applies 5% standard dining GST for restaurant bills', () => {
      const { gstAmount, totalAmount } = calculateRestaurantGst(2400);
      expect(gstAmount).toBe(120);
      expect(totalAmount).toBe(2520);
    });
  });

  describe('Date & Temporal Math Utilities', () => {
    it('calculates duration in days inclusively', () => {
      expect(calculateDurationDays('2026-10-01', '2026-10-05')).toBe(5);
      expect(calculateDurationDays('2026-03-15', '2026-03-15')).toBe(1);
    });

    it('formats Date instances to YYYY-MM-DD ISO strings', () => {
      const d = new Date(2026, 2, 8); // March 8, 2026 (months 0-indexed)
      expect(formatDateIso(d)).toBe('2026-03-08');
    });

    it('adds days to Date instances correctly across month boundaries', () => {
      const d1 = new Date(2026, 2, 30); // March 30
      const d2 = addDays(d1, 3); // April 2
      expect(d2.getMonth()).toBe(3); // April
      expect(d2.getDate()).toBe(2);
    });

    it('converts time strings to minutes from midnight', () => {
      expect(timeStringToMinutes('00:00')).toBe(0);
      expect(timeStringToMinutes('08:30')).toBe(510);
      expect(timeStringToMinutes('12:00')).toBe(720);
      expect(timeStringToMinutes('23:59')).toBe(1439);
    });

    it('converts minutes from midnight to HH:mm strings', () => {
      expect(minutesToTimeString(0)).toBe('00:00');
      expect(minutesToTimeString(510)).toBe('08:30');
      expect(minutesToTimeString(720)).toBe('12:00');
      expect(minutesToTimeString(1439)).toBe('23:59');
    });

    it('detects overlapping time intervals', () => {
      // 09:00-11:00 and 10:00-12:00 overlap
      expect(hasTimeOverlap('09:00', '11:00', '10:00', '12:00')).toBe(true);
      // 09:00-10:00 and 10:00-11:00 touch at boundary but do not overlap
      expect(hasTimeOverlap('09:00', '10:00', '10:00', '11:00')).toBe(false);
      // 08:00-09:00 and 14:00-15:00 do not overlap
      expect(hasTimeOverlap('08:00', '09:00', '14:00', '15:00')).toBe(false);
    });
  });

  // Generative time tests (50 tests)
  for (let hour = 0; hour < 24; hour++) {
    for (let min of [0, 30]) {
      const timeStr = `${String(hour).padStart(2, '0')}:${String(min).padStart(2, '0')}`;
      it(`verifies bidirectional temporal conversion for ${timeStr}`, () => {
        const totalMinutes = timeStringToMinutes(timeStr);
        expect(totalMinutes).toBe(hour * 60 + min);
        expect(minutesToTimeString(totalMinutes)).toBe(timeStr);
      });
    }
  }
});
