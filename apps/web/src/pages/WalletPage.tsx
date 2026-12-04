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
    <div style={{
      backgroundColor: '#FFF9F2',
      minHeight: '100vh',
      padding: '36px 24px 80px',
      color: '#102A43',
      backgroundImage: 'radial-gradient(ellipse at top left, rgba(8, 126, 139, 0.04), transparent 60%), radial-gradient(ellipse at bottom right, rgba(231, 111, 81, 0.05), transparent 60%)'
    }}>
      <div style={{ maxWidth: 1040, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6, flexWrap: 'wrap' }}>
            <span style={{
              backgroundColor: 'rgba(16, 185, 129, 0.1)',
              color: '#059669',
              padding: '4px 10px',
              borderRadius: 9999,
              fontSize: 12,
              fontWeight: 700
            }}>
              ✓ Travelov Rewards & Credits
            </span>
            <span style={{ fontSize: 13, color: '#627D98', fontWeight: 500 }}>
              Zero Expiry • 100% Instant 1-Click Checkout
            </span>
          </div>
          <h1 style={{
            fontSize: 28,
            fontWeight: 800,
            margin: 0,
            color: '#102A43',
            fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
          }}>
            Travelov Wallet & Transaction Ledger
          </h1>
        </div>

        {/* 2-Column: Balance & Top-up Card / Ledger Table */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.8fr', gap: 28, alignItems: 'start' }}>
          {/* Left: Balance Card */}
          <div style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 20,
            padding: 28,
            border: '1px solid rgba(8, 126, 139, 0.12)',
            boxShadow: '0 8px 24px rgba(11, 57, 84, 0.05)'
          }}>
            <div style={{ fontSize: 12, color: '#627D98', fontWeight: 700, letterSpacing: 0.8, textTransform: 'uppercase' }}>
              AVAILABLE BALANCE
            </div>
            <div style={{
              fontSize: 44,
              fontWeight: 800,
              color: '#087E8B',
              marginTop: 4,
              marginBottom: 16,
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
            }}>
              ₹{currentBalance.toLocaleString('en-IN')}
            </div>

            <div style={{
              padding: 14,
              backgroundColor: '#F8F4EE',
              borderRadius: 12,
              border: '1px solid #E2E8F0',
              fontSize: 13,
              color: '#486581',
              marginBottom: 24,
              lineHeight: 1.5
            }}>
              💡 Use credits for instant 1-click booking without entering card or UPI credentials.
            </div>

            {/* Quick Top-up buttons */}
            <div style={{ marginBottom: 18 }}>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#334E68', marginBottom: 8, textTransform: 'uppercase' }}>
                QUICK TOP-UP AMOUNT
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
                {[500, 1000, 2500, 5000].map(amt => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => handleAddFunds(amt)}
                    style={{
                      padding: '10px 4px',
                      borderRadius: 10,
                      backgroundColor: '#F8F4EE',
                      color: '#087E8B',
                      border: '1.5px solid rgba(8, 126, 139, 0.25)',
                      fontSize: 13,
                      fontWeight: 700,
                      cursor: 'pointer',
                      transition: 'all 0.15s ease'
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
                    padding: '10px 14px',
                    borderRadius: 10,
                    backgroundColor: '#F8F4EE',
                    color: '#102A43',
                    border: '1px solid #CBD5E1',
                    fontSize: 14,
                    outline: 'none',
                    fontWeight: 600
                  }}
                />
                <Button
                  variant="primary"
                  size="sm"
                  type="submit"
                  style={{
                    backgroundColor: '#087E8B',
                    borderRadius: 10,
                    fontWeight: 700,
                    padding: '10px 18px',
                    boxShadow: '0 4px 12px rgba(8, 126, 139, 0.2)'
                  }}
                >
                  Add Funds
                </Button>
              </div>
            </form>
          </div>

          {/* Right: Ledger History */}
          <div style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 20,
            padding: 26,
            border: '1px solid rgba(8, 126, 139, 0.12)',
            boxShadow: '0 8px 24px rgba(11, 57, 84, 0.05)'
          }}>
            <h3 style={{
              fontSize: 17,
              fontWeight: 800,
              margin: '0 0 16px',
              color: '#102A43',
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
            }}>
              Transaction Audit Trail
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {ledger.map(item => (
                <div
                  key={item.id}
                  style={{
                    padding: 16,
                    backgroundColor: '#F8F4EE',
                    borderRadius: 14,
                    border: '1px solid #E2E8F0',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: '#102A43' }}>
                      {item.description}
                    </div>
                    <div style={{ fontSize: 12, color: '#627D98', marginTop: 3 }}>
                      {item.date} • Balance: ₹{item.balanceAfter.toLocaleString('en-IN')}
                    </div>
                  </div>
                  <div style={{
                    fontSize: 17,
                    fontWeight: 800,
                    color: item.type === 'CREDIT' ? '#059669' : '#DC2626',
                    fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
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
