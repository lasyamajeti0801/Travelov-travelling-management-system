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
    <div style={{
      backgroundColor: '#FFF9F2',
      minHeight: '100vh',
      padding: '36px 24px 80px',
      color: '#102A43',
      backgroundImage: 'radial-gradient(ellipse at top left, rgba(8, 126, 139, 0.04), transparent 60%), radial-gradient(ellipse at bottom right, rgba(231, 111, 81, 0.05), transparent 60%)'
    }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        {/* Itinerary Header Banner */}
        <div style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 20,
          padding: '28px 32px',
          marginBottom: 32,
          border: '1px solid rgba(8, 126, 139, 0.12)',
          boxShadow: '0 12px 32px rgba(11, 57, 84, 0.06)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 20
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8, flexWrap: 'wrap' }}>
              <span style={{
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                color: '#059669',
                padding: '4px 10px',
                borderRadius: 9999,
                fontSize: 12,
                fontWeight: 700
              }}>
                ✓ AI Optimized Plan
              </span>
              <span style={{
                backgroundColor: 'rgba(8, 126, 139, 0.1)',
                color: '#087E8B',
                padding: '4px 10px',
                borderRadius: 9999,
                fontSize: 12,
                fontWeight: 700
              }}>
                2-Opt TSP Route Verified
              </span>
              <span style={{ fontSize: 13, color: '#627D98', fontWeight: 500 }}>
                Trip ID: TRP-HYD-GOA-5D
              </span>
            </div>

            <h1 style={{
              fontSize: 30,
              fontWeight: 800,
              margin: '0 0 10px',
              color: '#102A43',
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
            }}>
              {tripData.title}
            </h1>

            <div style={{ display: 'flex', gap: 18, fontSize: 13, color: '#486581', flexWrap: 'wrap' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                📍 <strong>{tripData.originCity}</strong> ➔ <strong>{tripData.destinationCity}</strong>
              </span>
              <span>📅 <strong>{tripData.durationDays} Days</strong></span>
              <span>👥 <strong>{tripData.travelerCount} Travelers</strong></span>
              <span>💰 Budget: <strong style={{ color: '#087E8B' }}>₹{tripData.totalBudget.toLocaleString('en-IN')}</strong></span>
            </div>
          </div>

          {/* Action CTAs */}
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
            <Button
              variant="outline"
              onClick={onViewVectorMap}
              style={{
                borderRadius: 12,
                borderColor: '#CBD5E1',
                color: '#334E68',
                fontWeight: 700,
                backgroundColor: '#FFFFFF'
              }}
            >
              🗺️ Vector Route Map
            </Button>
            <Button
              variant="outline"
              onClick={onViewExpenses}
              style={{
                borderRadius: 12,
                borderColor: '#CBD5E1',
                color: '#334E68',
                fontWeight: 700,
                backgroundColor: '#FFFFFF'
              }}
            >
              💸 Group Expenses
            </Button>
            <Button
              variant="outline"
              onClick={onViewPolls}
              style={{
                borderRadius: 12,
                borderColor: '#CBD5E1',
                color: '#334E68',
                fontWeight: 700,
                backgroundColor: '#FFFFFF'
              }}
            >
              🗳️ Member Polls
            </Button>
            <Button
              variant="primary"
              size="lg"
              onClick={onProceedToCheckout}
              style={{
                background: 'linear-gradient(135deg, #E76F51 0%, #F4A261 100%)',
                borderRadius: 12,
                fontWeight: 800,
                border: 'none',
                color: '#FFFFFF',
                boxShadow: '0 8px 20px rgba(231, 111, 81, 0.3)'
              }}
            >
              💳 Book Entire Trip (₹48,900)
            </Button>
          </div>
        </div>

        {/* Main 2-Column Content: Timeline & Budget/Analytics */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 28, alignItems: 'start' }}>
          {/* Left: Day Selector and Timeline */}
          <div>
            {/* Day Tabs */}
            <div style={{ display: 'flex', gap: 10, marginBottom: 20, overflowX: 'auto', paddingBottom: 4 }}>
              {[1, 2, 3, 4, 5].map(d => {
                const isSelected = selectedDay === d;
                return (
                  <button
                    key={d}
                    onClick={() => setSelectedDay(d)}
                    style={{
                      padding: '12px 22px',
                      borderRadius: 12,
                      backgroundColor: isSelected ? '#087E8B' : '#FFFFFF',
                      color: isSelected ? '#FFFFFF' : '#334E68',
                      border: `1.5px solid ${isSelected ? '#087E8B' : '#E2E8F0'}`,
                      fontWeight: 700,
                      fontSize: 14,
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                      boxShadow: isSelected ? '0 4px 14px rgba(8, 126, 139, 0.25)' : '0 2px 6px rgba(11, 57, 84, 0.03)',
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
              backgroundColor: '#FFFFFF',
              padding: '18px 24px',
              borderRadius: 16,
              border: '1px solid rgba(8, 126, 139, 0.12)',
              boxShadow: '0 4px 16px rgba(11, 57, 84, 0.04)',
              marginBottom: 20,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div>
                <span style={{ fontSize: 11, fontWeight: 800, color: '#E76F51', letterSpacing: 0.8, textTransform: 'uppercase' }}>
                  DAY {selectedDay} THEME
                </span>
                <h3 style={{
                  fontSize: 18,
                  fontWeight: 800,
                  margin: '2px 0 0',
                  color: '#102A43',
                  fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
                }}>
                  {currentSchedule.theme}
                </h3>
              </div>
              <span style={{
                backgroundColor: 'rgba(8, 126, 139, 0.08)',
                color: '#087E8B',
                padding: '6px 12px',
                borderRadius: 8,
                fontSize: 12,
                fontWeight: 700
              }}>
                {currentSchedule.items.length} Activities & Stops
              </span>
            </div>

            {/* Timeline Items */}
            <div style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 20,
              padding: '24px',
              border: '1px solid rgba(8, 126, 139, 0.1)',
              boxShadow: '0 8px 24px rgba(11, 57, 84, 0.04)'
            }}>
              <ItineraryTimeline dayPlan={currentDayPlan} />
            </div>
          </div>

          {/* Right: Budget Donut & Financial Breakdown */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* Donut Chart Widget */}
            <div style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 20,
              border: '1px solid rgba(8, 126, 139, 0.12)',
              boxShadow: '0 8px 24px rgba(11, 57, 84, 0.05)',
              overflow: 'hidden'
            }}>
              <BudgetDonutChart breakdown={budgetBreakdown} />
            </div>

            {/* AI Optimization Insights Card */}
            <div style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 18,
              padding: 24,
              border: '1px solid rgba(8, 126, 139, 0.12)',
              boxShadow: '0 8px 24px rgba(11, 57, 84, 0.05)'
            }}>
              <h4 style={{
                fontSize: 16,
                fontWeight: 800,
                color: '#102A43',
                margin: '0 0 14px',
                display: 'flex',
                alignItems: 'center',
                gap: 8
              }}>
                <span>🧠</span>
                <span>Algorithmic Telemetry</span>
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: 13, lineHeight: 2, color: '#334E68' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ color: '#10B981', fontWeight: 800 }}>✓</span>
                  <span><strong>Knapsack Score:</strong> 94.8% utility yield</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ color: '#10B981', fontWeight: 800 }}>✓</span>
                  <span><strong>Transit Distance Saved:</strong> 34.2 km via 2-Opt TSP</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ color: '#10B981', fontWeight: 800 }}>✓</span>
                  <span><strong>Budget Variance:</strong> ₹1,100 unspent reserve (Safe)</span>
                </li>
                <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{ color: '#10B981', fontWeight: 800 }}>✓</span>
                  <span><strong>Rest Buffers:</strong> 60+ min allocated between stops</span>
                </li>
              </ul>
            </div>

            {/* Group Split Preview Card */}
            <div style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 18,
              padding: 24,
              border: '1px solid rgba(8, 126, 139, 0.12)',
              boxShadow: '0 8px 24px rgba(11, 57, 84, 0.05)'
            }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#627D98', letterSpacing: 0.5, textTransform: 'uppercase' }}>
                GROUP COST PER PERSON
              </div>
              <div style={{ fontSize: 32, fontWeight: 800, color: '#087E8B', margin: '4px 0 6px', fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
                ₹12,225 <span style={{ fontSize: 14, fontWeight: 500, color: '#627D98' }}>/ traveler</span>
              </div>
              <p style={{ fontSize: 13, color: '#486581', margin: '0 0 18px', lineHeight: 1.5 }}>
                Includes return flights, luxury resort accommodation, watersports package, and all dining.
              </p>
              <Button
                variant="primary"
                style={{
                  width: '100%',
                  backgroundColor: '#087E8B',
                  borderRadius: 12,
                  fontWeight: 700,
                  boxShadow: '0 4px 14px rgba(8, 126, 139, 0.25)'
                }}
                onClick={onViewExpenses}
              >
                Manage Group Splits →
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
