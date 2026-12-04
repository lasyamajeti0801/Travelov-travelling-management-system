import React from 'react';

export interface AdminHeaderProps {
  title: string;
  subtitle?: string;
  searchTerm?: string;
  onSearchChange?: (term: string) => void;
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({
  title,
  subtitle,
  searchTerm,
  onSearchChange
}) => {
  return (
    <header style={{
      height: 70,
      backgroundColor: '#0F172A',
      borderBottom: '1px solid #1E293B',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 28px',
      position: 'sticky',
      top: 0,
      zIndex: 10
    }}>
      <div>
        <h2 style={{ fontSize: 20, fontWeight: 800, margin: 0, color: '#FFFFFF' }}>
          {title}
        </h2>
        {subtitle && (
          <p style={{ fontSize: 12, margin: 0, color: '#94A3B8' }}>
            {subtitle}
          </p>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        {/* Universal Search Bar */}
        {onSearchChange && (
          <div style={{ position: 'relative' }}>
            <input
              type="text"
              placeholder="Search users, bookings, places..."
              value={searchTerm || ''}
              onChange={e => onSearchChange(e.target.value)}
              style={{
                width: 280,
                padding: '8px 14px 8px 36px',
                borderRadius: 8,
                backgroundColor: '#1E293B',
                color: '#FFFFFF',
                border: '1px solid #334155',
                fontSize: 13,
                outline: 'none'
              }}
            />
            <span style={{
              position: 'absolute',
              left: 12,
              top: '50%',
              transform: 'translateY(-50%)',
              fontSize: 14,
              color: '#64748B'
            }}>
              🔍
            </span>
          </div>
        )}

        {/* Status Pill */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          border: '1px solid rgba(16, 185, 129, 0.3)',
          padding: '6px 12px',
          borderRadius: 20,
          fontSize: 11,
          fontWeight: 700,
          color: '#10B981'
        }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#10B981' }} />
          Cluster: Healthy (Localhost:4000)
        </div>

        {/* Quick notification bell */}
        <button style={{
          width: 36,
          height: 36,
          borderRadius: 8,
          backgroundColor: '#1E293B',
          border: '1px solid #334155',
          color: '#F1F5F9',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          position: 'relative'
        }}>
          🔔
          <span style={{
            position: 'absolute',
            top: 6,
            right: 6,
            width: 8,
            height: 8,
            borderRadius: '50%',
            backgroundColor: '#EF4444'
          }} />
        </button>
      </div>
    </header>
  );
};
