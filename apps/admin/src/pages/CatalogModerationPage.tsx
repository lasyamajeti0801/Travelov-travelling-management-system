import React, { useState } from 'react';
import { Button, Badge } from '@travelov/ui';

interface ReviewQueueItem {
  id: string;
  travelerName: string;
  targetType: 'HOTEL' | 'RESTAURANT' | 'PLACE' | 'ACTIVITY';
  targetName: string;
  rating: number;
  comment: string;
  flagReason?: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  date: string;
}

interface DestinationStatus {
  id: string;
  name: string;
  state: string;
  isActive: boolean;
  currentSeason: 'PEAK' | 'NORMAL' | 'OFF_SEASON' | 'MONSOON_ALERT';
  costIndex: number;
  placesCount: number;
}

export const CatalogModerationPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'reviews' | 'destinations'>('reviews');
  const [feedback, setFeedback] = useState<string | null>(null);

  const [reviewQueue, setReviewQueue] = useState<ReviewQueueItem[]>([
    {
      id: 'rev-101',
      travelerName: 'Kunal Singhania',
      targetType: 'HOTEL',
      targetName: 'Taj Fort Aguada Resort & Spa',
      rating: 5,
      comment: 'Unbelievable sunset view from the cliffside infinity pool! Room service was immaculate.',
      status: 'PENDING',
      date: '2026-03-08'
    },
    {
      id: 'rev-102',
      travelerName: 'Sanjay Deshmukh',
      targetType: 'ACTIVITY',
      targetName: 'Solang Valley Paragliding',
      rating: 2,
      comment: 'Wait time was over 2 hours due to gusty mountain winds. Operator was rude.',
      flagReason: 'User reported service delay & pricing discrepancy',
      status: 'PENDING',
      date: '2026-03-07'
    },
    {
      id: 'rev-103',
      travelerName: 'Meera Nair',
      targetType: 'RESTAURANT',
      targetName: 'Fisherman’s Wharf, Calangute',
      rating: 5,
      comment: 'The King Prawn Balchao and Goan red rice was heavenly! Live acoustic music added the perfect charm.',
      status: 'APPROVED',
      date: '2026-03-06'
    }
  ]);

  const [destinations, setDestinations] = useState<DestinationStatus[]>([
    { id: 'dest-goa', name: 'Goa', state: 'Goa', isActive: true, currentSeason: 'PEAK', costIndex: 1.25, placesCount: 38 },
    { id: 'dest-manali', name: 'Manali', state: 'Himachal Pradesh', isActive: true, currentSeason: 'PEAK', costIndex: 1.15, placesCount: 26 },
    { id: 'dest-jaipur', name: 'Jaipur', state: 'Rajasthan', isActive: true, currentSeason: 'NORMAL', costIndex: 1.0, placesCount: 32 },
    { id: 'dest-kerala', name: 'Kerala (Munnar & Alleppey)', state: 'Kerala', isActive: true, currentSeason: 'NORMAL', costIndex: 1.1, placesCount: 35 },
    { id: 'dest-varanasi', name: 'Varanasi', state: 'Uttar Pradesh', isActive: true, currentSeason: 'NORMAL', costIndex: 0.85, placesCount: 24 },
    { id: 'dest-leh', name: 'Leh Ladakh', state: 'Ladakh', isActive: false, currentSeason: 'OFF_SEASON', costIndex: 1.4, placesCount: 28 }
  ]);

  const handleReviewAction = (id: string, action: 'APPROVE' | 'REJECT') => {
    setReviewQueue(prev => prev.map(r => {
      if (r.id === id) {
        const nextStatus = action === 'APPROVE' ? 'APPROVED' : 'REJECTED';
        setFeedback(`Review ${id} ${nextStatus.toLowerCase()} successfully.`);
        return { ...r, status: nextStatus };
      }
      return r;
    }));
    setTimeout(() => setFeedback(null), 3000);
  };

  const handleToggleDestination = (id: string) => {
    setDestinations(prev => prev.map(d => {
      if (d.id === id) {
        const next = !d.isActive;
        setFeedback(`Destination ${d.name} ${next ? 'enabled for offline routing' : 'disabled (seasonal closure)'}.`);
        return { ...d, isActive: next };
      }
      return d;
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

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 12 }}>
        <button
          onClick={() => setActiveTab('reviews')}
          style={{
            padding: '10px 20px',
            borderRadius: 8,
            backgroundColor: activeTab === 'reviews' ? '#0284C7' : '#1E293B',
            color: activeTab === 'reviews' ? '#FFF' : '#94A3B8',
            border: '1px solid #334155',
            fontWeight: 700,
            fontSize: 14,
            cursor: 'pointer'
          }}
        >
          🛡️ Traveler Reviews Moderation Queue
        </button>
        <button
          onClick={() => setActiveTab('destinations')}
          style={{
            padding: '10px 20px',
            borderRadius: 8,
            backgroundColor: activeTab === 'destinations' ? '#0284C7' : '#1E293B',
            color: activeTab === 'destinations' ? '#FFF' : '#94A3B8',
            border: '1px solid #334155',
            fontWeight: 700,
            fontSize: 14,
            cursor: 'pointer'
          }}
        >
          🗺️ Offline Destination Catalog Governance
        </button>
      </div>

      {activeTab === 'reviews' ? (
        /* Reviews Moderation Table */
        <div style={{
          backgroundColor: '#1E293B',
          borderRadius: 12,
          padding: 24,
          border: '1px solid #334155'
        }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, margin: '0 0 18px', color: '#FFFFFF' }}>
            Pending Traveler Reviews & Flagged Submissions
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {reviewQueue.map(rev => (
              <div
                key={rev.id}
                style={{
                  backgroundColor: '#0F172A',
                  borderRadius: 10,
                  padding: 20,
                  border: '1px solid #334155',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'start',
                  gap: 20
                }}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                    <span style={{ fontWeight: 700, color: '#F1F5F9' }}>{rev.travelerName}</span>
                    <Badge variant="primary">{rev.targetType}</Badge>
                    <span style={{ fontSize: 13, color: '#94A3B8' }}>reviewed <strong>{rev.targetName}</strong></span>
                    <span style={{ color: '#F59E0B', fontWeight: 700 }}>{'⭐'.repeat(rev.rating)}</span>
                  </div>

                  <p style={{ fontSize: 13, color: '#CBD5E1', margin: '0 0 8px', fontStyle: 'italic' }}>
                    "{rev.comment}"
                  </p>

                  {rev.flagReason && (
                    <div style={{ fontSize: 12, color: '#EF4444', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}>
                      ⚠️ {rev.flagReason}
                    </div>
                  )}

                  <div style={{ fontSize: 11, color: '#64748B', marginTop: 6 }}>
                    Submitted on {rev.date} • ID: {rev.id}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  {rev.status === 'PENDING' ? (
                    <>
                      <Button variant="primary" size="sm" onClick={() => handleReviewAction(rev.id, 'APPROVE')}>
                        Approve
                      </Button>
                      <Button variant="danger" size="sm" onClick={() => handleReviewAction(rev.id, 'REJECT')}>
                        Reject
                      </Button>
                    </>
                  ) : (
                    <Badge variant={rev.status === 'APPROVED' ? 'success' : 'danger'}>
                      {rev.status}
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Destination Catalog Management */
        <div style={{
          backgroundColor: '#1E293B',
          borderRadius: 12,
          padding: 24,
          border: '1px solid #334155'
        }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, margin: '0 0 18px', color: '#FFFFFF' }}>
            Offline Indian Destination Registry & Heuristic Multipliers
          </h3>

          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 13 }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #334155', color: '#94A3B8' }}>
                  <th style={{ padding: '12px 16px' }}>Destination</th>
                  <th style={{ padding: '12px 16px' }}>State</th>
                  <th style={{ padding: '12px 16px' }}>Current Season</th>
                  <th style={{ padding: '12px 16px' }}>Cost Multiplier</th>
                  <th style={{ padding: '12px 16px' }}>Offline Places</th>
                  <th style={{ padding: '12px 16px' }}>Status</th>
                  <th style={{ padding: '12px 16px', textAlign: 'right' }}>Toggle</th>
                </tr>
              </thead>
              <tbody>
                {destinations.map(d => (
                  <tr key={d.id} style={{ borderBottom: '1px solid #1E293B' }}>
                    <td style={{ padding: '14px 16px', fontWeight: 700, color: '#38BDF8' }}>{d.name}</td>
                    <td style={{ padding: '14px 16px', color: '#CBD5E1' }}>{d.state}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <Badge variant={d.currentSeason === 'PEAK' ? 'warning' : d.currentSeason === 'OFF_SEASON' ? 'neutral' : 'success'}>
                        {d.currentSeason}
                      </Badge>
                    </td>
                    <td style={{ padding: '14px 16px', fontWeight: 700, color: '#F1F5F9' }}>
                      {d.costIndex}x
                    </td>
                    <td style={{ padding: '14px 16px', color: '#94A3B8' }}>{d.placesCount} Points of Interest</td>
                    <td style={{ padding: '14px 16px' }}>
                      <Badge variant={d.isActive ? 'success' : 'neutral'}>
                        {d.isActive ? 'Active in GIS' : 'Disabled'}
                      </Badge>
                    </td>
                    <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                      <Button
                        variant={d.isActive ? 'danger' : 'primary'}
                        size="sm"
                        onClick={() => handleToggleDestination(d.id)}
                      >
                        {d.isActive ? 'Deactivate' : 'Activate'}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
