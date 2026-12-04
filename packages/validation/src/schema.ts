export interface ValidationIssue {
  path: string;
  message: string;
  code: string;
}

export interface ValidationResult<T> {
  success: boolean;
  data?: T;
  errors?: ValidationIssue[];
}

export abstract class BaseSchema<T> {
  protected isOptional = false;
  protected isNullable = false;
  protected customValidators: ((val: T) => string | null)[] = [];

  optional(): this {
    this.isOptional = true;
    return this;
  }

  nullable(): this {
    this.isNullable = true;
    return this;
  }

  refine(validator: (val: T) => boolean, message: string): this {
    this.customValidators.push(val => (validator(val) ? null : message));
    return this;
  }

  abstract validate(value: unknown, path?: string): ValidationResult<T>;

  parse(value: unknown): T {
    const res = this.validate(value);
    if (!res.success) {
      const errMsgs = res.errors?.map(e => `${e.path}: ${e.message}`).join('; ');
      throw new Error(`Validation failed: ${errMsgs}`);
    }
    return res.data as T;
  }
}

export class StringSchema extends BaseSchema<string> {
  private minLength?: number;
  private maxLength?: number;
  private pattern?: RegExp;
  private isEmailType = false;

  min(length: number, message?: string): this {
    this.minLength = length;
    return this.refine(
      val => val.length >= length,
      message || `String must be at least ${length} characters`
    );
  }

  max(length: number, message?: string): this {
    this.maxLength = length;
    return this.refine(
      val => val.length <= length,
      message || `String must not exceed ${length} characters`
    );
  }

  email(message = 'Invalid email address'): this {
    this.isEmailType = true;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return this.refine(val => emailRegex.test(val), message);
  }

  regex(pattern: RegExp, message = 'Invalid format'): this {
    this.pattern = pattern;
    return this.refine(val => pattern.test(val), message);
  }

  validate(value: unknown, path = 'root'): ValidationResult<string> {
    if (value === undefined) {
      if (this.isOptional) return { success: true, data: undefined as unknown as string };
      return { success: false, errors: [{ path, message: 'Required field is missing', code: 'REQUIRED' }] };
    }
    if (value === null) {
      if (this.isNullable) return { success: true, data: null as unknown as string };
      return { success: false, errors: [{ path, message: 'Value cannot be null', code: 'NOT_NULLABLE' }] };
    }
    if (typeof value !== 'string') {
      return { success: false, errors: [{ path, message: 'Expected string', code: 'INVALID_TYPE' }] };
    }

    const issues: ValidationIssue[] = [];
    for (const validator of this.customValidators) {
      const err = validator(value);
      if (err) issues.push({ path, message: err, code: 'CUSTOM' });
    }

    return issues.length > 0 ? { success: false, errors: issues } : { success: true, data: value };
  }
}

export class NumberSchema extends BaseSchema<number> {
  min(minVal: number, message?: string): this {
    return this.refine(
      val => val >= minVal,
      message || `Number must be greater than or equal to ${minVal}`
    );
  }

  max(maxVal: number, message?: string): this {
    return this.refine(
      val => val <= maxVal,
      message || `Number must not exceed ${maxVal}`
    );
  }

  int(message = 'Expected integer'): this {
    return this.refine(val => Number.isInteger(val), message);
  }

  positive(message = 'Expected positive number'): this {
    return this.refine(val => val > 0, message);
  }

  validate(value: unknown, path = 'root'): ValidationResult<number> {
    if (value === undefined) {
      if (this.isOptional) return { success: true, data: undefined as unknown as number };
      return { success: false, errors: [{ path, message: 'Required field is missing', code: 'REQUIRED' }] };
    }
    if (value === null) {
      if (this.isNullable) return { success: true, data: null as unknown as number };
      return { success: false, errors: [{ path, message: 'Value cannot be null', code: 'NOT_NULLABLE' }] };
    }
    const num = typeof value === 'number' ? value : Number(value);
    if (isNaN(num)) {
      return { success: false, errors: [{ path, message: 'Expected number', code: 'INVALID_TYPE' }] };
    }

    const issues: ValidationIssue[] = [];
    for (const validator of this.customValidators) {
      const err = validator(num);
      if (err) issues.push({ path, message: err, code: 'CUSTOM' });
    }

    return issues.length > 0 ? { success: false, errors: issues } : { success: true, data: num };
  }
}

