import React, { useState } from 'react';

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
  const [searchQuery, setSearchQuery] = useState('');
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [notificationCount] = useState(3);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch && searchQuery.trim()) {
      onSearch(searchQuery.trim());
    } else {
      onNavigate('explore');
    }
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'wizard', label: 'Plan a Trip', icon: '✨' },
    { id: 'explore', label: 'Explore India', icon: '🧭' },
    { id: 'itinerary', label: 'Itinerary', icon: '📅' },
    { id: 'map', label: 'Map', icon: '🗺️' },
    { id: 'checkout', label: 'Bookings', icon: '🎫' },
    { id: 'group', label: 'Group Hub', icon: '👥' },
    { id: 'expenses', label: 'Expenses', icon: '💳' }
  ];

  return (
    <header style={{
      backgroundColor: 'rgba(255, 255, 255, 0.92)',
      backdropFilter: 'blur(16px)',
      WebkitBackdropFilter: 'blur(16px)',
      color: '#102A43',
      borderBottom: '1px solid rgba(11, 57, 84, 0.08)',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      boxShadow: '0 4px 20px rgba(11, 57, 84, 0.04)',
      transition: 'all 0.2s ease'
    }}>
      <div style={{
        maxWidth: 1440,
        margin: '0 auto',
        padding: '0 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: 76,
        gap: 16
      }}>
        {/* Left: Brand Identity */}
        <div
          onClick={() => onNavigate('home')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            cursor: 'pointer',
            flexShrink: 0
          }}
        >
          <div style={{
            width: 44,
            height: 44,
            borderRadius: 14,
            background: 'linear-gradient(135deg, #0B3954 0%, #087E8B 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            boxShadow: '0 4px 12px rgba(8, 126, 139, 0.25)'
          }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" fill="#F4A261" />
            </svg>
          </div>
          <div>
            <div style={{
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: '-0.5px',
              color: '#0B3954',
              display: 'flex',
              alignItems: 'center',
              gap: 4
            }}>
              TRAVELOV
              <span style={{
                fontSize: 10,
                padding: '2px 6px',
                borderRadius: 999,
                background: '#FFF9F2',
                color: '#E76F51',
                border: '1px solid #F4A261',
                fontWeight: 700
              }}>INDIA</span>
            </div>
            <div style={{
              fontSize: 10,
              fontWeight: 600,
              color: '#627D98',
              letterSpacing: '0.6px',
              textTransform: 'uppercase'
            }}>
              Plan • Book • Explore • Together
            </div>
          </div>
        </div>

        {/* Center: Search Bar (Desktop) */}
        <form
          onSubmit={handleSearchSubmit}
          style={{
            flex: '1 1 340px',
            maxWidth: 380,
            display: 'none',
            position: 'relative'
          }}
          className="travelov-navbar-search"
        >
          <input
            type="text"
            placeholder="Search destinations, hotels, activities..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '10px 16px 10px 42px',
              borderRadius: 999,
              backgroundColor: '#F3F8FA',
              border: '1px solid #E2E8F0',
              color: '#102A43',
              fontSize: 13,
              fontWeight: 500,
              outline: 'none',
              transition: 'all 0.2s ease',
              boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.02)'
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = '#087E8B';
              e.currentTarget.style.backgroundColor = '#FFFFFF';
              e.currentTarget.style.boxShadow = '0 0 0 3px rgba(8, 126, 139, 0.12)';
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = '#E2E8F0';
              e.currentTarget.style.backgroundColor = '#F3F8FA';
              e.currentTarget.style.boxShadow = 'inset 0 1px 2px rgba(0,0,0,0.02)';
            }}
          />
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#627D98"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </form>

        {/* Center-Right: Navigation Items */}
        <nav style={{
          display: 'none',
          alignItems: 'center',
          gap: 6
        }} className="travelov-navbar-nav">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                style={{
                  padding: '8px 14px',
                  borderRadius: 12,
                  border: 'none',
                  backgroundColor: isActive ? '#E6F4F7' : 'transparent',
                  color: isActive ? '#087E8B' : '#486581',
                  fontWeight: isActive ? 700 : 600,
                  fontSize: 13,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  transition: 'all 0.18s ease'
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.backgroundColor = '#F3F8FA';
                    e.currentTarget.style.color = '#0B3954';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = '#486581';
                  }
                }}
              >
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right: Actions (Wallet, Notifications, Profile) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
          {/* Wallet Balance Pill */}
          <div
            onClick={() => onNavigate('wallet')}
            title="TRAVELOV Rewards Wallet"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 14px',
              borderRadius: 999,
              background: 'linear-gradient(135deg, #FFF9F2 0%, #FFF1E5 100%)',
              border: '1px solid #F4A261',
              cursor: 'pointer',
              transition: 'transform 0.15s ease, box-shadow 0.15s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-1px)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(244, 162, 97, 0.25)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'none';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <span style={{ fontSize: 14 }}>🪙</span>
            <div>
              <div style={{ fontSize: 9, fontWeight: 700, color: '#C05621', textTransform: 'uppercase', lineHeight: 1 }}>Wallet</div>
              <div style={{ fontSize: 13, fontWeight: 800, color: '#0B3954', lineHeight: 1.1 }}>₹{walletBalance.toLocaleString('en-IN')}</div>
            </div>
          </div>

          {/* Notifications Bell */}
          <div
            style={{
              position: 'relative',
              width: 40,
              height: 40,
              borderRadius: 12,
              backgroundColor: '#F3F8FA',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              border: '1px solid #E2E8F0',
              color: '#486581'
            }}
            title={`${notificationCount} trip notifications`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            {notificationCount > 0 && (
              <span style={{
                position: 'absolute',
                top: 8,
                right: 8,
                width: 8,
                height: 8,
                borderRadius: '50%',
                backgroundColor: '#E76F51',
                boxShadow: '0 0 0 2px #FFFFFF'
              }} />
            )}
          </div>

          {/* User Profile Avatar with Dropdown */}
          <div style={{ position: 'relative' }}>
            <div
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '4px 10px 4px 4px',
                borderRadius: 999,
                backgroundColor: '#F3F8FA',
                border: '1px solid #E2E8F0',
                cursor: 'pointer',
                transition: 'background 0.15s ease'
              }}
            >
              <div style={{
                width: 32,
                height: 32,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #0B3954 0%, #3FA7D6 100%)',
                color: '#FFFFFF',
                fontWeight: 800,
                fontSize: 12,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                AS
              </div>
              <span style={{ fontSize: 13, fontWeight: 700, color: '#0B3954', display: 'none' }} className="travelov-user-name">
                Arjun
              </span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#627D98" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </div>

            {/* Dropdown Menu */}
            {showProfileMenu && (
              <div style={{
                position: 'absolute',
                right: 0,
                top: 48,
                width: 220,
                backgroundColor: '#FFFFFF',
                borderRadius: 16,
                boxShadow: '0 12px 32px rgba(11, 57, 84, 0.12)',
                border: '1px solid #E2E8F0',
                padding: '12px 0',
                zIndex: 1001,
                animation: 'fadeIn 0.15s ease'
              }}>
                <div style={{ padding: '8px 16px', borderBottom: '1px solid #F1F5F9' }}>
                  <div style={{ fontWeight: 800, fontSize: 14, color: '#0B3954' }}>{userName}</div>
                  <div style={{ fontSize: 11, color: '#627D98' }}>arjun.sharma@travelov.in</div>
                  <div style={{
                    marginTop: 6,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    padding: '2px 8px',
                    borderRadius: 999,
                    backgroundColor: '#E6F4F7',
                    color: '#087E8B',
                    fontSize: 10,
                    fontWeight: 700
                  }}>
                    <span>⭐</span> Explorer Member
                  </div>
                </div>

                <div style={{ padding: '6px 8px' }}>
                  {[
                    { label: 'My Bookings', icon: '🎫', view: 'checkout' },
                    { label: 'My Saved Trips', icon: '🗺️', view: 'itinerary' },
                    { label: 'Travel Wallet', icon: '🪙', view: 'wallet' },
                    { label: 'Group Trips', icon: '👥', view: 'group' }
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      onClick={() => {
                        onNavigate(item.view);
                        setShowProfileMenu(false);
                      }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        padding: '8px 12px',
                        borderRadius: 8,
                        fontSize: 13,
                        fontWeight: 600,
                        color: '#334E68',
                        cursor: 'pointer'
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#F3F8FA')}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                    >
                      <span>{item.icon}</span>
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 40,
              height: 40,
              borderRadius: 12,
              border: '1px solid #E2E8F0',
              backgroundColor: '#FFFFFF',
              color: '#0B3954',
              cursor: 'pointer'
            }}
            className="travelov-mobile-toggle"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              {showMobileMenu ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {showMobileMenu && (
        <div style={{
          backgroundColor: '#FFFFFF',
          borderBottom: '1px solid #E2E8F0',
          padding: '16px 24px 24px',
          boxShadow: '0 16px 30px rgba(0,0,0,0.06)'
        }}>
          <form onSubmit={handleSearchSubmit} style={{ marginBottom: 16 }}>
            <input
              type="text"
              placeholder="Search destinations in India..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 16px',
                borderRadius: 12,
                backgroundColor: '#F3F8FA',
                border: '1px solid #E2E8F0',
                fontSize: 14,
                outline: 'none'
              }}
            />
          </form>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setShowMobileMenu(false);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '12px 14px',
                  borderRadius: 12,
                  border: '1px solid #E2E8F0',
                  backgroundColor: currentView === item.id ? '#E6F4F7' : '#FFFFFF',
                  color: currentView === item.id ? '#087E8B' : '#0B3954',
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Responsive Inline CSS */}
      <style>{`
        @media (min-width: 992px) {
          .travelov-navbar-nav { display: flex !important; }
          .travelov-navbar-search { display: block !important; }
          .travelov-mobile-toggle { display: none !important; }
          .travelov-user-name { display: inline !important; }
        }
        @media (min-width: 768px) and (max-width: 991px) {
          .travelov-navbar-search { display: block !important; max-width: 240px !important; }
          .travelov-mobile-toggle { display: flex !important; }
        }
      `}</style>
    </header>
  );
};
