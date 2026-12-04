import React, { useState } from 'react';
import { Button, Badge } from '@travelov/ui';

interface PartnerReservation {
  id: string;
  voucherCode: string;
  leadGuest: string;
  guestPhone: string;
  serviceName: string;
  serviceCategory: 'HOTEL' | 'FLEET' | 'ACTIVITY';
  scheduledDate: string;
  paxCount: number;
  partnerReceivable: number;
  status: 'CONFIRMED' | 'CHECKED_IN' | 'COMPLETED';
}

export const PartnerBookingsPage: React.FC = () => {
  const [filter, setFilter] = useState<string>('ALL');
  const [feedback, setFeedback] = useState<string | null>(null);

  const [reservations, setReservations] = useState<PartnerReservation[]>([
    {
      id: 'res-1',
      voucherCode: 'TRV-GOA-1092-A',
      leadGuest: 'Rahul Sharma',
      guestPhone: '+91 98765 43210',
      serviceName: 'Taj Fort Aguada — 2 Sea View Deluxe Rooms (4 Nights)',
      serviceCategory: 'HOTEL',
      scheduledDate: '2026-03-08 to 2026-03-12',
      paxCount: 4,
      partnerReceivable: 31350,
      status: 'CONFIRMED'
    },
    {
      id: 'res-2',
      voucherCode: 'TRV-GOA-1092-B',
      leadGuest: 'Rahul Sharma',
      guestPhone: '+91 98765 43210',
      serviceName: 'Toyota Innova Crysta Airport Pickup & North Goa Sightseeing',
      serviceCategory: 'FLEET',
      scheduledDate: '2026-03-08 (11:00 AM)',
      paxCount: 4,
      partnerReceivable: 4200,
      status: 'CHECKED_IN'
    },
    {
      id: 'res-3',
      voucherCode: 'TRV-GOA-2015-D',
      leadGuest: 'Sneha Kapadia',
      guestPhone: '+91 99887 76655',
      serviceName: 'Scuba Diving & Dolphin Cruise at Grande Island',
      serviceCategory: 'ACTIVITY',
      scheduledDate: '2026-03-09 (07:30 AM)',
      paxCount: 2,
      partnerReceivable: 5320,
      status: 'CONFIRMED'
    },
    {
      id: 'res-4',
      voucherCode: 'TRV-GOA-0994-C',
      leadGuest: 'Arjun Mehta',
      guestPhone: '+91 91234 56789',
      serviceName: 'Mandovi River Sunset Luxury Catamaran Cruise',
      serviceCategory: 'ACTIVITY',
      scheduledDate: '2026-03-06 (05:00 PM)',
      paxCount: 3,
      partnerReceivable: 4275,
      status: 'COMPLETED'
    }
  ]);

  const handleStatusChange = (id: string, nextStatus: PartnerReservation['status']) => {
    setReservations(prev => prev.map(r => {
      if (r.id === id) {
        setFeedback(`Voucher ${r.voucherCode} (${r.leadGuest}) marked as ${nextStatus}`);
        return { ...r, status: nextStatus };
      }
      return r;
    }));
    setTimeout(() => setFeedback(null), 3000);
  };

  const filtered = reservations.filter(r => {
    if (filter !== 'ALL' && r.status !== filter) return false;
    return true;
  });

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

      {/* Filter Bar */}
      <div style={{
        backgroundColor: '#1E293B',
        borderRadius: 12,
        padding: 20,
        border: '1px solid #334155',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 16
      }}>
        <div style={{ display: 'flex', gap: 8 }}>
          {['ALL', 'CONFIRMED', 'CHECKED_IN', 'COMPLETED'].map(st => (
            <button
              key={st}
              onClick={() => setFilter(st)}
              style={{
                padding: '8px 16px',
                borderRadius: 8,
                backgroundColor: filter === st ? '#10B981' : '#0F172A',
                color: filter === st ? '#FFFFFF' : '#94A3B8',
                border: '1px solid #334155',
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              {st}
            </button>
          ))}
        </div>

        <div style={{ fontSize: 13, color: '#94A3B8' }}>
          Total Partner Receivables: <strong style={{ color: '#10B981' }}>₹45,145</strong>
        </div>
      </div>

      {/* Bookings Table */}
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
                <th style={{ padding: '12px 16px' }}>Voucher Code</th>
                <th style={{ padding: '12px 16px' }}>Lead Guest</th>
                <th style={{ padding: '12px 16px' }}>Service Booked</th>
                <th style={{ padding: '12px 16px' }}>Scheduled Date / Time</th>
                <th style={{ padding: '12px 16px' }}>Net Receivable (95%)</th>
                <th style={{ padding: '12px 16px' }}>Status</th>
                <th style={{ padding: '12px 16px', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(res => (
                <tr key={res.id} style={{ borderBottom: '1px solid #1E293B' }}>
                  <td style={{ padding: '14px 16px', fontFamily: 'monospace', fontWeight: 700, color: '#38BDF8' }}>
                    {res.voucherCode}
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ fontWeight: 600, color: '#F1F5F9' }}>{res.leadGuest} ({res.paxCount} Pax)</div>
                    <div style={{ fontSize: 11, color: '#94A3B8' }}>{res.guestPhone}</div>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ color: '#CBD5E1' }}>{res.serviceName}</div>
                    <Badge variant="neutral">{res.serviceCategory}</Badge>
                  </td>
                  <td style={{ padding: '14px 16px', color: '#F1F5F9' }}>{res.scheduledDate}</td>
                  <td style={{ padding: '14px 16px', fontWeight: 700, color: '#10B981', fontSize: 14 }}>
                    ₹{res.partnerReceivable.toLocaleString('en-IN')}
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <Badge variant={res.status === 'CONFIRMED' ? 'primary' : res.status === 'CHECKED_IN' ? 'warning' : 'success'}>
                      {res.status}
                    </Badge>
                  </td>
                  <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                    {res.status === 'CONFIRMED' && (
                      <Button variant="primary" size="sm" onClick={() => handleStatusChange(res.id, 'CHECKED_IN')}>
                        Check-In Guest
                      </Button>
                    )}
                    {res.status === 'CHECKED_IN' && (
                      <Button variant="primary" size="sm" onClick={() => handleStatusChange(res.id, 'COMPLETED')}>
                        Fulfill & Complete
                      </Button>
                    )}
                    {res.status === 'COMPLETED' && (
                      <span style={{ fontSize: 12, color: '#10B981', fontWeight: 600 }}>✓ Settled</span>
                    )}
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
