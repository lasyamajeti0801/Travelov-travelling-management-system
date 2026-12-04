import React from 'react';

export interface NavbarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  walletBalance?: number;
  userName?: string;
  onSearch?: (query: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  walletBalance = 2500,
  userName = 'Arjun Sharma',
  onSearch
}) => {
  const [searchQuery, setSearchQuery] = React.useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch && searchQuery.trim()) {
      onSearch(searchQuery.trim());
    }
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'wizard', label: 'Plan a Trip' },
    { id: 'itinerary', label: 'Itinerary' },
    { id: 'map', label: 'Vector Map' },
    { id: 'explore', label: 'Explore India' },
    { id: 'checkout', label: 'Bookings' },
    { id: 'expenses', label: 'Split Expenses' },
    { id: 'group', label: 'Group Hub' }
  ];

  return (
    <header style={{
      backgroundColor: '#0F172A',
      color: '#FFFFFF',
      borderBottom: '1px solid #1E293B',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
    }}>
      <div style={{
        maxWidth: 1400,
        margin: '0 auto',
        padding: '0 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 72
      }}>
        {/* Brand Identity */}
        <div
          onClick={() => onNavigate('home')}
          style={{ display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}
        >
          <div style={{
            width: 40,
            height: 40,
            borderRadius: 10,
            backgroundColor: '#0284C7',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 800,
            fontSize: 20,
            color: '#FFFFFF',
            letterSpacing: 1
          }}>
            T
          </div>
          <div>
            <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: -0.5, color: '#F8FAFC' }}>
              TRAVELOV
            </div>
            <div style={{ fontSize: 10, color: '#94A3B8', fontWeight: 500, letterSpacing: 0.5 }}>
              Plan • Book • Explore • Together
            </div>
          </div>
        </div>

        {/* Global Search */}
        <form onSubmit={handleSearchSubmit} style={{ display: 'flex', alignItems: 'center', flex: 1, maxWidth: 380, margin: '0 32px' }}>
          <div style={{ position: 'relative', width: '100%' }}>
            <input
              type="text"
              placeholder="Search destinations, hotels, food, activities..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '8px 16px 8px 36px',
                borderRadius: 8,
                backgroundColor: '#1E293B',
                border: '1px solid #334155',
                color: '#F8FAFC',
                fontSize: 13,
                outline: 'none',
                transition: 'border-color 0.2s'
              }}
            />
            <span style={{ position: 'absolute', left: 12, top: 9, color: '#64748B', fontSize: 13 }}>
              🔍
            </span>
          </div>
        </form>

        {/* Navigation Tabs */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {navItems.map(item => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                style={{
                  background: isActive ? '#1E293B' : 'transparent',
                  color: isActive ? '#38BDF8' : '#CBD5E1',
                  border: 'none',
                  padding: '8px 14px',
                  borderRadius: 6,
                  fontSize: 13,
                  fontWeight: isActive ? 600 : 500,
                  cursor: 'pointer',
                  transition: 'all 0.15s ease-in-out'
                }}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* User Status & Wallet Badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          {/* Wallet Balance Pill */}
          <div
            onClick={() => onNavigate('wallet')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 12px',
              backgroundColor: '#1E293B',
              border: '1px solid #0284C7',
              borderRadius: 20,
              cursor: 'pointer'
            }}
          >
            <span style={{ fontSize: 14 }}>💳</span>
            <span style={{ fontSize: 12, fontWeight: 700, color: '#38BDF8' }}>
              ₹{walletBalance.toLocaleString('en-IN')}
            </span>
          </div>

          {/* User Profile Avatar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              backgroundColor: '#0284C7',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 700,
              fontSize: 14
            }}>
              {userName.slice(0, 2).toUpperCase()}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: '#F1F5F9' }}>{userName}</span>
              <span style={{ fontSize: 11, color: '#10B981', fontWeight: 500 }}>● Traveler</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
