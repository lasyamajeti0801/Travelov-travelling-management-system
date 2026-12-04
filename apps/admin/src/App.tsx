import React, { useState } from 'react';
import { AdminSidebar, AdminTab } from './components/AdminSidebar';
import { AdminHeader } from './components/AdminHeader';
import { DashboardOverviewPage } from './pages/DashboardOverviewPage';
import { UserGovernancePage } from './pages/UserGovernancePage';
import { BookingGovernancePage } from './pages/BookingGovernancePage';
import { SystemConfigsPage } from './pages/SystemConfigsPage';
import { CatalogModerationPage } from './pages/CatalogModerationPage';
import { FinancialLedgerPage } from './pages/FinancialLedgerPage';
import { AuditLogsPage } from './pages/AuditLogsPage';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [globalSearch, setGlobalSearch] = useState('');

  const titlesMap: Record<AdminTab, { title: string; subtitle: string }> = {
    overview: {
      title: 'Operations Dashboard & Analytics',
      subtitle: 'Real-time overview of bookings, GMV, traveler metrics, and local deterministic engine status'
    },
    users: {
      title: 'User & Identity Governance',
      subtitle: 'Manage traveler accounts, commercial partners, RBAC permissions, and wallet balances'
    },
    bookings: {
      title: 'Bookings & Orders Governance',
      subtitle: 'Oversee confirmed reservations, cancellation requests, refunds, and voucher tracking'
    },
    configs: {
      title: 'System & Algorithm Control Center',
      subtitle: 'Tune heuristic AI weights, 2-Opt TSP limits, Knapsack DP steps, and platform commission policies'
    },
    moderation: {
      title: 'Catalog Curation & Review Moderation',
      subtitle: 'Moderate traveler reviews, toggle destination status, and manage offline POI visibility'
    },
    financials: {
      title: 'Financial Ledger & Partner Payouts',
      subtitle: 'Track gross merchandise value, platform revenues, partner disbursements, and wallet liabilities'
    },
    audit: {
      title: 'Platform Audit Trail & Security Logs',
      subtitle: 'Immutable system event log capturing administrative actions, policy adjustments, and rate limits'
    }
  };

  const currentMeta = titlesMap[activeTab];

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#0B1120', color: '#F8FAFC' }}>
      {/* Fixed Admin Navigation Sidebar */}
      <AdminSidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        adminName="Kalyani Admin"
        adminRole="SUPER_ADMIN"
      />

      {/* Main Content Area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, overflowX: 'hidden' }}>
        <AdminHeader
          title={currentMeta.title}
          subtitle={currentMeta.subtitle}
          searchTerm={globalSearch}
          onSearchChange={setGlobalSearch}
        />

        <main style={{ flex: 1, overflowY: 'auto' }}>
          {activeTab === 'overview' && <DashboardOverviewPage />}
          {activeTab === 'users' && <UserGovernancePage />}
          {activeTab === 'bookings' && <BookingGovernancePage />}
          {activeTab === 'configs' && <SystemConfigsPage />}
          {activeTab === 'moderation' && <CatalogModerationPage />}
          {activeTab === 'financials' && <FinancialLedgerPage />}
          {activeTab === 'audit' && <AuditLogsPage />}
        </main>
      </div>
    </div>
  );
};
