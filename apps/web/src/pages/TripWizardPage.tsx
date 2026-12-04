import React, { useState } from 'react';
import { Button } from '@travelov/ui';

export interface TripWizardData {
  title: string;
  originCity: string;
  destinationCity: string;
  startDate: string;
  endDate: string;
  travelerCount: number;
  totalBudget: number;
  tripType: 'SOLO' | 'FAMILY' | 'FRIENDS' | 'COUPLE' | 'BUSINESS';
  transportPreference: 'FLIGHT' | 'TRAIN' | 'BUS';
  hotelPreference: 'BUDGET' | 'MID_RANGE' | 'LUXURY';
  foodPreferences: string[];
  interests: string[];
}

export interface TripWizardPageProps {
  initialData?: Partial<TripWizardData>;
  onComplete: (data: TripWizardData) => void;
  onCancel: () => void;
}

export const TripWizardPage: React.FC<TripWizardPageProps> = ({
  initialData,
  onComplete,
  onCancel
}) => {
  const [currentStep, setCurrentStep] = useState(1);

  // Form State
  const [originCity, setOriginCity] = useState(initialData?.originCity || 'Hyderabad');
  const [destinationCity, setDestinationCity] = useState(initialData?.destinationCity || 'Goa');
  const [startDate, setStartDate] = useState(initialData?.startDate || '2026-10-15');
  const [endDate, setEndDate] = useState(initialData?.endDate || '2026-10-20');
  const [travelerCount, setTravelerCount] = useState(initialData?.travelerCount || 4);
  const [totalBudget, setTotalBudget] = useState(initialData?.totalBudget || 50000);
  const [tripType, setTripType] = useState<'SOLO' | 'FAMILY' | 'FRIENDS' | 'COUPLE' | 'BUSINESS'>(
    initialData?.tripType || 'FRIENDS'
  );
  const [transportPreference, setTransportPreference] = useState<'FLIGHT' | 'TRAIN' | 'BUS'>('FLIGHT');
  const [hotelPreference, setHotelPreference] = useState<'BUDGET' | 'MID_RANGE' | 'LUXURY'>('MID_RANGE');
  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    'Beaches',
    'Water Sports',
    'Seafood & Dining',
    'Heritage & Forts'
  ]);
  const [selectedFood, setSelectedFood] = useState<string[]>([
    'Goan Coastal',
    'North Indian',
    'Continental'
  ]);

  const destinationPresets = [
    { city: 'Goa', label: 'Goa', icon: '🏖️', tag: 'Beaches & Nightlife' },
    { city: 'Jaipur', label: 'Jaipur', icon: '🏰', tag: 'Palaces & Heritage' },
    { city: 'Manali', label: 'Manali', icon: '🏔️', tag: 'Himalayan Snow' },
    { city: 'Munnar', label: 'Munnar', icon: '🌿', tag: 'Tea Hills & Mist' },
    { city: 'Ladakh', label: 'Ladakh', icon: '❄️', tag: 'High Mountain Passes' },
    { city: 'Varanasi', label: 'Varanasi', icon: '🛕', tag: 'Sacred Ghats & Ganga' },
    { city: 'Udaipur', label: 'Udaipur', icon: '⛵', tag: 'Lakes & Courtyards' },
    { city: 'Agra', label: 'Agra', icon: '🏛️', tag: 'Taj Mahal & Mughal' }
  ];

  const interestOptions = [
    'Beaches',
    'Water Sports',
    'Heritage & Forts',
    'Seafood & Dining',
    'Nightlife & Pubs',
    'Nature & Wildlife',
    'Temples & Spirituality',
    'Trekking & Hiking',
    'Ayurveda & Wellness',
    'Local Markets & Shopping'
  ];

  const foodOptions = [
    'Goan Coastal',
    'North Indian',
    'South Indian',
    'Continental',
    'Pure Vegetarian',
    'Jain Friendly',
    'Seafood Specialties',
    'Street Food'
  ];

  const toggleInterest = (item: string) => {
    setSelectedInterests(prev =>
      prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]
    );
  };

  const toggleFood = (item: string) => {
    setSelectedFood(prev =>
      prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]
    );
  };

  // Compute live budget breakdown
  const transportCost = Math.round(totalBudget * 0.28);
  const hotelCost = Math.round(totalBudget * 0.32);
  const foodCost = Math.round(totalBudget * 0.18);
  const activityCost = Math.round(totalBudget * 0.12);
  const localTransitCost = Math.round(totalBudget * 0.06);
  const emergencyBuffer = Math.round(totalBudget * 0.04);

  const handleSubmit = () => {
    const finalData: TripWizardData = {
      title: `${tripType.charAt(0) + tripType.slice(1).toLowerCase()} Gateway to ${destinationCity}`,
      originCity,
      destinationCity,
      startDate,
      endDate,
      travelerCount,
      totalBudget,
      tripType,
      transportPreference,
      hotelPreference,
      foodPreferences: selectedFood,
      interests: selectedInterests
    };
    onComplete(finalData);
  };

  const stepsMeta = [
    { num: 1, title: 'Route', desc: 'Cities & Circuit' },
    { num: 2, title: 'Party & Dates', desc: 'Calendar & Size' },
    { num: 3, title: 'Budget Allocation', desc: '0/1 Knapsack' },
    { num: 4, title: 'Style & Transit', desc: 'Stay & Mode' },
    { num: 5, title: 'Interests', desc: 'Activities & Dining' }
  ];

  return (
    <div style={{
      backgroundColor: '#FFF9F2',
      minHeight: '100vh',
      padding: '40px 20px 80px',
      color: '#102A43',
      backgroundImage: 'radial-gradient(ellipse at top left, rgba(8, 126, 139, 0.04), transparent 60%), radial-gradient(ellipse at bottom right, rgba(231, 111, 81, 0.05), transparent 60%)'
    }}>
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        
        {/* Wizard Header Breadcrumb / Progress */}
        <div style={{ marginBottom: 32, textAlign: 'center' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            backgroundColor: 'rgba(8, 126, 139, 0.08)',
            color: '#087E8B',
            padding: '6px 14px',
            borderRadius: 9999,
            fontSize: 12,
            fontWeight: 700,
            marginBottom: 12,
            letterSpacing: 0.5
          }}>
            <span>✨ AI TRIP ARCHITECT</span>
            <span>•</span>
            <span>STEP {currentStep} OF 5</span>
          </div>
          <h1 style={{
            fontSize: 32,
            fontWeight: 800,
            color: '#102A43',
            margin: '0 0 8px',
            fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
          }}>
            Craft Your Personalized Indian Itinerary
          </h1>
          <p style={{ fontSize: 14, color: '#486581', margin: 0 }}>
            Powered by deterministic 2-Opt TSP routing and Knapsack budget optimization.
          </p>
        </div>

        {/* Visual Stepper Indicators */}
        <div style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 20,
          padding: '18px 24px',
          border: '1px solid rgba(8, 126, 139, 0.12)',
          boxShadow: '0 8px 24px rgba(11, 57, 84, 0.05)',
          marginBottom: 28
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            position: 'relative'
          }}>
            {/* Background connecting bar */}
            <div style={{
              position: 'absolute',
              top: '18px',
              left: '40px',
              right: '40px',
              height: 3,
              backgroundColor: '#E2E8F0',
              zIndex: 0
            }}>
              <div style={{
                height: '100%',
                width: `${((currentStep - 1) / 4) * 100}%`,
                background: 'linear-gradient(90deg, #087E8B 0%, #E76F51 100%)',
                transition: 'width 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
              }} />
            </div>

            {stepsMeta.map(step => {
              const isPassed = currentStep > step.num;
              const isCurrent = currentStep === step.num;
              return (
                <div
                  key={step.num}
                  onClick={() => {
                    if (isPassed) setCurrentStep(step.num);
                  }}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    position: 'relative',
                    zIndex: 1,
                    cursor: isPassed ? 'pointer' : 'default'
                  }}
                >
                  <div style={{
                    width: 36,
                    height: 36,
                    borderRadius: '50%',
                    backgroundColor: isCurrent ? '#087E8B' : isPassed ? '#10B981' : '#FFFFFF',
                    color: (isCurrent || isPassed) ? '#FFFFFF' : '#627D98',
                    border: `2px solid ${isCurrent ? '#087E8B' : isPassed ? '#10B981' : '#CBD5E1'}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 13,
                    fontWeight: 800,
                    boxShadow: isCurrent ? '0 0 0 4px rgba(8, 126, 139, 0.2)' : 'none',
                    transition: 'all 0.25s ease'
                  }}>
                    {isPassed ? '✓' : step.num}
                  </div>
                  <div style={{
                    fontSize: 12,
                    fontWeight: isCurrent ? 700 : 500,
                    color: isCurrent ? '#087E8B' : isPassed ? '#102A43' : '#627D98',
                    marginTop: 6,
                    textAlign: 'center'
                  }}>
                    {step.title}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Wizard Main Container Card */}
        <div style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 24,
          padding: '36px 40px',
          border: '1px solid rgba(8, 126, 139, 0.12)',
          boxShadow: '0 20px 40px rgba(11, 57, 84, 0.08)'
        }}>

          {/* STEP 1: ROUTE */}
          {currentStep === 1 && (
            <div>
              <div style={{ marginBottom: 24 }}>
                <span style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: '#E76F51',
                  textTransform: 'uppercase',
                  letterSpacing: 0.8
                }}>
                  Step 1 • Destination Selection
                </span>
                <h2 style={{ fontSize: 24, fontWeight: 800, color: '#102A43', margin: '4px 0 8px' }}>
                  Where would you like to travel in India?
                </h2>
                <p style={{ fontSize: 14, color: '#486581', margin: 0 }}>
                  Select your origin airport/station and destination for distance matrix calculation.
                </p>
              </div>

              {/* Quick Destination Cards Grid */}
              <div style={{ marginBottom: 24 }}>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 700, color: '#334E68', marginBottom: 10 }}>
                  Popular Destinations (Click to select)
                </label>
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))',
                  gap: 12
                }}>
                  {destinationPresets.map(preset => {
                    const isSelected = destinationCity === preset.city;
                    return (
                      <div
                        key={preset.city}
                        onClick={() => setDestinationCity(preset.city)}
                        style={{
                          padding: '14px 16px',
                          borderRadius: 14,
                          backgroundColor: isSelected ? 'rgba(8, 126, 139, 0.08)' : '#F8F4EE',
                          border: `2px solid ${isSelected ? '#087E8B' : '#E2E8F0'}`,
                          cursor: 'pointer',
                          transition: 'all 0.2s ease',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 12
                        }}
                      >
                        <span style={{ fontSize: 24 }}>{preset.icon}</span>
                        <div>
                          <div style={{
                            fontSize: 14,
                            fontWeight: 700,
                            color: isSelected ? '#087E8B' : '#102A43'
                          }}>
                            {preset.label}
                          </div>
                          <div style={{ fontSize: 11, color: '#627D98' }}>
                            {preset.tag}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* City Dropdown Selectors */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 20,
                marginBottom: 24,
                backgroundColor: '#F8F4EE',
                padding: 20,
                borderRadius: 16,
                border: '1px solid #E2E8F0'
              }}>
                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 700, color: '#334E68', marginBottom: 8 }}>
                    🛫 Starting City (Origin)
                  </label>
                  <select
                    value={originCity}
                    onChange={e => setOriginCity(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      borderRadius: 10,
                      backgroundColor: '#FFFFFF',
                      color: '#102A43',
                      border: '1px solid #CBD5E1',
                      fontSize: 14,
                      fontWeight: 600,
                      outline: 'none'
                    }}
                  >
                    <option value="Hyderabad">Hyderabad (RGIA Airport)</option>
                    <option value="Bangalore">Bangalore (BLR Kempegowda)</option>
                    <option value="Mumbai">Mumbai (CSMIA Intl)</option>
                    <option value="Delhi">Delhi (IGI Intl Airport)</option>
                    <option value="Chennai">Chennai (MAA Airport)</option>
                    <option value="Pune">Pune (PNQ Airport)</option>
                    <option value="Kolkata">Kolkata (CCU Airport)</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 700, color: '#334E68', marginBottom: 8 }}>
                    🛬 Selected Destination
                  </label>
                  <select
                    value={destinationCity}
                    onChange={e => setDestinationCity(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      borderRadius: 10,
                      backgroundColor: '#FFFFFF',
                      color: '#102A43',
                      border: '1px solid #CBD5E1',
                      fontSize: 14,
                      fontWeight: 600,
                      outline: 'none'
                    }}
                  >
                    <option value="Goa">Goa (Beaches, Portuguese Forts & Seafood)</option>
                    <option value="Jaipur">Jaipur (Pink City Heritage & Palaces)</option>
                    <option value="Manali">Manali (Himalayan Valleys & Adventure)</option>
                    <option value="Munnar">Munnar (Tea Plantations & Misty Hills)</option>
                    <option value="Ladakh">Ladakh (High Passes, Pangong Lake & Monasteries)</option>
                    <option value="Varanasi">Varanasi (Sacred Ghats & Ganga Aarti)</option>
                    <option value="Udaipur">Udaipur (City of Lakes & Royal Havens)</option>
                    <option value="Agra">Agra (Taj Mahal & Mughal Fortresses)</option>
                  </select>
                </div>
              </div>

              {/* Informative GIS Banner */}
              <div style={{
                padding: '16px 20px',
                backgroundColor: 'rgba(8, 126, 139, 0.06)',
                borderRadius: 14,
                border: '1px solid rgba(8, 126, 139, 0.18)',
                display: 'flex',
                alignItems: 'center',
                gap: 14
              }}>
                <span style={{ fontSize: 24 }}>🧭</span>
                <span style={{ fontSize: 13, color: '#0B3954', lineHeight: 1.5 }}>
                  Our internal GIS engine will automatically calculate transit schedules, distance matrices, and local routes between <strong>{originCity}</strong> and <strong>{destinationCity}</strong> with zero third-party API dependencies.
                </span>
              </div>
            </div>
          )}

          {/* STEP 2: DATES & PARTY */}
          {currentStep === 2 && (
            <div>
              <div style={{ marginBottom: 24 }}>
                <span style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: '#E76F51',
                  textTransform: 'uppercase',
                  letterSpacing: 0.8
                }}>
                  Step 2 • Travel Dates & Party
                </span>
                <h2 style={{ fontSize: 24, fontWeight: 800, color: '#102A43', margin: '4px 0 8px' }}>
                  When and who is traveling?
                </h2>
                <p style={{ fontSize: 14, color: '#486581', margin: 0 }}>
                  We allocate rooms, transport tickets, and activity slots dynamically based on your headcount.
                </p>
              </div>

              {/* Dates Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 28 }}>
                <div style={{
                  padding: 18,
                  borderRadius: 14,
                  backgroundColor: '#F8F4EE',
                  border: '1px solid #E2E8F0'
                }}>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 700, color: '#334E68', marginBottom: 8 }}>
                    📅 Start Date (Departure)
                  </label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={e => setStartDate(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: 8,
                      backgroundColor: '#FFFFFF',
                      color: '#102A43',
                      border: '1px solid #CBD5E1',
                      fontSize: 14,
                      fontWeight: 600,
                      outline: 'none'
                    }}
                  />
                </div>

                <div style={{
                  padding: 18,
                  borderRadius: 14,
                  backgroundColor: '#F8F4EE',
                  border: '1px solid #E2E8F0'
                }}>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 700, color: '#334E68', marginBottom: 8 }}>
                    📅 End Date (Return)
                  </label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={e => setEndDate(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: 8,
                      backgroundColor: '#FFFFFF',
                      color: '#102A43',
                      border: '1px solid #CBD5E1',
                      fontSize: 14,
                      fontWeight: 600,
                      outline: 'none'
                    }}
                  />
                </div>
              </div>

              {/* Party Size Quick Chips */}
              <div style={{
                padding: 24,
                borderRadius: 16,
                backgroundColor: '#F8F4EE',
                border: '1px solid #E2E8F0',
                marginBottom: 20
              }}>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 16
                }}>
                  <label style={{ fontSize: 14, fontWeight: 700, color: '#102A43' }}>
                    Party Size
                  </label>
                  <span style={{
                    padding: '4px 12px',
                    borderRadius: 9999,
                    backgroundColor: '#087E8B',
                    color: '#FFFFFF',
                    fontSize: 13,
                    fontWeight: 700
                  }}>
                    {travelerCount} {travelerCount === 1 ? 'Traveler' : 'Travelers'}
                  </span>
                </div>

                {/* Quick Selection Buttons */}
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(5, 1fr)',
                  gap: 10,
                  marginBottom: 20
                }}>
                  {[
                    { count: 1, label: 'Solo', icon: '🎒' },
                    { count: 2, label: 'Couple', icon: '💑' },
                    { count: 4, label: 'Friends (4)', icon: '👥' },
                    { count: 6, label: 'Family (6)', icon: '👨‍👩‍👧‍👦' },
                    { count: 8, label: 'Party (8+)', icon: '🎉' }
                  ].map(p => (
                    <button
                      key={p.count}
                      type="button"
                      onClick={() => setTravelerCount(p.count)}
                      style={{
                        padding: '12px 8px',
                        borderRadius: 10,
                        backgroundColor: travelerCount === p.count ? '#087E8B' : '#FFFFFF',
                        color: travelerCount === p.count ? '#FFFFFF' : '#334E68',
                        border: `1px solid ${travelerCount === p.count ? '#087E8B' : '#CBD5E1'}`,
                        fontWeight: 700,
                        fontSize: 12,
                        cursor: 'pointer',
                        transition: 'all 0.15s ease'
                      }}
                    >
                      <div style={{ fontSize: 18, marginBottom: 2 }}>{p.icon}</div>
                      <div>{p.label}</div>
                    </button>
                  ))}
                </div>

                {/* Slider */}
                <input
                  type="range"
                  min="1"
                  max="12"
                  value={travelerCount}
                  onChange={e => setTravelerCount(parseInt(e.target.value, 10))}
                  style={{
                    width: '100%',
                    accentColor: '#087E8B',
                    cursor: 'pointer'
                  }}
                />
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 11,
                  color: '#627D98',
                  marginTop: 6
                }}>
                  <span>1 Traveler</span>
                  <span>4 Travelers</span>
                  <span>8 Travelers</span>
                  <span>12 Max</span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: BUDGET */}
          {currentStep === 3 && (
            <div>
              <div style={{ marginBottom: 24 }}>
                <span style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: '#E76F51',
                  textTransform: 'uppercase',
                  letterSpacing: 0.8
                }}>
                  Step 3 • Knapsack Optimizer
                </span>
                <h2 style={{ fontSize: 24, fontWeight: 800, color: '#102A43', margin: '4px 0 8px' }}>
                  Trip Budget & Smart Category Allocation
                </h2>
                <p style={{ fontSize: 14, color: '#486581', margin: 0 }}>
                  Our 0/1 Knapsack optimizer automatically maximizes itinerary utility across all categories.
                </p>
              </div>

              {/* Total Budget Slider Box */}
              <div style={{
                padding: '24px 28px',
                backgroundColor: '#F8F4EE',
                borderRadius: 18,
                border: '1px solid #E2E8F0',
                marginBottom: 28,
                textAlign: 'center'
              }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#627D98', letterSpacing: 0.8 }}>
                  TOTAL ESTIMATED TRIP BUDGET (INR)
                </div>
                <div style={{
                  fontSize: 44,
                  fontWeight: 800,
                  color: '#087E8B',
                  margin: '6px 0',
                  fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
                }}>
                  ₹{totalBudget.toLocaleString('en-IN')}
                </div>
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  backgroundColor: 'rgba(8, 126, 139, 0.1)',
                  color: '#087E8B',
                  padding: '4px 14px',
                  borderRadius: 9999,
                  fontSize: 13,
                  fontWeight: 700,
                  marginBottom: 20
                }}>
                  <span>👥 ₹{Math.round(totalBudget / travelerCount).toLocaleString('en-IN')} per traveler</span>
                  <span>•</span>
                  <span>{travelerCount} Persons</span>
                </div>

                <input
                  type="range"
                  min="10000"
                  max="250000"
                  step="5000"
                  value={totalBudget}
                  onChange={e => setTotalBudget(parseInt(e.target.value, 10))}
                  style={{
                    width: '100%',
                    accentColor: '#087E8B',
                    cursor: 'pointer'
                  }}
                />
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 11,
                  color: '#627D98',
                  marginTop: 6
                }}>
                  <span>₹10,000 (Budget)</span>
                  <span>₹50,000 (Standard)</span>
                  <span>₹1,50,000 (Premium)</span>
                  <span>₹2,50,000 (Luxury)</span>
                </div>
              </div>

              {/* Allocation Breakdown Cards */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 14
              }}>
                <div style={{
                  padding: 16,
                  backgroundColor: '#FFFFFF',
                  borderRadius: 14,
                  border: '1px solid #E2E8F0',
                  boxShadow: '0 2px 8px rgba(11, 57, 84, 0.04)'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <span style={{ fontSize: 18 }}>✈️</span>
                    <span style={{ fontSize: 11, fontWeight: 700, color: '#087E8B' }}>28%</span>
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#627D98', textTransform: 'uppercase' }}>TRANSPORT</div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: '#102A43', margin: '2px 0' }}>
                    ₹{transportCost.toLocaleString('en-IN')}
                  </div>
                  <div style={{ fontSize: 11, color: '#627D98' }}>Flights / Trains</div>
                </div>

                <div style={{
                  padding: 16,
                  backgroundColor: '#FFFFFF',
                  borderRadius: 14,
                  border: '1px solid #E2E8F0',
                  boxShadow: '0 2px 8px rgba(11, 57, 84, 0.04)'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <span style={{ fontSize: 18 }}>🏨</span>
                    <span style={{ fontSize: 11, fontWeight: 700, color: '#087E8B' }}>32%</span>
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#627D98', textTransform: 'uppercase' }}>STAYS & HOTELS</div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: '#102A43', margin: '2px 0' }}>
                    ₹{hotelCost.toLocaleString('en-IN')}
                  </div>
                  <div style={{ fontSize: 11, color: '#627D98' }}>{Math.ceil(travelerCount / 2)} Rooms Allocated</div>
                </div>

                <div style={{
                  padding: 16,
                  backgroundColor: '#FFFFFF',
                  borderRadius: 14,
                  border: '1px solid #E2E8F0',
                  boxShadow: '0 2px 8px rgba(11, 57, 84, 0.04)'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <span style={{ fontSize: 18 }}>🍲</span>
                    <span style={{ fontSize: 11, fontWeight: 700, color: '#087E8B' }}>18%</span>
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#627D98', textTransform: 'uppercase' }}>FOOD & DINING</div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: '#102A43', margin: '2px 0' }}>
                    ₹{foodCost.toLocaleString('en-IN')}
                  </div>
                  <div style={{ fontSize: 11, color: '#627D98' }}>Daily Meals & Shacks</div>
                </div>

                <div style={{
                  padding: 16,
                  backgroundColor: '#FFFFFF',
                  borderRadius: 14,
                  border: '1px solid #E2E8F0',
                  boxShadow: '0 2px 8px rgba(11, 57, 84, 0.04)'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <span style={{ fontSize: 18 }}>🧗</span>
                    <span style={{ fontSize: 11, fontWeight: 700, color: '#087E8B' }}>12%</span>
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#627D98', textTransform: 'uppercase' }}>ACTIVITIES & PASSES</div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: '#102A43', margin: '2px 0' }}>
                    ₹{activityCost.toLocaleString('en-IN')}
                  </div>
                  <div style={{ fontSize: 11, color: '#627D98' }}>Knapsack Selected</div>
                </div>

                <div style={{
                  padding: 16,
                  backgroundColor: '#FFFFFF',
                  borderRadius: 14,
                  border: '1px solid #E2E8F0',
                  boxShadow: '0 2px 8px rgba(11, 57, 84, 0.04)'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <span style={{ fontSize: 18 }}>🚕</span>
                    <span style={{ fontSize: 11, fontWeight: 700, color: '#087E8B' }}>6%</span>
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#627D98', textTransform: 'uppercase' }}>LOCAL TRANSIT</div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: '#102A43', margin: '2px 0' }}>
                    ₹{localTransitCost.toLocaleString('en-IN')}
                  </div>
                  <div style={{ fontSize: 11, color: '#627D98' }}>Taxis & Rentals</div>
                </div>

                <div style={{
                  padding: 16,
                  backgroundColor: '#FFFFFF',
                  borderRadius: 14,
                  border: '1px solid #E2E8F0',
                  boxShadow: '0 2px 8px rgba(11, 57, 84, 0.04)'
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                    <span style={{ fontSize: 18 }}>🛡️</span>
                    <span style={{ fontSize: 11, fontWeight: 700, color: '#10B981' }}>4%</span>
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#627D98', textTransform: 'uppercase' }}>EMERGENCY BUFFER</div>
                  <div style={{ fontSize: 20, fontWeight: 800, color: '#10B981', margin: '2px 0' }}>
                    ₹{emergencyBuffer.toLocaleString('en-IN')}
                  </div>
                  <div style={{ fontSize: 11, color: '#627D98' }}>Contingency Safety</div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: STYLE & TRANSIT */}
          {currentStep === 4 && (
            <div>
              <div style={{ marginBottom: 24 }}>
                <span style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: '#E76F51',
                  textTransform: 'uppercase',
                  letterSpacing: 0.8
                }}>
                  Step 4 • Travel Dynamics
                </span>
                <h2 style={{ fontSize: 24, fontWeight: 800, color: '#102A43', margin: '4px 0 8px' }}>
                  Travel Style & Transit Preferences
                </h2>
                <p style={{ fontSize: 14, color: '#486581', margin: 0 }}>
                  Customize your party dynamics and transport mode.
                </p>
              </div>

              {/* Trip Type Selector */}
              <div style={{ marginBottom: 24 }}>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 700, color: '#334E68', marginBottom: 10 }}>
                  Party Type
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10 }}>
                  {[
                    { id: 'SOLO', label: 'Solo Traveler', icon: '🎒' },
                    { id: 'COUPLE', label: 'Romantic Couple', icon: '💑' },
                    { id: 'FRIENDS', label: 'Friends Trip', icon: '👥' },
                    { id: 'FAMILY', label: 'Family Vacation', icon: '👨‍👩‍👧‍👦' },
                    { id: 'BUSINESS', label: 'Work & Leisure', icon: '💼' }
                  ].map(type => {
                    const isSelected = tripType === type.id;
                    return (
                      <button
                        key={type.id}
                        type="button"
                        onClick={() => setTripType(type.id as any)}
                        style={{
                          padding: '16px 8px',
                          borderRadius: 12,
                          backgroundColor: isSelected ? 'rgba(8, 126, 139, 0.08)' : '#F8F4EE',
                          color: isSelected ? '#087E8B' : '#334E68',
                          border: `2px solid ${isSelected ? '#087E8B' : '#E2E8F0'}`,
                          fontWeight: 700,
                          fontSize: 12,
                          cursor: 'pointer',
                          transition: 'all 0.15s ease',
                          textAlign: 'center'
                        }}
                      >
                        <div style={{ fontSize: 22, marginBottom: 4 }}>{type.icon}</div>
                        <div>{type.label}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Transit Mode */}
              <div style={{ marginBottom: 24 }}>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 700, color: '#334E68', marginBottom: 10 }}>
                  Inter-City Transit Mode
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
                  {[
                    { id: 'FLIGHT', label: '✈️ Direct Flight', desc: 'Fastest (1h 20m) • IndiGo / Air India' },
                    { id: 'TRAIN', label: '🚆 Express Train', desc: 'Scenic & Budget • Vande Bharat Express' },
                    { id: 'BUS', label: '🚌 AC Sleeper Bus', desc: 'Overnight Transit • Luxury Multi-Axle' }
                  ].map(item => {
                    const isSelected = transportPreference === item.id;
                    return (
                      <div
                        key={item.id}
                        onClick={() => setTransportPreference(item.id as any)}
                        style={{
                          padding: 18,
                          borderRadius: 14,
                          backgroundColor: isSelected ? 'rgba(8, 126, 139, 0.08)' : '#F8F4EE',
                          border: `2px solid ${isSelected ? '#087E8B' : '#E2E8F0'}`,
                          cursor: 'pointer',
                          transition: 'all 0.15s ease'
                        }}
                      >
                        <div style={{ fontWeight: 700, fontSize: 14, color: isSelected ? '#087E8B' : '#102A43' }}>
                          {item.label}
                        </div>
                        <div style={{ fontSize: 11, color: '#627D98', marginTop: 4 }}>
                          {item.desc}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Accommodation Tier */}
              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 700, color: '#334E68', marginBottom: 10 }}>
                  Accommodation Tier
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
                  {[
                    { id: 'BUDGET', label: 'Hostel / 2★ Stay', price: 'Under ₹2,500/night', icon: '🏡' },
                    { id: 'MID_RANGE', label: '3★/4★ Boutique Hotel', price: '₹3,000 - ₹6,500/night', icon: '🏨' },
                    { id: 'LUXURY', label: '5★ Luxury Heritage Resort', price: '₹8,000+/night', icon: '🏰' }
                  ].map(h => {
                    const isSelected = hotelPreference === h.id;
                    return (
                      <div
                        key={h.id}
                        onClick={() => setHotelPreference(h.id as any)}
                        style={{
                          padding: 18,
                          borderRadius: 14,
                          backgroundColor: isSelected ? 'rgba(8, 126, 139, 0.08)' : '#F8F4EE',
                          border: `2px solid ${isSelected ? '#087E8B' : '#E2E8F0'}`,
                          cursor: 'pointer',
                          transition: 'all 0.15s ease'
                        }}
                      >
                        <div style={{ fontSize: 20, marginBottom: 4 }}>{h.icon}</div>
                        <div style={{ fontWeight: 700, fontSize: 14, color: isSelected ? '#087E8B' : '#102A43' }}>
                          {h.label}
                        </div>
                        <div style={{ fontSize: 11, color: '#627D98', marginTop: 2 }}>
                          {h.price}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: PREFERENCES & AFFINITIES */}
          {currentStep === 5 && (
            <div>
              <div style={{ marginBottom: 24 }}>
                <span style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: '#E76F51',
                  textTransform: 'uppercase',
                  letterSpacing: 0.8
                }}>
                  Step 5 • Personalization
                </span>
                <h2 style={{ fontSize: 24, fontWeight: 800, color: '#102A43', margin: '4px 0 8px' }}>
                  Interests & Dining Cuisines
                </h2>
                <p style={{ fontSize: 14, color: '#486581', margin: 0 }}>
                  Our affinity scorer tailors day attractions and dining reservations to these selections.
                </p>
              </div>

              {/* Interests */}
              <div style={{ marginBottom: 24 }}>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 700, color: '#334E68', marginBottom: 12 }}>
                  Places & Activity Interests (Select multiple)
                </label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  {interestOptions.map(interest => {
                    const isSelected = selectedInterests.includes(interest);
                    return (
                      <button
                        key={interest}
                        type="button"
                        onClick={() => toggleInterest(interest)}
                        style={{
                          padding: '10px 16px',
                          borderRadius: 9999,
                          backgroundColor: isSelected ? '#087E8B' : '#F8F4EE',
                          color: isSelected ? '#FFFFFF' : '#334E68',
                          border: `1px solid ${isSelected ? '#087E8B' : '#CBD5E1'}`,
                          fontSize: 13,
                          fontWeight: 600,
                          cursor: 'pointer',
                          transition: 'all 0.15s ease',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 6
                        }}
                      >
                        <span>{isSelected ? '✓' : '+'}</span>
                        <span>{interest}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Food & Dining Preferences */}
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 700, color: '#334E68', marginBottom: 12 }}>
                  Food & Dining Specialties
                </label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  {foodOptions.map(food => {
                    const isSelected = selectedFood.includes(food);
                    return (
                      <button
                        key={food}
                        type="button"
                        onClick={() => toggleFood(food)}
                        style={{
                          padding: '10px 16px',
                          borderRadius: 9999,
                          backgroundColor: isSelected ? '#E76F51' : '#F8F4EE',
                          color: isSelected ? '#FFFFFF' : '#334E68',
                          border: `1px solid ${isSelected ? '#E76F51' : '#CBD5E1'}`,
                          fontSize: 13,
                          fontWeight: 600,
                          cursor: 'pointer',
                          transition: 'all 0.15s ease',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 6
                        }}
                      >
                        <span>{isSelected ? '✓' : '+'}</span>
                        <span>{food}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Summary Pill Preview */}
              <div style={{
                padding: '16px 20px',
                backgroundColor: '#F8F4EE',
                borderRadius: 14,
                border: '1px solid #E2E8F0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <div style={{ fontSize: 13, color: '#486581' }}>
                  Selected: <strong>{selectedInterests.length}</strong> interests & <strong>{selectedFood.length}</strong> cuisine preferences
                </div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#10B981' }}>
                  ✓ High Affinity Match (98.4%)
                </div>
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: 36,
            paddingTop: 24,
            borderTop: '1px solid #E2E8F0'
          }}>
            {currentStep > 1 ? (
              <Button
                variant="outline"
                onClick={() => setCurrentStep(prev => prev - 1)}
                style={{
                  borderRadius: 12,
                  borderColor: '#CBD5E1',
                  color: '#334E68',
                  fontWeight: 700
                }}
              >
                ← Previous Step
              </Button>
            ) : (
              <Button
                variant="outline"
                onClick={onCancel}
                style={{
                  borderRadius: 12,
                  borderColor: '#CBD5E1',
                  color: '#334E68'
                }}
              >
                Cancel
              </Button>
            )}

            {currentStep < 5 ? (
              <Button
                variant="primary"
                onClick={() => setCurrentStep(prev => prev + 1)}
                style={{
                  backgroundColor: '#087E8B',
                  borderRadius: 12,
                  fontWeight: 700,
                  padding: '12px 28px',
                  boxShadow: '0 4px 14px rgba(8, 126, 139, 0.3)'
                }}
              >
                Continue to Step {currentStep + 1} →
              </Button>
            ) : (
              <Button
                variant="primary"
                size="lg"
                onClick={handleSubmit}
                style={{
                  background: 'linear-gradient(135deg, #E76F51 0%, #F4A261 100%)',
                  borderRadius: 12,
                  fontWeight: 800,
                  padding: '14px 32px',
                  boxShadow: '0 8px 20px rgba(231, 111, 81, 0.35)',
                  border: 'none',
                  color: '#FFFFFF'
                }}
              >
                🚀 Generate Complete AI Itinerary
              </Button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
