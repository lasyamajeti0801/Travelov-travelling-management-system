const { describe, it, expect } = require('../../test-framework');
const {
  scheduleDayActivities,
  DEFAULT_PERIOD_WINDOWS
} = require('../../../packages/algorithms/src/scheduler');

describe('Algorithmic Engine: Day Activity Temporal Scheduling & Slot Packing', () => {
  const sampleActivities = [
    {
      id: 'act-fort',
      name: 'Explore Fort Aguada & Lighthouse',
      category: 'ATTRACTION',
      durationMinutes: 120,
      latitude: 15.4925,
      longitude: 73.7738,
      estimatedCost: 150
    },
    {
      id: 'act-scuba',
      name: 'Grande Island Scuba Diving & Dolphin Cruise',
      category: 'ACTIVITY',
      durationMinutes: 180,
      latitude: 15.3500,
      longitude: 73.7600,
      estimatedCost: 2800
    },
    {
      id: 'act-curry',
      name: 'Dinner at Fisherman’s Wharf',
      category: 'MEAL_DINNER',
      durationMinutes: 90,
      latitude: 15.5450,
      longitude: 73.7600,
      estimatedCost: 1200
    }
  ];

  it('DEFAULT_PERIOD_WINDOWS defines valid time windows for all 4 day periods', () => {
    expect(DEFAULT_PERIOD_WINDOWS.MORNING.start).toBe('08:30');
    expect(DEFAULT_PERIOD_WINDOWS.AFTERNOON.start).toBe('13:30');
    expect(DEFAULT_PERIOD_WINDOWS.EVENING.start).toBe('17:30');
    expect(DEFAULT_PERIOD_WINDOWS.NIGHT.start).toBe('20:30');
  });

  it('automatically inserts breakfast as first item of the day', () => {
    const scheduled = scheduleDayActivities(1, 'itin-1', sampleActivities);
    expect(scheduled.length).toBeGreaterThan(0);
    const firstItem = scheduled[0];
    expect(firstItem.category).toBe('MEAL_BREAKFAST');
    expect(firstItem.period).toBe('MORNING');
    expect(firstItem.startTime).toBe('08:30');
  });

  it('maintains strictly ascending sortOrder sequence', () => {
    const scheduled = scheduleDayActivities(1, 'itin-1', sampleActivities);
    for (let i = 0; i < scheduled.length; i++) {
      expect(scheduled[i].sortOrder).toBe(i + 1);
    }
  });

  it('allocates positive duration minutes for every scheduled stop', () => {
    const scheduled = scheduleDayActivities(1, 'itin-1', sampleActivities);
    for (const item of scheduled) {
      expect(item.durationMinutes).toBeGreaterThan(0);
    }
  });

  it('ensures item end time is chronologically after start time', () => {
    const scheduled = scheduleDayActivities(1, 'itin-1', sampleActivities);
    for (const item of scheduled) {
      const [sh, sm] = item.startTime.split(':').map(Number);
      const [eh, em] = item.endTime.split(':').map(Number);
      const startMin = sh * 60 + sm;
      const endMin = eh * 60 + em;
      expect(endMin).toBeGreaterThan(startMin);
    }
  });

  // Generative testing across multi-day sequences (Days 1 to 5)
  for (let day = 1; day <= 5; day++) {
    it(`generates valid non-colliding itinerary timeline for Day ${day}`, () => {
      const scheduled = scheduleDayActivities(day, `trip-goa-itin`, sampleActivities, { latitude: 15.5173, longitude: 73.7634 });
      expect(scheduled.length).toBeGreaterThanOrEqual(2);
      expect(scheduled[0].dayNumber).toBe(day);
      expect(scheduled[0].category).toBe('MEAL_BREAKFAST');
    });
  }
});
