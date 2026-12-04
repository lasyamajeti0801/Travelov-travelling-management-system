import React, { useState } from 'react';
import { Button, Badge } from '@travelov/ui';

export interface LedgerItem {
  id: string;
  type: 'CREDIT' | 'DEBIT';
  amount: number;
  description: string;
  balanceAfter: number;
  date: string;
}

export interface WalletPageProps {
  balance?: number;
  onTopUp?: (amount: number) => void;
}

export const WalletPage: React.FC<WalletPageProps> = ({
  balance = 2500,
  onTopUp
}) => {
  const [currentBalance, setCurrentBalance] = useState(balance);
  const [customAmount, setCustomAmount] = useState('');
  const [ledger, setLedger] = useState<LedgerItem[]>([
    {
      id: 'l1',
      type: 'CREDIT',
      amount: 2500,
      description: 'Travelov Welcome Bonus Credits',
      balanceAfter: 2500,
      date: '2026-09-09'
    }
  ]);

  const handleAddFunds = (amt: number) => {
    if (amt <= 0) return;
    const newBal = currentBalance + amt;
    const entry: LedgerItem = {
      id: `l-${Date.now()}`,
      type: 'CREDIT',
      amount: amt,
      description: `Wallet top-up via Simulated UPI`,
      balanceAfter: newBal,
      date: new Date().toISOString().split('T')[0]!
    };

    setCurrentBalance(newBal);
    setLedger(prev => [entry, ...prev]);
    if (onTopUp) onTopUp(amt);
    setCustomAmount('');
  };

  return (
    <div style={{ backgroundColor: '#0B1120', minHeight: '100vh', padding: '36px 24px', color: '#F8FAFC' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
            <Badge variant="success">Travelov Credits</Badge>
            <span style={{ fontSize: 13, color: '#94A3B8' }}>Zero Expiry • 100% Instant Simulated Checkout</span>
          </div>
          <h1 style={{ fontSize: 28, fontWeight: 800, margin: 0, color: '#FFFFFF' }}>
            Travelov Wallet & Transaction Ledger
          </h1>
        </div>

        {/* 2-Column: Balance & Top-up Card / Ledger Table */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.8fr', gap: 28, alignItems: 'start' }}>
          {/* Left: Balance Card */}
          <div style={{
            backgroundColor: '#1E293B',
            borderRadius: 16,
            padding: 28,
            border: '1px solid #334155',
            boxShadow: '0 20px 25px -5px rgba(0,0,0,0.5)'
          }}>
            <div style={{ fontSize: 13, color: '#94A3B8', fontWeight: 600 }}>AVAILABLE BALANCE</div>
            <div style={{ fontSize: 40, fontWeight: 800, color: '#38BDF8', marginTop: 4, marginBottom: 16 }}>
              ₹{currentBalance.toLocaleString('en-IN')}
            </div>

            <div style={{
              padding: 14,
              backgroundColor: '#0F172A',
              borderRadius: 8,
              border: '1px solid #334155',
              fontSize: 13,
              color: '#CBD5E1',
              marginBottom: 24
            }}>
              💡 Use credits for instant 1-click booking without entering card or UPI details.
            </div>

            {/* Quick Top-up buttons */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#94A3B8', marginBottom: 8 }}>
                QUICK TOP-UP AMOUNT
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
                {[500, 1000, 2500, 5000].map(amt => (
                  <button
                    key={amt}
                    onClick={() => handleAddFunds(amt)}
                    style={{
                      padding: '8px 4px',
                      borderRadius: 6,
                      backgroundColor: '#0F172A',
                      color: '#38BDF8',
                      border: '1px solid #0284C7',
                      fontSize: 12,
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    +₹{amt}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Amount */}
            <form onSubmit={e => { e.preventDefault(); handleAddFunds(parseFloat(customAmount)); }}>
              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  type="number"
                  placeholder="Custom ₹ Amount"
                  value={customAmount}
                  onChange={e => setCustomAmount(e.target.value)}
                  style={{
                    flex: 1,
                    padding: '8px 12px',
                    borderRadius: 6,
                    backgroundColor: '#0F172A',
                    color: '#FFF',
                    border: '1px solid #334155',
                    fontSize: 13
                  }}
                />
                <Button variant="primary" size="sm" type="submit">
                  Add Funds
                </Button>
              </div>
            </form>
          </div>

          {/* Right: Ledger History */}
          <div style={{
            backgroundColor: '#1E293B',
            borderRadius: 16,
            padding: 24,
            border: '1px solid #334155'
          }}>
            <h3 style={{ fontSize: 16, fontWeight: 700, margin: '0 0 16px', color: '#F1F5F9' }}>
              Transaction Audit Trail
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {ledger.map(item => (
                <div
                  key={item.id}
                  style={{
                    padding: 14,
                    backgroundColor: '#0F172A',
                    borderRadius: 8,
                    border: '1px solid #334155',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: '#F8FAFC' }}>
                      {item.description}
                    </div>
                    <div style={{ fontSize: 11, color: '#94A3B8', marginTop: 2 }}>
                      {item.date} • Post Balance: ₹{item.balanceAfter.toLocaleString('en-IN')}
                    </div>
                  </div>
                  <div style={{
                    fontSize: 16,
                    fontWeight: 800,
                    color: item.type === 'CREDIT' ? '#10B981' : '#F87171'
                  }}>
                    {item.type === 'CREDIT' ? '+' : '-'}₹{item.amount.toLocaleString('en-IN')}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
