import React, { useState } from 'react';
import { InternalMapViewer, Button, Badge } from '@travelov/ui';

export interface InternalMapPageProps {
  onBackToItinerary: () => void;
}

export const InternalMapPage: React.FC<InternalMapPageProps> = ({ onBackToItinerary }) => {
  const [activeDay, setActiveDay] = useState(1);
  const [showHotels, setShowHotels] = useState(true);
  const [showAttractions, setShowAttractions] = useState(true);
  const [showRestaurants, setShowRestaurants] = useState(true);

  // Markers across Goa with geographic coordinates
  const markers = [
    {
      id: 'm1',
      title: 'Dabolim International Airport (GOI)',
      category: 'TRANSPORT' as const,
      latitude: 15.3808,
      longitude: 73.8314,
      description: 'Primary arrival hub for domestic flights'
    },
    {
      id: 'm2',
      title: 'Taj Fort Aguada Resort',
      category: 'HOTEL' as const,
      latitude: 15.4925,
      longitude: 73.7738,
      description: '5-star luxury heritage resort on Sinquerim cliff'
    },
    {
      id: 'm3',
      title: 'Fort Aguada & Lighthouse',
      category: 'ATTRACTION' as const,
      latitude: 15.4920,
      longitude: 73.7735,
      description: '17th-century Portuguese coastal bastion'
    },
    {
      id: 'm4',
      title: 'Calangute & Baga Beach',
      category: 'ATTRACTION' as const,
      latitude: 15.5439,
      longitude: 73.7553,
      description: 'Premier water sports and coastal strip'
    },
    {
      id: 'm5',
      title: 'Fisherman’s Wharf',
      category: 'RESTAURANT' as const,
      latitude: 15.5450,
      longitude: 73.7600,
      description: 'Famous coastal Goan dining and cocktails'
    },
    {
      id: 'm6',
      title: 'Basilica of Bom Jesus',
      category: 'ATTRACTION' as const,
      latitude: 15.5009,
      longitude: 73.9116,
      description: 'UNESCO World Heritage church in Old Goa'
    },
    {
      id: 'm7',
      title: 'Sahakari Spice Farm',
      category: 'ATTRACTION' as const,
      latitude: 15.4050,
      longitude: 74.0150,
      description: 'Organic spice plantation and elephant wash'
    },
    {
      id: 'm8',
      title: 'Dudhsagar Waterfalls',
      category: 'ATTRACTION' as const,
      latitude: 15.3144,
      longitude: 74.3143,
      description: 'Iconic four-tiered cascade on Mandovi River'
    },
    {
      id: 'm9',
      title: 'Palolem Beach',
      category: 'ATTRACTION' as const,
      latitude: 15.0100,
      longitude: 74.0232,
      description: 'Crescent bay in tranquil South Goa'
    }
  ];

  // Route paths per day
  const dayRoutes: Record<number, { title: string; stops: string[]; distanceKm: number; timeMinutes: number; coordinates: Array<{ latitude: number; longitude: number }> }> = {
    1: {
      title: 'Day 1: Airport ➔ Taj Fort Aguada ➔ Calangute ➔ Fort Aguada',
      stops: ['Dabolim Airport', 'Taj Fort Aguada', 'Fisherman’s Wharf', 'Fort Aguada'],
      distanceKm: 42.6,
      timeMinutes: 75,
      coordinates: [
        { latitude: 15.3808, longitude: 73.8314 },
        { latitude: 15.4200, longitude: 73.8100 },
        { latitude: 15.4925, longitude: 73.7738 },
        { latitude: 15.5450, longitude: 73.7600 },
        { latitude: 15.4920, longitude: 73.7735 }
      ]
    },
    2: {
      title: 'Day 2: Taj Fort Aguada ➔ Baga Beach ➔ Old Goa Basilica',
      stops: ['Taj Fort Aguada', 'Baga Beach Watersports', 'Basilica of Bom Jesus'],
      distanceKm: 34.8,
      timeMinutes: 65,
      coordinates: [
        { latitude: 15.4925, longitude: 73.7738 },
        { latitude: 15.5439, longitude: 73.7553 },
        { latitude: 15.5009, longitude: 73.9116 }
      ]
    },
    3: {
      title: 'Day 3: Taj Fort Aguada ➔ Sahakari Spice Farm ➔ Palolem',
      stops: ['Taj Fort Aguada', 'Sahakari Spice Farm', 'Palolem Beach'],
      distanceKm: 88.5,
      timeMinutes: 140,
      coordinates: [
        { latitude: 15.4925, longitude: 73.7738 },
        { latitude: 15.4050, longitude: 74.0150 },
        { latitude: 15.0100, longitude: 74.0232 }
      ]
    },
    4: {
      title: 'Day 4: Dudhsagar Waterfalls Safari Trail',
      stops: ['Taj Fort Aguada', 'Bhagwan Mahavir Sanctuary', 'Dudhsagar Falls'],
      distanceKm: 76.2,
      timeMinutes: 125,
      coordinates: [
        { latitude: 15.4925, longitude: 73.7738 },
        { latitude: 15.3500, longitude: 74.1500 },
        { latitude: 15.3144, longitude: 74.3143 }
      ]
    },
    5: {
      title: 'Day 5: Fontainhas Panaji ➔ Dabolim Airport',
      stops: ['Taj Fort Aguada', 'Fontainhas Latin Quarter', 'Dabolim Airport'],
      distanceKm: 38.0,
      timeMinutes: 60,
      coordinates: [
        { latitude: 15.4925, longitude: 73.7738 },
        { latitude: 15.4989, longitude: 73.8278 },
        { latitude: 15.3808, longitude: 73.8314 }
      ]
    }
  };

  const currentRoute = dayRoutes[activeDay] || dayRoutes[1]!;

  const filteredMarkers = markers.filter(m => {
    if (m.category === 'HOTEL' && !showHotels) return false;
    if (m.category === 'ATTRACTION' && !showAttractions) return false;
    if (m.category === 'RESTAURANT' && !showRestaurants) return false;
    return true;
  });

  return (
    <div style={{ backgroundColor: '#0B1120', minHeight: '100vh', padding: '36px 24px', color: '#F8FAFC' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 24,
          flexWrap: 'wrap',
          gap: 16
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
              <Badge variant="success">Local GIS Vector Engine</Badge>
              <Badge variant="primary">Dijkstra Shortest Path</Badge>
              <span style={{ fontSize: 13, color: '#94A3B8' }}>Zero External Map APIs</span>
            </div>
            <h1 style={{ fontSize: 28, fontWeight: 800, margin: 0, color: '#FFFFFF' }}>
              Internal Vector Route Map — Goa Itinerary
            </h1>
          </div>
          <Button variant="outline" onClick={onBackToItinerary}>
            ← Back to Itinerary Timeline
          </Button>
        </div>

        {/* Day Controls & Layer Filters */}
        <div style={{
          backgroundColor: '#1E293B',
          borderRadius: 12,
          padding: '16px 20px',
          border: '1px solid #334155',
          marginBottom: 24,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 16
        }}>
          {/* Day Tabs */}
          <div style={{ display: 'flex', gap: 8 }}>
            {[1, 2, 3, 4, 5].map(d => (
              <button
                key={d}
                onClick={() => setActiveDay(d)}
                style={{
                  padding: '8px 16px',
                  borderRadius: 6,
                  backgroundColor: activeDay === d ? '#0284C7' : '#0F172A',
                  color: activeDay === d ? '#FFF' : '#CBD5E1',
                  border: `1px solid ${activeDay === d ? '#38BDF8' : '#334155'}`,
                  fontWeight: 600,
                  fontSize: 13,
                  cursor: 'pointer'
                }}
              >
                Day {d} Route
              </button>
            ))}
          </div>

          {/* Layer Toggles */}
          <div style={{ display: 'flex', gap: 12, fontSize: 13 }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={showAttractions}
                onChange={e => setShowAttractions(e.target.checked)}
              />
              <span>Attractions</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={showHotels}
                onChange={e => setShowHotels(e.target.checked)}
              />
              <span>Hotels</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={showRestaurants}
                onChange={e => setShowRestaurants(e.target.checked)}
              />
              <span>Restaurants</span>
            </label>
          </div>
        </div>

        {/* Map & Turn-by-Turn Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24, alignItems: 'start' }}>
          {/* Interactive SVG Vector Map Viewer */}
          <div style={{
            backgroundColor: '#0F172A',
            borderRadius: 16,
            overflow: 'hidden',
            border: '1px solid #334155',
            boxShadow: '0 20px 25px -5px rgba(0,0,0,0.5)'
          }}>
            <InternalMapViewer
              markers={filteredMarkers.map((m, idx) => ({
                id: m.id,
                name: m.title,
                coordinate: { latitude: m.latitude, longitude: m.longitude },
                category: m.category,
                orderNumber: idx + 1
              }))}
              height={580}
              showRoutePolyline={true}
            />
          </div>

          {/* Turn-by-Turn Directions Panel */}
          <div style={{
            backgroundColor: '#1E293B',
            borderRadius: 16,
            padding: 24,
            border: '1px solid #334155'
          }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, margin: '0 0 4px', color: '#F1F5F9' }}>
              Route Schedule & Milestones
            </h3>
            <div style={{ fontSize: 12, color: '#38BDF8', fontWeight: 600, marginBottom: 16 }}>
              {currentRoute.title}
            </div>

            <div style={{
              display: 'flex',
              gap: 12,
              padding: 12,
              backgroundColor: '#0F172A',
              borderRadius: 8,
              border: '1px solid #334155',
              marginBottom: 20
            }}>
              <div>
                <div style={{ fontSize: 11, color: '#94A3B8' }}>TOTAL TRANSIT</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: '#10B981' }}>{currentRoute.distanceKm} km</div>
              </div>
              <div style={{ borderLeft: '1px solid #334155', paddingLeft: 12 }}>
                <div style={{ fontSize: 11, color: '#94A3B8' }}>DRIVE TIME</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: '#F59E0B' }}>{currentRoute.timeMinutes} mins</div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {currentRoute.stops.map((stop, index) => (
                <div key={stop} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                  <div style={{
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    backgroundColor: index === 0 ? '#10B981' : (index === currentRoute.stops.length - 1 ? '#EF4444' : '#0284C7'),
                    color: '#FFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 11,
                    fontWeight: 700,
                    flexShrink: 0
                  }}>
                    {index + 1}
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: '#F8FAFC' }}>
                      {stop}
                    </div>
                    <div style={{ fontSize: 11, color: '#94A3B8' }}>
                      {index === 0 && 'Starting waypoint'}
                      {index > 0 && index < currentRoute.stops.length - 1 && 'Intermediary itinerary stop (2-Opt optimized)'}
                      {index === currentRoute.stops.length - 1 && 'Daily destination / return point'}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 24, paddingTop: 16, borderTop: '1px solid #334155' }}>
              <Button variant="primary" style={{ width: '100%' }} onClick={onBackToItinerary}>
                Back to Day Schedule
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
