import React from 'react';
import { Badge, Button } from '@travelov/ui';

export const PartnerEarningsPage: React.FC = () => {
  const payoutHistory = [
    {
      id: 'PAY-2026-001',
      period: '16 Feb 2026 – 28 Feb 2026',
      grossAmount: 165000,
      platformFee: 8250,
      tds: 1650,
      netPaid: 155100,
      utr: 'HDFCN26065910243',
      date: '05 Mar 2026',
      status: 'SETTLED'
    },
    {
      id: 'PAY-2026-002',
      period: '01 Feb 2026 – 15 Feb 2026',
      grossAmount: 142000,
      platformFee: 7100,
      tds: 1420,
      netPaid: 133480,
      utr: 'HDFCN26050182910',
      date: '20 Feb 2026',
      status: 'SETTLED'
    },
    {
      id: 'PAY-2026-003',
      period: '01 Mar 2026 – 15 Mar 2026 (Ongoing)',
      grossAmount: 48500,
      platformFee: 2425,
      tds: 485,
      netPaid: 45590,
      utr: 'Pending Dispatch',
      date: 'Expected 18 Mar 2026',
      status: 'PROCESSING'
    }
  ];

  return (
    <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Earnings Overview Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
        <div style={{ backgroundColor: '#1E293B', borderRadius: 12, padding: 20, border: '1px solid #334155' }}>
          <div style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, marginBottom: 8 }}>Total Settled To Date</div>
          <div style={{ fontSize: 24, fontWeight: 800, color: '#10B981' }}>₹2,88,580</div>
          <div style={{ fontSize: 12, color: '#94A3B8', marginTop: 4 }}>Processed across 2 batches</div>
        </div>

        <div style={{ backgroundColor: '#1E293B', borderRadius: 12, padding: 20, border: '1px solid #334155' }}>
          <div style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, marginBottom: 8 }}>Pending Next Payout</div>
          <div style={{ fontSize: 24, fontWeight: 800, color: '#38BDF8' }}>₹45,590</div>
          <div style={{ fontSize: 12, color: '#38BDF8', marginTop: 4 }}>Disbursement on 18 Mar</div>
        </div>

        <div style={{ backgroundColor: '#1E293B', borderRadius: 12, padding: 20, border: '1px solid #334155' }}>
          <div style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, marginBottom: 8 }}>Platform Commission (5%)</div>
          <div style={{ fontSize: 24, fontWeight: 800, color: '#F1F5F9' }}>₹17,775</div>
          <div style={{ fontSize: 12, color: '#64748B', marginTop: 4 }}>Standard Travelov SaaS fee</div>
        </div>

        <div style={{ backgroundColor: '#1E293B', borderRadius: 12, padding: 20, border: '1px solid #334155' }}>
          <div style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, marginBottom: 8 }}>TDS Deducted (1%)</div>
          <div style={{ fontSize: 24, fontWeight: 800, color: '#F59E0B' }}>₹3,555</div>
          <div style={{ fontSize: 12, color: '#F59E0B', marginTop: 4 }}>Form 16A available</div>
        </div>
      </div>

      {/* Payouts Table */}
      <div style={{
        backgroundColor: '#1E293B',
        borderRadius: 12,
        padding: 24,
        border: '1px solid #334155'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, margin: 0, color: '#FFFFFF' }}>
              Bi-Weekly NEFT Payout Records
            </h3>
            <p style={{ fontSize: 12, color: '#94A3B8', margin: '4px 0 0' }}>
              Direct bank transfers to registered HDFC Bank account
            </p>
          </div>
          <Button variant="outline" size="sm">
            📄 Export Payout Statement
          </Button>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #334155', color: '#94A3B8' }}>
                <th style={{ padding: '12px 16px' }}>Payout ID</th>
                <th style={{ padding: '12px 16px' }}>Cycle Period</th>
                <th style={{ padding: '12px 16px' }}>Gross Revenue</th>
                <th style={{ padding: '12px 16px' }}>Platform Fee (5%)</th>
                <th style={{ padding: '12px 16px' }}>TDS (1%)</th>
                <th style={{ padding: '12px 16px' }}>Net Transferred</th>
                <th style={{ padding: '12px 16px' }}>Bank UTR / Status</th>
                <th style={{ padding: '12px 16px' }}>Date</th>
              </tr>
            </thead>
            <tbody>
              {payoutHistory.map(pay => (
                <tr key={pay.id} style={{ borderBottom: '1px solid #1E293B' }}>
                  <td style={{ padding: '14px 16px', fontWeight: 700, color: '#38BDF8' }}>{pay.id}</td>
                  <td style={{ padding: '14px 16px', color: '#F1F5F9' }}>{pay.period}</td>
                  <td style={{ padding: '14px 16px', color: '#CBD5E1' }}>₹{pay.grossAmount.toLocaleString('en-IN')}</td>
                  <td style={{ padding: '14px 16px', color: '#EF4444' }}>-₹{pay.platformFee.toLocaleString('en-IN')}</td>
                  <td style={{ padding: '14px 16px', color: '#F59E0B' }}>-₹{pay.tds.toLocaleString('en-IN')}</td>
                  <td style={{ padding: '14px 16px', fontWeight: 700, color: '#10B981', fontSize: 15 }}>
                    ₹{pay.netPaid.toLocaleString('en-IN')}
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <div style={{ fontFamily: 'monospace', fontSize: 11, color: '#CBD5E1' }}>{pay.utr}</div>
                    <Badge variant={pay.status === 'SETTLED' ? 'success' : 'warning'}>
                      {pay.status}
                    </Badge>
                  </td>
                  <td style={{ padding: '14px 16px', color: '#64748B' }}>{pay.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
