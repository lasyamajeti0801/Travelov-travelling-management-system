import React, { useState } from 'react';
import { PartnerSidebar, PartnerTab } from './components/PartnerSidebar';
import { PartnerHeader } from './components/PartnerHeader';
import { PartnerDashboardPage } from './pages/PartnerDashboardPage';
import { HotelInventoryPage } from './pages/HotelInventoryPage';
import { FleetInventoryPage } from './pages/FleetInventoryPage';
import { ActivitiesInventoryPage } from './pages/ActivitiesInventoryPage';
import { PartnerBookingsPage } from './pages/PartnerBookingsPage';
import { PartnerEarningsPage } from './pages/PartnerEarningsPage';
import { PartnerKycProfilePage } from './pages/PartnerKycProfilePage';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<PartnerTab>('dashboard');

  const metaMap: Record<PartnerTab, { title: string; subtitle: string }> = {
    dashboard: {
      title: 'Merchant Dashboard & Operations',
      subtitle: 'Real-time performance, today’s check-in schedule, and inventory metrics'
    },
    hotels: {
      title: 'Accommodations & Room Tiers',
      subtitle: 'Manage hotel listings, pricing per night, guest capacity, and instant availability'
    },
    fleet: {
      title: 'Transit Fleet & Cab Rosters',
      subtitle: 'Manage registered vehicles, chauffeurs, daily base rates, and per-km pricing'
    },
    activities: {
      title: 'Tour Packages & Activities',
      subtitle: 'Manage adventure experiences, certified guides, and group batch limits'
    },
    bookings: {
      title: 'Guest Reservations Ledger',
      subtitle: 'Review incoming traveler bookings, check-in guests, and confirm service fulfillments'
    },
    earnings: {
      title: 'Financial Disbursements & TDS Statements',
      subtitle: 'Track bi-weekly NEFT settlements, platform service fees, and withholding tax certificates'
    },
    profile: {
      title: 'Business Credentials & KYC',
      subtitle: 'Official registered entity data, GSTIN verification, and bank settlement coordinates'
    }
  };

  const currentMeta = metaMap[activeTab];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#0B1120', color: '#F8FAFC' }}>
      {/* Sidebar */}
      <PartnerSidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        partnerName="Goa Coastal Hospitality LLP"
      />

      {/* Main Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflowX: 'hidden' }}>
        <PartnerHeader
          title={currentMeta.title}
          subtitle={currentMeta.subtitle}
        />

        <main style={{ flex: 1, overflowY: 'auto' }}>
          {activeTab === 'dashboard' && <PartnerDashboardPage onNavigateTab={setActiveTab} />}
          {activeTab === 'hotels' && <HotelInventoryPage />}
          {activeTab === 'fleet' && <FleetInventoryPage />}
          {activeTab === 'activities' && <ActivitiesInventoryPage />}
          {activeTab === 'bookings' && <PartnerBookingsPage />}
          {activeTab === 'earnings' && <PartnerEarningsPage />}
          {activeTab === 'profile' && <PartnerKycProfilePage />}
        </main>
      </div>
    </div>
  );
};
