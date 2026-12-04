import React, { useState } from 'react';

export interface HomePageProps {
  onStartPlanning: (initialData?: {
    origin: string;
    destination: string;
    days: number;
    travelers: number;
    budget: number;
  }) => void;
  onExploreDestination: (city: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onStartPlanning, onExploreDestination }) => {
  const [origin, setOrigin] = useState('Hyderabad');
  const [destination, setDestination] = useState('Goa');
  const [days, setDays] = useState(5);
  const [travelers, setTravelers] = useState(4);
  const [budget, setBudget] = useState(50000);
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const handlePlanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStartPlanning({
      origin,
      destination,
      days,
      travelers,
      budget
    });
  };

  const travelCategories = [
    { id: 'BEACH', name: 'Beaches', icon: '🏖️', count: '14 Destinations' },
    { id: 'MOUNTAIN', name: 'Mountains', icon: '🏔️', count: '18 Hill Hubs' },
    { id: 'HERITAGE', name: 'Heritage', icon: '🏛️', count: '25 UNESCO Sites' },
    { id: 'NATURE', name: 'Nature', icon: '🌿', count: '16 Sanctuaries' },
    { id: 'SPIRITUAL', name: 'Spiritual', icon: '🛕', count: '20 Holy Towns' },
    { id: 'ADVENTURE', name: 'Adventure', icon: '🎒', count: '12 Thrill Hubs' },
    { id: 'FOOD', name: 'Food & Culture', icon: '🍜', count: '30 Cuisines' },
    { id: 'ROMANTIC', name: 'Romantic', icon: '💑', count: '15 Getaways' },
    { id: 'FAMILY', name: 'Family', icon: '👨‍👩‍👧', count: '22 Safe Circuits' },
    { id: 'WEEKEND', name: 'Weekend Escapes', icon: '🏕️', count: '10 Road Trips' }
  ];

  const featuredDestinations = [
    {
      id: 'dest-goa',
      name: 'Goa',
      state: 'Goa',
      tagline: 'Sun-drenched beaches, Portuguese heritage & coastal vibrant nightlife',
      category: 'BEACH',
      avgCost: '₹3,500/day',
      image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=800&q=80',
      highlights: ['Calangute Beach', 'Fort Aguada', 'Dudhsagar Falls', 'Water Sports']
    },
    {
      id: 'dest-jaipur',
      name: 'Jaipur',
      state: 'Rajasthan',
      tagline: 'The Pink City of majestic royal forts, palaces & bustling bazaars',
      category: 'HERITAGE',
      avgCost: '₹2,800/day',
      image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=800&q=80',
      highlights: ['Hawa Mahal', 'Amber Palace', 'Nahargarh Fort', 'Chokhi Dhani']
    },
    {
      id: 'dest-manali',
      name: 'Manali',
      state: 'Himachal Pradesh',
      tagline: 'Snow-capped Himalayan peaks, pine forests & thrilling river rafting',
      category: 'MOUNTAIN',
      avgCost: '₹2,200/day',
      image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=800&q=80',
      highlights: ['Solang Valley', 'Rohtang Pass', 'Hadimba Temple', 'Old Manali Cafes']
    },
    {
      id: 'dest-kerala',
      name: 'Kerala',
      state: 'Kerala',
      tagline: 'Emerald backwaters, misty Munnar tea hills & tranquil Ayurvedic living',
      category: 'NATURE',
      avgCost: '₹3,200/day',
      image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=800&q=80',
      highlights: ['Alleppey Houseboat', 'Munnar Tea Gardens', 'Kochi Fort', 'Periyar Wildlife']
    },
    {
      id: 'dest-varanasi',
      name: 'Varanasi',
      state: 'Uttar Pradesh',
      tagline: 'The timeless spiritual heart of India on the sacred banks of Ganga',
      category: 'SPIRITUAL',
      avgCost: '₹1,800/day',
      image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=800&q=80',
      highlights: ['Ganga Aarti at Dashashwamedh', 'Kashi Vishwanath', 'Assi Ghat', 'Sarnath']
    },
    {
      id: 'dest-ladakh',
      name: 'Leh Ladakh',
      state: 'Ladakh',
      tagline: 'High-altitude moonscapes, pristine Pangong blue lake & ancient gompas',
      category: 'ADVENTURE',
      avgCost: '₹4,200/day',
      image: 'https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=800&q=80',
      highlights: ['Pangong Tso', 'Nubra Valley', 'Khardung La Pass', 'Thiksey Monastery']
    },
    {
      id: 'dest-udaipur',
      name: 'Udaipur',
      state: 'Rajasthan',
      tagline: 'The romantic City of Lakes with fairy-tale marble island palaces',
      category: 'ROMANTIC',
      avgCost: '₹3,800/day',
      image: 'https://images.unsplash.com/photo-1615836245337-f5b9b2303f10?auto=format&fit=crop&w=800&q=80',
      highlights: ['City Palace', 'Lake Pichola', 'Jag Mandir', 'Saheliyon-ki-Bari']
    },
    {
      id: 'dest-rishikesh',
      name: 'Rishikesh',
      state: 'Uttarakhand',
      tagline: 'Yoga capital of the world with white-water Ganga river rapids',
      category: 'ADVENTURE',
      avgCost: '₹2,000/day',
      image: 'https://images.unsplash.com/photo-1596707323868-b7a425a816a7?auto=format&fit=crop&w=800&q=80',
      highlights: ['White Water Rafting', 'Beatles Ashram', 'Triveni Ghat', 'Laxman Jhula']
    },
    {
      id: 'dest-andaman',
      name: 'Andaman & Nicobar',
      state: 'Andaman',
      tagline: 'Turquoise ocean waters, pristine coral reefs & secluded white beaches',
      category: 'BEACH',
      avgCost: '₹4,500/day',
      image: 'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=800&q=80',
      highlights: ['Radhanagar Beach', 'Scuba Diving Havelock', 'Cellular Jail', 'Neil Island']
    },
    {
      id: 'dest-munnar',
      name: 'Munnar',
      state: 'Kerala',
      tagline: 'Rolling green tea plantations, cloud-kissed peaks & waterfalls',
      category: 'NATURE',
      avgCost: '₹2,600/day',
      image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80',
      highlights: ['Anamudi Peak', 'Mattupetty Dam', 'Eravikulam Park', 'Attukad Falls']
    }
  ];

  const filteredDestinations = selectedCategory === 'ALL'
    ? featuredDestinations
    : featuredDestinations.filter(d => d.category === selectedCategory);

  return (
    <div style={{ backgroundColor: '#FFF9F2', minHeight: '100vh' }}>
      {/* 1. HERO SECTION WITH SCENIC DESTINATION BACKGROUND */}
      <section style={{
        position: 'relative',
        minHeight: '84vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '80px 24px 100px',
        backgroundImage: 'linear-gradient(180deg, rgba(11, 57, 84, 0.65) 0%, rgba(11, 57, 84, 0.85) 100%), url("https://images.unsplash.com/photo-1506461883276-594a12b11cf3?auto=format&fit=crop&w=2000&q=85")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        color: '#FFFFFF'
      }}>
        <div style={{
          maxWidth: 1280,
          width: '100%',
          margin: '0 auto',
          textAlign: 'center',
          position: 'relative',
          zIndex: 2
        }}>
          {/* Badge */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '8px 18px',
            borderRadius: 999,
            backgroundColor: 'rgba(255, 255, 255, 0.15)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            marginBottom: 24,
            fontSize: 13,
            fontWeight: 700,
            color: '#F4A261'
          }}>
            <span>✨</span> Discover India • Plan Better • Travel Together
          </div>

          {/* Hero Titles */}
          <h1 style={{
            fontSize: 'clamp(36px, 5.5vw, 64px)',
            fontWeight: 800,
            lineHeight: 1.15,
            letterSpacing: '-1.5px',
            marginBottom: 20,
            color: '#FFFFFF',
            textShadow: '0 4px 20px rgba(0, 0, 0, 0.25)'
          }}>
            Your Next Indian Adventure <br />
            <span style={{
              background: 'linear-gradient(90deg, #F4A261 0%, #F6BD60 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>Starts Here</span>
          </h1>

          <p style={{
            fontSize: 'clamp(16px, 2vw, 20px)',
            color: '#E2E8F0',
            maxWidth: 680,
            margin: '0 auto 48px',
            lineHeight: 1.6,
            fontWeight: 400
          }}>
            Plan smarter, explore more, and travel together with TRAVELOV. Intelligent itineraries, internal map routing, and group expense splitting across India.
          </p>

          {/* 2. FLOATING TRIP PLANNING SEARCH CARD */}
          <div style={{
            maxWidth: 1060,
            margin: '0 auto',
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            borderRadius: 24,
            padding: '28px 32px',
            boxShadow: '0 20px 50px rgba(11, 57, 84, 0.28)',
            border: '1px solid rgba(255, 255, 255, 0.8)',
            textAlign: 'left'
          }}>
            <form onSubmit={handlePlanSubmit}>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: 20,
                marginBottom: 24
              }}>
                {/* From Origin */}
                <div>
                  <label style={{ display: 'block', fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.6px', color: '#627D98', marginBottom: 8 }}>
                    📍 Starting From
                  </label>
                  <select
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      borderRadius: 14,
                      backgroundColor: '#F3F8FA',
                      border: '1px solid #CBD5E1',
                      color: '#102A43',
                      fontSize: 14,
                      fontWeight: 700,
                      outline: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    <option value="Hyderabad">Hyderabad (HYD)</option>
                    <option value="Delhi">Delhi (DEL)</option>
                    <option value="Mumbai">Mumbai (BOM)</option>
                    <option value="Bangalore">Bangalore (BLR)</option>
                    <option value="Chennai">Chennai (MAA)</option>
                    <option value="Kolkata">Kolkata (CCU)</option>
                  </select>
                </div>

                {/* To Destination */}
                <div>
                  <label style={{ display: 'block', fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.6px', color: '#627D98', marginBottom: 8 }}>
                    🎯 Destination
                  </label>
                  <select
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      borderRadius: 14,
                      backgroundColor: '#F3F8FA',
                      border: '1px solid #CBD5E1',
                      color: '#087E8B',
                      fontSize: 14,
                      fontWeight: 700,
                      outline: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    <option value="Goa">Goa (Beaches & Forts)</option>
                    <option value="Jaipur">Jaipur (Royal Heritage)</option>
                    <option value="Kerala">Kerala (Backwaters & Hills)</option>
                    <option value="Manali">Manali (Snow & Peaks)</option>
                    <option value="Leh Ladakh">Leh Ladakh (High Passes)</option>
                    <option value="Varanasi">Varanasi (Spiritual Ghats)</option>
                    <option value="Udaipur">Udaipur (Palaces & Lakes)</option>
                    <option value="Rishikesh">Rishikesh (Rafting & Yoga)</option>
                    <option value="Andaman & Nicobar">Andaman (Coral Reefs)</option>
                  </select>
                </div>

                {/* Duration */}
                <div>
                  <label style={{ display: 'block', fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.6px', color: '#627D98', marginBottom: 8 }}>
                    📅 Duration
                  </label>
                  <select
                    value={days}
                    onChange={(e) => setDays(Number(e.target.value))}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      borderRadius: 14,
                      backgroundColor: '#F3F8FA',
                      border: '1px solid #CBD5E1',
                      color: '#102A43',
                      fontSize: 14,
                      fontWeight: 700,
                      outline: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    <option value={3}>3 Days (Weekend Break)</option>
                    <option value={5}>5 Days (Recommended)</option>
                    <option value={7}>7 Days (Deep Circuit)</option>
                    <option value={10}>10 Days (Grand Tour)</option>
                  </select>
                </div>

                {/* Travelers */}
                <div>
                  <label style={{ display: 'block', fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.6px', color: '#627D98', marginBottom: 8 }}>
                    👥 Travelers
                  </label>
                  <select
                    value={travelers}
                    onChange={(e) => setTravelers(Number(e.target.value))}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      borderRadius: 14,
                      backgroundColor: '#F3F8FA',
                      border: '1px solid #CBD5E1',
                      color: '#102A43',
                      fontSize: 14,
                      fontWeight: 700,
                      outline: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    <option value={1}>1 Solo Explorer</option>
                    <option value={2}>2 Couple / Duo</option>
                    <option value={4}>4 Friends Group</option>
                    <option value={6}>6 Family / Gang</option>
                    <option value={8}>8+ Large Group</option>
                  </select>
                </div>

                {/* Budget Range */}
                <div>
                  <label style={{ display: 'block', fontSize: 11, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.6px', color: '#627D98', marginBottom: 8 }}>
                    💰 Total Budget (₹)
                  </label>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(Number(e.target.value))}
                    style={{
                      width: '100%',
                      padding: '12px 16px',
                      borderRadius: 14,
                      backgroundColor: '#F3F8FA',
                      border: '1px solid #CBD5E1',
                      color: '#102A43',
                      fontSize: 14,
                      fontWeight: 700,
                      outline: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    <option value={25000}>₹25,000 (Backpacker)</option>
                    <option value={50000}>₹50,000 (Mid-Range Comfort)</option>
                    <option value={80000}>₹80,000 (Premium Stay)</option>
                    <option value={150000}>₹1,50,000+ (Luxury Resorts)</option>
                  </select>
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                paddingTop: 16,
                borderTop: '1px solid #E2E8F0',
                gap: 16
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: '#627D98', fontSize: 13, fontWeight: 600 }}>
                  <span>⚡ 0/1 Knapsack Optimizer</span>
                  <span>•</span>
                  <span>🗺️ Dijkstra Road Routing</span>
                  <span>•</span>
                  <span>👥 Splitwise Min-Cash</span>
                </div>

                <div style={{ display: 'flex', gap: 12 }}>
                  <button
                    type="button"
                    onClick={() => onExploreDestination(destination)}
                    style={{
                      padding: '14px 24px',
                      borderRadius: 14,
                      border: '1px solid #CBD5E1',
                      backgroundColor: '#FFFFFF',
                      color: '#0B3954',
                      fontSize: 14,
                      fontWeight: 700,
                      cursor: 'pointer',
                      transition: 'all 0.15s ease'
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#F3F8FA')}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#FFFFFF')}
                  >
                    Explore India
                  </button>

                  <button
                    type="submit"
                    style={{
                      padding: '14px 32px',
                      borderRadius: 14,
                      border: 'none',
                      background: 'linear-gradient(135deg, #F4A261 0%, #E76F51 100%)',
                      color: '#FFFFFF',
                      fontSize: 14,
                      fontWeight: 800,
                      cursor: 'pointer',
                      boxShadow: '0 8px 24px rgba(231, 111, 81, 0.35)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      transition: 'transform 0.15s ease, box-shadow 0.15s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 12px 28px rgba(231, 111, 81, 0.45)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'none';
                      e.currentTarget.style.boxShadow = '0 8px 24px rgba(231, 111, 81, 0.35)';
                    }}
                  >
                    <span>Plan My Trip</span>
                    <span>→</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* 3. HORIZONTAL TRAVEL CATEGORIES SECTION */}
      <section style={{
        maxWidth: 1440,
        margin: '-30px auto 60px',
        padding: '0 24px',
        position: 'relative',
        zIndex: 10
      }}>
        <div style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 20,
          padding: '20px 24px',
          boxShadow: '0 10px 30px rgba(11, 57, 84, 0.08)',
          border: '1px solid rgba(11, 57, 84, 0.06)',
          display: 'flex',
          gap: 14,
          overflowX: 'auto',
          scrollbarWidth: 'none'
        }}>
          <button
            onClick={() => setSelectedCategory('ALL')}
            style={{
              padding: '10px 20px',
              borderRadius: 999,
              border: 'none',
              backgroundColor: selectedCategory === 'ALL' ? '#0B3954' : '#F3F8FA',
              color: selectedCategory === 'ALL' ? '#FFFFFF' : '#486581',
              fontWeight: 700,
              fontSize: 13,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              transition: 'all 0.15s ease'
            }}
          >
            <span>🇮🇳</span> All India (20)
          </button>

          {travelCategories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                style={{
                  padding: '10px 18px',
                  borderRadius: 999,
                  border: isSelected ? '1px solid #087E8B' : '1px solid #E2E8F0',
                  backgroundColor: isSelected ? '#E6F4F7' : '#FFFFFF',
                  color: isSelected ? '#087E8B' : '#334E68',
                  fontWeight: isSelected ? 700 : 600,
                  fontSize: 13,
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  transition: 'all 0.15s ease'
                }}
              >
                <span style={{ fontSize: 16 }}>{cat.icon}</span>
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. DESTINATION DISCOVERY SECTION */}
      <section style={{
        maxWidth: 1440,
        margin: '0 auto 80px',
        padding: '0 24px'
      }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 36, gap: 16 }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px', color: '#087E8B', marginBottom: 6 }}>
              Curated Indian Circuits
            </div>
            <h2 style={{ fontSize: 'clamp(28px, 3.5vw, 40px)', fontWeight: 800, color: '#0B3954', letterSpacing: '-0.5px' }}>
              Where will you go next?
            </h2>
            <p style={{ fontSize: 15, color: '#627D98', marginTop: 4 }}>
              Handpicked travel destinations with offline geodetic routing and verified regional stays.
            </p>
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            <span style={{ fontSize: 13, fontWeight: 700, color: '#829AB1' }}>
              Showing {filteredDestinations.length} popular destinations
            </span>
          </div>
        </div>

        {/* Destination Cards Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: 28
        }}>
          {filteredDestinations.map((dest) => (
            <div
              key={dest.id}
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 20,
                overflow: 'hidden',
                boxShadow: '0 8px 24px rgba(11, 57, 84, 0.06)',
                border: '1px solid rgba(11, 57, 84, 0.06)',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.25s ease, box-shadow 0.25s ease',
                position: 'relative'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-6px)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(11, 57, 84, 0.12)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(11, 57, 84, 0.06)';
              }}
            >
              {/* Card Image with Badges */}
              <div style={{ position: 'relative', height: 210, overflow: 'hidden' }}>
                <img
                  src={dest.image}
                  alt={dest.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.4s ease'
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.06)')}
                  onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                />
                <div style={{
                  position: 'absolute',
                  top: 14,
                  left: 14,
                  padding: '4px 10px',
                  borderRadius: 999,
                  backgroundColor: 'rgba(11, 57, 84, 0.85)',
                  backdropFilter: 'blur(8px)',
                  color: '#FFFFFF',
                  fontSize: 11,
                  fontWeight: 800,
                  letterSpacing: '0.4px',
                  textTransform: 'uppercase'
                }}>
                  {dest.category}
                </div>

                <div style={{
                  position: 'absolute',
                  bottom: 14,
                  right: 14,
                  padding: '4px 10px',
                  borderRadius: 999,
                  backgroundColor: 'rgba(255, 255, 255, 0.92)',
                  color: '#0B3954',
                  fontSize: 12,
                  fontWeight: 800,
                  boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
                }}>
                  {dest.avgCost}
                </div>
              </div>

              {/* Card Body */}
              <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 4 }}>
                  <h3 style={{ fontSize: 20, fontWeight: 800, color: '#0B3954', margin: 0 }}>
                    {dest.name}
                  </h3>
                  <span style={{ fontSize: 12, color: '#627D98', fontWeight: 600 }}>{dest.state}</span>
                </div>

                <p style={{ fontSize: 13, color: '#486581', lineHeight: 1.5, margin: '8px 0 16px', flex: 1 }}>
                  {dest.tagline}
                </p>

                {/* Popular Attractions */}
                <div style={{ marginBottom: 16 }}>
                  <div style={{ fontSize: 10, fontWeight: 800, color: '#829AB1', textTransform: 'uppercase', marginBottom: 6 }}>
                    Top Highlights:
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {dest.highlights.slice(0, 3).map((h, i) => (
                      <span
                        key={i}
                        style={{
                          fontSize: 11,
                          fontWeight: 600,
                          backgroundColor: '#F3F8FA',
                          color: '#334E68',
                          padding: '3px 8px',
                          borderRadius: 6
                        }}
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Action Buttons */}
                <div style={{ display: 'flex', gap: 8, paddingTop: 12, borderTop: '1px solid #F1F5F9' }}>
                  <button
                    onClick={() => {
                      setDestination(dest.name);
                      onStartPlanning({
                        origin: 'Hyderabad',
                        destination: dest.name,
                        days: 5,
                        travelers: 4,
                        budget: 50000
                      });
                    }}
                    style={{
                      flex: 1,
                      padding: '10px 14px',
                      borderRadius: 12,
                      border: 'none',
                      background: 'linear-gradient(135deg, #0B3954 0%, #087E8B 100%)',
                      color: '#FFFFFF',
                      fontSize: 12,
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    Plan Trip
                  </button>

                  <button
                    onClick={() => onExploreDestination(dest.name)}
                    style={{
                      padding: '10px 16px',
                      borderRadius: 12,
                      border: '1px solid #CBD5E1',
                      backgroundColor: '#FFFFFF',
                      color: '#087E8B',
                      fontSize: 12,
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    Explore
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. WHY TRAVELOV COMMERCIAL SHOWCASE */}
      <section style={{
        maxWidth: 1440,
        margin: '0 auto 100px',
        padding: '0 24px'
      }}>
        <div style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 28,
          padding: '56px 48px',
          boxShadow: '0 12px 40px rgba(11, 57, 84, 0.06)',
          border: '1px solid rgba(11, 57, 84, 0.08)'
        }}>
          <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 48px' }}>
            <div style={{ fontSize: 12, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '1px', color: '#E76F51', marginBottom: 8 }}>
              Intelligent Travel Engine
            </div>
            <h2 style={{ fontSize: 'clamp(26px, 3.2vw, 36px)', fontWeight: 800, color: '#0B3954' }}>
              Why Indian Travelers Choose TRAVELOV
            </h2>
            <p style={{ fontSize: 15, color: '#627D98', marginTop: 8 }}>
              Zero third-party APIs. 100% deterministic local intelligence engineered specifically for diverse Indian travel circuits.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: 32
          }}>
            {[
              {
                icon: '⚡',
                title: '0/1 Knapsack Budget Solver',
                desc: 'Strictly enforces your budget ceiling while maximizing activity value-to-cost ratios without expensive cloud AI tokens.'
              },
              {
                icon: '🗺️',
                title: 'Offline Dijkstra & TSP Routing',
                desc: 'Computes shortest multi-stop travel paths between airports, hotels, and attractions using local geodetic highway graphs.'
              },
              {
                icon: '👥',
                title: 'Group Decision & Expense Hub',
                desc: 'Democratic majority polls for dining and stays with automatic Min-Cash-Flow debt simplification among friends.'
              },
              {
                icon: '🪙',
                title: 'Simulated Instant Rewards Wallet',
                desc: 'Idempotent mock payments via UPI, Cards, and Wallet with guaranteed 24-hour full refund cancellation safety.'
              }
            ].map((feature, idx) => (
              <div
                key={idx}
                style={{
                  padding: '24px',
                  borderRadius: 18,
                  backgroundColor: '#F3F8FA',
                  border: '1px solid #E2E8F0',
                  transition: 'transform 0.2s ease'
                }}
              >
                <div style={{ fontSize: 32, marginBottom: 14 }}>{feature.icon}</div>
                <h4 style={{ fontSize: 17, fontWeight: 800, color: '#0B3954', marginBottom: 8 }}>{feature.title}</h4>
                <p style={{ fontSize: 13, color: '#486581', lineHeight: 1.6, margin: 0 }}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
