import React from 'react';

export type AdminTab =
  | 'overview'
  | 'users'
  | 'bookings'
  | 'configs'
  | 'moderation'
  | 'financials'
  | 'audit';

export interface AdminSidebarProps {
  activeTab: AdminTab;
  onSelectTab: (tab: AdminTab) => void;
  adminName?: string;
  adminRole?: string;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
  activeTab,
  onSelectTab,
  adminName = 'Kalyani Admin',
  adminRole = 'SUPER_ADMIN'
}) => {
  const menuItems: Array<{ id: AdminTab; label: string; icon: string; countBadge?: string }> = [
    { id: 'overview', label: 'Dashboard Overview', icon: '📊' },
    { id: 'users', label: 'User Governance', icon: '👥', countBadge: '1,420' },
    { id: 'bookings', label: 'Bookings & Orders', icon: '🎫', countBadge: '480' },
    { id: 'configs', label: 'System Configuration', icon: '⚙️' },
    { id: 'moderation', label: 'Catalog & Reviews', icon: '🛡️', countBadge: '3 Pending' },
    { id: 'financials', label: 'Financial Ledger', icon: '💰' },
    { id: 'audit', label: 'Audit Trail Logs', icon: '📜' }
  ];

  return (
    <aside style={{
      width: 260,
      backgroundColor: '#0F172A',
      borderRight: '1px solid #1E293B',
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      position: 'sticky',
      top: 0,
      flexShrink: 0
    }}>
      {/* Brand Header */}
      <div style={{
        padding: '24px 20px',
        borderBottom: '1px solid #1E293B',
        display: 'flex',
        alignItems: 'center',
        gap: 12
      }}>
        <div style={{
          width: 38,
          height: 38,
          borderRadius: 8,
          backgroundColor: '#0284C7',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 20
        }}>
          🛡️
        </div>
        <div>
          <div style={{ fontSize: 16, fontWeight: 800, color: '#FFFFFF', letterSpacing: -0.5 }}>
            TRAVELOV
          </div>
          <div style={{ fontSize: 11, fontWeight: 600, color: '#38BDF8', letterSpacing: 0.5 }}>
            OPERATIONS & GOVERNANCE
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <nav style={{ flex: 1, padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: 4 }}>
        {menuItems.map(item => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 14px',
                borderRadius: 8,
                backgroundColor: isActive ? '#1E293B' : 'transparent',
                color: isActive ? '#38BDF8' : '#94A3B8',
                border: 'none',
                cursor: 'pointer',
                textAlign: 'left',
                fontSize: 13,
                fontWeight: isActive ? 700 : 500,
                transition: 'all 0.15s ease-in-out'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 16 }}>{item.icon}</span>
                <span>{item.label}</span>
              </div>
              {item.countBadge && (
                <span style={{
                  fontSize: 11,
                  padding: '2px 6px',
                  borderRadius: 10,
                  backgroundColor: isActive ? '#0284C7' : '#334155',
                  color: '#FFFFFF',
                  fontWeight: 600
                }}>
                  {item.countBadge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Engine Status & Admin Profile Footer */}
      <div style={{
        padding: 16,
        borderTop: '1px solid #1E293B',
        backgroundColor: '#0B1120'
      }}>
        <div style={{
          backgroundColor: '#1E293B',
          borderRadius: 8,
          padding: '10px 12px',
          marginBottom: 12
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: '#10B981', fontWeight: 700 }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#10B981' }} />
            Zero-API Offline Engine
          </div>
          <div style={{ fontSize: 10, color: '#64748B', marginTop: 2 }}>
            Local GIS • Heuristic AI Active
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 32,
            height: 32,
            borderRadius: '50%',
            backgroundColor: '#38BDF8',
            color: '#0B1120',
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 12
          }}>
            KA
          </div>
          <div style={{ overflow: 'hidden' }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#F1F5F9', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {adminName}
            </div>
            <div style={{ fontSize: 10, color: '#94A3B8' }}>
              {adminRole}
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};
