import React from 'react';

export type PartnerTab =
  | 'dashboard'
  | 'hotels'
  | 'fleet'
  | 'activities'
  | 'bookings'
  | 'earnings'
  | 'profile';

export interface PartnerSidebarProps {
  activeTab: PartnerTab;
  onSelectTab: (tab: PartnerTab) => void;
  partnerName?: string;
}

export const PartnerSidebar: React.FC<PartnerSidebarProps> = ({
  activeTab,
  onSelectTab,
  partnerName = 'Goa Coastal Services'
}) => {
  const menuItems: Array<{ id: PartnerTab; label: string; icon: string; badge?: string }> = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'hotels', label: 'Hotel & Room Tiers', icon: '🏨', badge: '12 Rooms' },
    { id: 'fleet', label: 'Transit & Fleet', icon: '🚗', badge: '18 Cabs' },
    { id: 'activities', label: 'Tour Experiences', icon: '🏄‍♂️', badge: '6 Tours' },
    { id: 'bookings', label: 'Guest Reservations', icon: '🎫', badge: '8 New' },
    { id: 'earnings', label: 'Payouts & Earnings', icon: '💰' },
    { id: 'profile', label: 'Business & KYC', icon: '🏢' }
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
          backgroundColor: '#10B981',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 20
        }}>
          🤝
        </div>
        <div>
          <div style={{ fontSize: 16, fontWeight: 800, color: '#FFFFFF', letterSpacing: -0.5 }}>
            TRAVELOV
          </div>
          <div style={{ fontSize: 11, fontWeight: 600, color: '#10B981', letterSpacing: 0.5 }}>
            PARTNER PORTAL
          </div>
        </div>
      </div>

      {/* Navigation */}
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
                color: isActive ? '#10B981' : '#94A3B8',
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
              {item.badge && (
                <span style={{
                  fontSize: 11,
                  padding: '2px 6px',
                  borderRadius: 10,
                  backgroundColor: isActive ? '#059669' : '#334155',
                  color: '#FFFFFF',
                  fontWeight: 600
                }}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Partner Profile Badge Footer */}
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
            GSTIN & KYC Verified
          </div>
          <div style={{ fontSize: 10, color: '#64748B', marginTop: 2 }}>
            Next Payout: 15th March 2026
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 32,
            height: 32,
            borderRadius: '50%',
            backgroundColor: '#10B981',
            color: '#0B1120',
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 12
          }}>
            GC
          </div>
          <div style={{ overflow: 'hidden' }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#F1F5F9', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {partnerName}
            </div>
            <div style={{ fontSize: 10, color: '#94A3B8' }}>
              Certified Merchant
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};
