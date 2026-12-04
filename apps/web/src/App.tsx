import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { TripWizardPage, TripWizardData } from './pages/TripWizardPage';
import { ItineraryViewPage } from './pages/ItineraryViewPage';
import { InternalMapPage } from './pages/InternalMapPage';
import { CatalogExplorePage } from './pages/CatalogExplorePage';
import { CheckoutBookingPage } from './pages/CheckoutBookingPage';
import { ExpenseHubPage } from './pages/ExpenseHubPage';
import { GroupHubPage } from './pages/GroupHubPage';
import { WalletPage } from './pages/WalletPage';

export const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<string>('home');
  const [walletBalance, setWalletBalance] = useState<number>(2500);

  // Default active trip (Hyderabad to Goa reference scenario)
  const [activeTrip, setActiveTrip] = useState({
    title: '5-Day Coastal Adventure in Goa',
    originCity: 'Hyderabad',
    destinationCity: 'Goa',
    durationDays: 5,
    travelerCount: 4,
    totalBudget: 50000
  });

  const handleStartPlanningFromHome = (data?: {
    origin: string;
    destination: string;
    days: number;
    travelers: number;
    budget: number;
  }) => {
    if (data) {
      setActiveTrip({
        title: `${data.days}-Day Adventure in ${data.destination}`,
        originCity: data.origin,
        destinationCity: data.destination,
        durationDays: data.days,
        travelerCount: data.travelers,
        totalBudget: data.budget
      });
    }
    setCurrentView('wizard');
  };

  const handleWizardComplete = (wizardData: TripWizardData) => {
    setActiveTrip({
      title: wizardData.title,
      originCity: wizardData.originCity,
      destinationCity: wizardData.destinationCity,
      durationDays: 5,
      travelerCount: wizardData.travelerCount,
      totalBudget: wizardData.totalBudget
    });
    setCurrentView('itinerary');
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      minHeight: '100vh',
      backgroundColor: '#FFF9F2',
      fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
      color: '#102A43'
    }}>
      {/* Top Navigation */}
      <Navbar
        currentView={currentView}
        onNavigate={view => setCurrentView(view)}
        walletBalance={walletBalance}
        userName="Arjun Sharma"
        onSearch={() => setCurrentView('explore')}
      />

      {/* Main View Router */}
      <main style={{ flex: 1 }}>
        {currentView === 'home' && (
          <HomePage
            onStartPlanning={handleStartPlanningFromHome}
            onExploreDestination={_city => {
              setCurrentView('explore');
            }}
          />
        )}

        {currentView === 'wizard' && (
          <TripWizardPage
            initialData={{
              originCity: activeTrip.originCity,
              destinationCity: activeTrip.destinationCity,
              travelerCount: activeTrip.travelerCount,
              totalBudget: activeTrip.totalBudget
            }}
            onComplete={handleWizardComplete}
            onCancel={() => setCurrentView('home')}
          />
        )}

        {currentView === 'itinerary' && (
          <ItineraryViewPage
            tripData={activeTrip}
            onProceedToCheckout={() => setCurrentView('checkout')}
            onViewVectorMap={() => setCurrentView('map')}
            onViewExpenses={() => setCurrentView('expenses')}
            onViewPolls={() => setCurrentView('group')}
          />
        )}

        {currentView === 'map' && (
          <InternalMapPage
            onBackToItinerary={() => setCurrentView('itinerary')}
          />
        )}

        {currentView === 'explore' && (
          <CatalogExplorePage
            initialCity={activeTrip.destinationCity}
            onSelectItem={() => setCurrentView('itinerary')}
          />
        )}

        {currentView === 'checkout' && (
          <CheckoutBookingPage
            walletBalance={walletBalance}
            onBookingConfirmed={() => {
              // Deduct credits if wallet was used or update state
            }}
            onBackToItinerary={() => setCurrentView('itinerary')}
          />
        )}

        {currentView === 'expenses' && (
          <ExpenseHubPage />
        )}

        {currentView === 'group' && (
          <GroupHubPage />
        )}

        {currentView === 'wallet' && (
          <WalletPage
            balance={walletBalance}
            onTopUp={amt => setWalletBalance(prev => prev + amt)}
          />
        )}
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
};
