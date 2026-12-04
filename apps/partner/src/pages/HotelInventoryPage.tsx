import React, { useState } from 'react';
import { Button, Badge } from '@travelov/ui';

interface RoomTier {
  id: string;
  hotelName: string;
  roomType: string;
  maxGuests: number;
  basePrice: number;
  totalRooms: number;
  availableRooms: number;
  amenities: string[];
  isAvailable: boolean;
}

export const HotelInventoryPage: React.FC = () => {
  const [rooms, setRooms] = useState<RoomTier[]>([
    {
      id: 'rm-1',
      hotelName: 'Taj Fort Aguada Resort & Spa',
      roomType: 'Deluxe Sea View Room with Private Balcony',
      maxGuests: 3,
      basePrice: 8250,
      totalRooms: 6,
      availableRooms: 2,
      amenities: ['King Bed', 'Ocean View', 'Free Wi-Fi', 'Breakfast Buffet', 'Bathtub'],
      isAvailable: true
    },
    {
      id: 'rm-2',
      hotelName: 'Taj Fort Aguada Resort & Spa',
      roomType: 'Heritage Portuguese Villa (2-Bedroom)',
      maxGuests: 5,
      basePrice: 18500,
      totalRooms: 2,
      availableRooms: 1,
      amenities: ['Private Garden', '2 En-suite Bedrooms', 'Plunge Pool', 'Butler Service'],
      isAvailable: true
    },
    {
      id: 'rm-3',
      hotelName: 'Grand Hyatt Bambolim',
      roomType: 'Grand Club Bay View King',
      maxGuests: 2,
      basePrice: 9400,
      totalRooms: 4,
      availableRooms: 0,
      amenities: ['Club Lounge Access', 'Bay View', 'Cocktail Hour', 'Spa Voucher'],
      isAvailable: false
    }
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newRoom, setNewRoom] = useState({
    hotelName: 'Taj Fort Aguada Resort & Spa',
    roomType: '',
    maxGuests: 2,
    basePrice: 6500,
    totalRooms: 4
  });

  const [feedback, setFeedback] = useState<string | null>(null);

  const handleToggleAvailable = (id: string) => {
    setRooms(prev => prev.map(r => {
      if (r.id === id) {
        const next = !r.isAvailable;
        setFeedback(`Room ${r.roomType} is now ${next ? 'Available for booking' : 'Marked as Sold Out'}`);
        return { ...r, isAvailable: next, availableRooms: next ? r.totalRooms : 0 };
      }
      return r;
    }));
    setTimeout(() => setFeedback(null), 3000);
  };

  const handleCreateRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoom.roomType) return;
    const added: RoomTier = {
      id: `rm-${Date.now()}`,
      hotelName: newRoom.hotelName,
      roomType: newRoom.roomType,
      maxGuests: Number(newRoom.maxGuests),
      basePrice: Number(newRoom.basePrice),
      totalRooms: Number(newRoom.totalRooms),
      availableRooms: Number(newRoom.totalRooms),
      amenities: ['AC', 'Free Wi-Fi', 'En-suite Bath'],
      isAvailable: true
    };
    setRooms([...rooms, added]);
    setShowAddModal(false);
    setFeedback(`Successfully listed new room tier: ${added.roomType}`);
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
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: 16
      }}>
        <div>
          <h2 style={{ fontSize: 18, fontWeight: 800, margin: 0, color: '#FFFFFF' }}>
            Hotel Accommodations & Room Categories
          </h2>
          <p style={{ fontSize: 12, color: '#94A3B8', margin: '2px 0 0' }}>
            Direct offline inventory integration with Travelov Knapsack budget optimizer.
          </p>
        </div>
        <Button variant="primary" onClick={() => setShowAddModal(true)}>
          + Add Room Tier
        </Button>
      </div>

      {/* Rooms Table */}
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
                <th style={{ padding: '12px 16px' }}>Property & Room Tier</th>
                <th style={{ padding: '12px 16px' }}>Capacity</th>
                <th style={{ padding: '12px 16px' }}>Base Nightly Rate</th>
                <th style={{ padding: '12px 16px' }}>Inventory</th>
                <th style={{ padding: '12px 16px' }}>Amenities</th>
                <th style={{ padding: '12px 16px' }}>Status</th>
                <th style={{ padding: '12px 16px', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {rooms.map(rm => (
                <tr key={rm.id} style={{ borderBottom: '1px solid #1E293B' }}>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ fontWeight: 700, color: '#F1F5F9' }}>{rm.roomType}</div>
                    <div style={{ fontSize: 11, color: '#38BDF8' }}>{rm.hotelName}</div>
                  </td>
                  <td style={{ padding: '14px 16px', color: '#CBD5E1' }}>Up to {rm.maxGuests} Guests</td>
                  <td style={{ padding: '14px 16px', fontWeight: 700, color: '#10B981', fontSize: 15 }}>
                    ₹{rm.basePrice.toLocaleString('en-IN')}
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <span style={{ fontWeight: 700, color: rm.availableRooms > 0 ? '#38BDF8' : '#EF4444' }}>
                      {rm.availableRooms} Available
                    </span>
                    <span style={{ color: '#64748B' }}> / {rm.totalRooms} Total</span>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                      {rm.amenities.slice(0, 3).map((a, i) => (
                        <span key={i} style={{ fontSize: 11, backgroundColor: '#0F172A', padding: '2px 6px', borderRadius: 4, color: '#94A3B8' }}>
                          {a}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <Badge variant={rm.isAvailable && rm.availableRooms > 0 ? 'success' : 'danger'}>
                      {rm.isAvailable && rm.availableRooms > 0 ? 'Active' : 'Sold Out'}
                    </Badge>
                  </td>
                  <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                    <Button
                      variant={rm.isAvailable ? 'danger' : 'primary'}
                      size="sm"
                      onClick={() => handleToggleAvailable(rm.id)}
                    >
                      {rm.isAvailable ? 'Mark Sold Out' : 'Enable Booking'}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Room Modal */}
      {showAddModal && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(0,0,0,0.75)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 50
        }}>
          <div style={{
            backgroundColor: '#1E293B',
            borderRadius: 16,
            padding: 32,
            maxWidth: 500,
            width: '90%',
            border: '1px solid #334155'
          }}>
            <h3 style={{ fontSize: 18, fontWeight: 800, margin: '0 0 20px', color: '#FFFFFF' }}>
              Add New Hotel Room Tier
            </h3>

            <form onSubmit={handleCreateRoom} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>
                  Room Category / Title
                </label>
                <input
                  type="text"
                  placeholder="e.g. Executive Sunset Cottage"
                  value={newRoom.roomType}
                  onChange={e => setNewRoom({ ...newRoom, roomType: e.target.value })}
                  required
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: 8,
                    backgroundColor: '#0F172A',
                    color: '#FFF',
                    border: '1px solid #334155'
                  }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>
                    Base Price / Night (₹)
                  </label>
                  <input
                    type="number"
                    value={newRoom.basePrice}
                    onChange={e => setNewRoom({ ...newRoom, basePrice: Number(e.target.value) })}
                    required
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      borderRadius: 8,
                      backgroundColor: '#0F172A',
                      color: '#FFF',
                      border: '1px solid #334155'
                    }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>
                    Max Guests
                  </label>
                  <input
                    type="number"
                    value={newRoom.maxGuests}
                    onChange={e => setNewRoom({ ...newRoom, maxGuests: Number(e.target.value) })}
                    required
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      borderRadius: 8,
                      backgroundColor: '#0F172A',
                      color: '#FFF',
                      border: '1px solid #334155'
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>
                  Total Inventory Units
                </label>
                <input
                  type="number"
                  value={newRoom.totalRooms}
                  onChange={e => setNewRoom({ ...newRoom, totalRooms: Number(e.target.value) })}
                  required
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    borderRadius: 8,
                    backgroundColor: '#0F172A',
                    color: '#FFF',
                    border: '1px solid #334155'
                  }}
                />
              </div>

              <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 12 }}>
                <Button variant="outline" type="button" onClick={() => setShowAddModal(false)}>
                  Cancel
                </Button>
                <Button variant="primary" type="submit">
                  Create Room Tier
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
