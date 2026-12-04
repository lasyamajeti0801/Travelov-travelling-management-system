import React, { useState } from 'react';
import { Button, Badge, ItineraryTimeline, BudgetDonutChart } from '@travelov/ui';
import { DayPlan, DayPeriod, ItineraryItemCategory, BudgetBreakdown } from '@travelov/types';

interface LocalTimelineItem {
  id: string;
  time: string;
  title: string;
  category: string;
  locationName: string;
  durationMinutes: number;
  estimatedCost: number;
  notes?: string;
  transitMethod?: string;
  transitDurationMinutes?: number;
  isLocked?: boolean;
}

export interface ItineraryViewPageProps {
  tripData: {
    title: string;
    originCity: string;
    destinationCity: string;
    durationDays: number;
    travelerCount: number;
    totalBudget: number;
  };
  onProceedToCheckout: () => void;
  onViewVectorMap: () => void;
  onViewExpenses: () => void;
  onViewPolls: () => void;
}

export const ItineraryViewPage: React.FC<ItineraryViewPageProps> = ({
  tripData,
  onProceedToCheckout,
  onViewVectorMap,
  onViewExpenses,
  onViewPolls
}) => {
  const [selectedDay, setSelectedDay] = useState(1);

  // Day schedules modeled for Hyderabad -> Goa 5-day trip
  const daySchedules: Record<number, { theme: string; items: LocalTimelineItem[] }> = {
    1: {
      theme: 'Arrival & North Goa Beach Vibe',
      items: [
        {
          id: 'day1-1',
          time: '08:30 AM',
          title: 'Flight HYD ➔ GOI (IndiGo 6E-542)',
          category: 'TRANSPORT',
          locationName: 'Rajiv Gandhi Intl Airport ➔ Dabolim Airport',
          durationMinutes: 90,
          estimatedCost: 14800,
          notes: 'Direct flight, hand luggage & check-in baggage included',
          transitMethod: 'FLIGHT'
        },
        {
          id: 'day1-2',
          time: '11:00 AM',
          title: 'Check-in: Taj Fort Aguada Resort & Spa',
          category: 'HOTEL',
          locationName: 'Sinquerim Beach, Candolim, Goa',
          durationMinutes: 60,
          estimatedCost: 16500,
          notes: '2 Sea View Deluxe Rooms reserved for 4 guests',
          isLocked: true
        },
        {
          id: 'day1-3',
          time: '01:00 PM',
          title: 'Lunch: Fisherman’s Wharf',
          category: 'FOOD',
          locationName: 'Calangute, Goa',
          durationMinutes: 75,
          estimatedCost: 2400,
          notes: 'Authentic Goan Fish Curry, Prawn Balchao, and Coconut Kokum coolers',
          transitMethod: 'CAB',
          transitDurationMinutes: 15
        },
        {
          id: 'day1-4',
          time: '03:30 PM',
          title: 'Explore historic Fort Aguada & Lighthouse',
          category: 'ACTIVITY',
          locationName: 'Fort Aguada, Candolim',
          durationMinutes: 120,
          estimatedCost: 200,
          notes: '17th-century Portuguese fortress overlooking the Arabian Sea',
          transitMethod: 'WALK',
          transitDurationMinutes: 10
        },
        {
          id: 'day1-5',
          time: '06:30 PM',
          title: 'Sunset Leisure at Sinquerim Beach',
          category: 'ACTIVITY',
          locationName: 'Sinquerim Beach',
          durationMinutes: 90,
          estimatedCost: 0,
          notes: 'Golden hour photography & beach shacks'
        },
        {
          id: 'day1-6',
          time: '08:30 PM',
          title: 'Dinner & Live Music: Curlies Beach Shack',
          category: 'FOOD',
          locationName: 'Anjuna Beach, Goa',
          durationMinutes: 120,
          estimatedCost: 2800,
          notes: 'Beachfront dining with live acoustic sundowner music',
          transitMethod: 'CAB',
          transitDurationMinutes: 20
        }
      ]
    },
    2: {
      theme: 'Adrenaline Water Sports & Heritage Churches',
      items: [
        {
          id: 'day2-1',
          time: '08:30 AM',
          title: 'Breakfast: Kokum Cafe Bistro',
          category: 'FOOD',
          locationName: 'Candolim',
          durationMinutes: 60,
          estimatedCost: 1200,
          notes: 'Poi bread, Goan sausages and espresso'
        },
        {
          id: 'day2-2',
          time: '10:00 AM',
          title: 'Calangute & Baga Water Sports Adventure Pack',
          category: 'ACTIVITY',
          locationName: 'Baga Beach',
          durationMinutes: 180,
          estimatedCost: 4800,
          notes: 'Parasailing, Jet Skiing, Banana Ride, and Bumper Boat for 4 people',
          transitMethod: 'CAB',
          transitDurationMinutes: 15
        },
        {
          id: 'day2-3',
          time: '01:30 PM',
          title: 'Lunch: Infantaria Bakery & Restaurant',
          category: 'FOOD',
          locationName: 'Calangute',
          durationMinutes: 60,
          estimatedCost: 1800,
          notes: 'Pastries, sandwiches, and crab xec xec'
        },
        {
          id: 'day2-4',
          time: '03:30 PM',
          title: 'Visit Basilica of Bom Jesus (UNESCO Site)',
          category: 'ACTIVITY',
          locationName: 'Old Goa',
          durationMinutes: 90,
          estimatedCost: 100,
          notes: 'Baroque architecture holding the sacred relics of St. Francis Xavier',
          transitMethod: 'CAB',
          transitDurationMinutes: 35
        },
        {
          id: 'day2-5',
          time: '05:30 PM',
          title: 'Se Cathedral & Church of St. Francis of Assisi',
          category: 'ACTIVITY',
          locationName: 'Old Goa',
          durationMinutes: 60,
          estimatedCost: 0,
          notes: 'One of the largest churches in Asia',
          transitMethod: 'WALK',
          transitDurationMinutes: 5
        },
        {
          id: 'day2-6',
          time: '07:30 PM',
          title: 'Mandovi River Sunset Cruise',
          category: 'ACTIVITY',
          locationName: 'Panaji Jetty',
          durationMinutes: 90,
          estimatedCost: 2000,
          notes: 'Folk dances and scenic river cruise',
          transitMethod: 'CAB',
          transitDurationMinutes: 20
        }
      ]
    },
    3: {
      theme: 'Spice Plantations & South Goa Serenity',
      items: [
        {
          id: 'day3-1',
          time: '09:00 AM',
          title: 'Sahakari Spice Farm Tour & Traditional Lunch',
          category: 'ACTIVITY',
          locationName: 'Ponda, Goa',
          durationMinutes: 210,
          estimatedCost: 3200,
          notes: 'Organic spice plantation walk with buffet lunch on banana leaf',
          transitMethod: 'CAB',
          transitDurationMinutes: 45
        },
        {
          id: 'day3-2',
          time: '02:30 PM',
          title: 'Visit Shri Mangeshi Temple',
          category: 'ACTIVITY',
          locationName: 'Priol, Ponda',
          durationMinutes: 60,
          estimatedCost: 0,
          notes: '400-year-old Shiva temple with iconic Deepastambha tower',
          transitMethod: 'CAB',
          transitDurationMinutes: 15
        },
        {
          id: 'day3-3',
          time: '04:30 PM',
          title: 'Palolem Beach Relaxation & Kayaking',
          category: 'ACTIVITY',
          locationName: 'Canacona, South Goa',
          durationMinutes: 150,
          estimatedCost: 1600,
          notes: 'Crescent-shaped white sand beach with gentle waves',
          transitMethod: 'CAB',
          transitDurationMinutes: 60
        },
        {
          id: 'day3-4',
          time: '08:00 PM',
          title: 'Dinner: Dropadi Seafood Bar',
          category: 'FOOD',
          locationName: 'Palolem Beach',
          durationMinutes: 120,
          estimatedCost: 2600,
          notes: 'Fresh catch of the day by candlelight'
        }
      ]
    },
    4: {
      theme: 'Majestic Dudhsagar Waterfalls & Jungle Trail',
      items: [
        {
          id: 'day4-1',
          time: '07:00 AM',
          title: '4x4 Jeep Safari to Dudhsagar Falls',
          category: 'ACTIVITY',
          locationName: 'Bhagwan Mahavir Wildlife Sanctuary, Collem',
          durationMinutes: 300,
          estimatedCost: 4400,
          notes: 'Four-tiered roaring white waterfall deep inside Western Ghats rainforest',
          transitMethod: 'CAB',
          transitDurationMinutes: 75
        },
        {
          id: 'day4-2',
          time: '02:00 PM',
          title: 'Late Lunch: Martin’s Corner',
          category: 'FOOD',
          locationName: 'Betalbatim, South Goa',
          durationMinutes: 90,
          estimatedCost: 2800,
          notes: 'Legendary dining spot favored by locals and celebrities',
          transitMethod: 'CAB',
          transitDurationMinutes: 50
        },
        {
          id: 'day4-3',
          time: '05:00 PM',
          title: 'Sunset at Colva Beach',
          category: 'ACTIVITY',
          locationName: 'Colva, South Goa',
          durationMinutes: 120,
          estimatedCost: 0,
          notes: 'Powder-soft white sand dunes',
          transitMethod: 'CAB',
          transitDurationMinutes: 15
        }
      ]
    },
    5: {
      theme: 'Latin Quarter Heritage & Return Departure',
      items: [
        {
          id: 'day5-1',
          time: '09:00 AM',
          title: 'Fontainhas Latin Quarter Walking Tour',
          category: 'ACTIVITY',
          locationName: 'Panaji, Goa',
          durationMinutes: 120,
          estimatedCost: 0,
          notes: 'Vibrant Portuguese villas, tiled staircases, and heritage bakeries',
          transitMethod: 'CAB',
          transitDurationMinutes: 30
        },
        {
          id: 'day5-2',
          time: '11:30 AM',
          title: 'Souvenir Shopping at Municipal Market',
          category: 'ACTIVITY',
          locationName: 'Panaji',
          durationMinutes: 60,
          estimatedCost: 1500,
          notes: 'Goan cashews, feni, spices, and handmade ceramics'
        },
        {
          id: 'day5-3',
          time: '01:00 PM',
          title: 'Farewell Lunch: Viva Panjim',
          category: 'FOOD',
          locationName: 'Fontainhas, Panaji',
          durationMinutes: 75,
          estimatedCost: 2000,
          notes: 'Heritage Indo-Portuguese home cooking'
        },
        {
          id: 'day5-4',
          time: '03:30 PM',
          title: 'Airport Drop & Return Flight: GOI ➔ HYD',
          category: 'TRANSPORT',
          locationName: 'Dabolim Airport',
          durationMinutes: 90,
          estimatedCost: 14800,
          notes: 'IndiGo return flight arriving in Hyderabad by 06:15 PM',
          transitMethod: 'FLIGHT',
          transitDurationMinutes: 45
        }
      ]
    }
  };

  const currentSchedule = daySchedules[selectedDay] || daySchedules[1]!;

  const budgetBreakdown: BudgetBreakdown = {
    hotel: 16500,
    transport: 15400,
    food: 8800,
    activities: 6200,
    localTransport: 2000,
    remainingBuffer: 1100,
    totalEstimatedCost: 50000,
    perPersonCost: 12500
  };

  const currentDayPlan: DayPlan = {
    dayNumber: selectedDay,
    date: `2026-10-0${selectedDay}`,
    theme: currentSchedule.theme,
    estimatedDayCost: currentSchedule.items.reduce((acc, i) => acc + (i.estimatedCost || 0), 0),
    totalTravelMinutes: 60,
    totalSightseeingMinutes: 240,
    items: currentSchedule.items.map((i, idx) => ({
      id: i.id,
      itineraryId: 'itinerary-1',
      dayNumber: selectedDay,
      period: idx === 0 ? DayPeriod.MORNING : idx === 1 ? DayPeriod.AFTERNOON : idx === 2 ? DayPeriod.EVENING : DayPeriod.NIGHT,
      sortOrder: idx + 1,
      category: (i.category as any) || ItineraryItemCategory.ATTRACTION,
      title: i.title,
      description: i.notes,
      startTime: i.time,
      endTime: i.time,
      durationMinutes: i.durationMinutes,
      locationName: i.locationName,
      latitude: 15.35,
      longitude: 73.95,
      estimatedCost: i.estimatedCost,
      currency: 'INR',
      isLocked: !!i.isLocked,
      createdAt: new Date(),
      updatedAt: new Date()
    }))
  };

  return (
    <div style={{ backgroundColor: '#0B1120', minHeight: '100vh', padding: '36px 24px', color: '#F8FAFC' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        {/* Itinerary Header Banner */}
        <div style={{
          backgroundColor: '#1E293B',
          borderRadius: 16,
          padding: 28,
          marginBottom: 32,
          border: '1px solid #334155',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 20
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
              <Badge variant="success">✓ AI Optimized Plan</Badge>
              <Badge variant="primary">2-Opt TSP Route Verified</Badge>
              <span style={{ fontSize: 13, color: '#94A3B8' }}>Trip ID: TRP-HYD-GOA-5D</span>
            </div>
            <h1 style={{ fontSize: 28, fontWeight: 800, margin: '0 0 8px', color: '#FFFFFF' }}>
              {tripData.title}
            </h1>
            <div style={{ display: 'flex', gap: 20, fontSize: 13, color: '#CBD5E1' }}>
              <span>📍 <strong>{tripData.originCity}</strong> ➔ <strong>{tripData.destinationCity}</strong></span>
              <span>📅 <strong>{tripData.durationDays} Days</strong></span>
              <span>👥 <strong>{tripData.travelerCount} Travelers</strong></span>
              <span>💰 Budget: <strong>₹{tripData.totalBudget.toLocaleString('en-IN')}</strong></span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Button variant="outline" onClick={onViewVectorMap}>
              🗺️ Vector Route Map
            </Button>
            <Button variant="outline" onClick={onViewExpenses}>
              💸 Group Expenses
            </Button>
            <Button variant="outline" onClick={onViewPolls}>
              🗳️ Member Polls
            </Button>
            <Button variant="primary" size="lg" onClick={onProceedToCheckout}>
              💳 Book Entire Trip (₹48,900)
            </Button>
          </div>
        </div>

        {/* Main 2-Column Content: Timeline & Budget/Analytics */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 28, alignItems: 'start' }}>
          {/* Left: Day Selector and Timeline */}
          <div>
            {/* Day Tabs */}
            <div style={{ display: 'flex', gap: 8, marginBottom: 20, overflowX: 'auto', paddingBottom: 4 }}>
              {[1, 2, 3, 4, 5].map(d => {
                const isSelected = selectedDay === d;
                return (
                  <button
                    key={d}
                    onClick={() => setSelectedDay(d)}
                    style={{
                      padding: '12px 20px',
                      borderRadius: 10,
                      backgroundColor: isSelected ? '#0284C7' : '#1E293B',
                      color: isSelected ? '#FFFFFF' : '#CBD5E1',
                      border: `1px solid ${isSelected ? '#38BDF8' : '#334155'}`,
                      fontWeight: 700,
                      fontSize: 14,
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                      transition: 'all 0.15s ease-in-out'
                    }}
                  >
                    Day {d}
                  </button>
                );
              })}
            </div>

            {/* Day Title & Theme Banner */}
            <div style={{
              backgroundColor: '#0F172A',
              padding: '16px 20px',
              borderRadius: 10,
              border: '1px solid #334155',
              marginBottom: 20,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div>
                <span style={{ fontSize: 11, fontWeight: 700, color: '#38BDF8', letterSpacing: 0.5 }}>
                  DAY {selectedDay} THEME
                </span>
                <h3 style={{ fontSize: 16, fontWeight: 700, margin: '2px 0 0', color: '#F1F5F9' }}>
                  {currentSchedule.theme}
                </h3>
              </div>
              <Badge variant="neutral">
                {currentSchedule.items.length} Activities & Stops
              </Badge>
            </div>

            {/* Timeline Items */}
            <ItineraryTimeline dayPlan={currentDayPlan} />
          </div>

          {/* Right: Budget Donut & Financial Breakdown */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Donut Chart Widget */}
            <BudgetDonutChart breakdown={budgetBreakdown} />

            {/* AI Optimization Insights Card */}
            <div style={{
              backgroundColor: '#1E293B',
              borderRadius: 12,
              padding: 20,
              border: '1px solid #334155'
            }}>
              <h4 style={{ fontSize: 15, fontWeight: 700, color: '#F1F5F9', margin: '0 0 12px' }}>
                🧠 Optimization Telemetry
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: 13, lineHeight: 1.8, color: '#94A3B8' }}>
                <li>✅ <strong>Knapsack Score:</strong> 94.8% utility yield</li>
                <li>✅ <strong>Transit Distance Saved:</strong> 34.2 km via 2-Opt TSP</li>
                <li>✅ <strong>Budget Variance:</strong> ₹1,100 unspent reserve (Safe)</li>
                <li>✅ <strong>Rest Buffers:</strong> 60+ min allocated between stops</li>
              </ul>
            </div>

            {/* Group Split Preview Card */}
            <div style={{
              backgroundColor: '#1E293B',
              borderRadius: 12,
              padding: 20,
              border: '1px solid #334155'
            }}>
              <h4 style={{ fontSize: 15, fontWeight: 700, color: '#F1F5F9', margin: '0 0 12px' }}>
                👥 Group Cost Per Person
              </h4>
              <div style={{ fontSize: 24, fontWeight: 800, color: '#10B981', marginBottom: 4 }}>
                ₹12,225 <span style={{ fontSize: 14, fontWeight: 400, color: '#94A3B8' }}>/ traveler</span>
              </div>
              <p style={{ fontSize: 12, color: '#94A3B8', margin: '0 0 16px' }}>
                Includes return flights, luxury resort accommodation, watersports package, and all dining.
              </p>
              <Button variant="primary" style={{ width: '100%' }} onClick={onViewExpenses}>
                Manage Group Splits →
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
