import React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}

export * from './App';
export * from './components/Navbar';
export * from './components/Footer';
export * from './pages/HomePage';
export * from './pages/TripWizardPage';
export * from './pages/ItineraryViewPage';
export * from './pages/InternalMapPage';
export * from './pages/CatalogExplorePage';
export * from './pages/CheckoutBookingPage';
export * from './pages/ExpenseHubPage';
export * from './pages/GroupHubPage';
export * from './pages/WalletPage';
