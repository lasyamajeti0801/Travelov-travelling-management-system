import React from 'react';
import { Badge } from '@travelov/ui';

export const DashboardOverviewPage: React.FC = () => {
  const kpiMetrics = [
    {
      label: 'Gross Merchandise Value (GMV)',
      value: '₹1,24,85,600',
      change: '+18.4% this month',
      isPositive: true,
      icon: '💎'
    },
    {
      label: 'Confirmed Bookings',
      value: '1,482',
      change: '+12.6% vs last week',
      isPositive: true,
      icon: '🎫'
    },
    {
      label: 'Registered Travelers',
      value: '8,940',
      change: '+420 new users',
      isPositive: true,
      icon: '👥'
    },
    {
      label: 'Algorithmic Optimization Plans',
      value: '14,210',
      change: '100% Offline Heuristics',
      isPositive: true,
      icon: '⚡'
    }
  ];

  const enginePerformance = [
    {
      engine: 'Local GIS Vector Graph',
      metric: '350 Vertices • 820 Edges',
      latency: '3.2 ms avg Dijkstra lookup',
      status: 'OPERATIONAL'
    },
    {
      engine: '2-Opt TSP Route Optimizer',
      metric: 'Up to 15 stops / day',
      latency: '12.4 ms convergence',
      status: 'OPERATIONAL'
    },
    {
      engine: '0/1 Knapsack Budget Solver',
      metric: 'Exact DP Matrix Optimization',
      latency: '5.8 ms allocation',
      status: 'OPERATIONAL'
    },
    {
      engine: 'Min-Cash-Flow Split Engine',
      metric: 'N-Person Greedy Net Balance',
      latency: '1.1 ms debt simplification',
      status: 'OPERATIONAL'
    }
  ];

  const recentTransactions = [
    {
      id: 'BKG-HYD-GOA-1092',
      user: 'Rahul Sharma',
      trip: 'Hyderabad ➔ Goa 5-Day',
      amount: '₹48,900',
      paymentMethod: 'Travelov Wallet',
      status: 'CONFIRMED',
      timestamp: '10 mins ago'
    },
    {
      id: 'BKG-BLR-MNL-2041',
      user: 'Priya Iyer',
      trip: 'Bengaluru ➔ Manali 6-Day',
      amount: '₹62,400',
      paymentMethod: 'Simulated UPI',
      status: 'CONFIRMED',
      timestamp: '25 mins ago'
    },
    {
      id: 'BKG-DEL-JPR-3088',
      user: 'Amit Verma',
      trip: 'Delhi ➔ Jaipur 3-Day',
      amount: '₹28,500',
      paymentMethod: 'Simulated NetBanking',
      status: 'CONFIRMED',
      timestamp: '1 hour ago'
    },
    {
      id: 'BKG-BOM-KER-4120',
      user: 'Ananya Roy',
      trip: 'Mumbai ➔ Munnar & Alleppey 4-Day',
      amount: '₹54,000',
      paymentMethod: 'Simulated Card',
      status: 'CONFIRMED',
      timestamp: '2 hours ago'
    }
  ];

  return (
    <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 28 }}>
      {/* KPI Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
        {kpiMetrics.map((kpi, idx) => (
          <div
            key={idx}
            style={{
              backgroundColor: '#1E293B',
              borderRadius: 12,
              padding: 20,
              border: '1px solid #334155'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <span style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600 }}>{kpi.label}</span>
              <span style={{ fontSize: 22 }}>{kpi.icon}</span>
            </div>
            <div style={{ fontSize: 26, fontWeight: 800, color: '#FFFFFF', marginBottom: 6 }}>
              {kpi.value}
            </div>
            <div style={{ fontSize: 12, color: '#10B981', fontWeight: 600 }}>
              {kpi.change}
            </div>
          </div>
        ))}
      </div>

      {/* 2-Column Section: Engine Status & Active Destination Breakdown */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 24 }}>
        {/* Algorithmic Engine Health */}
        <div style={{
          backgroundColor: '#1E293B',
          borderRadius: 12,
          padding: 24,
          border: '1px solid #334155'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <div>
              <h3 style={{ fontSize: 16, fontWeight: 700, margin: 0, color: '#FFFFFF' }}>
                Deterministic Engine Health & Latency
              </h3>
              <p style={{ fontSize: 12, color: '#94A3B8', margin: '4px 0 0' }}>
                All engines operate purely in-memory with zero external API dependencies
              </p>
            </div>
            <Badge variant="success">All Systems Normal</Badge>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {enginePerformance.map((eng, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '12px 16px',
                  backgroundColor: '#0F172A',
                  borderRadius: 8,
                  border: '1px solid #334155'
                }}
              >
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: '#F8FAFC' }}>
                    {eng.engine}
                  </div>
                  <div style={{ fontSize: 12, color: '#94A3B8', marginTop: 2 }}>
                    {eng.metric}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: '#38BDF8' }}>
                    {eng.latency}
                  </div>
                  <Badge variant="success">
                    {eng.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Destination Volume */}
        <div style={{
          backgroundColor: '#1E293B',
          borderRadius: 12,
          padding: 24,
          border: '1px solid #334155'
        }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, margin: '0 0 16px', color: '#FFFFFF' }}>
            Top Active Indian Destinations
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              { name: 'Goa (North & South)', count: '482 trips', pct: 85, color: '#0284C7' },
              { name: 'Manali & Rohtang', count: '315 trips', pct: 65, color: '#38BDF8' },
              { name: 'Jaipur & Udaipur', count: '290 trips', pct: 58, color: '#F59E0B' },
              { name: 'Kerala (Munnar / Alleppey)', count: '240 trips', pct: 48, color: '#10B981' },
              { name: 'Varanasi Ghats & Sarnath', count: '175 trips', pct: 35, color: '#8B5CF6' }
            ].map((dest, idx) => (
              <div key={idx}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
                  <span style={{ fontWeight: 600, color: '#F1F5F9' }}>{dest.name}</span>
                  <span style={{ color: '#94A3B8' }}>{dest.count}</span>
                </div>
                <div style={{ width: '100%', height: 8, backgroundColor: '#0F172A', borderRadius: 4, overflow: 'hidden' }}>
                  <div style={{ width: `${dest.pct}%`, height: '100%', backgroundColor: dest.color, borderRadius: 4 }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Dispatches / Bookings Table */}
      <div style={{
        backgroundColor: '#1E293B',
        borderRadius: 12,
        padding: 24,
        border: '1px solid #334155'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, margin: 0, color: '#FFFFFF' }}>
            Recent Platform Bookings & Settlements
          </h3>
          <span style={{ fontSize: 12, color: '#94A3B8' }}>Auto-updating via PostgreSQL state machine</span>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #334155', color: '#94A3B8' }}>
                <th style={{ padding: '12px 16px' }}>Booking ID</th>
                <th style={{ padding: '12px 16px' }}>Traveler</th>
                <th style={{ padding: '12px 16px' }}>Route / Trip</th>
                <th style={{ padding: '12px 16px' }}>Amount</th>
                <th style={{ padding: '12px 16px' }}>Payment Method</th>
                <th style={{ padding: '12px 16px' }}>Status</th>
                <th style={{ padding: '12px 16px' }}>Time</th>
              </tr>
            </thead>
            <tbody>
              {recentTransactions.map((tx, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid #1E293B' }}>
                  <td style={{ padding: '14px 16px', fontWeight: 700, color: '#38BDF8' }}>{tx.id}</td>
                  <td style={{ padding: '14px 16px', color: '#F1F5F9' }}>{tx.user}</td>
                  <td style={{ padding: '14px 16px', color: '#CBD5E1' }}>{tx.trip}</td>
                  <td style={{ padding: '14px 16px', fontWeight: 700, color: '#FFFFFF' }}>{tx.amount}</td>
                  <td style={{ padding: '14px 16px', color: '#94A3B8' }}>{tx.paymentMethod}</td>
                  <td style={{ padding: '14px 16px' }}>
                    <Badge variant="success">{tx.status}</Badge>
                  </td>
                  <td style={{ padding: '14px 16px', color: '#64748B' }}>{tx.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