export class BooleanSchema extends BaseSchema<boolean> {
  validate(value: unknown, path = 'root'): ValidationResult<boolean> {
    if (value === undefined) {
      if (this.isOptional) return { success: true, data: undefined as unknown as boolean };
      return { success: false, errors: [{ path, message: 'Required field is missing', code: 'REQUIRED' }] };
    }
    if (typeof value !== 'boolean') {
      return { success: false, errors: [{ path, message: 'Expected boolean', code: 'INVALID_TYPE' }] };
    }
    return { success: true, data: value };
  }
}

export class ArraySchema<T> extends BaseSchema<T[]> {
  constructor(private elementSchema: BaseSchema<T>) {
    super();
  }

  min(minLen: number, message?: string): this {
    return this.refine(
      val => val.length >= minLen,
      message || `Array must contain at least ${minLen} items`
    );
  }

  max(maxLen: number, message?: string): this {
    return this.refine(
      val => val.length <= maxLen,
      message || `Array must not exceed ${maxLen} items`
    );
  }

  validate(value: unknown, path = 'root'): ValidationResult<T[]> {
    if (value === undefined) {
      if (this.isOptional) return { success: true, data: undefined as unknown as T[] };
      return { success: false, errors: [{ path, message: 'Required field is missing', code: 'REQUIRED' }] };
    }
    if (!Array.isArray(value)) {
      return { success: false, errors: [{ path, message: 'Expected array', code: 'INVALID_TYPE' }] };
    }

    const issues: ValidationIssue[] = [];
    const validItems: T[] = [];

    for (let i = 0; i < value.length; i++) {
      const itemRes = this.elementSchema.validate(value[i], `${path}[${i}]`);
      if (!itemRes.success && itemRes.errors) {
        issues.push(...itemRes.errors);
      } else if (itemRes.data !== undefined) {
        validItems.push(itemRes.data);
      }
    }

    for (const validator of this.customValidators) {
      const err = validator(validItems);
      if (err) issues.push({ path, message: err, code: 'CUSTOM' });
    }

    return issues.length > 0 ? { success: false, errors: issues } : { success: true, data: validItems };
  }
}

export class ObjectSchema<T extends Record<string, unknown>> extends BaseSchema<T> {
  constructor(private shape: { [K in keyof T]: BaseSchema<T[K]> }) {
    super();
  }

  validate(value: unknown, path = 'root'): ValidationResult<T> {
    if (value === undefined) {
      if (this.isOptional) return { success: true, data: undefined as unknown as T };
      return { success: false, errors: [{ path, message: 'Required field is missing', code: 'REQUIRED' }] };
    }
    if (typeof value !== 'object' || value === null) {
      return { success: false, errors: [{ path, message: 'Expected object', code: 'INVALID_TYPE' }] };
    }

    const valObj = value as Record<string, unknown>;
    const resultObj = {} as T;
    const issues: ValidationIssue[] = [];

    for (const key of Object.keys(this.shape)) {
      const fieldSchema = this.shape[key as keyof T];
      const fieldVal = valObj[key];
      const fieldRes = fieldSchema.validate(fieldVal, path === 'root' ? key : `${path}.${key}`);

      if (!fieldRes.success && fieldRes.errors) {
        issues.push(...fieldRes.errors);
      } else if (fieldRes.data !== undefined) {
        resultObj[key as keyof T] = fieldRes.data;
      }
    }

    for (const validator of this.customValidators) {
      const err = validator(resultObj);
      if (err) issues.push({ path, message: err, code: 'CUSTOM' });
    }

    return issues.length > 0 ? { success: false, errors: issues } : { success: true, data: resultObj };
  }
}

export class EnumSchema<T extends string | number> extends BaseSchema<T> {
  constructor(private allowedValues: T[]) {
    super();
  }

  validate(value: unknown, path = 'root'): ValidationResult<T> {
    if (value === undefined) {
      if (this.isOptional) return { success: true, data: undefined as unknown as T };
      return { success: false, errors: [{ path, message: 'Required field is missing', code: 'REQUIRED' }] };
    }
    if (!this.allowedValues.includes(value as T)) {
      return {
        success: false,
        errors: [
          {
            path,
            message: `Expected one of: ${this.allowedValues.join(', ')}. Got: ${value}`,
            code: 'INVALID_ENUM'
          }
        ]
      };
    }
    return { success: true, data: value as T };
  }
}

export const z = {
  string: () => new StringSchema(),
  number: () => new NumberSchema(),
  boolean: () => new BooleanSchema(),
  array: <T>(schema: BaseSchema<T>) => new ArraySchema<T>(schema),
  object: <T extends Record<string, unknown>>(shape: { [K in keyof T]: BaseSchema<T[K]> }) => new ObjectSchema<T>(shape),
  enum: <T extends string | number>(values: T[]) => new EnumSchema<T>(values)
};
