import React from 'react';

export interface FooterProps {
  onNavigate?: (view: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (view: string) => {
    if (onNavigate) onNavigate(view);
  };

  return (
    <footer style={{
      backgroundColor: '#0B3954',
      color: '#F8FAFC',
      padding: '64px 24px 32px',
      borderTop: '1px solid rgba(255, 255, 255, 0.1)',
      position: 'relative'
    }}>
      <div style={{
        maxWidth: 1440,
        margin: '0 auto'
      }}>
        {/* Top Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 48,
          marginBottom: 48
        }}>
          {/* Brand Col */}
          <div style={{ maxWidth: 360 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{
                width: 38,
                height: 38,
                borderRadius: 12,
                background: 'linear-gradient(135deg, #087E8B 0%, #3FA7D6 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF'
              }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" fill="#F4A261" />
                </svg>
              </div>
              <div>
                <span style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.5px', color: '#FFFFFF' }}>
                  TRAVELOV
                </span>
                <span style={{ fontSize: 9, marginLeft: 6, padding: '2px 6px', borderRadius: 999, background: '#F4A261', color: '#0B3954', fontWeight: 800 }}>
                  INDIA
                </span>
              </div>
            </div>

            <p style={{ fontSize: 13, color: '#BCCCDC', lineHeight: 1.6, marginBottom: 20 }}>
              An intelligent travel companion for discovering, planning, and experiencing seamless trips across India. Built with 100% offline deterministic graph routing and multi-variable optimization.
            </p>

            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 12px',
              borderRadius: 999,
              backgroundColor: 'rgba(8, 126, 139, 0.25)',
              border: '1px solid rgba(8, 126, 139, 0.5)',
              fontSize: 11,
              fontWeight: 700,
              color: '#3FA7D6'
            }}>
              <span>🛡️</span> Zero External APIs • Pure Local GIS & Routing
            </div>
          </div>

          {/* Explore India */}
          <div>
            <h4 style={{ fontSize: 14, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.8px', color: '#F4A261', marginBottom: 20 }}>
              Explore India
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {['Goa', 'Jaipur', 'Manali', 'Kerala', 'Ladakh', 'Varanasi', 'Udaipur', 'Rishikesh'].map((dest) => (
                <li key={dest}>
                  <button
                    onClick={() => handleNav('explore')}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#D9E2EC',
                      fontSize: 13,
                      fontWeight: 500,
                      cursor: 'pointer',
                      padding: 0,
                      textAlign: 'left',
                      transition: 'color 0.15s ease'
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#F4A261')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = '#D9E2EC')}
                  >
                    {dest} Holiday Packages
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Travel Tools */}
          <div>
            <h4 style={{ fontSize: 14, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.8px', color: '#F4A261', marginBottom: 20 }}>
              Travel Tools
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { label: 'Intelligent Trip Planner', view: 'wizard' },
                { label: 'Day-Wise Itinerary Timeline', view: 'itinerary' },
                { label: 'Offline Vector GIS Map', view: 'map' },
                { label: 'Group Expense Splitter (Min-Cash-Flow)', view: 'expenses' },
                { label: 'Group Voting & Collaboration Hub', view: 'group' },
                { label: 'Rewards & Booking Wallet', view: 'wallet' },
                { label: 'Simulated Instant Checkout', view: 'checkout' }
              ].map((tool) => (
                <li key={tool.view}>
                  <button
                    onClick={() => handleNav(tool.view)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#D9E2EC',
                      fontSize: 13,
                      fontWeight: 500,
                      cursor: 'pointer',
                      padding: 0,
                      textAlign: 'left',
                      transition: 'color 0.15s ease'
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = '#F4A261')}
                    onMouseLeave={(e) => (e.currentTarget.style.color = '#D9E2EC')}
                  >
                    {tool.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Support & Corporate */}
          <div>
            <h4 style={{ fontSize: 14, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.8px', color: '#F4A261', marginBottom: 20 }}>
              Trust & Support
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {['24/7 Traveler Help Desk', 'Emergency SOS Guidelines', 'Cancellation & Refund Terms', 'Privacy Policy & DPDP', 'Partner Hospitality Network'].map((item, idx) => (
                <li key={idx}>
                  <span style={{ color: '#D9E2EC', fontSize: 13, cursor: 'pointer' }}>{item}</span>
                </li>
              ))}
            </ul>

            <div style={{ marginTop: 24 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#829AB1', textTransform: 'uppercase', marginBottom: 10 }}>Connect With Us</div>
              <div style={{ display: 'flex', gap: 10 }}>
                {['📸 Instagram', '🐦 X / Twitter', '💼 LinkedIn', '▶️ YouTube'].map((social, idx) => (
                  <span
                    key={idx}
                    style={{
                      fontSize: 11,
                      padding: '6px 10px',
                      borderRadius: 8,
                      backgroundColor: 'rgba(255, 255, 255, 0.08)',
                      color: '#F8FAFC',
                      cursor: 'pointer'
                    }}
                  >
                    {social}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.12)',
          paddingTop: 24,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          fontSize: 12,
          color: '#829AB1'
        }}>
          <div>
            © {new Date().getFullYear()} TRAVELOV Platform Inc. All rights reserved. Plan • Book • Explore • Together.
          </div>
          <div style={{ display: 'flex', gap: 20 }}>
            <span>Made with ❤️ for Indian Travelers</span>
            <span>Deterministic Heuristics v1.0.0</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
