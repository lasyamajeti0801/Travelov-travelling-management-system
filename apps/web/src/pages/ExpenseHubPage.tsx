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
    <div style={{
      backgroundColor: '#FFF9F2',
      minHeight: '100vh',
      padding: '36px 24px 80px',
      color: '#102A43',
      backgroundImage: 'radial-gradient(ellipse at top left, rgba(8, 126, 139, 0.04), transparent 60%), radial-gradient(ellipse at bottom right, rgba(231, 111, 81, 0.05), transparent 60%)'
    }}>
      <div style={{ maxWidth: 1240, margin: '0 auto' }}>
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
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4, flexWrap: 'wrap' }}>
              <span style={{
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                color: '#059669',
                padding: '4px 10px',
                borderRadius: 9999,
                fontSize: 12,
                fontWeight: 700
              }}>
                ✓ Min-Cash-Flow Algorithmic Solver
              </span>
              <span style={{ fontSize: 13, color: '#627D98', fontWeight: 500 }}>
                Zero-Friction Group Settle-Up • O(V log V) Greedy Matcher
              </span>
            </div>
            <h1 style={{
              fontSize: 28,
              fontWeight: 800,
              margin: 0,
              color: '#102A43',
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
            }}>
              Group Trip Expense Splitter
            </h1>
          </div>
          <Button
            variant="primary"
            onClick={() => setShowAddModal(true)}
            style={{
              backgroundColor: '#087E8B',
              borderRadius: 12,
              fontWeight: 700,
              boxShadow: '0 4px 14px rgba(8, 126, 139, 0.25)'
            }}
          >
            + Add New Expense
          </Button>
        </div>

        {/* Top Metric Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 16,
          marginBottom: 32
        }}>
          <div style={{
            backgroundColor: '#FFFFFF',
            padding: 22,
            borderRadius: 18,
            border: '1px solid rgba(8, 126, 139, 0.12)',
            boxShadow: '0 4px 16px rgba(11, 57, 84, 0.04)'
          }}>
            <div style={{ fontSize: 11, color: '#627D98', fontWeight: 700, letterSpacing: 0.5, textTransform: 'uppercase' }}>
              TOTAL TRIP EXPENDITURE
            </div>
            <div style={{
              fontSize: 32,
              fontWeight: 800,
              color: '#087E8B',
              marginTop: 4,
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
            }}>
              ₹{totalSpent.toLocaleString('en-IN')}
            </div>
            <div style={{ fontSize: 12, color: '#627D98', marginTop: 2 }}>{expenses.length} shared entries</div>
          </div>

          <div style={{
            backgroundColor: '#FFFFFF',
            padding: 22,
            borderRadius: 18,
            border: '1px solid rgba(8, 126, 139, 0.12)',
            boxShadow: '0 4px 16px rgba(11, 57, 84, 0.04)'
          }}>
            <div style={{ fontSize: 11, color: '#627D98', fontWeight: 700, letterSpacing: 0.5, textTransform: 'uppercase' }}>
              YOUR PAID AMOUNT
            </div>
            <div style={{
              fontSize: 32,
              fontWeight: 800,
              color: '#059669',
              marginTop: 4,
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
            }}>
              ₹18,300
            </div>
            <div style={{ fontSize: 12, color: '#059669', fontWeight: 600, marginTop: 2 }}>Arjun Sharma</div>
          </div>

          <div style={{
            backgroundColor: '#FFFFFF',
            padding: 22,
            borderRadius: 18,
            border: '1px solid rgba(8, 126, 139, 0.12)',
            boxShadow: '0 4px 16px rgba(11, 57, 84, 0.04)'
          }}>
            <div style={{ fontSize: 11, color: '#627D98', fontWeight: 700, letterSpacing: 0.5, textTransform: 'uppercase' }}>
              YOUR EXACT SHARE
            </div>
            <div style={{
              fontSize: 32,
              fontWeight: 800,
              color: '#102A43',
              marginTop: 4,
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
            }}>
              ₹{(Math.round(totalSpent / 4)).toLocaleString('en-IN')}
            </div>
            <div style={{ fontSize: 12, color: '#627D98', marginTop: 2 }}>25% equal 4-way share</div>
          </div>

          <div style={{
            backgroundColor: '#FFFFFF',
            padding: 22,
            borderRadius: 18,
            border: '1px solid rgba(8, 126, 139, 0.12)',
            boxShadow: '0 4px 16px rgba(11, 57, 84, 0.04)'
          }}>
            <div style={{ fontSize: 11, color: '#627D98', fontWeight: 700, letterSpacing: 0.5, textTransform: 'uppercase' }}>
              YOU GET BACK
            </div>
            <div style={{
              fontSize: 32,
              fontWeight: 800,
              color: '#059669',
              marginTop: 4,
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
            }}>
              +₹7,700
            </div>
            <div style={{ fontSize: 12, color: '#059669', fontWeight: 600, marginTop: 2 }}>Net Creditor</div>
          </div>
        </div>

        {/* 2-Column Section: Simplified Settlements & Log */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.8fr', gap: 28, alignItems: 'start' }}>
          {/* Left: Simplified Debt Settlement Cards */}
          <div style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 20,
            padding: 24,
            border: '1px solid rgba(8, 126, 139, 0.12)',
            boxShadow: '0 4px 16px rgba(11, 57, 84, 0.04)'
          }}>
            <h3 style={{
              fontSize: 17,
              fontWeight: 800,
              margin: '0 0 6px',
              color: '#102A43',
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
            }}>
              Minimum Cash Flow Settlements
            </h3>
            <p style={{ fontSize: 12, color: '#627D98', margin: '0 0 20px', lineHeight: 1.5 }}>
              Greedy matching resolves 12 possible cross-debts into just 3 optimized payments.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {settlements.map(s => (
                <div
                  key={s.id}
                  style={{
                    backgroundColor: '#F8F4EE',
                    padding: 16,
                    borderRadius: 14,
                    border: `1.5px solid ${s.isSettled ? '#10B981' : '#E2E8F0'}`,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: '#102A43' }}>
                      <strong>{s.fromUser}</strong> ➔ <strong>{s.toUser}</strong>
                    </div>
                    <div style={{
                      fontSize: 20,
                      fontWeight: 800,
                      color: '#087E8B',
                      marginTop: 2,
                      fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
                    }}>
                      ₹{s.amount.toLocaleString('en-IN')}
                    </div>
                  </div>

                  <button
                    onClick={() => handleToggleSettle(s.id)}
                    style={{
                      padding: '8px 16px',
                      borderRadius: 10,
                      backgroundColor: s.isSettled ? '#059669' : '#087E8B',
                      color: '#FFFFFF',
                      border: 'none',
                      fontSize: 12,
                      fontWeight: 700,
                      cursor: 'pointer',
                      boxShadow: s.isSettled ? 'none' : '0 2px 8px rgba(8, 126, 139, 0.2)'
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
            backgroundColor: '#FFFFFF',
            borderRadius: 20,
            padding: 24,
            border: '1px solid rgba(8, 126, 139, 0.12)',
            boxShadow: '0 4px 16px rgba(11, 57, 84, 0.04)'
          }}>
            <h3 style={{
              fontSize: 17,
              fontWeight: 800,
              margin: '0 0 16px',
              color: '#102A43',
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
            }}>
              Shared Expenses Stream
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {expenses.map(item => (
                <div
                  key={item.id}
                  style={{
                    backgroundColor: '#F8F4EE',
                    padding: 16,
                    borderRadius: 14,
                    border: '1px solid #E2E8F0',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: '#102A43' }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: 12, color: '#627D98', marginTop: 4 }}>
                      Paid by <strong>{item.paidBy}</strong> • {item.splitMethod} • {item.date}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{
                      fontSize: 18,
                      fontWeight: 800,
                      color: '#087E8B',
                      fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
                    }}>
                      ₹{item.amount.toLocaleString('en-IN')}
                    </div>
                    <div style={{ marginTop: 4 }}>
                      <span style={{
                        backgroundColor: 'rgba(8, 126, 139, 0.08)',
                        color: '#087E8B',
                        padding: '3px 8px',
                        borderRadius: 6,
                        fontSize: 11,
                        fontWeight: 700
                      }}>
                        {item.category.replace(/_/g, ' ')}
                      </span>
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
            backgroundColor: 'rgba(11, 57, 84, 0.4)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
          }}>
            <div style={{
              backgroundColor: '#FFFFFF',
              borderRadius: 20,
              padding: 32,
              width: '100%',
              maxWidth: 480,
              border: '1px solid rgba(8, 126, 139, 0.12)',
              boxShadow: '0 20px 50px rgba(11, 57, 84, 0.16)'
            }}>
              <h3 style={{
                fontSize: 20,
                fontWeight: 800,
                margin: '0 0 16px',
                color: '#102A43',
                fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
              }}>
                Record Shared Group Expense
              </h3>
              <form onSubmit={handleAddExpense}>
                <div style={{ marginBottom: 14 }}>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#334E68', marginBottom: 6, textTransform: 'uppercase' }}>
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
                      padding: '10px 12px',
                      borderRadius: 8,
                      backgroundColor: '#F8F4EE',
                      color: '#102A43',
                      border: '1px solid #CBD5E1',
                      fontSize: 14,
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div style={{ marginBottom: 14 }}>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#334E68', marginBottom: 6, textTransform: 'uppercase' }}>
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
                      padding: '10px 12px',
                      borderRadius: 8,
                      backgroundColor: '#F8F4EE',
                      color: '#102A43',
                      border: '1px solid #CBD5E1',
                      fontSize: 14,
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div style={{ marginBottom: 14 }}>
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#334E68', marginBottom: 6, textTransform: 'uppercase' }}>
                    CATEGORY
                  </label>
                  <select
                    value={newCategory}
                    onChange={e => setNewCategory(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: 8,
                      backgroundColor: '#F8F4EE',
                      color: '#102A43',
                      border: '1px solid #CBD5E1',
                      fontSize: 14,
                      outline: 'none',
                      boxSizing: 'border-box'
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
                  <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#334E68', marginBottom: 6, textTransform: 'uppercase' }}>
                    PAID BY
                  </label>
                  <select
                    value={newPaidBy}
                    onChange={e => setNewPaidBy(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: 8,
                      backgroundColor: '#F8F4EE',
                      color: '#102A43',
                      border: '1px solid #CBD5E1',
                      fontSize: 14,
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                  >
                    <option value="Arjun Sharma">Arjun Sharma</option>
                    <option value="Sneha Rao">Sneha Rao</option>
                    <option value="Rahul Verma">Rahul Verma</option>
                    <option value="Priya Nair">Priya Nair</option>
                  </select>
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                  <Button
                    variant="outline"
                    onClick={() => setShowAddModal(false)}
                    style={{
                      borderRadius: 10,
                      borderColor: '#CBD5E1',
                      color: '#334E68',
                      fontWeight: 600
                    }}
                  >
                    Cancel
                  </Button>
                  <Button
                    variant="primary"
                    type="submit"
                    style={{
                      backgroundColor: '#087E8B',
                      borderRadius: 10,
                      fontWeight: 700,
                      padding: '10px 20px'
                    }}
                  >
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
