import React, { useState } from 'react';
import { Button, Badge } from '@travelov/ui';

export interface HomePageProps {
  onStartPlanning: (initialData?: {
    origin: string;
    destination: string;
    days: number;
    travelers: number;
    budget: number;
  }) => void;
  onExploreDestination: (city: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onStartPlanning, onExploreDestination }) => {
  const [origin, setOrigin] = useState('Hyderabad');
  const [destination, setDestination] = useState('Goa');
  const [days, setDays] = useState(5);
  const [travelers, setTravelers] = useState(4);
  const [budget, setBudget] = useState(50000);

  const featuredDestinations = [
    {
      name: 'Goa',
      state: 'Goa',
      tagline: 'Sun-drenched beaches, Portuguese heritage & coastal vibrant nightlife',
      category: 'BEACH',
      avgCost: '₹3,500/day',
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800',
      highlights: ['Calangute Beach', 'Fort Aguada', 'Dudhsagar Falls', 'Water Sports']
    },
    {
      name: 'Jaipur',
      state: 'Rajasthan',
      tagline: 'The Pink City of grand palaces, majestic hill forts and royal cuisine',
      category: 'HERITAGE',
      avgCost: '₹3,200/day',
      image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800',
      highlights: ['Amber Palace', 'Hawa Mahal', 'City Palace', 'Chokhi Dhani']
    },
    {
      name: 'Manali',
      state: 'Himachal Pradesh',
      tagline: 'Snow-capped peaks, pine valleys, and thrilling Himalayan adventures',
      category: 'HILL_STATION',
      avgCost: '₹3,000/day',
      image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800',
      highlights: ['Solang Valley', 'Rohtang Pass', 'Old Manali Cafe Walk', 'Paragliding']
    },
    {
      name: 'Munnar',
      state: 'Kerala',
      tagline: 'Rolling tea plantations, misty mountains, and serene waterfalls',
      category: 'NATURE',
      avgCost: '₹2,800/day',
      image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=800',
      highlights: ['Eravikulam National Park', 'Mattupetty Dam', 'Tea Museum', 'Ayurvedic Spa']
    },
    {
      name: 'Varanasi',
      state: 'Uttar Pradesh',
      tagline: 'Spiritual heart of India with timeless ghats and holy Ganga Aarti',
      category: 'PILGRIMAGE',
      avgCost: '₹2,200/day',
      image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800',
      highlights: ['Dashashwamedh Ghat', 'Kashi Vishwanath', 'Sunrise Boat Ride', 'Sarnath']
    },
    {
      name: 'Ladakh',
      state: 'Ladakh',
      tagline: 'High-altitude desert wonderland, crystal blue lakes and monasteries',
      category: 'ADVENTURE',
      avgCost: '₹4,800/day',
      image: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?w=800',
      highlights: ['Pangong Tso', 'Nubra Valley', 'Khardung La Pass', 'Thiksey Monastery']
    }
  ];

  return (
    <div style={{ backgroundColor: '#0B1120', minHeight: '100vh', color: '#F8FAFC' }}>
      {/* Hero Section */}
      <section style={{
        background: 'linear-gradient(180deg, #0F172A 0%, #0B1120 100%)',
        padding: '64px 24px 80px',
        borderBottom: '1px solid #1E293B',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <div style={{ marginBottom: 16 }}>
            <Badge variant="primary">
              ✨ Zero External APIs • 100% Deterministic Local Planning Engine
            </Badge>
          </div>
          <h1 style={{
            fontSize: 48,
            fontWeight: 800,
            lineHeight: 1.2,
            letterSpacing: -1,
            margin: '0 0 16px',
            color: '#FFFFFF'
          }}>
            Plan, Book & Explore India Together
          </h1>
          <p style={{
            fontSize: 18,
            color: '#94A3B8',
            maxWidth: 680,
            margin: '0 auto 40px',
            lineHeight: 1.6
          }}>
            Intelligent travel planning with constraint-based AI optimization, offline vector maps, simulated bookings, and real-time group expense splitting.
          </p>

          {/* Quick Trip Planning Widget */}
          <div style={{
            backgroundColor: '#1E293B',
            borderRadius: 16,
            padding: 24,
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.4), 0 8px 10px -6px rgba(0, 0, 0, 0.4)',
            border: '1px solid #334155',
            textAlign: 'left'
          }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: 16,
              marginBottom: 20
            }}>
              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#94A3B8', marginBottom: 6 }}>
                  STARTING FROM
                </label>
                <select
                  value={origin}
                  onChange={e => setOrigin(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: 8,
                    backgroundColor: '#0F172A',
                    color: '#F8FAFC',
                    border: '1px solid #334155',
                    fontSize: 14,
                    outline: 'none'
                  }}
                >
                  <option value="Hyderabad">Hyderabad</option>
                  <option value="Bangalore">Bangalore</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Delhi">Delhi</option>
                  <option value="Chennai">Chennai</option>
                  <option value="Kolkata">Kolkata</option>
                  <option value="Pune">Pune</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#94A3B8', marginBottom: 6 }}>
                  DESTINATION
                </label>
                <select
                  value={destination}
                  onChange={e => setDestination(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: 8,
                    backgroundColor: '#0F172A',
                    color: '#F8FAFC',
                    border: '1px solid #334155',
                    fontSize: 14,
                    outline: 'none'
                  }}
                >
                  <option value="Goa">Goa (Beaches & Heritage)</option>
                  <option value="Jaipur">Jaipur (Royal Heritage)</option>
                  <option value="Manali">Manali (Himalayan Escape)</option>
                  <option value="Munnar">Munnar (Tea & Backwaters)</option>
                  <option value="Ladakh">Ladakh (High Altitude)</option>
                  <option value="Varanasi">Varanasi (Spiritual Ghats)</option>
                  <option value="Udaipur">Udaipur (City of Lakes)</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#94A3B8', marginBottom: 6 }}>
                  DURATION (DAYS)
                </label>
                <input
                  type="number"
                  min="1"
                  max="15"
                  value={days}
                  onChange={e => setDays(parseInt(e.target.value, 10) || 1)}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: 8,
                    backgroundColor: '#0F172A',
                    color: '#F8FAFC',
                    border: '1px solid #334155',
                    fontSize: 14,
                    outline: 'none'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#94A3B8', marginBottom: 6 }}>
                  TRAVELERS
                </label>
                <input
                  type="number"
                  min="1"
                  max="20"
                  value={travelers}
                  onChange={e => setTravelers(parseInt(e.target.value, 10) || 1)}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: 8,
                    backgroundColor: '#0F172A',
                    color: '#F8FAFC',
                    border: '1px solid #334155',
                    fontSize: 14,
                    outline: 'none'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#94A3B8', marginBottom: 6 }}>
                  TOTAL BUDGET (INR)
                </label>
                <input
                  type="number"
                  min="5000"
                  step="5000"
                  value={budget}
                  onChange={e => setBudget(parseInt(e.target.value, 10) || 5000)}
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: 8,
                    backgroundColor: '#0F172A',
                    color: '#F8FAFC',
                    border: '1px solid #334155',
                    fontSize: 14,
                    outline: 'none'
                  }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
              <div style={{ fontSize: 13, color: '#94A3B8' }}>
                💡 Target: <strong>{days} Days</strong> in <strong>{destination}</strong> for <strong>{travelers} Travelers</strong> with <strong>₹{budget.toLocaleString('en-IN')}</strong> budget
              </div>
              <Button
                variant="primary"
                size="lg"
                onClick={() => onStartPlanning({ origin, destination, days, travelers, budget })}
              >
                🚀 Generate AI Trip Plan
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Pillars */}
      <section style={{ maxWidth: 1400, margin: '0 auto', padding: '64px 24px' }}>
        <h2 style={{ fontSize: 28, fontWeight: 700, textAlign: 'center', marginBottom: 40, color: '#FFFFFF' }}>
          Engineered For Seamless Group Travel
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
          <div style={{
            backgroundColor: '#1E293B',
            padding: 28,
            borderRadius: 12,
            border: '1px solid #334155'
          }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>🎯</div>
            <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8, color: '#F1F5F9' }}>
              0/1 Knapsack Budget Solver
            </h3>
            <p style={{ fontSize: 14, color: '#94A3B8', lineHeight: 1.6 }}>
              Intelligently allocates transport, hotel rooms, dining, and activities to maximize traveler satisfaction within your exact rupee limit.
            </p>
          </div>

          <div style={{
            backgroundColor: '#1E293B',
            padding: 28,
            borderRadius: 12,
            border: '1px solid #334155'
          }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>🗺️</div>
            <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8, color: '#F1F5F9' }}>
              2-Opt TSP Route Optimizer
            </h3>
            <p style={{ fontSize: 14, color: '#94A3B8', lineHeight: 1.6 }}>
              Minimizes daily transit time across stops and renders interactive SVG vector paths without third-party mapping dependencies.
            </p>
          </div>

          <div style={{
            backgroundColor: '#1E293B',
            padding: 28,
            borderRadius: 12,
            border: '1px solid #334155'
          }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>💰</div>
            <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8, color: '#F1F5F9' }}>
              Min-Cash-Flow Debt Settlement
            </h3>
            <p style={{ fontSize: 14, color: '#94A3B8', lineHeight: 1.6 }}>
              Simplifies multi-way group bills into the minimum required interpersonal transactions, so your party settles up without friction.
            </p>
          </div>

          <div style={{
            backgroundColor: '#1E293B',
            padding: 28,
            borderRadius: 12,
            border: '1px solid #334155'
          }}>
            <div style={{ fontSize: 32, marginBottom: 12 }}>🗳️</div>
            <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 8, color: '#F1F5F9' }}>
              Collaborative Decision Polls
            </h3>
            <p style={{ fontSize: 14, color: '#94A3B8', lineHeight: 1.6 }}>
              Let party members vote on hotels, dining, and activities with live tallies and synchronized chat updates.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Indian Destinations */}
      <section style={{ maxWidth: 1400, margin: '0 auto', padding: '0 24px 80px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
          <div>
            <h2 style={{ fontSize: 28, fontWeight: 700, margin: '0 0 8px', color: '#FFFFFF' }}>
              Curated Indian Destinations
            </h2>
            <p style={{ fontSize: 14, color: '#94A3B8', margin: 0 }}>
              Deep offline catalogs with verified hotels, restaurants, attractions, and transit graphs.
            </p>
          </div>
          <Button variant="outline" onClick={() => onExploreDestination('All')}>
            View All 20 Destinations →
          </Button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 24 }}>
          {featuredDestinations.map(d => (
            <div
              key={d.name}
              style={{
                backgroundColor: '#1E293B',
                borderRadius: 12,
                overflow: 'hidden',
                border: '1px solid #334155',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              <div style={{ position: 'relative', height: 180, overflow: 'hidden' }}>
                <img
                  src={d.image}
                  alt={d.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <span style={{
                  position: 'absolute',
                  top: 12,
                  right: 12,
                  backgroundColor: 'rgba(15, 23, 42, 0.85)',
                  backdropFilter: 'blur(4px)',
                  padding: '4px 10px',
                  borderRadius: 20,
                  fontSize: 11,
                  fontWeight: 600,
                  color: '#38BDF8'
                }}>
                  {d.avgCost}
                </span>
                <span style={{
                  position: 'absolute',
                  bottom: 12,
                  left: 12,
                  backgroundColor: '#0284C7',
                  padding: '2px 8px',
                  borderRadius: 4,
                  fontSize: 11,
                  fontWeight: 700,
                  color: '#FFFFFF'
                }}>
                  {d.category}
                </span>
              </div>

              <div style={{ padding: 20, display: 'flex', flexDirection: 'column', flex: 1 }}>
                <h3 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 4px', color: '#F8FAFC' }}>
                  {d.name}, <span style={{ fontSize: 14, color: '#94A3B8', fontWeight: 400 }}>{d.state}</span>
                </h3>
                <p style={{ fontSize: 13, color: '#CBD5E1', lineHeight: 1.5, margin: '0 0 16px', flex: 1 }}>
                  {d.tagline}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
                  {d.highlights.map(h => (
                    <span
                      key={h}
                      style={{
                        fontSize: 11,
                        backgroundColor: '#0F172A',
                        padding: '3px 8px',
                        borderRadius: 4,
                        color: '#94A3B8',
                        border: '1px solid #334155'
                      }}
                    >
                      {h}
                    </span>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: 10 }}>
                  <Button
                    variant="primary"
                    style={{ flex: 1 }}
                    onClick={() => onStartPlanning({ origin: 'Hyderabad', destination: d.name, days: 5, travelers: 4, budget: 50000 })}
                  >
                    Plan Trip
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => onExploreDestination(d.name)}
                  >
                    Explore
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
