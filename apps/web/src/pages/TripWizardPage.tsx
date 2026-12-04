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

  return (
    <div style={{ backgroundColor: '#0B1120', minHeight: '100vh', padding: '48px 24px', color: '#F8FAFC' }}>
      <div style={{ maxWidth: 840, margin: '0 auto' }}>
        {/* Progress Bar */}
        <div style={{ marginBottom: 32 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: 13, color: '#94A3B8' }}>
            <span>Step {currentStep} of 5</span>
            <span>
              {currentStep === 1 && 'Origin & Destination'}
              {currentStep === 2 && 'Dates & Travelers'}
              {currentStep === 3 && 'Budget Allocation'}
              {currentStep === 4 && 'Travel Style & Transit'}
              {currentStep === 5 && 'Interests & Dining'}
            </span>
          </div>
          <div style={{ height: 6, backgroundColor: '#1E293B', borderRadius: 3, overflow: 'hidden' }}>
            <div style={{
              height: '100%',
              width: `${(currentStep / 5) * 100}%`,
              backgroundColor: '#0284C7',
              transition: 'width 0.3s ease-in-out'
            }} />
          </div>
        </div>

        {/* Wizard Container */}
        <div style={{
          backgroundColor: '#1E293B',
          borderRadius: 16,
          padding: 36,
          border: '1px solid #334155',
          boxShadow: '0 20px 25px -5px rgba(0,0,0,0.5)'
        }}>
          {/* STEP 1: ROUTE */}
          {currentStep === 1 && (
            <div>
              <h2 style={{ fontSize: 24, fontWeight: 700, margin: '0 0 8px', color: '#FFFFFF' }}>
                Where are you traveling?
              </h2>
              <p style={{ fontSize: 14, color: '#94A3B8', marginBottom: 28 }}>
                Select your departure city and Indian destination.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#CBD5E1', marginBottom: 8 }}>
                    Starting City (Origin)
                  </label>
                  <select
                    value={originCity}
                    onChange={e => setOriginCity(e.target.value)}
                    style={{
                      width: '100%',
                      padding: 12,
                      borderRadius: 8,
                      backgroundColor: '#0F172A',
                      color: '#FFF',
                      border: '1px solid #334155',
                      fontSize: 14
                    }}
                  >
                    <option value="Hyderabad">Hyderabad (RGIA)</option>
                    <option value="Bangalore">Bangalore (BLR)</option>
                    <option value="Mumbai">Mumbai (CSMIA)</option>
                    <option value="Delhi">Delhi (IGI)</option>
                    <option value="Chennai">Chennai (MAA)</option>
                    <option value="Pune">Pune</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#CBD5E1', marginBottom: 8 }}>
                    Destination City
                  </label>
                  <select
                    value={destinationCity}
                    onChange={e => setDestinationCity(e.target.value)}
                    style={{
                      width: '100%',
                      padding: 12,
                      borderRadius: 8,
                      backgroundColor: '#0F172A',
                      color: '#FFF',
                      border: '1px solid #334155',
                      fontSize: 14
                    }}
                  >
                    <option value="Goa">Goa (Beaches, Forts & Nightlife)</option>
                    <option value="Jaipur">Jaipur (Pink City Heritage)</option>
                    <option value="Manali">Manali (Himalayan Adventure)</option>
                    <option value="Munnar">Munnar (Tea Estates & Waterfalls)</option>
                    <option value="Ladakh">Ladakh (High Passes & Lakes)</option>
                    <option value="Varanasi">Varanasi (Ghats & Temples)</option>
                    <option value="Udaipur">Udaipur (Palaces & Lakes)</option>
                    <option value="Agra">Agra (Taj Mahal & Mughal Architecture)</option>
                  </select>
                </div>
              </div>

              <div style={{
                padding: 16,
                backgroundColor: '#0F172A',
                borderRadius: 8,
                border: '1px solid #334155',
                display: 'flex',
                alignItems: 'center',
                gap: 12
              }}>
                <span style={{ fontSize: 20 }}>🗺️</span>
                <span style={{ fontSize: 13, color: '#94A3B8' }}>
                  Our internal GIS engine will automatically calculate transit schedules, distance matrices, and local routes between <strong>{originCity}</strong> and <strong>{destinationCity}</strong>.
                </span>
              </div>
            </div>
          )}

          {/* STEP 2: DATES & PARTY */}
          {currentStep === 2 && (
            <div>
              <h2 style={{ fontSize: 24, fontWeight: 700, margin: '0 0 8px', color: '#FFFFFF' }}>
                When and who is traveling?
              </h2>
              <p style={{ fontSize: 14, color: '#94A3B8', marginBottom: 28 }}>
                Configure dates and party size for accurate accommodation and ticket allocations.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#CBD5E1', marginBottom: 8 }}>
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={e => setStartDate(e.target.value)}
                    style={{
                      width: '100%',
                      padding: 12,
                      borderRadius: 8,
                      backgroundColor: '#0F172A',
                      color: '#FFF',
                      border: '1px solid #334155',
                      fontSize: 14
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#CBD5E1', marginBottom: 8 }}>
                    End Date
                  </label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={e => setEndDate(e.target.value)}
                    style={{
                      width: '100%',
                      padding: 12,
                      borderRadius: 8,
                      backgroundColor: '#0F172A',
                      color: '#FFF',
                      border: '1px solid #334155',
                      fontSize: 14
                    }}
                  />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#CBD5E1', marginBottom: 8 }}>
                  Number of Travelers ({travelerCount} Persons)
                </label>
                <input
                  type="range"
                  min="1"
                  max="12"
                  value={travelerCount}
                  onChange={e => setTravelerCount(parseInt(e.target.value, 10))}
                  style={{ width: '100%', accentColor: '#0284C7', marginBottom: 8 }}
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: '#64748B' }}>
                  <span>1 (Solo)</span>
                  <span>2 (Couple)</span>
                  <span>4 (Small Group)</span>
                  <span>8+ (Large Party)</span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: BUDGET */}
          {currentStep === 3 && (
            <div>
              <h2 style={{ fontSize: 24, fontWeight: 700, margin: '0 0 8px', color: '#FFFFFF' }}>
                Trip Budget & Smart Allocation
              </h2>
              <p style={{ fontSize: 14, color: '#94A3B8', marginBottom: 28 }}>
                Our 0/1 Knapsack optimizer automatically divides your total budget across all expense categories.
              </p>

              <div style={{ marginBottom: 28 }}>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#CBD5E1', marginBottom: 8 }}>
                  Total Trip Budget (INR): <strong>₹{totalBudget.toLocaleString('en-IN')}</strong>
                </label>
                <input
                  type="range"
                  min="10000"
                  max="250000"
                  step="5000"
                  value={totalBudget}
                  onChange={e => setTotalBudget(parseInt(e.target.value, 10))}
                  style={{ width: '100%', accentColor: '#0284C7', marginBottom: 8 }}
                />
                <div style={{ fontSize: 12, color: '#94A3B8' }}>
                  ₹{(Math.round(totalBudget / travelerCount)).toLocaleString('en-IN')} per traveler
                </div>
              </div>

              {/* Allocation Preview Cards */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 24 }}>
                <div style={{ padding: 14, backgroundColor: '#0F172A', borderRadius: 8, border: '1px solid #334155' }}>
                  <div style={{ fontSize: 11, color: '#94A3B8' }}>TRANSPORT (28%)</div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: '#38BDF8' }}>₹{transportCost.toLocaleString('en-IN')}</div>
                  <div style={{ fontSize: 11, color: '#64748B' }}>Flights / Trains</div>
                </div>

                <div style={{ padding: 14, backgroundColor: '#0F172A', borderRadius: 8, border: '1px solid #334155' }}>
                  <div style={{ fontSize: 11, color: '#94A3B8' }}>STAY / HOTELS (32%)</div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: '#38BDF8' }}>₹{hotelCost.toLocaleString('en-IN')}</div>
                  <div style={{ fontSize: 11, color: '#64748B' }}>{Math.ceil(travelerCount / 2)} Rooms</div>
                </div>

                <div style={{ padding: 14, backgroundColor: '#0F172A', borderRadius: 8, border: '1px solid #334155' }}>
                  <div style={{ fontSize: 11, color: '#94A3B8' }}>FOOD & DINING (18%)</div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: '#38BDF8' }}>₹{foodCost.toLocaleString('en-IN')}</div>
                  <div style={{ fontSize: 11, color: '#64748B' }}>Daily Meals & Cafes</div>
                </div>

                <div style={{ padding: 14, backgroundColor: '#0F172A', borderRadius: 8, border: '1px solid #334155' }}>
                  <div style={{ fontSize: 11, color: '#94A3B8' }}>ACTIVITIES (12%)</div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: '#38BDF8' }}>₹{activityCost.toLocaleString('en-IN')}</div>
                  <div style={{ fontSize: 11, color: '#64748B' }}>Knapsack Packed</div>
                </div>

                <div style={{ padding: 14, backgroundColor: '#0F172A', borderRadius: 8, border: '1px solid #334155' }}>
                  <div style={{ fontSize: 11, color: '#94A3B8' }}>LOCAL TRANSIT (6%)</div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: '#38BDF8' }}>₹{localTransitCost.toLocaleString('en-IN')}</div>
                  <div style={{ fontSize: 11, color: '#64748B' }}>Cabs & Autos</div>
                </div>

                <div style={{ padding: 14, backgroundColor: '#0F172A', borderRadius: 8, border: '1px solid #334155' }}>
                  <div style={{ fontSize: 11, color: '#94A3B8' }}>EMERGENCY (4%)</div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: '#10B981' }}>₹{emergencyBuffer.toLocaleString('en-IN')}</div>
                  <div style={{ fontSize: 11, color: '#64748B' }}>Contingency Buffer</div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: STYLE & TRANSIT */}
          {currentStep === 4 && (
            <div>
              <h2 style={{ fontSize: 24, fontWeight: 700, margin: '0 0 8px', color: '#FFFFFF' }}>
                Travel Style & Transport Modes
              </h2>
              <p style={{ fontSize: 14, color: '#94A3B8', marginBottom: 28 }}>
                Customize your party dynamics and transit preference.
              </p>

              <div style={{ marginBottom: 24 }}>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#CBD5E1', marginBottom: 10 }}>
                  Trip Type
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 10 }}>
                  {(['SOLO', 'COUPLE', 'FRIENDS', 'FAMILY', 'BUSINESS'] as const).map(type => (
                    <button
                      key={type}
                      onClick={() => setTripType(type)}
                      style={{
                        padding: '12px 8px',
                        borderRadius: 8,
                        backgroundColor: tripType === type ? '#0284C7' : '#0F172A',
                        color: tripType === type ? '#FFF' : '#CBD5E1',
                        border: '1px solid #334155',
                        fontWeight: 600,
                        fontSize: 12,
                        cursor: 'pointer'
                      }}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ marginBottom: 24 }}>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#CBD5E1', marginBottom: 10 }}>
                  Inter-City Transport Mode
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
                  {[
                    { id: 'FLIGHT', label: '✈️ Flight', desc: 'Fastest (1h 20m)' },
                    { id: 'TRAIN', label: '🚆 Express Train', desc: 'Scenic & Budget' },
                    { id: 'BUS', label: '🚌 AC Sleeper Bus', desc: 'Overnight Transit' }
                  ].map(item => (
                    <div
                      key={item.id}
                      onClick={() => setTransportPreference(item.id as any)}
                      style={{
                        padding: 16,
                        borderRadius: 8,
                        backgroundColor: transportPreference === item.id ? '#1E3A5F' : '#0F172A',
                        border: `1px solid ${transportPreference === item.id ? '#38BDF8' : '#334155'}`,
                        cursor: 'pointer'
                      }}
                    >
                      <div style={{ fontWeight: 700, fontSize: 14, color: '#FFF' }}>{item.label}</div>
                      <div style={{ fontSize: 11, color: '#94A3B8', marginTop: 4 }}>{item.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#CBD5E1', marginBottom: 10 }}>
                  Accommodation Tier
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
                  {[
                    { id: 'BUDGET', label: 'Hostel / 2★ Stay', price: 'Under ₹2,500/night' },
                    { id: 'MID_RANGE', label: '3★/4★ Boutique Hotel', price: '₹3,000 - ₹6,500/night' },
                    { id: 'LUXURY', label: '5★ Luxury Resort', price: '₹8,000+/night' }
                  ].map(h => (
                    <div
                      key={h.id}
                      onClick={() => setHotelPreference(h.id as any)}
                      style={{
                        padding: 16,
                        borderRadius: 8,
                        backgroundColor: hotelPreference === h.id ? '#1E3A5F' : '#0F172A',
                        border: `1px solid ${hotelPreference === h.id ? '#38BDF8' : '#334155'}`,
                        cursor: 'pointer'
                      }}
                    >
                      <div style={{ fontWeight: 700, fontSize: 14, color: '#FFF' }}>{h.label}</div>
                      <div style={{ fontSize: 11, color: '#94A3B8', marginTop: 4 }}>{h.price}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: PREFERENCES & AFFINITIES */}
          {currentStep === 5 && (
            <div>
              <h2 style={{ fontSize: 24, fontWeight: 700, margin: '0 0 8px', color: '#FFFFFF' }}>
                Interests & Dining Cuisines
              </h2>
              <p style={{ fontSize: 14, color: '#94A3B8', marginBottom: 28 }}>
                Our affinity scorer will tailor day attractions and meal stops to these choices.
              </p>

              <div style={{ marginBottom: 24 }}>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#CBD5E1', marginBottom: 10 }}>
                  Place & Activity Interests
                </label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {interestOptions.map(interest => {
                    const isSelected = selectedInterests.includes(interest);
                    return (
                      <button
                        key={interest}
                        onClick={() => toggleInterest(interest)}
                        style={{
                          padding: '8px 14px',
                          borderRadius: 20,
                          backgroundColor: isSelected ? '#0284C7' : '#0F172A',
                          color: isSelected ? '#FFF' : '#94A3B8',
                          border: `1px solid ${isSelected ? '#38BDF8' : '#334155'}`,
                          fontSize: 13,
                          cursor: 'pointer'
                        }}
                      >
                        {isSelected ? '✓ ' : '+ '}{interest}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div style={{ marginBottom: 24 }}>
                <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#CBD5E1', marginBottom: 10 }}>
                  Food & Dining Preferences
                </label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {foodOptions.map(food => {
                    const isSelected = selectedFood.includes(food);
                    return (
                      <button
                        key={food}
                        onClick={() => toggleFood(food)}
                        style={{
                          padding: '8px 14px',
                          borderRadius: 20,
                          backgroundColor: isSelected ? '#10B981' : '#0F172A',
                          color: isSelected ? '#FFF' : '#94A3B8',
                          border: `1px solid ${isSelected ? '#34D399' : '#334155'}`,
                          fontSize: 13,
                          cursor: 'pointer'
                        }}
                      >
                        {isSelected ? '✓ ' : '+ '}{food}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Buttons Navigation */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: 36,
            paddingTop: 24,
            borderTop: '1px solid #334155'
          }}>
            {currentStep > 1 ? (
              <Button variant="outline" onClick={() => setCurrentStep(prev => prev - 1)}>
                ← Back
              </Button>
            ) : (
              <Button variant="outline" onClick={onCancel}>
                Cancel
              </Button>
            )}

            {currentStep < 5 ? (
              <Button variant="primary" onClick={() => setCurrentStep(prev => prev + 1)}>
                Continue →
              </Button>
            ) : (
              <Button variant="primary" size="lg" onClick={handleSubmit}>
                🚀 Generate Complete AI Itinerary
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
