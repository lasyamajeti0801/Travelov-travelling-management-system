import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer style={{
      backgroundColor: '#090D16',
      color: '#94A3B8',
      borderTop: '1px solid #1E293B',
      padding: '48px 24px 24px',
      marginTop: 'auto'
    }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 36,
          marginBottom: 40
        }}>
          {/* Col 1: Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <div style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                backgroundColor: '#0284C7',
                color: '#FFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800
              }}>
                T
              </div>
              <span style={{ fontSize: 18, fontWeight: 800, color: '#F8FAFC' }}>TRAVELOV</span>
            </div>
            <p style={{ fontSize: 13, lineHeight: 1.6, color: '#94A3B8' }}>
              The all-in-one intelligent travel platform for end-to-end trip planning, booking simulation, vector map navigation, and group collaboration.
            </p>
            <p style={{ fontSize: 12, color: '#38BDF8', fontWeight: 600, marginTop: 12 }}>
              Plan • Book • Explore • Together
            </p>
          </div>

          {/* Col 2: Top Destinations */}
          <div>
            <h4 style={{ fontSize: 14, fontWeight: 700, color: '#F1F5F9', marginBottom: 16 }}>
              Top Indian Destinations
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: 13, lineHeight: 2 }}>
              <li>Goa • Coastal & Beaches</li>
              <li>Jaipur & Udaipur • Royal Heritage</li>
              <li>Manali & Ladakh • Himalayan Escapes</li>
              <li>Munnar & Alleppey • Kerala Backwaters</li>
              <li>Varanasi & Rishikesh • Spiritual Serenity</li>
            </ul>
          </div>

          {/* Col 3: Core Architecture Highlights */}
          <div>
            <h4 style={{ fontSize: 14, fontWeight: 700, color: '#F1F5F9', marginBottom: 16 }}>
              Intelligent Engine
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: 13, lineHeight: 2 }}>
              <li>⚡ 100% Offline GIS Vector Map Engine</li>
              <li>🎯 Multi-Criteria Heuristic Scoring & Knapsack Solver</li>
              <li>🗺️ 2-Opt Traveling Salesperson (TSP) Route Minimizer</li>
              <li>💰 Minimum Cash Flow Group Debt Simplifier</li>
              <li>🔒 Zero External APIs — Deterministic Local Datasets</li>
            </ul>
          </div>

          {/* Col 4: Engineering Team */}
          <div>
            <h4 style={{ fontSize: 14, fontWeight: 700, color: '#F1F5F9', marginBottom: 16 }}>
              Engineering Team
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: 13, lineHeight: 2 }}>
              <li><strong>Lasya</strong> — Frontend & Design Systems</li>
              <li><strong>Nikhitha</strong> — Travel & Booking Systems</li>
              <li><strong>Lakshmi Kala</strong> — AI & Planning Algorithms</li>
              <li><strong>Mounika</strong> — Backend Architecture & Database</li>
              <li><strong>Kalyani</strong> — Admin, Analytics & DevOps</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: '1px solid #1E293B',
          paddingTop: 24,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
          fontSize: 12
        }}>
          <div>
            © 2026 TRAVELOV Platform. All rights reserved. Built for enterprise travel operations.
          </div>
          <div style={{ display: 'flex', gap: 20 }}>
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Local Transit Schedules</span>
            <span>System Status: Healthy</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
