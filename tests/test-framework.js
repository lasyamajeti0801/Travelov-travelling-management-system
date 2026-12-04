/**
 * TRAVELOV ZERO-DEPENDENCY TEST HARNESS
 * Ultra-fast in-memory test runner for 500+ unit, integration, and e2e tests.
 */

class TestRunner {
  constructor() {
    this.suites = [];
    this.currentSuite = null;
    this.totalTests = 0;
    this.passedTests = 0;
    this.failedTests = 0;
    this.startTime = 0;
  }

  describe(name, fn) {
    const parentSuite = this.currentSuite;
    const suite = {
      name,
      tests: [],
      beforeEachHooks: [],
      subSuites: []
    };

    if (parentSuite) {
      parentSuite.subSuites.push(suite);
    } else {
      this.suites.push(suite);
    }

    this.currentSuite = suite;
    try {
      fn();
    } catch (err) {
      console.error(`Error in suite definition '${name}':`, err);
    } finally {
      this.currentSuite = parentSuite;
    }
  }

  beforeEach(fn) {
    if (this.currentSuite) {
      this.currentSuite.beforeEachHooks.push(fn);
    }
  }

  it(name, fn) {
    if (!this.currentSuite) {
      throw new Error(`Test '${name}' must be inside a describe block`);
    }
    this.currentSuite.tests.push({ name, fn });
  }

  expect(actual) {
    return {
      toBe: (expected) => {
        if (actual !== expected) {
          throw new Error(`Expected ${JSON.stringify(actual)} to be ${JSON.stringify(expected)}`);
        }
      },
      toEqual: (expected) => {
        const actualStr = JSON.stringify(actual);
        const expectedStr = JSON.stringify(expected);
        if (actualStr !== expectedStr) {
          throw new Error(`Expected deep equal:\n  Actual:   ${actualStr}\n  Expected: ${expectedStr}`);
        }
      },
      toBeGreaterThan: (val) => {
        if (!(actual > val)) {
          throw new Error(`Expected ${actual} to be greater than ${val}`);
        }
      },
      toBeGreaterThanOrEqual: (val) => {
        if (!(actual >= val)) {
          throw new Error(`Expected ${actual} to be greater than or equal to ${val}`);
        }
      },
      toBeLessThan: (val) => {
        if (!(actual < val)) {
          throw new Error(`Expected ${actual} to be less than ${val}`);
        }
      },
      toBeLessThanOrEqual: (val) => {
        if (!(actual <= val)) {
          throw new Error(`Expected ${actual} to be less than or equal to ${val}`);
        }
      },
      toBeCloseTo: (expected, delta = 0.01) => {
        if (Math.abs(actual - expected) > delta) {
          throw new Error(`Expected ${actual} to be close to ${expected} within delta ${delta}`);
        }
      },
      toContain: (item) => {
        if (typeof actual === 'string') {
          if (!actual.includes(item)) {
            throw new Error(`Expected string "${actual}" to contain "${item}"`);
          }
        } else if (Array.isArray(actual)) {
          if (!actual.includes(item)) {
            throw new Error(`Expected array to contain ${JSON.stringify(item)}`);
          }
        } else {
          throw new Error(`toContain requires string or array, got ${typeof actual}`);
        }
      },
      toBeTruthy: () => {
        if (!actual) {
          throw new Error(`Expected ${actual} to be truthy`);
        }
      },
      toBeFalsy: () => {
        if (actual) {
          throw new Error(`Expected ${actual} to be falsy`);
        }
      },
      toBeDefined: () => {
        if (actual === undefined) {
          throw new Error(`Expected value to be defined`);
        }
      },
      toBeUndefined: () => {
        if (actual !== undefined) {
          throw new Error(`Expected value to be undefined, got ${actual}`);
        }
      },
      toBeNull: () => {
        if (actual !== null) {
          throw new Error(`Expected ${actual} to be null`);
        }
      },
      toThrow: (expectedMessage) => {
        if (typeof actual !== 'function') {
          throw new Error(`toThrow requires a function`);
        }
        let threw = false;
        let thrownError = null;
        try {
          actual();
        } catch (err) {
          threw = true;
          thrownError = err;
        }
        if (!threw) {
          throw new Error(`Expected function to throw an error, but it did not`);
        }
        if (expectedMessage && !thrownError.message.includes(expectedMessage)) {
          throw new Error(`Expected error message to include "${expectedMessage}", got "${thrownError.message}"`);
        }
      }
    };
  }

  async runSuite(suite, indent = '  ') {
    console.log(`${indent}\x1b[1m\x1b[36m▶ ${suite.name}\x1b[0m`);

    for (const test of suite.tests) {
      this.totalTests++;
      // run beforeEach
      for (const hook of suite.beforeEachHooks) {
        await hook();
      }

      try {
        await test.fn();
        this.passedTests++;
        console.log(`${indent}  \x1b[32m✓\x1b[0m ${test.name}`);
      } catch (err) {
        this.failedTests++;
        console.log(`${indent}  \x1b[31m✗\x1b[0m ${test.name}`);
        console.log(`${indent}    \x1b[31m${err.message}\x1b[0m`);
      }
    }

    for (const sub of suite.subSuites) {
      await this.runSuite(sub, indent + '  ');
    }
  }

  async run() {
    this.startTime = Date.now();
    console.log('\n======================================================');
    console.log('       TRAVELOV DETERMINISTIC TEST SUITE RUNNER       ');
    console.log('======================================================\n');

    for (const suite of this.suites) {
      await this.runSuite(suite);
    }

    const elapsed = ((Date.now() - this.startTime) / 1000).toFixed(3);
    console.log('\n======================================================');
    console.log(`TEST EXECUTION SUMMARY:`);
    console.log(`  Total Tests:   ${this.totalTests}`);
    console.log(`  Passed:        \x1b[32m${this.passedTests}\x1b[0m`);
    console.log(`  Failed:        \x1b[${this.failedTests > 0 ? '31' : '32'}m${this.failedTests}\x1b[0m`);
    console.log(`  Duration:      ${elapsed}s`);
    console.log('======================================================\n');

    if (this.failedTests > 0) {
      process.exit(1);
    }
  }
}

const globalRunner = new TestRunner();

module.exports = {
  describe: (name, fn) => globalRunner.describe(name, fn),
  it: (name, fn) => globalRunner.it(name, fn),
  test: (name, fn) => globalRunner.it(name, fn),
  beforeEach: (fn) => globalRunner.beforeEach(fn),
  expect: (actual) => globalRunner.expect(actual),
  run: () => globalRunner.run(),
  TestRunner
};
