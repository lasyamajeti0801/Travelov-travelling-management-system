import React, { useState } from 'react';
import { Button, Badge } from '@travelov/ui';

interface FleetVehicle {
  id: string;
  model: string;
  regNumber: string;
  category: 'SUV' | 'SEDAN' | 'TEMPO_TRAVELLER' | 'TWO_WHEELER';
  capacity: number;
  hasAC: boolean;
  driverIncluded: boolean;
  baseFareDay: number;
  perKmRate: number;
  status: 'ACTIVE' | 'ON_TRIP' | 'MAINTENANCE';
}

export const FleetInventoryPage: React.FC = () => {
  const [vehicles, setVehicles] = useState<FleetVehicle[]>([
    {
      id: 'veh-1',
      model: 'Toyota Innova Crysta (7-Seater)',
      regNumber: 'GA-03-Z-1042',
      category: 'SUV',
      capacity: 7,
      hasAC: true,
      driverIncluded: true,
      baseFareDay: 3500,
      perKmRate: 18,
      status: 'ACTIVE'
    },
    {
      id: 'veh-2',
      model: 'Maruti Suzuki Ertiga Smart Hybrid',
      regNumber: 'GA-07-K-8819',
      category: 'SUV',
      capacity: 6,
      hasAC: true,
      driverIncluded: true,
      baseFareDay: 2800,
      perKmRate: 15,
      status: 'ON_TRIP'
    },
    {
      id: 'veh-3',
      model: 'Honda City V (Sedan)',
      regNumber: 'GA-01-T-5421',
      category: 'SEDAN',
      capacity: 4,
      hasAC: true,
      driverIncluded: true,
      baseFareDay: 2400,
      perKmRate: 14,
      status: 'ACTIVE'
    },
    {
      id: 'veh-4',
      model: 'Force Motors 12-Seater Tempo Traveller',
      regNumber: 'GA-08-Y-9003',
      category: 'TEMPO_TRAVELLER',
      capacity: 12,
      hasAC: true,
      driverIncluded: true,
      baseFareDay: 5800,
      perKmRate: 26,
      status: 'ACTIVE'
    },
    {
      id: 'veh-5',
      model: 'Royal Enfield Classic 350 (Self-Drive)',
      regNumber: 'GA-03-E-2018',
      category: 'TWO_WHEELER',
      capacity: 2,
      hasAC: false,
      driverIncluded: false,
      baseFareDay: 1200,
      perKmRate: 0,
      status: 'ACTIVE'
    }
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newVeh, setNewVeh] = useState({
    model: '',
    regNumber: '',
    category: 'SUV' as FleetVehicle['category'],
    capacity: 6,
    baseFareDay: 3000,
    perKmRate: 16
  });

  const [feedback, setFeedback] = useState<string | null>(null);

  const handleToggleStatus = (id: string) => {
    setVehicles(prev => prev.map(v => {
      if (v.id === id) {
        const next: FleetVehicle['status'] = v.status === 'ACTIVE' ? 'MAINTENANCE' : 'ACTIVE';
        setFeedback(`Vehicle ${v.regNumber} (${v.model}) status changed to ${next}`);
        return { ...v, status: next };
      }
      return v;
    }));
    setTimeout(() => setFeedback(null), 3000);
  };

  const handleAddVehicle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVeh.model || !newVeh.regNumber) return;
    const added: FleetVehicle = {
      id: `veh-${Date.now()}`,
      model: newVeh.model,
      regNumber: newVeh.regNumber.toUpperCase(),
      category: newVeh.category,
      capacity: Number(newVeh.capacity),
      hasAC: true,
      driverIncluded: newVeh.category !== 'TWO_WHEELER',
      baseFareDay: Number(newVeh.baseFareDay),
      perKmRate: Number(newVeh.perKmRate),
      status: 'ACTIVE'
    };
    setVehicles([...vehicles, added]);
    setShowAddModal(false);
    setFeedback(`Added vehicle ${added.regNumber} to fleet dispatch roster`);
    setTimeout(() => setFeedback(null), 3000);
  };

  return (
    <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Toast */}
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
            Transit Fleet & Rental Vehicles ({vehicles.length})
          </h2>
          <p style={{ fontSize: 12, color: '#94A3B8', margin: '2px 0 0' }}>
            Powering Travelov Dijkstra shortest-path routes & local cab transfers.
          </p>
        </div>
        <Button variant="primary" onClick={() => setShowAddModal(true)}>
          + Add Fleet Vehicle
        </Button>
      </div>

      {/* Fleet Table */}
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
                <th style={{ padding: '12px 16px' }}>Vehicle Model</th>
                <th style={{ padding: '12px 16px' }}>Registration</th>
                <th style={{ padding: '12px 16px' }}>Category & Seating</th>
                <th style={{ padding: '12px 16px' }}>Pricing (Base / Per-Km)</th>
                <th style={{ padding: '12px 16px' }}>Features</th>
                <th style={{ padding: '12px 16px' }}>Status</th>
                <th style={{ padding: '12px 16px', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {vehicles.map(v => (
                <tr key={v.id} style={{ borderBottom: '1px solid #1E293B' }}>
                  <td style={{ padding: '14px 16px', fontWeight: 700, color: '#F1F5F9' }}>{v.model}</td>
                  <td style={{ padding: '14px 16px', fontFamily: 'monospace', fontWeight: 700, color: '#38BDF8' }}>
                    {v.regNumber}
                  </td>
                  <td style={{ padding: '14px 16px', color: '#CBD5E1' }}>
                    {v.category} • {v.capacity} Seats
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ fontWeight: 700, color: '#10B981' }}>₹{v.baseFareDay.toLocaleString('en-IN')}/day</div>
                    {v.perKmRate > 0 && (
                      <div style={{ fontSize: 11, color: '#94A3B8' }}>+ ₹{v.perKmRate}/km extra</div>
                    )}
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ display: 'flex', gap: 6 }}>
                      {v.hasAC && <Badge variant="primary">AC</Badge>}
                      {v.driverIncluded ? <Badge variant="neutral">Chauffeur</Badge> : <Badge variant="neutral">Self-Drive</Badge>}
                    </div>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <Badge variant={v.status === 'ACTIVE' ? 'success' : v.status === 'ON_TRIP' ? 'primary' : 'danger'}>
                      {v.status}
                    </Badge>
                  </td>
                  <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                    <Button
                      variant={v.status === 'ACTIVE' ? 'danger' : 'primary'}
                      size="sm"
                      onClick={() => handleToggleStatus(v.id)}
                    >
                      {v.status === 'ACTIVE' ? 'Service/Hold' : 'Make Active'}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Vehicle Modal */}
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
              Add Vehicle to Transit Fleet
            </h3>

            <form onSubmit={handleAddVehicle} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <label style={{ fontSize: 12, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>
                  Vehicle Make & Model
                </label>
                <input
                  type="text"
                  placeholder="e.g. Toyota Innova Hycross"
                  value={newVeh.model}
                  onChange={e => setNewVeh({ ...newVeh, model: e.target.value })}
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
                    Registration Plate
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. GA-03-A-1234"
                    value={newVeh.regNumber}
                    onChange={e => setNewVeh({ ...newVeh, regNumber: e.target.value })}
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
                    Category
                  </label>
                  <select
                    value={newVeh.category}
                    onChange={e => setNewVeh({ ...newVeh, category: e.target.value as FleetVehicle['category'] })}
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      borderRadius: 8,
                      backgroundColor: '#0F172A',
                      color: '#FFF',
                      border: '1px solid #334155'
                    }}
                  >
                    <option value="SUV">SUV</option>
                    <option value="SEDAN">SEDAN</option>
                    <option value="TEMPO_TRAVELLER">TEMPO_TRAVELLER</option>
                    <option value="TWO_WHEELER">TWO_WHEELER</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>
                    Daily Base Rate (₹)
                  </label>
                  <input
                    type="number"
                    value={newVeh.baseFareDay}
                    onChange={e => setNewVeh({ ...newVeh, baseFareDay: Number(e.target.value) })}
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
                    Per-Km Rate (₹)
                  </label>
                  <input
                    type="number"
                    value={newVeh.perKmRate}
                    onChange={e => setNewVeh({ ...newVeh, perKmRate: Number(e.target.value) })}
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

              <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 12 }}>
                <Button variant="outline" type="button" onClick={() => setShowAddModal(false)}>
                  Cancel
                </Button>
                <Button variant="primary" type="submit">
                  Add Vehicle
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
