import React, { useState } from 'react';
import { Button, Badge } from '@travelov/ui';

export const PartnerKycProfilePage: React.FC = () => {
  const [profile, setProfile] = useState({
    businessName: 'Goa Coastal Hospitality & Fleet Services LLP',
    gstin: '30AAACG1234A1Z5',
    pan: 'AAACG1234A',
    tourismLicense: 'GOA-TOUR-2024-8842',
    contactPerson: 'Savio Fernandes',
    contactEmail: 'savio@goacoastal.in',
    contactPhone: '+91 98221 44556',
    address: 'Plot 42, Fort Aguada Road, Candolim, Bardez, Goa 403515',
    bankName: 'HDFC Bank Ltd',
    accountNumber: '•••• •••• 9842',
    ifsc: 'HDFC0001234'
  });

  const [toast, setToast] = useState<string | null>(null);

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    setToast('Business profile and verified banking details updated.');
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Toast Alert */}
      {toast && (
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
          <span>✓ {toast}</span>
          <button onClick={() => setToast(null)} style={{ background: 'none', border: 'none', color: '#FFF', cursor: 'pointer' }}>✕</button>
        </div>
      )}

      {/* Header Banner */}
      <div style={{
        backgroundColor: '#1E293B',
        borderRadius: 12,
        padding: 24,
        border: '1px solid #334155',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
            <Badge variant="success">Merchant Verified</Badge>
            <span style={{ fontSize: 12, color: '#94A3B8' }}>KYC Level 2 Approved</span>
          </div>
          <h2 style={{ fontSize: 22, fontWeight: 800, margin: 0, color: '#FFFFFF' }}>
            Commercial Merchant Profile & KYC Verification
          </h2>
          <p style={{ fontSize: 13, color: '#94A3B8', margin: '4px 0 0' }}>
            Verified legal credentials for direct traveler booking disbursements.
          </p>
        </div>
      </div>

      <form onSubmit={handleUpdate} style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        {/* Section 1: Business Identification */}
        <div style={{
          backgroundColor: '#1E293B',
          borderRadius: 12,
          padding: 24,
          border: '1px solid #334155'
        }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, margin: '0 0 18px', color: '#FFFFFF' }}>
            1. Legal Entity & Tax Registrations
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>
                Registered Legal Entity
              </label>
              <input
                type="text"
                value={profile.businessName}
                onChange={e => setProfile({ ...profile, businessName: e.target.value })}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: 8,
                  backgroundColor: '#0F172A',
                  color: '#FFF',
                  border: '1px solid #334155'
                }}
              />
            </div>

            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>
                GSTIN
              </label>
              <input
                type="text"
                value={profile.gstin}
                disabled
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: 8,
                  backgroundColor: '#0B1120',
                  color: '#10B981',
                  border: '1px solid #334155',
                  fontFamily: 'monospace'
                }}
              />
            </div>

            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>
                State Tourism Board License
              </label>
              <input
                type="text"
                value={profile.tourismLicense}
                disabled
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: 8,
                  backgroundColor: '#0B1120',
                  color: '#38BDF8',
                  border: '1px solid #334155',
                  fontFamily: 'monospace'
                }}
              />
            </div>
          </div>
        </div>

        {/* Section 2: Contact Person */}
        <div style={{
          backgroundColor: '#1E293B',
          borderRadius: 12,
          padding: 24,
          border: '1px solid #334155'
        }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, margin: '0 0 18px', color: '#FFFFFF' }}>
            2. Primary Contact & Operational Base
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, marginBottom: 20 }}>
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>
                Operational Manager
              </label>
              <input
                type="text"
                value={profile.contactPerson}
                onChange={e => setProfile({ ...profile, contactPerson: e.target.value })}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: 8,
                  backgroundColor: '#0F172A',
                  color: '#FFF',
                  border: '1px solid #334155'
                }}
              />
            </div>

            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>
                Official Email
              </label>
              <input
                type="email"
                value={profile.contactEmail}
                onChange={e => setProfile({ ...profile, contactEmail: e.target.value })}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: 8,
                  backgroundColor: '#0F172A',
                  color: '#FFF',
                  border: '1px solid #334155'
                }}
              />
            </div>

            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>
                Emergency Dispatch Helpline
              </label>
              <input
                type="text"
                value={profile.contactPhone}
                onChange={e => setProfile({ ...profile, contactPhone: e.target.value })}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: 8,
                  backgroundColor: '#0F172A',
                  color: '#FFF',
                  border: '1px solid #334155'
                }}
              />
            </div>
          </div>

          <div>
            <label style={{ fontSize: 12, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>
              Registered Office Address
            </label>
            <input
              type="text"
              value={profile.address}
              onChange={e => setProfile({ ...profile, address: e.target.value })}
              style={{
                width: '100%',
                padding: '10px 14px',
                borderRadius: 8,
                backgroundColor: '#0F172A',
                color: '#FFF',
                border: '1px solid #334155'
              }}
            />
          </div>
        </div>

        {/* Section 3: Bank Details */}
        <div style={{
          backgroundColor: '#1E293B',
          borderRadius: 12,
          padding: 24,
          border: '1px solid #334155'
        }}>
          <h3 style={{ fontSize: 16, fontWeight: 700, margin: '0 0 18px', color: '#FFFFFF' }}>
            3. Bank Settlement Account
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>
                Bank Name
              </label>
              <input
                type="text"
                value={profile.bankName}
                disabled
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: 8,
                  backgroundColor: '#0B1120',
                  color: '#CBD5E1',
                  border: '1px solid #334155'
                }}
              />
            </div>

            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>
                Current Account Number
              </label>
              <input
                type="text"
                value={profile.accountNumber}
                disabled
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: 8,
                  backgroundColor: '#0B1120',
                  color: '#CBD5E1',
                  border: '1px solid #334155',
                  fontFamily: 'monospace'
                }}
              />
            </div>

            <div>
              <label style={{ fontSize: 12, fontWeight: 600, color: '#94A3B8', display: 'block', marginBottom: 6 }}>
                IFSC Code
              </label>
              <input
                type="text"
                value={profile.ifsc}
                disabled
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: 8,
                  backgroundColor: '#0B1120',
                  color: '#10B981',
                  border: '1px solid #334155',
                  fontFamily: 'monospace'
                }}
              />
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Button variant="primary" type="submit">
            Save Profile Changes
          </Button>
        </div>
      </form>
    </div>
  );
};
