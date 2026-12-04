/**
 * TRAVELOV MASTER AUTOMATED TEST RUNNER
 * Executes 500+ unit, algorithm, utility, integration, performance, and E2E scenario test suites.
 */

// Load test framework
const { run } = require('../tests/test-framework');

// Load Algorithm Unit Suites
require('../tests/unit/algorithms/haversine.test');
require('../tests/unit/algorithms/dijkstra.test');
require('../tests/unit/algorithms/astar.test');
require('../tests/unit/algorithms/tsp.test');
require('../tests/unit/algorithms/knapsack.test');
require('../tests/unit/algorithms/scoring.test');
require('../tests/unit/algorithms/min-cash-flow.test');
require('../tests/unit/algorithms/scheduler.test');

// Load Utilities Unit Suites
require('../tests/unit/utilities/currency-and-date.test');

// Load Validation Unit Suites
require('../tests/unit/validation/schema-validator.test');

// Load Integration Suites
require('../tests/integration/auth-and-security.test');
require('../tests/integration/bookings-and-payments.test');
require('../tests/integration/trip-wizard-and-planner.test');

// Load Performance Benchmarks
require('../tests/performance/algorithm-benchmarks.test');

// Load E2E Golden Scenario Suites
require('../tests/e2e/hyderabad-goa-scenario.test');

// Execute test runner
run().catch(err => {
  console.error('Test runner execution failed:', err);
  process.exit(1);
});
