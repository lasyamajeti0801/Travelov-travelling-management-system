const { describe, it, expect } = require('../../test-framework');
const { z } = require('../../../packages/validation/src/schema');

describe('Validation Engine: Zero-Dependency Schema Validator & Type Parsers', () => {
  describe('String Schema', () => {
    const stringSchema = z.string().min(3).max(10);

    it('passes for valid strings within min and max length', () => {
      const res = stringSchema.validate('Travelov');
      expect(res.success).toBe(true);
      expect(res.data).toBe('Travelov');
    });

    it('fails for strings shorter than min length', () => {
      const res = stringSchema.validate('Go');
      expect(res.success).toBe(false);
      expect(res.errors[0].message).toContain('at least 3');
    });

    it('fails for strings longer than max length', () => {
      const res = stringSchema.validate('Supercalifragilistic');
      expect(res.success).toBe(false);
      expect(res.errors[0].message).toContain('not exceed 10');
    });

    it('validates email addresses properly', () => {
      const emailSchema = z.string().email();
      expect(emailSchema.validate('traveler@travelov.com').success).toBe(true);
      expect(emailSchema.validate('rahul.sharma@domain.in').success).toBe(true);
      expect(emailSchema.validate('invalid-email-address').success).toBe(false);
      expect(emailSchema.validate('@missingusername.com').success).toBe(false);
    });

    it('supports optional and nullable modifiers', () => {
      const optionalSchema = z.string().optional();
      expect(optionalSchema.validate(undefined).success).toBe(true);

      const nullableSchema = z.string().nullable();
      expect(nullableSchema.validate(null).success).toBe(true);
    });
  });

  describe('Number Schema', () => {
    it('validates minimum and maximum numeric thresholds', () => {
      const budgetSchema = z.number().min(5000).max(100000);
      expect(budgetSchema.validate(50000).success).toBe(true);
      expect(budgetSchema.validate(2000).success).toBe(false);
      expect(budgetSchema.validate(150000).success).toBe(false);
    });

    it('validates integer constraint', () => {
      const partySizeSchema = z.number().int();
      expect(partySizeSchema.validate(4).success).toBe(true);
      expect(partySizeSchema.validate(4.5).success).toBe(false);
    });

    it('validates positive and non-negative numbers', () => {
      const costSchema = z.number().positive();
      expect(costSchema.validate(100).success).toBe(true);
      expect(costSchema.validate(0).success).toBe(false);
      expect(costSchema.validate(-50).success).toBe(false);
    });
  });

  describe('Enum Schema', () => {
    const transitEnum = z.enum(['FLIGHT', 'TRAIN', 'BUS', 'CAB', 'SELF_DRIVE']);

    it('accepts allowed enum members', () => {
      expect(transitEnum.validate('FLIGHT').success).toBe(true);
      expect(transitEnum.validate('CAB').success).toBe(true);
    });

    it('rejects disallowed strings with informative error', () => {
      const res = transitEnum.validate('SUBMARINE');
      expect(res.success).toBe(false);
      expect(res.errors[0].message).toContain('Expected one of');
    });
  });

  describe('Object & Nested Array Schema', () => {
    const tripRequestSchema = z.object({
      originCity: z.string().min(2),
      destinationCity: z.string().min(2),
      durationDays: z.number().min(1).max(30),
      travelerCount: z.number().min(1).max(20),
      totalBudget: z.number().min(5000),
      tags: z.array(z.string()).min(1)
    });

    it('validates complete trip input schema accurately', () => {
      const input = {
        originCity: 'Hyderabad',
        destinationCity: 'Goa',
        durationDays: 5,
        travelerCount: 4,
        totalBudget: 50000,
        tags: ['beach', 'seafood', 'adventure']
      };
      const res = tripRequestSchema.validate(input);
      expect(res.success).toBe(true);
      expect(res.data.originCity).toBe('Hyderabad');
      expect(res.data.tags.length).toBe(3);
    });

    it('reports missing required fields with exact property path', () => {
      const invalidInput = {
        originCity: 'Hyderabad',
        // destinationCity missing
        durationDays: 5,
        travelerCount: 4,
        totalBudget: 50000,
        tags: ['beach']
      };
      const res = tripRequestSchema.validate(invalidInput);
      expect(res.success).toBe(false);
      const err = res.errors.find(e => e.path === 'destinationCity');
      expect(err).toBeDefined();
    });

    it('parses schema strictly and throws on parse failure', () => {
      expect(() => {
        tripRequestSchema.parse({
          originCity: 'H', // too short
          destinationCity: 'Goa',
          durationDays: 0, // too short
          travelerCount: 0,
          totalBudget: 100,
          tags: []
        });
      }).toThrow('Validation failed');
    });
  });

  // Generative validation tests (25 tests)
  for (let len = 1; len <= 25; len++) {
    it(`validates min string boundary for length ${len}`, () => {
      const schema = z.string().min(len);
      const str = 'x'.repeat(len);
      expect(schema.validate(str).success).toBe(true);
      if (len > 1) {
        expect(schema.validate('x'.repeat(len - 1)).success).toBe(false);
      }
    });
  }
});
