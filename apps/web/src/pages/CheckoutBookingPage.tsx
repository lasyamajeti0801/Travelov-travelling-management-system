import React, { useState } from 'react';
import { Button, Badge } from '@travelov/ui';

export interface CheckoutBookingPageProps {
  onBookingConfirmed: (referenceCode: string) => void;
  onBackToItinerary: () => void;
  walletBalance?: number;
}

export const CheckoutBookingPage: React.FC<CheckoutBookingPageProps> = ({
  onBookingConfirmed,
  onBackToItinerary,
  walletBalance = 2500
}) => {
  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(false);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [couponMessage, setCouponMessage] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'SIMULATED_UPI' | 'SIMULATED_CARD' | 'TRAVELOV_WALLET'>('SIMULATED_UPI');
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<{
    referenceCode: string;
    totalPaid: number;
    transactionId: string;
  } | null>(null);

  const items = [
    {
      id: 'item-1',
      serviceType: 'FLIGHT',
      title: 'Return Flights: HYD ⇄ GOI (IndiGo 6E-542/543)',
      quantity: 4,
      unitPrice: 7400,
      totalPrice: 29600
    },
    {
      id: 'item-2',
      serviceType: 'HOTEL',
      title: 'Taj Fort Aguada Resort & Spa (4 Nights, 2 Deluxe Rooms)',
      quantity: 2,
      unitPrice: 8250,
      totalPrice: 16500
    },
    {
      id: 'item-3',
      serviceType: 'ACTIVITY',
      title: 'Baga Beach 5-in-1 Watersports Package',
      quantity: 4,
      unitPrice: 1200,
      totalPrice: 4800
    }
  ];

  const subtotal = items.reduce((sum, i) => sum + i.totalPrice, 0);
  const taxAmount = Math.round(subtotal * 0.12); // 12% GST
  const grossTotal = subtotal + taxAmount;
  const netTotal = Math.max(0, grossTotal - discountAmount);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = couponCode.trim().toUpperCase();
    if (clean === 'EXPLOREINDIA15') {
      const disc = Math.min(Math.round(grossTotal * 0.15), 2500);
      setDiscountAmount(disc);
      setCouponApplied(true);
      setCouponMessage('Coupon EXPLOREINDIA15 applied! 15% discount up to ₹2,500.');
    } else if (clean === 'FIRSTTRIP') {
      setDiscountAmount(500);
      setCouponApplied(true);
      setCouponMessage('Coupon FIRSTTRIP applied! Flat ₹500 off.');
    } else {
      setCouponMessage('Invalid or expired coupon code. Try EXPLOREINDIA15');
    }
  };

  const handleConfirmPayment = () => {
    setIsProcessing(true);

    setTimeout(() => {
      const refCode = `TRV-${Math.floor(1000 + Math.random() * 9000)}-${Math.floor(1000 + Math.random() * 9000)}`;
      const txn = `TXN-${Date.now().toString().slice(-6)}`;
      setConfirmedBooking({
        referenceCode: refCode,
        totalPaid: netTotal,
        transactionId: txn
      });
      setIsProcessing(false);
      onBookingConfirmed(refCode);
    }, 1200);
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
        <div style={{ marginBottom: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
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
                ✓ Simulated Gateway
              </span>
              <span style={{ fontSize: 13, color: '#627D98', fontWeight: 500 }}>
                Zero Real Money Charged • Instant Authorization Sandbox
              </span>
            </div>
            <h1 style={{
              fontSize: 28,
              fontWeight: 800,
              margin: 0,
              color: '#102A43',
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
            }}>
              Checkout & Trip Reservation
            </h1>
          </div>
          <Button
            variant="outline"
            onClick={onBackToItinerary}
            style={{
              borderRadius: 12,
              borderColor: '#CBD5E1',
              color: '#334E68',
              fontWeight: 700,
              backgroundColor: '#FFFFFF'
            }}
          >
            ← Back to Itinerary
          </Button>
        </div>

        {confirmedBooking ? (
          /* Confirmation Success Card */
          <div style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 24,
            padding: 48,
            textAlign: 'center',
            border: '2px solid #10B981',
            boxShadow: '0 20px 40px rgba(16, 185, 129, 0.12)'
          }}>
            <div style={{ fontSize: 60, marginBottom: 16 }}>🎉</div>
            <h2 style={{
              fontSize: 30,
              fontWeight: 800,
              color: '#102A43',
              margin: '0 0 8px',
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
            }}>
              Simulated Booking Confirmed!
            </h2>
            <p style={{ fontSize: 15, color: '#486581', marginBottom: 28 }}>
              Your hotel stay, flights, and activities are reserved and confirmed in your itinerary.
            </p>

            <div style={{
              display: 'inline-block',
              backgroundColor: '#F8F4EE',
              padding: '20px 36px',
              borderRadius: 18,
              border: '1px solid #E2E8F0',
              marginBottom: 32
            }}>
              <div style={{ fontSize: 11, color: '#627D98', letterSpacing: 0.8, fontWeight: 700, textTransform: 'uppercase' }}>
                BOOKING REFERENCE CODE
              </div>
              <div style={{
                fontSize: 32,
                fontWeight: 800,
                color: '#087E8B',
                letterSpacing: 2,
                marginTop: 4,
                fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
              }}>
                {confirmedBooking.referenceCode}
              </div>
              <div style={{ fontSize: 13, color: '#059669', fontWeight: 600, marginTop: 6 }}>
                Transaction ID: {confirmedBooking.transactionId} • Total Paid: ₹{confirmedBooking.totalPaid.toLocaleString('en-IN')}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: 14 }}>
              <Button
                variant="outline"
                onClick={() => window.print()}
                style={{
                  borderRadius: 12,
                  borderColor: '#CBD5E1',
                  color: '#334E68',
                  fontWeight: 700,
                  padding: '12px 24px'
                }}
              >
                🖨️ Print Trip Voucher
              </Button>
              <Button
                variant="primary"
                onClick={onBackToItinerary}
                style={{
                  backgroundColor: '#087E8B',
                  borderRadius: 12,
                  fontWeight: 700,
                  padding: '12px 28px',
                  boxShadow: '0 4px 14px rgba(8, 126, 139, 0.25)'
                }}
              >
                Back to Trip Hub
              </Button>
            </div>
          </div>
        ) : (
          /* Checkout Layout */
          <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 28, alignItems: 'start' }}>
            {/* Left: Items Breakdown & Payment Method */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              {/* Selected Services */}
              <div style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 20,
                padding: 26,
                border: '1px solid rgba(8, 126, 139, 0.12)',
                boxShadow: '0 4px 16px rgba(11, 57, 84, 0.04)'
              }}>
                <h3 style={{
                  fontSize: 17,
                  fontWeight: 800,
                  margin: '0 0 18px',
                  color: '#102A43',
                  fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
                }}>
                  Trip Items Summary ({items.length} Components)
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {items.map(item => (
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
                          {item.serviceType === 'FLIGHT' ? '✈️ ' : item.serviceType === 'HOTEL' ? '🏨 ' : '🏄 '}
                          {item.title}
                        </div>
                        <div style={{ fontSize: 12, color: '#627D98', marginTop: 3 }}>
                          Qty: {item.quantity} × ₹{item.unitPrice.toLocaleString('en-IN')}
                        </div>
                      </div>
                      <div style={{ fontSize: 16, fontWeight: 800, color: '#087E8B' }}>
                        ₹{item.totalPrice.toLocaleString('en-IN')}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Payment Method Selector */}
              <div style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 20,
                padding: 26,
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
                  Select Payment Method
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
                  <div
                    onClick={() => setPaymentMethod('SIMULATED_UPI')}
                    style={{
                      padding: '18px 12px',
                      borderRadius: 14,
                      backgroundColor: paymentMethod === 'SIMULATED_UPI' ? 'rgba(8, 126, 139, 0.08)' : '#F8F4EE',
                      border: `2px solid ${paymentMethod === 'SIMULATED_UPI' ? '#087E8B' : '#E2E8F0'}`,
                      cursor: 'pointer',
                      textAlign: 'center',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    <div style={{ fontSize: 28, marginBottom: 6 }}>📱</div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: paymentMethod === 'SIMULATED_UPI' ? '#087E8B' : '#102A43' }}>
                      Simulated UPI
                    </div>
                    <div style={{ fontSize: 11, color: '#627D98', marginTop: 2 }}>GPay / PhonePe</div>
                  </div>

                  <div
                    onClick={() => setPaymentMethod('SIMULATED_CARD')}
                    style={{
                      padding: '18px 12px',
                      borderRadius: 14,
                      backgroundColor: paymentMethod === 'SIMULATED_CARD' ? 'rgba(8, 126, 139, 0.08)' : '#F8F4EE',
                      border: `2px solid ${paymentMethod === 'SIMULATED_CARD' ? '#087E8B' : '#E2E8F0'}`,
                      cursor: 'pointer',
                      textAlign: 'center',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    <div style={{ fontSize: 28, marginBottom: 6 }}>💳</div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: paymentMethod === 'SIMULATED_CARD' ? '#087E8B' : '#102A43' }}>
                      Credit / Debit
                    </div>
                    <div style={{ fontSize: 11, color: '#627D98', marginTop: 2 }}>Visa / RuPay / MC</div>
                  </div>

                  <div
                    onClick={() => setPaymentMethod('TRAVELOV_WALLET')}
                    style={{
                      padding: '18px 12px',
                      borderRadius: 14,
                      backgroundColor: paymentMethod === 'TRAVELOV_WALLET' ? 'rgba(8, 126, 139, 0.08)' : '#F8F4EE',
                      border: `2px solid ${paymentMethod === 'TRAVELOV_WALLET' ? '#087E8B' : '#E2E8F0'}`,
                      cursor: 'pointer',
                      textAlign: 'center',
                      transition: 'all 0.15s ease'
                    }}
                  >
                    <div style={{ fontSize: 28, marginBottom: 6 }}>🪙</div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: paymentMethod === 'TRAVELOV_WALLET' ? '#087E8B' : '#102A43' }}>
                      Travelov Wallet
                    </div>
                    <div style={{ fontSize: 11, color: '#059669', fontWeight: 600, marginTop: 2 }}>
                      ₹{walletBalance.toLocaleString('en-IN')} avail
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Bill Calculation & Pay Button */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {/* Promo Coupon Form */}
              <div style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 20,
                padding: 22,
                border: '1px solid rgba(8, 126, 139, 0.12)',
                boxShadow: '0 4px 16px rgba(11, 57, 84, 0.04)'
              }}>
                <h4 style={{ fontSize: 14, fontWeight: 800, margin: '0 0 10px', color: '#102A43' }}>
                  Have a Coupon?
                </h4>
                <form onSubmit={handleApplyCoupon} style={{ display: 'flex', gap: 8 }}>
                  <input
                    type="text"
                    placeholder="e.g. EXPLOREINDIA15"
                    value={couponCode}
                    onChange={e => setCouponCode(e.target.value)}
                    style={{
                      flex: 1,
                      padding: '10px 14px',
                      borderRadius: 10,
                      backgroundColor: '#F8F4EE',
                      color: '#102A43',
                      border: '1px solid #CBD5E1',
                      fontSize: 13,
                      textTransform: 'uppercase',
                      outline: 'none',
                      fontWeight: 600
                    }}
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    type="submit"
                    style={{
                      borderRadius: 10,
                      borderColor: '#087E8B',
                      color: '#087E8B',
                      fontWeight: 700
                    }}
                  >
                    Apply
                  </Button>
                </form>
                {couponMessage && (
                  <div style={{
                    fontSize: 12,
                    marginTop: 8,
                    fontWeight: 600,
                    color: couponApplied ? '#059669' : '#DC2626'
                  }}>
                    {couponMessage}
                  </div>
                )}
              </div>

              {/* Price Breakdown */}
              <div style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 20,
                padding: 24,
                border: '1px solid rgba(8, 126, 139, 0.12)',
                boxShadow: '0 8px 24px rgba(11, 57, 84, 0.05)'
              }}>
                <h4 style={{
                  fontSize: 16,
                  fontWeight: 800,
                  margin: '0 0 16px',
                  color: '#102A43',
                  fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
                }}>
                  Price Summary
                </h4>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: 13, color: '#486581' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Subtotal</span>
                    <span style={{ color: '#102A43', fontWeight: 600 }}>₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>GST & Travel Taxes (12%)</span>
                    <span style={{ color: '#102A43', fontWeight: 600 }}>₹{taxAmount.toLocaleString('en-IN')}</span>
                  </div>

                  {discountAmount > 0 && (
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: '#059669', fontWeight: 700 }}>
                      <span>Promotional Discount</span>
                      <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                    </div>
                  )}

                  <div style={{
                    borderTop: '1px solid #E2E8F0',
                    paddingTop: 14,
                    marginTop: 4,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    fontSize: 18,
                    fontWeight: 800,
                    color: '#102A43'
                  }}>
                    <span>Net Payable</span>
                    <span style={{
                      fontSize: 26,
                      color: '#087E8B',
                      fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
                    }}>
                      ₹{netTotal.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <div style={{ marginTop: 24 }}>
                  <Button
                    variant="primary"
                    size="lg"
                    style={{
                      width: '100%',
                      background: 'linear-gradient(135deg, #E76F51 0%, #F4A261 100%)',
                      borderRadius: 12,
                      fontWeight: 800,
                      border: 'none',
                      color: '#FFFFFF',
                      boxShadow: '0 8px 20px rgba(231, 111, 81, 0.35)',
                      padding: '14px'
                    }}
                    onClick={handleConfirmPayment}
                    disabled={isProcessing}
                  >
                    {isProcessing ? 'Processing Simulated Transaction...' : `Pay ₹${netTotal.toLocaleString('en-IN')} & Confirm`}
                  </Button>
                </div>

                <div style={{ fontSize: 11, textAlign: 'center', color: '#627D98', marginTop: 14 }}>
                  🔒 Simulated Payment Sandbox • No real money charged
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
