import React from 'react';
import { Button, Badge } from '@travelov/ui';

export interface PartnerDashboardPageProps {
  onNavigateTab: (tab: any) => void;
}

export const PartnerDashboardPage: React.FC<PartnerDashboardPageProps> = ({ onNavigateTab }) => {
  const metrics = [
    { label: 'Month Gross Earnings', value: '₹4,85,200', subtext: 'Disbursed bi-weekly via NEFT', icon: '💰' },
    { label: 'Active Guest Bookings', value: '28 Reservations', subtext: '+6 new since yesterday', icon: '🎫' },
    { label: 'Average Occupancy / Fleet Rate', value: '86.4%', subtext: 'Peak Goa season demand', icon: '📈' },
    { label: 'Traveler Review Rating', value: '4.88 / 5.0', subtext: 'Based on 340 ratings', icon: '⭐' }
  ];

  const todayArrivals = [
    {
      id: 'ARR-1',
      guestName: 'Rahul Sharma & Party (4 Guests)',
      service: 'Taj Fort Aguada — 2 Sea View Deluxe Rooms',
      checkInTime: 'Today, 11:00 AM',
      voucher: 'TRV-GOA-1092-A',
      status: 'EXPECTED'
    },
    {
      id: 'ARR-2',
      guestName: 'Kunal Malhotra',
      service: 'Innova Crysta AC Airport Pickup (Dabolim ➔ Candolim)',
      checkInTime: 'Today, 01:30 PM',
      voucher: 'TRV-GOA-1092-B',
      status: 'CONFIRMED'
    },
    {
      id: 'ARR-3',
      guestName: 'Sneha Kapadia (2 Guests)',
      service: 'Grande Island Scuba Diving & Dolphin Cruise',
      checkInTime: 'Tomorrow, 07:30 AM',
      voucher: 'TRV-GOA-2015-D',
      status: 'CONFIRMED'
    }
  ];

  return (
    <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 28 }}>
      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
        {metrics.map((m, idx) => (
          <div
            key={idx}
            style={{
              backgroundColor: '#1E293B',
              borderRadius: 12,
              padding: 20,
              border: '1px solid #334155'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <span style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600 }}>{m.label}</span>
              <span style={{ fontSize: 22 }}>{m.icon}</span>
            </div>
            <div style={{ fontSize: 24, fontWeight: 800, color: '#FFFFFF', marginBottom: 6 }}>
              {m.value}
            </div>
            <div style={{ fontSize: 12, color: '#10B981', fontWeight: 600 }}>
              {m.subtext}
            </div>
          </div>
        ))}
      </div>

      {/* 2-Column: Live Inventory Status & Quick Actions */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 24 }}>
        {/* Inventory Utilization */}
        <div style={{
          backgroundColor: '#1E293B',
          borderRadius: 12,
          padding: 24,
          border: '1px solid #334155'
        }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, margin: '0 0 16px', color: '#FFFFFF' }}>
            Live Inventory Utilization (Goa Hub)
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
                <span style={{ color: '#F1F5F9', fontWeight: 600 }}>Hotel Room Inventory (10 / 12 Rooms Booked)</span>
                <span style={{ color: '#38BDF8', fontWeight: 700 }}>83%</span>
              </div>
              <div style={{ width: '100%', height: 8, backgroundColor: '#0F172A', borderRadius: 4, overflow: 'hidden' }}>
                <div style={{ width: '83%', height: '100%', backgroundColor: '#0284C7', borderRadius: 4 }} />
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
                <span style={{ color: '#F1F5F9', fontWeight: 600 }}>Transit Fleet (15 / 18 Vehicles on Active Trips)</span>
                <span style={{ color: '#10B981', fontWeight: 700 }}>83%</span>
              </div>
              <div style={{ width: '100%', height: 8, backgroundColor: '#0F172A', borderRadius: 4, overflow: 'hidden' }}>
                <div style={{ width: '83%', height: '100%', backgroundColor: '#10B981', borderRadius: 4 }} />
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
                <span style={{ color: '#F1F5F9', fontWeight: 600 }}>Activity Slots (32 / 40 Tickets Reserved)</span>
                <span style={{ color: '#F59E0B', fontWeight: 700 }}>80%</span>
              </div>
              <div style={{ width: '100%', height: 8, backgroundColor: '#0F172A', borderRadius: 4, overflow: 'hidden' }}>
                <div style={{ width: '80%', height: '100%', backgroundColor: '#F59E0B', borderRadius: 4 }} />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Inventory Controls */}
        <div style={{
          backgroundColor: '#1E293B',
          borderRadius: 12,
          padding: 24,
          border: '1px solid #334155',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}>
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, margin: '0 0 8px', color: '#FFFFFF' }}>
              Quick Partner Management
            </h3>
            <p style={{ fontSize: 12, color: '#94A3B8', margin: '0 0 20px' }}>
              Update room availability, add driver contacts, or alter base rates.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <Button variant="primary" onClick={() => onNavigateTab('hotels')}>
                🏨 Manage Hotel Rooms & Rates
              </Button>
              <Button variant="outline" onClick={() => onNavigateTab('fleet')}>
                🚗 Manage Transit Fleet & Cabs
              </Button>
              <Button variant="outline" onClick={() => onNavigateTab('activities')}>
                🏄‍♂️ Manage Tour Packages
              </Button>
            </div>
          </div>

          <div style={{ fontSize: 11, color: '#64748B', marginTop: 16 }}>
            Deterministic offline pricing syncs instantly with AI itinerary optimizer.
          </div>
        </div>
      </div>

      {/* Today's Expected Arrivals */}
      <div style={{
        backgroundColor: '#1E293B',
        borderRadius: 12,
        padding: 24,
        border: '1px solid #334155'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, margin: 0, color: '#FFFFFF' }}>
            Expected Guest Arrivals & Service Fulfillments
          </h3>
          <span style={{ fontSize: 12, color: '#94A3B8' }}>Verified Offline Vouchers</span>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #334155', color: '#94A3B8' }}>
                <th style={{ padding: '12px 16px' }}>Guest Details</th>
                <th style={{ padding: '12px 16px' }}>Booked Service</th>
                <th style={{ padding: '12px 16px' }}>Schedule</th>
                <th style={{ padding: '12px 16px' }}>Voucher ID</th>
                <th style={{ padding: '12px 16px' }}>Status</th>
                <th style={{ padding: '12px 16px', textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {todayArrivals.map(arr => (
                <tr key={arr.id} style={{ borderBottom: '1px solid #1E293B' }}>
                  <td style={{ padding: '14px 16px', fontWeight: 600, color: '#F1F5F9' }}>{arr.guestName}</td>
                  <td style={{ padding: '14px 16px', color: '#CBD5E1' }}>{arr.service}</td>
                  <td style={{ padding: '14px 16px', color: '#38BDF8', fontWeight: 600 }}>{arr.checkInTime}</td>
                  <td style={{ padding: '14px 16px', fontFamily: 'monospace', color: '#10B981' }}>{arr.voucher}</td>
                  <td style={{ padding: '14px 16px' }}>
                    <Badge variant="primary">{arr.status}</Badge>
                  </td>
                  <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                    <Button variant="primary" size="sm">
                      Check-In Guest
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
