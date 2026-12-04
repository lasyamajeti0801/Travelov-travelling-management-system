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
    <div style={{ backgroundColor: '#0B1120', minHeight: '100vh', padding: '36px 24px', color: '#F8FAFC' }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        {/* Header */}
        <div style={{ marginBottom: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
              <Badge variant="success">Simulated Gateway</Badge>
              <span style={{ fontSize: 13, color: '#94A3B8' }}>Zero Real Money Charged • Instant Authorization</span>
            </div>
            <h1 style={{ fontSize: 28, fontWeight: 800, margin: 0, color: '#FFFFFF' }}>
              Checkout & Trip Reservation
            </h1>
          </div>
          <Button variant="outline" onClick={onBackToItinerary}>
            ← Back to Itinerary
          </Button>
        </div>

        {confirmedBooking ? (
          /* Confirmation Success Card */
          <div style={{
            backgroundColor: '#1E293B',
            borderRadius: 16,
            padding: 40,
            textAlign: 'center',
            border: '1px solid #10B981',
            boxShadow: '0 20px 25px -5px rgba(0,0,0,0.5)'
          }}>
            <div style={{ fontSize: 56, marginBottom: 16 }}>🎉</div>
            <h2 style={{ fontSize: 28, fontWeight: 800, color: '#FFFFFF', margin: '0 0 8px' }}>
              Simulated Booking Confirmed!
            </h2>
            <p style={{ fontSize: 14, color: '#94A3B8', marginBottom: 24 }}>
              Your hotel stay, flights, and activities are reserved and confirmed.
            </p>

            <div style={{
              display: 'inline-block',
              backgroundColor: '#0F172A',
              padding: '16px 32px',
              borderRadius: 12,
              border: '1px solid #334155',
              marginBottom: 28
            }}>
              <div style={{ fontSize: 12, color: '#94A3B8', letterSpacing: 0.5 }}>BOOKING REFERENCE CODE</div>
              <div style={{ fontSize: 28, fontWeight: 800, color: '#38BDF8', letterSpacing: 1.5, marginTop: 4 }}>
                {confirmedBooking.referenceCode}
              </div>
              <div style={{ fontSize: 12, color: '#10B981', marginTop: 4 }}>
                Transaction ID: {confirmedBooking.transactionId} • Total Paid: ₹{confirmedBooking.totalPaid.toLocaleString('en-IN')}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
              <Button variant="outline" onClick={() => window.print()}>
                🖨️ Print Trip Voucher
              </Button>
              <Button variant="primary" onClick={onBackToItinerary}>
                Back to Trip Hub
              </Button>
            </div>
          </div>
        ) : (
          /* Checkout Layout */
          <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 28 }}>
            {/* Left: Items Breakdown & Payment Method */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              {/* Selected Services */}
              <div style={{
                backgroundColor: '#1E293B',
                borderRadius: 14,
                padding: 24,
                border: '1px solid #334155'
              }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, margin: '0 0 16px', color: '#F1F5F9' }}>
                  Trip Items Summary ({items.length} Components)
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {items.map(item => (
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
                        <div style={{ fontSize: 14, fontWeight: 600, color: '#F8FAFC' }}>{item.title}</div>
                        <div style={{ fontSize: 12, color: '#94A3B8', marginTop: 2 }}>
                          Qty: {item.quantity} × ₹{item.unitPrice.toLocaleString('en-IN')}
                        </div>
                      </div>
                      <div style={{ fontSize: 15, fontWeight: 700, color: '#38BDF8' }}>
                        ₹{item.totalPrice.toLocaleString('en-IN')}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Payment Method Selector */}
              <div style={{
                backgroundColor: '#1E293B',
                borderRadius: 14,
                padding: 24,
                border: '1px solid #334155'
              }}>
                <h3 style={{ fontSize: 16, fontWeight: 700, margin: '0 0 16px', color: '#F1F5F9' }}>
                  Select Payment Method
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
                  <div
                    onClick={() => setPaymentMethod('SIMULATED_UPI')}
                    style={{
                      padding: 16,
                      borderRadius: 10,
                      backgroundColor: paymentMethod === 'SIMULATED_UPI' ? '#1E3A5F' : '#0F172A',
                      border: `1px solid ${paymentMethod === 'SIMULATED_UPI' ? '#38BDF8' : '#334155'}`,
                      cursor: 'pointer',
                      textAlign: 'center'
                    }}
                  >
                    <div style={{ fontSize: 24, marginBottom: 6 }}>📱</div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: '#FFF' }}>Simulated UPI</div>
                    <div style={{ fontSize: 11, color: '#94A3B8' }}>GPay / PhonePe</div>
                  </div>

                  <div
                    onClick={() => setPaymentMethod('SIMULATED_CARD')}
                    style={{
                      padding: 16,
                      borderRadius: 10,
                      backgroundColor: paymentMethod === 'SIMULATED_CARD' ? '#1E3A5F' : '#0F172A',
                      border: `1px solid ${paymentMethod === 'SIMULATED_CARD' ? '#38BDF8' : '#334155'}`,
                      cursor: 'pointer',
                      textAlign: 'center'
                    }}
                  >
                    <div style={{ fontSize: 24, marginBottom: 6 }}>💳</div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: '#FFF' }}>Credit / Debit</div>
                    <div style={{ fontSize: 11, color: '#94A3B8' }}>Visa / RuPay / MC</div>
                  </div>

                  <div
                    onClick={() => setPaymentMethod('TRAVELOV_WALLET')}
                    style={{
                      padding: 16,
                      borderRadius: 10,
                      backgroundColor: paymentMethod === 'TRAVELOV_WALLET' ? '#1E3A5F' : '#0F172A',
                      border: `1px solid ${paymentMethod === 'TRAVELOV_WALLET' ? '#38BDF8' : '#334155'}`,
                      cursor: 'pointer',
                      textAlign: 'center'
                    }}
                  >
                    <div style={{ fontSize: 24, marginBottom: 6 }}>🪙</div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: '#FFF' }}>Travelov Wallet</div>
                    <div style={{ fontSize: 11, color: '#10B981' }}>₹{walletBalance.toLocaleString('en-IN')} avail</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Bill Calculation & Pay Button */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {/* Promo Coupon Form */}
              <div style={{
                backgroundColor: '#1E293B',
                borderRadius: 14,
                padding: 20,
                border: '1px solid #334155'
              }}>
                <h4 style={{ fontSize: 14, fontWeight: 700, margin: '0 0 10px', color: '#F1F5F9' }}>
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
                      padding: '8px 12px',
                      borderRadius: 6,
                      backgroundColor: '#0F172A',
                      color: '#FFF',
                      border: '1px solid #334155',
                      fontSize: 13,
                      textTransform: 'uppercase'
                    }}
                  />
                  <Button variant="outline" size="sm" type="submit">
                    Apply
                  </Button>
                </form>
                {couponMessage && (
                  <div style={{
                    fontSize: 12,
                    marginTop: 8,
                    color: couponApplied ? '#10B981' : '#F87171'
                  }}>
                    {couponMessage}
                  </div>
                )}
              </div>

              {/* Price Breakdown */}
              <div style={{
                backgroundColor: '#1E293B',
                borderRadius: 14,
                padding: 24,
                border: '1px solid #334155'
              }}>
                <h4 style={{ fontSize: 15, fontWeight: 700, margin: '0 0 16px', color: '#F1F5F9' }}>
                  Price Summary
                </h4>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13, color: '#94A3B8' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Subtotal</span>
                    <span style={{ color: '#F1F5F9' }}>₹{subtotal.toLocaleString('en-IN')}</span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>GST & Travel Taxes (12%)</span>
                    <span style={{ color: '#F1F5F9' }}>₹{taxAmount.toLocaleString('en-IN')}</span>
                  </div>

                  {discountAmount > 0 && (
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: '#10B981' }}>
                      <span>Promotional Discount</span>
                      <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                    </div>
                  )}

                  <div style={{
                    borderTop: '1px solid #334155',
                    paddingTop: 12,
                    marginTop: 6,
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 18,
                    fontWeight: 800,
                    color: '#FFFFFF'
                  }}>
                    <span>Net Payable</span>
                    <span style={{ color: '#38BDF8' }}>₹{netTotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <div style={{ marginTop: 24 }}>
                  <Button
                    variant="primary"
                    size="lg"
                    style={{ width: '100%' }}
                    onClick={handleConfirmPayment}
                    disabled={isProcessing}
                  >
                    {isProcessing ? 'Processing Transaction...' : `Pay ₹${netTotal.toLocaleString('en-IN')} & Confirm`}
                  </Button>
                </div>

                <div style={{ fontSize: 11, textAlign: 'center', color: '#64748B', marginTop: 12 }}>
                  🔒 Simulated Payment Sandbox • No actual money charged
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
