import React, { useState } from 'react';
import { Button, Badge } from '@travelov/ui';

interface AdminBookingRecord {
  id: string;
  tripName: string;
  travelerName: string;
  travelerEmail: string;
  totalAmount: number;
  paymentMethod: string;
  status: 'CONFIRMED' | 'COMPLETED' | 'CANCELLED' | 'REFUNDED';
  hotelName: string;
  transportMode: string;
  activityCount: number;
  bookingDate: string;
}

export const BookingGovernancePage: React.FC = () => {
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [selectedBooking, setSelectedBooking] = useState<AdminBookingRecord | null>(null);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  const [bookings, setBookings] = useState<AdminBookingRecord[]>([
    {
      id: 'BKG-HYD-GOA-1092',
      tripName: 'Goa 5-Day Tropical Escape',
      travelerName: 'Rahul Sharma',
      travelerEmail: 'rahul.sharma@example.com',
      totalAmount: 48900,
      paymentMethod: 'Travelov Wallet',
      status: 'CONFIRMED',
      hotelName: 'Taj Fort Aguada Resort & Spa',
      transportMode: 'IndiGo Flight (HYD ➔ GOI)',
      activityCount: 4,
      bookingDate: '2026-03-08'
    },
    {
      id: 'BKG-BLR-MNL-2041',
      tripName: 'Manali 6-Day Snow Odyssey',
      travelerName: 'Priya Iyer',
      travelerEmail: 'priya.iyer@example.com',
      totalAmount: 62400,
      paymentMethod: 'Simulated UPI',
      status: 'CONFIRMED',
      hotelName: 'The Himalayan Resort & Spa',
      transportMode: 'Volvo AC Semi-Sleeper Bus',
      activityCount: 5,
      bookingDate: '2026-03-07'
    },
    {
      id: 'BKG-DEL-JPR-3088',
      tripName: 'Jaipur 3-Day Royal Heritage',
      travelerName: 'Amit Verma',
      travelerEmail: 'amit.v@example.com',
      totalAmount: 28500,
      paymentMethod: 'Simulated NetBanking',
      status: 'COMPLETED',
      hotelName: 'ITC Rajputana Luxury Collection',
      transportMode: 'Vande Bharat Express (DEL ➔ JP)',
      activityCount: 3,
      bookingDate: '2026-03-01'
    },
    {
      id: 'BKG-BOM-KER-4120',
      tripName: 'Kerala Backwaters & Tea Gardens',
      travelerName: 'Ananya Roy',
      travelerEmail: 'ananya.r@example.com',
      totalAmount: 54000,
      paymentMethod: 'Simulated Card',
      status: 'CANCELLED',
      hotelName: 'Fragrant Nature Munnar',
      transportMode: 'Private AC Innova Cab',
      activityCount: 4,
      bookingDate: '2026-02-28'
    }
  ]);

  const handleProcessRefund = (bookingId: string) => {
    setBookings(prev => prev.map(b => {
      if (b.id === bookingId) {
        const refundAmount = Math.round(b.totalAmount * 0.9); // 90% refund policy
        setActionFeedback(`Refund of ₹${refundAmount.toLocaleString('en-IN')} (90%) processed for ${b.id}`);
        return { ...b, status: 'REFUNDED' };
      }
      return b;
    }));
    setSelectedBooking(null);
    setTimeout(() => setActionFeedback(null), 3500);
  };

  const handleCancelBooking = (bookingId: string) => {
    setBookings(prev => prev.map(b => {
      if (b.id === bookingId) {
        setActionFeedback(`Booking ${b.id} cancelled with standard cancellation fee applied`);
        return { ...b, status: 'CANCELLED' };
      }
      return b;
    }));
    setSelectedBooking(null);
    setTimeout(() => setActionFeedback(null), 3500);
  };

  const filteredBookings = bookings.filter(b => {
    if (statusFilter !== 'ALL' && b.status !== statusFilter) return false;
    return true;
  });

  return (
    <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Toast Feedback */}
      {actionFeedback && (
        <div style={{
          backgroundColor: '#0284C7',
          color: '#FFFFFF',
          padding: '12px 20px',
          borderRadius: 8,
          fontSize: 14,
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <span>✓ {actionFeedback}</span>
          <button onClick={() => setActionFeedback(null)} style={{ background: 'none', border: 'none', color: '#FFF', cursor: 'pointer' }}>✕</button>
        </div>
      )}

      {/* Tabs Bar */}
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
          {['ALL', 'CONFIRMED', 'COMPLETED', 'CANCELLED', 'REFUNDED'].map(st => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              style={{
                padding: '8px 16px',
                borderRadius: 8,
                backgroundColor: statusFilter === st ? '#0284C7' : '#0F172A',
                color: statusFilter === st ? '#FFFFFF' : '#94A3B8',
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
          Total Volume: <strong style={{ color: '#F1F5F9' }}>₹1,93,800</strong>
        </div>
      </div>

      {/* Bookings Table */}
      <div style={{
        backgroundColor: '#1E293B',
        borderRadius: 12,
        padding: 24,
        border: '1px solid #334155'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, margin: 0, color: '#FFFFFF' }}>
            Platform Bookings Ledger ({filteredBookings.length})
          </h3>
          <span style={{ fontSize: 12, color: '#94A3B8' }}>Deterministic State Machine</span>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #334155', color: '#94A3B8' }}>
                <th style={{ padding: '12px 16px' }}>Booking ID</th>
                <th style={{ padding: '12px 16px' }}>Trip / Route</th>
                <th style={{ padding: '12px 16px' }}>Traveler</th>
                <th style={{ padding: '12px 16px' }}>Amount</th>
                <th style={{ padding: '12px 16px' }}>Payment Mode</th>
                <th style={{ padding: '12px 16px' }}>Status</th>
                <th style={{ padding: '12px 16px', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBookings.map(bkg => (
                <tr key={bkg.id} style={{ borderBottom: '1px solid #1E293B' }}>
                  <td style={{ padding: '14px 16px', fontWeight: 700, color: '#38BDF8' }}>{bkg.id}</td>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ fontWeight: 600, color: '#F1F5F9' }}>{bkg.tripName}</div>
                    <div style={{ fontSize: 11, color: '#94A3B8' }}>{bkg.hotelName}</div>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ color: '#F1F5F9' }}>{bkg.travelerName}</div>
                    <div style={{ fontSize: 11, color: '#64748B' }}>{bkg.travelerEmail}</div>
                  </td>
                  <td style={{ padding: '14px 16px', fontWeight: 700, color: '#10B981' }}>
                    ₹{bkg.totalAmount.toLocaleString('en-IN')}
                  </td>
                  <td style={{ padding: '14px 16px', color: '#CBD5E1' }}>{bkg.paymentMethod}</td>
                  <td style={{ padding: '14px 16px' }}>
                    <Badge variant={bkg.status === 'CONFIRMED' ? 'primary' : bkg.status === 'COMPLETED' ? 'success' : bkg.status === 'REFUNDED' ? 'warning' : 'danger'}>
                      {bkg.status}
                    </Badge>
                  </td>
                  <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                    <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setSelectedBooking(bkg)}
                      >
                        Details
                      </Button>
                      {bkg.status === 'CONFIRMED' && (
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => handleCancelBooking(bkg.id)}
                        >
                          Cancel
                        </Button>
                      )}
                      {bkg.status === 'CANCELLED' && (
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => handleProcessRefund(bkg.id)}
                        >
                          Refund
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Booking Details Drawer / Modal */}
      {selectedBooking && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(0,0,0,0.7)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 50
        }}>
          <div style={{
            backgroundColor: '#1E293B',
            borderRadius: 16,
            padding: 32,
            maxWidth: 550,
            width: '90%',
            border: '1px solid #334155'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
              <h3 style={{ fontSize: 18, fontWeight: 800, margin: 0, color: '#FFFFFF' }}>
                Booking Details: {selectedBooking.id}
              </h3>
              <button
                onClick={() => setSelectedBooking(null)}
                style={{ background: 'none', border: 'none', color: '#94A3B8', fontSize: 18, cursor: 'pointer' }}
              >
                ✕
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 13, marginBottom: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #334155', paddingBottom: 8 }}>
                <span style={{ color: '#94A3B8' }}>Trip:</span>
                <span style={{ fontWeight: 600, color: '#F1F5F9' }}>{selectedBooking.tripName}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #334155', paddingBottom: 8 }}>
                <span style={{ color: '#94A3B8' }}>Traveler:</span>
                <span style={{ color: '#F1F5F9' }}>{selectedBooking.travelerName} ({selectedBooking.travelerEmail})</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #334155', paddingBottom: 8 }}>
                <span style={{ color: '#94A3B8' }}>Hotel:</span>
                <span style={{ color: '#F1F5F9' }}>{selectedBooking.hotelName}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #334155', paddingBottom: 8 }}>
                <span style={{ color: '#94A3B8' }}>Transport:</span>
                <span style={{ color: '#F1F5F9' }}>{selectedBooking.transportMode}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #334155', paddingBottom: 8 }}>
                <span style={{ color: '#94A3B8' }}>Total Paid:</span>
                <span style={{ fontWeight: 700, color: '#10B981', fontSize: 16 }}>₹{selectedBooking.totalAmount.toLocaleString('en-IN')}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: '#94A3B8' }}>Status:</span>
                <Badge variant="primary">{selectedBooking.status}</Badge>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
              <Button variant="outline" onClick={() => setSelectedBooking(null)}>
                Close
              </Button>
              {selectedBooking.status === 'CONFIRMED' && (
                <Button variant="danger" onClick={() => handleCancelBooking(selectedBooking.id)}>
                  Cancel Booking
                </Button>
              )}
              {selectedBooking.status === 'CANCELLED' && (
                <Button variant="primary" onClick={() => handleProcessRefund(selectedBooking.id)}>
                  Process 90% Refund
                </Button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
