import React, { useState } from 'react';
import { Button, Badge } from '@travelov/ui';

interface UserRecord {
  id: string;
  name: string;
  email: string;
  role: 'TRAVELER' | 'ADMIN' | 'PARTNER' | 'SUPPORT';
  status: 'ACTIVE' | 'SUSPENDED' | 'PENDING_KYC';
  walletBalance: number;
  tripsCount: number;
  joinedDate: string;
}

export const UserGovernancePage: React.FC = () => {
  const [roleFilter, setRoleFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [users, setUsers] = useState<UserRecord[]>([
    {
      id: 'usr-1',
      name: 'Rahul Sharma',
      email: 'rahul.sharma@example.com',
      role: 'TRAVELER',
      status: 'ACTIVE',
      walletBalance: 8400,
      tripsCount: 4,
      joinedDate: '2026-01-15'
    },
    {
      id: 'usr-2',
      name: 'Priya Iyer',
      email: 'priya.iyer@example.com',
      role: 'TRAVELER',
      status: 'ACTIVE',
      walletBalance: 12500,
      tripsCount: 6,
      joinedDate: '2026-02-01'
    },
    {
      id: 'usr-3',
      name: 'Kalyani Admin',
      email: 'kalyani@travelov.internal',
      role: 'ADMIN',
      status: 'ACTIVE',
      walletBalance: 0,
      tripsCount: 0,
      joinedDate: '2025-11-10'
    },
    {
      id: 'usr-4',
      name: 'Goa Coastal Transport LLP',
      email: 'ops@goacoastal.in',
      role: 'PARTNER',
      status: 'ACTIVE',
      walletBalance: 42000,
      tripsCount: 28,
      joinedDate: '2026-02-14'
    },
    {
      id: 'usr-5',
      name: 'Vikas Malhotra',
      email: 'vikas.m@example.com',
      role: 'TRAVELER',
      status: 'SUSPENDED',
      walletBalance: 350,
      tripsCount: 1,
      joinedDate: '2026-03-02'
    },
    {
      id: 'usr-6',
      name: 'Manali Snow Tours',
      email: 'partner@manalitours.com',
      role: 'PARTNER',
      status: 'PENDING_KYC',
      walletBalance: 0,
      tripsCount: 0,
      joinedDate: '2026-03-05'
    }
  ]);

  const [notification, setNotification] = useState<string | null>(null);

  const handleToggleSuspend = (userId: string) => {
    setUsers(prev => prev.map(u => {
      if (u.id === userId) {
        const nextStatus = u.status === 'SUSPENDED' ? 'ACTIVE' : 'SUSPENDED';
        setNotification(`User ${u.name} status updated to ${nextStatus}`);
        return { ...u, status: nextStatus };
      }
      return u;
    }));
    setTimeout(() => setNotification(null), 3000);
  };

  const handleRoleChange = (userId: string, newRole: UserRecord['role']) => {
    setUsers(prev => prev.map(u => {
      if (u.id === userId) {
        setNotification(`Updated ${u.name}'s role to ${newRole}`);
        return { ...u, role: newRole };
      }
      return u;
    }));
    setTimeout(() => setNotification(null), 3000);
  };

  const filteredUsers = users.filter(u => {
    if (roleFilter !== 'ALL' && u.role !== roleFilter) return false;
    if (searchQuery && !u.name.toLowerCase().includes(searchQuery.toLowerCase()) && !u.email.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Toast Notification */}
      {notification && (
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
          <span>✓ {notification}</span>
          <button onClick={() => setNotification(null)} style={{ background: 'none', border: 'none', color: '#FFF', cursor: 'pointer' }}>✕</button>
        </div>
      )}

      {/* Control Bar: Filters & Search */}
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
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {['ALL', 'TRAVELER', 'PARTNER', 'ADMIN', 'SUPPORT'].map(r => (
            <button
              key={r}
              onClick={() => setRoleFilter(r)}
              style={{
                padding: '8px 16px',
                borderRadius: 8,
                backgroundColor: roleFilter === r ? '#0284C7' : '#0F172A',
                color: roleFilter === r ? '#FFFFFF' : '#94A3B8',
                border: '1px solid #334155',
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              {r}
            </button>
          ))}
        </div>

        <div style={{ position: 'relative' }}>
          <input
            type="text"
            placeholder="Filter by name or email..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            style={{
              padding: '8px 14px 8px 36px',
              borderRadius: 8,
              backgroundColor: '#0F172A',
              color: '#FFF',
              border: '1px solid #334155',
              fontSize: 13,
              width: 260
            }}
          />
          <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#64748B' }}>🔍</span>
        </div>
      </div>

      {/* Users Table */}
      <div style={{
        backgroundColor: '#1E293B',
        borderRadius: 12,
        padding: 24,
        border: '1px solid #334155'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, margin: 0, color: '#FFFFFF' }}>
            Registered Platform Accounts ({filteredUsers.length})
          </h3>
          <span style={{ fontSize: 12, color: '#94A3B8' }}>RBAC Role Matrix Active</span>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #334155', color: '#94A3B8' }}>
                <th style={{ padding: '12px 16px' }}>User Details</th>
                <th style={{ padding: '12px 16px' }}>Role</th>
                <th style={{ padding: '12px 16px' }}>Status</th>
                <th style={{ padding: '12px 16px' }}>Wallet Balance</th>
                <th style={{ padding: '12px 16px' }}>Trips</th>
                <th style={{ padding: '12px 16px' }}>Joined</th>
                <th style={{ padding: '12px 16px', textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map(user => (
                <tr key={user.id} style={{ borderBottom: '1px solid #1E293B' }}>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ fontWeight: 700, color: '#F1F5F9' }}>{user.name}</div>
                    <div style={{ fontSize: 12, color: '#94A3B8' }}>{user.email}</div>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <select
                      value={user.role}
                      onChange={e => handleRoleChange(user.id, e.target.value as UserRecord['role'])}
                      style={{
                        backgroundColor: '#0F172A',
                        color: '#38BDF8',
                        border: '1px solid #334155',
                        borderRadius: 6,
                        padding: '4px 8px',
                        fontSize: 12,
                        fontWeight: 600
                      }}
                    >
                      <option value="TRAVELER">TRAVELER</option>
                      <option value="PARTNER">PARTNER</option>
                      <option value="ADMIN">ADMIN</option>
                      <option value="SUPPORT">SUPPORT</option>
                    </select>
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <Badge variant={user.status === 'ACTIVE' ? 'success' : user.status === 'SUSPENDED' ? 'danger' : 'warning'}>
                      {user.status}
                    </Badge>
                  </td>
                  <td style={{ padding: '14px 16px', fontWeight: 700, color: '#10B981' }}>
                    ₹{user.walletBalance.toLocaleString('en-IN')}
                  </td>
                  <td style={{ padding: '14px 16px', color: '#CBD5E1' }}>{user.tripsCount}</td>
                  <td style={{ padding: '14px 16px', color: '#64748B' }}>{user.joinedDate}</td>
                  <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                    <Button
                      variant={user.status === 'SUSPENDED' ? 'primary' : 'danger'}
                      size="sm"
                      onClick={() => handleToggleSuspend(user.id)}
                    >
                      {user.status === 'SUSPENDED' ? 'Reactivate' : 'Suspend'}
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
