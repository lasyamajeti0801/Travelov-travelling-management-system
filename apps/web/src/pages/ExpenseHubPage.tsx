import React, { useState } from 'react';
import { Button, Badge } from '@travelov/ui';

export interface ExpenseRecord {
  id: string;
  title: string;
  category: string;
  amount: number;
  paidBy: string;
  splitMethod: string;
  date: string;
}

export interface SettlementRecord {
  id: string;
  fromUser: string;
  toUser: string;
  amount: number;
  isSettled: boolean;
}

export const ExpenseHubPage: React.FC = () => {
  const [expenses, setExpenses] = useState<ExpenseRecord[]>([
    {
      id: 'e1',
      title: 'Taj Fort Aguada Advance Booking',
      category: 'HOTEL',
      amount: 16500,
      paidBy: 'Arjun Sharma',
      splitMethod: 'EQUAL (4 ways)',
      date: '2026-10-15'
    },
    {
      id: 'e2',
      title: 'Dinner at Fisherman’s Wharf',
      category: 'FOOD_DINING',
      amount: 4200,
      paidBy: 'Sneha Rao',
      splitMethod: 'EQUAL (4 ways)',
      date: '2026-10-15'
    },
    {
      id: 'e3',
      title: 'Water Sports Adventure Pass (Baga)',
      category: 'ACTIVITIES',
      amount: 4800,
      paidBy: 'Rahul Verma',
      splitMethod: 'EQUAL (4 ways)',
      date: '2026-10-16'
    },
    {
      id: 'e4',
      title: 'Airport Taxi Cabs to Resort',
      category: 'TRANSPORT',
      amount: 1800,
      paidBy: 'Arjun Sharma',
      splitMethod: 'EQUAL (4 ways)',
      date: '2026-10-15'
    }
  ]);

  const [settlements, setSettlements] = useState<SettlementRecord[]>([
    { id: 's1', fromUser: 'Priya Nair', toUser: 'Arjun Sharma', amount: 5675, isSettled: false },
    { id: 's2', fromUser: 'Rahul Verma', toUser: 'Arjun Sharma', amount: 2025, isSettled: false },
    { id: 's3', fromUser: 'Rahul Verma', toUser: 'Sneha Rao', amount: 925, isSettled: true }
  ]);

  // Modal State
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newAmount, setNewAmount] = useState('');
  const [newCategory, setNewCategory] = useState('FOOD_DINING');
  const [newPaidBy, setNewPaidBy] = useState('Arjun Sharma');

  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newAmount) return;

    const amt = parseFloat(newAmount);
    const added: ExpenseRecord = {
      id: `e-${Date.now()}`,
      title: newTitle.trim(),
      category: newCategory,
      amount: amt,
      paidBy: newPaidBy,
      splitMethod: 'EQUAL (4 ways)',
      date: new Date().toISOString().split('T')[0]!
    };

    setExpenses(prev => [added, ...prev]);
    setShowAddModal(false);
    setNewTitle('');
    setNewAmount('');
  };

  const handleToggleSettle = (id: string) => {
    setSettlements(prev =>
      prev.map(s => (s.id === id ? { ...s, isSettled: !s.isSettled } : s))
    );
  };

  return (
    <div style={{ backgroundColor: '#0B1120', minHeight: '100vh', padding: '36px 24px', color: '#F8FAFC' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 32,
          flexWrap: 'wrap',
          gap: 16
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
              <Badge variant="success">Min-Cash-Flow Algorithmic Solver</Badge>
              <span style={{ fontSize: 13, color: '#94A3B8' }}>Zero-Friction Group Settle-Up</span>
            </div>
            <h1 style={{ fontSize: 28, fontWeight: 800, margin: 0, color: '#FFFFFF' }}>
              Group Trip Expense Splitter
            </h1>
          </div>
          <Button variant="primary" onClick={() => setShowAddModal(true)}>
            + Add New Expense
          </Button>
        </div>

        {/* Top Metric Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 16,
          marginBottom: 32
        }}>
          <div style={{ backgroundColor: '#1E293B', padding: 20, borderRadius: 12, border: '1px solid #334155' }}>
            <div style={{ fontSize: 12, color: '#94A3B8', fontWeight: 600 }}>TOTAL TRIP EXPENDITURE</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: '#38BDF8', marginTop: 4 }}>
              ₹{totalSpent.toLocaleString('en-IN')}
            </div>
            <div style={{ fontSize: 12, color: '#64748B', marginTop: 2 }}>{expenses.length} shared entries</div>
          </div>

          <div style={{ backgroundColor: '#1E293B', padding: 20, borderRadius: 12, border: '1px solid #334155' }}>
            <div style={{ fontSize: 12, color: '#94A3B8', fontWeight: 600 }}>YOUR PAID AMOUNT</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: '#10B981', marginTop: 4 }}>
              ₹18,300
            </div>
            <div style={{ fontSize: 12, color: '#10B981', marginTop: 2 }}>Arjun Sharma</div>
          </div>

          <div style={{ backgroundColor: '#1E293B', padding: 20, borderRadius: 12, border: '1px solid #334155' }}>
            <div style={{ fontSize: 12, color: '#94A3B8', fontWeight: 600 }}>YOUR EXACT SHARE</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: '#F1F5F9', marginTop: 4 }}>
              ₹{(Math.round(totalSpent / 4)).toLocaleString('en-IN')}
            </div>
            <div style={{ fontSize: 12, color: '#64748B', marginTop: 2 }}>25% equal share</div>
          </div>

          <div style={{ backgroundColor: '#1E293B', padding: 20, borderRadius: 12, border: '1px solid #334155' }}>
            <div style={{ fontSize: 12, color: '#94A3B8', fontWeight: 600 }}>YOU GET BACK</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: '#10B981', marginTop: 4 }}>
              +₹7,700
            </div>
            <div style={{ fontSize: 12, color: '#10B981', marginTop: 2 }}>Net Creditor</div>
          </div>
        </div>

        {/* 2-Column Section: Simplified Settlements & Log */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.8fr', gap: 28, alignItems: 'start' }}>
          {/* Left: Simplified Debt Settlement Cards */}
          <div style={{
            backgroundColor: '#1E293B',
            borderRadius: 14,
            padding: 24,
            border: '1px solid #334155'
          }}>
            <h3 style={{ fontSize: 17, fontWeight: 700, margin: '0 0 6px', color: '#FFFFFF' }}>
              Minimum Cash Flow Settlements
            </h3>
            <p style={{ fontSize: 12, color: '#94A3B8', margin: '0 0 20px' }}>
              Greedy matching resolves 12 possible cross-debts into just 3 optimized payments.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {settlements.map(s => (
                <div
                  key={s.id}
                  style={{
                    backgroundColor: '#0F172A',
                    padding: 16,
                    borderRadius: 10,
                    border: `1px solid ${s.isSettled ? '#10B981' : '#334155'}`,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: '#F8FAFC' }}>
                      <strong>{s.fromUser}</strong> ➔ <strong>{s.toUser}</strong>
                    </div>
                    <div style={{ fontSize: 18, fontWeight: 800, color: '#38BDF8', marginTop: 2 }}>
                      ₹{s.amount.toLocaleString('en-IN')}
                    </div>
                  </div>

                  <button
                    onClick={() => handleToggleSettle(s.id)}
                    style={{
                      padding: '6px 14px',
                      borderRadius: 6,
                      backgroundColor: s.isSettled ? '#10B981' : '#0284C7',
                      color: '#FFF',
                      border: 'none',
                      fontSize: 12,
                      fontWeight: 600,
                      cursor: 'pointer'
                    }}
                  >
                    {s.isSettled ? '✓ Settled' : 'Mark Paid'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Expenses History Stream */}
          <div style={{
            backgroundColor: '#1E293B',
            borderRadius: 14,
            padding: 24,
            border: '1px solid #334155'
          }}>
            <h3 style={{ fontSize: 17, fontWeight: 700, margin: '0 0 16px', color: '#FFFFFF' }}>
              Shared Expenses Stream
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {expenses.map(item => (
                <div
                  key={item.id}
                  style={{
                    backgroundColor: '#0F172A',
                    padding: 16,
                    borderRadius: 10,
                    border: '1px solid #334155',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 600, color: '#F1F5F9' }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: 12, color: '#94A3B8', marginTop: 4 }}>
                      Paid by <strong>{item.paidBy}</strong> • {item.splitMethod} • {item.date}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: 18, fontWeight: 800, color: '#38BDF8' }}>
                      ₹{item.amount.toLocaleString('en-IN')}
                    </div>
                    <div style={{ marginTop: 4 }}>
                      <Badge variant="neutral">
                        {item.category.replace(/_/g, ' ')}
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Add Expense Modal */}
        {showAddModal && (
          <div style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.7)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
          }}>
            <div style={{
              backgroundColor: '#1E293B',
              borderRadius: 16,
              padding: 28,
              width: '100%',
              maxWidth: 480,
              border: '1px solid #334155',
              boxShadow: '0 20px 25px -5px rgba(0,0,0,0.5)'
            }}>
              <h3 style={{ fontSize: 20, fontWeight: 700, margin: '0 0 16px', color: '#FFF' }}>
                Record Shared Group Expense
              </h3>
              <form onSubmit={handleAddExpense}>
                <div style={{ marginBottom: 14 }}>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#94A3B8', marginBottom: 6 }}>
                    EXPENSE TITLE
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Scuba Diving Tickets"
                    value={newTitle}
                    onChange={e => setNewTitle(e.target.value)}
                    required
                    style={{
                      width: '100%',
                      padding: 10,
                      borderRadius: 6,
                      backgroundColor: '#0F172A',
                      color: '#FFF',
                      border: '1px solid #334155',
                      fontSize: 14
                    }}
                  />
                </div>

                <div style={{ marginBottom: 14 }}>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#94A3B8', marginBottom: 6 }}>
                    AMOUNT (INR)
                  </label>
                  <input
                    type="number"
                    placeholder="e.g. 3500"
                    value={newAmount}
                    onChange={e => setNewAmount(e.target.value)}
                    required
                    style={{
                      width: '100%',
                      padding: 10,
                      borderRadius: 6,
                      backgroundColor: '#0F172A',
                      color: '#FFF',
                      border: '1px solid #334155',
                      fontSize: 14
                    }}
                  />
                </div>

                <div style={{ marginBottom: 14 }}>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#94A3B8', marginBottom: 6 }}>
                    CATEGORY
                  </label>
                  <select
                    value={newCategory}
                    onChange={e => setNewCategory(e.target.value)}
                    style={{
                      width: '100%',
                      padding: 10,
                      borderRadius: 6,
                      backgroundColor: '#0F172A',
                      color: '#FFF',
                      border: '1px solid #334155',
                      fontSize: 14
                    }}
                  >
                    <option value="FOOD_DINING">Food & Dining</option>
                    <option value="TRANSPORT">Transport & Cabs</option>
                    <option value="HOTEL">Hotel & Stays</option>
                    <option value="ACTIVITIES">Activities & Passes</option>
                    <option value="MISCELLANEOUS">Miscellaneous</option>
                  </select>
                </div>

                <div style={{ marginBottom: 24 }}>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#94A3B8', marginBottom: 6 }}>
                    PAID BY
                  </label>
                  <select
                    value={newPaidBy}
                    onChange={e => setNewPaidBy(e.target.value)}
                    style={{
                      width: '100%',
                      padding: 10,
                      borderRadius: 6,
                      backgroundColor: '#0F172A',
                      color: '#FFF',
                      border: '1px solid #334155',
                      fontSize: 14
                    }}
                  >
                    <option value="Arjun Sharma">Arjun Sharma</option>
                    <option value="Sneha Rao">Sneha Rao</option>
                    <option value="Rahul Verma">Rahul Verma</option>
                    <option value="Priya Nair">Priya Nair</option>
                  </select>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                  <Button variant="outline" onClick={() => setShowAddModal(false)}>
                    Cancel
                  </Button>
                  <Button variant="primary" type="submit">
                    Save Expense
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
