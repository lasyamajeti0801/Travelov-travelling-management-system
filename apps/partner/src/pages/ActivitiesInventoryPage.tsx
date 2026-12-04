import React, { useState } from 'react';
import { Button, Badge } from '@travelov/ui';

interface ActivityPackage {
  id: string;
  title: string;
  location: string;
  durationHours: number;
  pricePerPerson: number;
  maxGroupSize: number;
  includesGuide: boolean;
  equipmentProvided: boolean;
  status: 'ACTIVE' | 'PAUSED';
}

export const ActivitiesInventoryPage: React.FC = () => {
  const [activities, setActivities] = useState<ActivityPackage[]>([
    {
      id: 'act-1',
      title: 'Scuba Diving & Dolphin Cruise at Grande Island',
      location: 'Grande Island, South Goa',
      durationHours: 6,
      pricePerPerson: 2800,
      maxGroupSize: 15,
      includesGuide: true,
      equipmentProvided: true,
      status: 'ACTIVE'
    },
    {
      id: 'act-2',
      title: 'Dudhsagar Waterfalls & Spice Plantation Safari',
      location: 'Mollem National Park & Keri',
      durationHours: 8,
      pricePerPerson: 2200,
      maxGroupSize: 20,
      includesGuide: true,
      equipmentProvided: true,
      status: 'ACTIVE'
    },
    {
      id: 'act-3',
      title: 'Mandovi River Sunset Luxury Catamaran Cruise',
      location: 'Panaji Jetty, Goa',
      durationHours: 2,
      pricePerPerson: 1500,
      maxGroupSize: 30,
      includesGuide: false,
      equipmentProvided: false,
      status: 'ACTIVE'
    },
    {
      id: 'act-4',
      title: 'Old Goa Heritage Walk & Basilica Tour',
      location: 'Old Goa UNESCO Quarter',
      durationHours: 3,
      pricePerPerson: 850,
      maxGroupSize: 12,
      includesGuide: true,
      equipmentProvided: false,
      status: 'ACTIVE'
    }
  ]);

  const [feedback, setFeedback] = useState<string | null>(null);

  const handleToggle = (id: string) => {
    setActivities(prev => prev.map(a => {
      if (a.id === id) {
        const next: ActivityPackage['status'] = a.status === 'ACTIVE' ? 'PAUSED' : 'ACTIVE';
        setFeedback(`Experience "${a.title}" is now ${next.toLowerCase()}`);
        return { ...a, status: next };
      }
      return a;
    }));
    setTimeout(() => setFeedback(null), 3000);
  };

  return (
    <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Toast Alert */}
      {feedback && (
        <div style={{
          backgroundColor: '#10B981',
          color: '#FFFFFF',
          padding: '12px 20px',
          borderRadius: 8,
          fontSize: 14,
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <span>✓ {feedback}</span>
          <button onClick={() => setFeedback(null)} style={{ background: 'none', border: 'none', color: '#FFF', cursor: 'pointer' }}>✕</button>
        </div>
      )}

      {/* Control Bar */}
      <div style={{
        backgroundColor: '#1E293B',
        borderRadius: 12,
        padding: 20,
        border: '1px solid #334155',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <h2 style={{ fontSize: 18, fontWeight: 800, margin: 0, color: '#FFFFFF' }}>
            Curated Experiences & Adventure Packages
          </h2>
          <p style={{ fontSize: 12, color: '#94A3B8', margin: '2px 0 0' }}>
            Directly scheduled by Travelov 2-Opt TSP itinerary sequencing engine.
          </p>
        </div>
        <Badge variant="success">{activities.length} Active Listings</Badge>
      </div>

      {/* Activities Table */}
      <div style={{
        backgroundColor: '#1E293B',
        borderRadius: 12,
        padding: 24,
        border: '1px solid #334155'
      }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #334155', color: '#94A3B8' }}>
                <th style={{ padding: '12px 16px' }}>Tour / Experience</th>
                <th style={{ padding: '12px 16px' }}>Location</th>
                <th style={{ padding: '12px 16px' }}>Duration</th>
                <th style={{ padding: '12px 16px' }}>Rate (₹ / Person)</th>
                <th style={{ padding: '12px 16px' }}>Max Batch</th>
                <th style={{ padding: '12px 16px' }}>Status</th>
                <th style={{ padding: '12px 16px', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {activities.map(act => (
                <tr key={act.id} style={{ borderBottom: '1px solid #1E293B' }}>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ fontWeight: 700, color: '#F1F5F9' }}>{act.title}</div>
                    <div style={{ fontSize: 11, color: '#94A3B8' }}>
                      {act.includesGuide ? '✓ Certified Guide Included' : 'Self-guided'} • {act.equipmentProvided ? 'Equipment Provided' : 'Standard'}
                    </div>
                  </td>
                  <td style={{ padding: '14px 16px', color: '#38BDF8' }}>{act.location}</td>
                  <td style={{ padding: '14px 16px', color: '#CBD5E1' }}>{act.durationHours} Hours</td>
                  <td style={{ padding: '14px 16px', fontWeight: 700, color: '#10B981', fontSize: 15 }}>
                    ₹{act.pricePerPerson.toLocaleString('en-IN')}
                  </td>
                  <td style={{ padding: '14px 16px', color: '#94A3B8' }}>Up to {act.maxGroupSize} Guests</td>
                  <td style={{ padding: '14px 16px' }}>
                    <Badge variant={act.status === 'ACTIVE' ? 'success' : 'neutral'}>
                      {act.status}
                    </Badge>
                  </td>
                  <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                    <Button
                      variant={act.status === 'ACTIVE' ? 'danger' : 'primary'}
                      size="sm"
                      onClick={() => handleToggle(act.id)}
                    >
                      {act.status === 'ACTIVE' ? 'Pause Bookings' : 'Activate'}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
