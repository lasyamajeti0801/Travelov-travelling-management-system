import React, { useState } from 'react';
import { Button, Badge } from '@travelov/ui';

interface PayoutRecord {
  id: string;
  partnerName: string;
  serviceType: 'HOTEL' | 'FLEET' | 'ACTIVITY';
  grossAmount: number;
  commissionFee: number;
  tdsDeducted: number;
  netPayout: number;
  status: 'SETTLED' | 'PENDING';
  transferDate: string;
}

export const FinancialLedgerPage: React.FC = () => {
  const [payouts, setPayouts] = useState<PayoutRecord[]>([
    {
      id: 'PAY-2026-001',
      partnerName: 'Taj Fort Aguada Resort',
      serviceType: 'HOTEL',
      grossAmount: 165000,
      commissionFee: 8250,
      tdsDeducted: 1650,
      netPayout: 155100,
      status: 'SETTLED',
      transferDate: '2026-03-05'
    },
    {
      id: 'PAY-2026-002',
      partnerName: 'Goa Coastal Transport LLP',
      serviceType: 'FLEET',
      grossAmount: 48500,
      commissionFee: 2425,
      tdsDeducted: 485,
      netPayout: 45590,
      status: 'SETTLED',
      transferDate: '2026-03-06'
    },
    {
      id: 'PAY-2026-003',
      partnerName: 'Grand Hyatt Bambolim',
      serviceType: 'HOTEL',
      grossAmount: 94000,
      commissionFee: 4700,
      tdsDeducted: 940,
      netPayout: 88360,
      status: 'PENDING',
      transferDate: '2026-03-10'
    },
    {
      id: 'PAY-2026-004',
      partnerName: 'Manali Adventure Expeditions',
      serviceType: 'ACTIVITY',
      grossAmount: 32000,
      commissionFee: 1600,
      tdsDeducted: 320,
      netPayout: 30080,
      status: 'PENDING',
      transferDate: '2026-03-10'
    }
  ]);

  const [feedback, setFeedback] = useState<string | null>(null);

  const handleSettlePayout = (id: string) => {
    setPayouts(prev => prev.map(p => {
      if (p.id === id) {
        setFeedback(`Dispatched NEFT transfer of ₹${p.netPayout.toLocaleString('en-IN')} to ${p.partnerName}`);
        return { ...p, status: 'SETTLED' };
      }
      return p;
    }));
    setTimeout(() => setFeedback(null), 3500);
  };

  return (
    <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Toast */}
      {feedback && (
        <div style={{
          backgroundColor: '#10B981',
          color: '#FFFFFF',
          padding: '12px 20px',
          borderRadius: 8,
          fontSize: 14,
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <span>✓ {feedback}</span>
          <button onClick={() => setFeedback(null)} style={{ background: 'none', border: 'none', color: '#FFF', cursor: 'pointer' }}>✕</button>
        </div>
      )}

      {/* Financial Overview KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
        <div style={{ backgroundColor: '#1E293B', borderRadius: 12, padding: 20, border: '1px solid #334155' }}>
          <div style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, marginBottom: 8 }}>Total Settled GMV</div>
          <div style={{ fontSize: 24, fontWeight: 800, color: '#FFFFFF' }}>₹1,24,85,600</div>
          <div style={{ fontSize: 12, color: '#10B981', marginTop: 4 }}>+18.4% month-over-month</div>
        </div>

        <div style={{ backgroundColor: '#1E293B', borderRadius: 12, padding: 20, border: '1px solid #334155' }}>
          <div style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, marginBottom: 8 }}>Net Platform Commission (5%)</div>
          <div style={{ fontSize: 24, fontWeight: 800, color: '#38BDF8' }}>₹6,24,280</div>
          <div style={{ fontSize: 12, color: '#38BDF8', marginTop: 4 }}>Gross operational revenue</div>
        </div>

        <div style={{ backgroundColor: '#1E293B', borderRadius: 12, padding: 20, border: '1px solid #334155' }}>
          <div style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, marginBottom: 8 }}>User Wallet Balances (Liability)</div>
          <div style={{ fontSize: 24, fontWeight: 800, color: '#F59E0B' }}>₹18,42,500</div>
          <div style={{ fontSize: 12, color: '#F59E0B', marginTop: 4 }}>Stored in escrow ledger</div>
        </div>

        <div style={{ backgroundColor: '#1E293B', borderRadius: 12, padding: 20, border: '1px solid #334155' }}>
          <div style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600, marginBottom: 8 }}>Total Refunds Processed</div>
          <div style={{ fontSize: 24, fontWeight: 800, color: '#EF4444' }}>₹1,12,400</div>
          <div style={{ fontSize: 12, color: '#94A3B8', marginTop: 4 }}>0.89% refund rate</div>
        </div>
      </div>

      {/* Partner Payout Dispatches */}
      <div style={{
        backgroundColor: '#1E293B',
        borderRadius: 12,
        padding: 24,
        border: '1px solid #334155'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <div>
            <h3 style={{ fontSize: 16, fontWeight: 700, margin: 0, color: '#FFFFFF' }}>
              Commercial Partner Settlements & Payouts
            </h3>
            <p style={{ fontSize: 12, color: '#94A3B8', margin: '4px 0 0' }}>
              Automated NEFT dispatch batching with 1% TDS and 5% platform fee deduction
            </p>
          </div>
          <Badge variant="primary">Bi-Weekly Settlement Cycle</Badge>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #334155', color: '#94A3B8' }}>
                <th style={{ padding: '12px 16px' }}>Payout ID</th>
                <th style={{ padding: '12px 16px' }}>Partner Entity</th>
                <th style={{ padding: '12px 16px' }}>Service</th>
                <th style={{ padding: '12px 16px' }}>Gross Revenue</th>
                <th style={{ padding: '12px 16px' }}>Platform Fee (5%)</th>
                <th style={{ padding: '12px 16px' }}>TDS (1%)</th>
                <th style={{ padding: '12px 16px' }}>Net Transfer</th>
                <th style={{ padding: '12px 16px' }}>Status</th>
                <th style={{ padding: '12px 16px', textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {payouts.map(p => (
                <tr key={p.id} style={{ borderBottom: '1px solid #1E293B' }}>
                  <td style={{ padding: '14px 16px', fontWeight: 700, color: '#38BDF8' }}>{p.id}</td>
                  <td style={{ padding: '14px 16px', fontWeight: 600, color: '#F1F5F9' }}>{p.partnerName}</td>
                  <td style={{ padding: '14px 16px' }}>
                    <Badge variant="neutral">{p.serviceType}</Badge>
                  </td>
                  <td style={{ padding: '14px 16px', color: '#CBD5E1' }}>₹{p.grossAmount.toLocaleString('en-IN')}</td>
                  <td style={{ padding: '14px 16px', color: '#EF4444' }}>-₹{p.commissionFee.toLocaleString('en-IN')}</td>
                  <td style={{ padding: '14px 16px', color: '#F59E0B' }}>-₹{p.tdsDeducted.toLocaleString('en-IN')}</td>
                  <td style={{ padding: '14px 16px', fontWeight: 700, color: '#10B981', fontSize: 14 }}>
                    ₹{p.netPayout.toLocaleString('en-IN')}
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <Badge variant={p.status === 'SETTLED' ? 'success' : 'warning'}>
                      {p.status}
                    </Badge>
                  </td>
                  <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                    {p.status === 'PENDING' ? (
                      <Button variant="primary" size="sm" onClick={() => handleSettlePayout(p.id)}>
                        Dispatch Payout
                      </Button>
                    ) : (
                      <span style={{ fontSize: 12, color: '#64748B' }}>Settled on {p.transferDate}</span>
                    )}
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
