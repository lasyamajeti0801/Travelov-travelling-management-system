import React, { useState } from 'react';
import { Button, Badge } from '@travelov/ui';

export interface CatalogItem {
  id: string;
  category: 'HOTEL' | 'RESTAURANT' | 'PLACE' | 'ACTIVITY';
  title: string;
  city: string;
  rating: number;
  reviewsCount: number;
  priceOrCost: number;
  priceLabel: string;
  imageUrl: string;
  description: string;
  tags: string[];
}

export interface CatalogExplorePageProps {
  initialCity?: string;
  onSelectItem?: (item: CatalogItem) => void;
}

export const CatalogExplorePage: React.FC<CatalogExplorePageProps> = ({
  initialCity = 'Goa',
  onSelectItem
}) => {
  const [selectedCity, setSelectedCity] = useState(initialCity);
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const catalogItems: CatalogItem[] = [
    {
      id: 'h1',
      category: 'HOTEL',
      title: 'Taj Fort Aguada Resort & Spa',
      city: 'Goa',
      rating: 4.8,
      reviewsCount: 342,
      priceOrCost: 8250,
      priceLabel: 'per night',
      imageUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
      description: '5-star Portuguese heritage fortress resort perched above Sinquerim Beach.',
      tags: ['Sea View', 'Spa', 'Infinity Pool', 'Fine Dining']
    },
    {
      id: 'h2',
      category: 'HOTEL',
      title: 'The Leela Palace Jaipur',
      city: 'Jaipur',
      rating: 4.9,
      reviewsCount: 512,
      priceOrCost: 11500,
      priceLabel: 'per night',
      imageUrl: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800',
      description: 'Palatial Rajasthan royalty with marble courtyards and peacock gardens.',
      tags: ['Palace Stay', 'Butler Service', 'Royal Suites']
    },
    {
      id: 'r1',
      category: 'RESTAURANT',
      title: 'Fisherman’s Wharf Coastal Dining',
      city: 'Goa',
      rating: 4.7,
      reviewsCount: 880,
      priceOrCost: 1400,
      priceLabel: 'for two',
      imageUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800',
      description: 'Award-winning Goan coastal fish curry, butter garlic crabs, and live music.',
      tags: ['Goan Seafood', 'Riverside', 'Live Acoustic']
    },
    {
      id: 'r2',
      category: 'RESTAURANT',
      title: '1135 AD Royal Dining',
      city: 'Jaipur',
      rating: 4.8,
      reviewsCount: 420,
      priceOrCost: 2800,
      priceLabel: 'for two',
      imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800',
      description: 'Fine dining inside Amber Fort with silver thalis and Rajput royal recipes.',
      tags: ['Mughlai', 'Rajasthani Thali', 'Fort Ambience']
    },
    {
      id: 'p1',
      category: 'PLACE',
      title: 'Fort Aguada & 17th Century Lighthouse',
      city: 'Goa',
      rating: 4.6,
      reviewsCount: 1450,
      priceOrCost: 50,
      priceLabel: 'entry fee',
      imageUrl: 'https://images.unsplash.com/photo-1587922546307-776227941871?w=800',
      description: 'Historic Portuguese coastal bastion guarding the mouth of Mandovi River.',
      tags: ['Heritage Fort', 'Ocean Panoramic View', 'Lighthouse']
    },
    {
      id: 'p2',
      category: 'PLACE',
      title: 'Amber Palace & Fort',
      city: 'Jaipur',
      rating: 4.9,
      reviewsCount: 2800,
      priceOrCost: 100,
      priceLabel: 'entry fee',
      imageUrl: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800',
      description: 'UNESCO World Heritage hill fortress with Sheesh Mahal mirror palace.',
      tags: ['UNESCO Site', 'Architecture', 'Elephant Ride']
    },
    {
      id: 'a1',
      category: 'ACTIVITY',
      title: 'Calangute Water Sports Package (5-in-1)',
      city: 'Goa',
      rating: 4.7,
      reviewsCount: 650,
      priceOrCost: 1800,
      priceLabel: 'per person',
      imageUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800',
      description: 'Parasailing, Jet Skiing, Banana Ride, Bumper Boat, and Speedboat ride.',
      tags: ['Watersports', 'Parasailing', 'Jet Ski', 'Adrenaline']
    },
    {
      id: 'a2',
      category: 'ACTIVITY',
      title: 'Hot Air Ballooning Over Pink City',
      city: 'Jaipur',
      rating: 4.9,
      reviewsCount: 180,
      priceOrCost: 8500,
      priceLabel: 'per flight',
      imageUrl: 'https://images.unsplash.com/photo-1507034589631-9433cc6bc453?w=800',
      description: 'Breathtaking sunrise flight over Aravalli hills and royal forts.',
      tags: ['Aerial Adventure', 'Sunrise', 'Exclusive']
    }
  ];

  const filteredItems = catalogItems.filter(item => {
    if (selectedCity !== 'All' && item.city !== selectedCity) return false;
    if (selectedCategory !== 'ALL' && item.category !== selectedCategory) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchTitle = item.title.toLowerCase().includes(q);
      const matchDesc = item.description.toLowerCase().includes(q);
      const matchTags = item.tags.some(t => t.toLowerCase().includes(q));
      if (!matchTitle && !matchDesc && !matchTags) return false;
    }
    return true;
  });

  return (
    <div style={{
      backgroundColor: '#FFF9F2',
      minHeight: '100vh',
      padding: '36px 24px 80px',
      color: '#102A43',
      backgroundImage: 'radial-gradient(ellipse at top left, rgba(8, 126, 139, 0.04), transparent 60%), radial-gradient(ellipse at bottom right, rgba(231, 111, 81, 0.05), transparent 60%)'
    }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        {/* Header & Search */}
        <div style={{ marginBottom: 32 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8, flexWrap: 'wrap' }}>
            <span style={{
              backgroundColor: 'rgba(8, 126, 139, 0.1)',
              color: '#087E8B',
              padding: '4px 12px',
              borderRadius: 9999,
              fontSize: 12,
              fontWeight: 700
            }}>
              ✓ Verified Travel Directory
            </span>
            <span style={{ fontSize: 13, color: '#627D98', fontWeight: 500 }}>
              Zero External APIs • Local Deterministic Catalog
            </span>
          </div>

          <h1 style={{
            fontSize: 32,
            fontWeight: 800,
            margin: '0 0 10px',
            color: '#102A43',
            fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
          }}>
            Explore India's Best Places & Experiences
          </h1>
          <p style={{ fontSize: 14, color: '#486581', margin: '0 0 24px' }}>
            Discover hand-picked heritage stays, authentic coastal dining, historical forts, and thrilling adventures.
          </p>

          {/* Filter Bar */}
          <div style={{
            display: 'flex',
            gap: 14,
            flexWrap: 'wrap',
            alignItems: 'center',
            backgroundColor: '#FFFFFF',
            padding: '16px 20px',
            borderRadius: 18,
            border: '1px solid rgba(8, 126, 139, 0.12)',
            boxShadow: '0 4px 16px rgba(11, 57, 84, 0.04)'
          }}>
            {/* Search Input */}
            <div style={{ flex: 1, minWidth: 260, position: 'relative' }}>
              <input
                type="text"
                placeholder="Search by name, tags, cuisine, beach, palace..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: 12,
                  backgroundColor: '#F8F4EE',
                  color: '#102A43',
                  border: '1px solid #E2E8F0',
                  fontSize: 14,
                  outline: 'none',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            {/* City Dropdown */}
            <select
              value={selectedCity}
              onChange={e => setSelectedCity(e.target.value)}
              style={{
                padding: '12px 16px',
                borderRadius: 12,
                backgroundColor: '#F8F4EE',
                color: '#102A43',
                border: '1px solid #E2E8F0',
                fontSize: 14,
                fontWeight: 600,
                outline: 'none',
                cursor: 'pointer'
              }}
            >
              <option value="All">All Indian Destinations</option>
              <option value="Goa">Goa (Coastal & Beaches)</option>
              <option value="Jaipur">Jaipur (Pink City & Forts)</option>
              <option value="Manali">Manali (Himalayas & Snow)</option>
              <option value="Munnar">Munnar (Tea Plantations)</option>
              <option value="Ladakh">Ladakh (High Passes)</option>
              <option value="Varanasi">Varanasi (Sacred Ghats)</option>
              <option value="Udaipur">Udaipur (City of Lakes)</option>
            </select>

            {/* Category Buttons */}
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {[
                { id: 'ALL', label: 'All Items' },
                { id: 'HOTEL', label: '🏨 Stays' },
                { id: 'RESTAURANT', label: '🍲 Dining' },
                { id: 'PLACE', label: '🏰 Places' },
                { id: 'ACTIVITY', label: '🏄 Adventures' }
              ].map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  style={{
                    padding: '10px 16px',
                    borderRadius: 10,
                    backgroundColor: selectedCategory === cat.id ? '#087E8B' : '#F8F4EE',
                    color: selectedCategory === cat.id ? '#FFFFFF' : '#334E68',
                    border: `1.5px solid ${selectedCategory === cat.id ? '#087E8B' : '#E2E8F0'}`,
                    fontSize: 13,
                    fontWeight: 700,
                    cursor: 'pointer',
                    boxShadow: selectedCategory === cat.id ? '0 4px 12px rgba(8, 126, 139, 0.2)' : 'none',
                    transition: 'all 0.15s ease'
                  }}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div style={{ marginBottom: 20, fontSize: 13, color: '#627D98', fontWeight: 600 }}>
          Showing <strong>{filteredItems.length}</strong> verified experiences
        </div>

        {/* Results Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 26 }}>
          {filteredItems.map(item => (
            <div
              key={item.id}
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: 20,
                overflow: 'hidden',
                border: '1px solid rgba(8, 126, 139, 0.12)',
                boxShadow: '0 8px 24px rgba(11, 57, 84, 0.05)',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease'
              }}
            >
              {/* Image Banner */}
              <div style={{ height: 200, position: 'relative', overflow: 'hidden' }}>
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <span style={{
                  position: 'absolute',
                  top: 12,
                  right: 12,
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  padding: '4px 10px',
                  borderRadius: 9999,
                  fontSize: 12,
                  fontWeight: 800,
                  color: '#B45309',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4
                }}>
                  <span>★</span>
                  <span>{item.rating} ({item.reviewsCount})</span>
                </span>
                <span style={{
                  position: 'absolute',
                  bottom: 12,
                  left: 12,
                  backgroundColor: 'rgba(11, 57, 84, 0.85)',
                  backdropFilter: 'blur(8px)',
                  padding: '4px 10px',
                  borderRadius: 6,
                  fontSize: 11,
                  fontWeight: 700,
                  color: '#FFFFFF',
                  letterSpacing: 0.5
                }}>
                  {item.category}
                </span>
              </div>

              {/* Card Body */}
              <div style={{ padding: 22, display: 'flex', flexDirection: 'column', flex: 1 }}>
                <h3 style={{
                  fontSize: 18,
                  fontWeight: 800,
                  margin: '0 0 4px',
                  color: '#102A43',
                  fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
                }}>
                  {item.title}
                </h3>
                <div style={{ fontSize: 13, color: '#087E8B', fontWeight: 600, marginBottom: 12 }}>
                  📍 {item.city}
                </div>
                <p style={{ fontSize: 13, color: '#486581', lineHeight: 1.6, margin: '0 0 16px', flex: 1 }}>
                  {item.description}
                </p>

                {/* Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 18 }}>
                  {item.tags.map(t => (
                    <span
                      key={t}
                      style={{
                        fontSize: 11,
                        backgroundColor: '#F8F4EE',
                        padding: '3px 9px',
                        borderRadius: 6,
                        color: '#486581',
                        border: '1px solid #E2E8F0',
                        fontWeight: 600
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Price & CTA */}
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingTop: 16,
                  borderTop: '1px solid #E2E8F0'
                }}>
                  <div>
                    <span style={{
                      fontSize: 22,
                      fontWeight: 800,
                      color: '#087E8B',
                      fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif"
                    }}>
                      ₹{item.priceOrCost.toLocaleString('en-IN')}
                    </span>
                    <span style={{ fontSize: 12, color: '#627D98', marginLeft: 4 }}>
                      /{item.priceLabel}
                    </span>
                  </div>
                  <Button
                    variant="primary"
                    size="sm"
                    style={{
                      backgroundColor: '#087E8B',
                      borderRadius: 10,
                      fontWeight: 700,
                      boxShadow: '0 4px 12px rgba(8, 126, 139, 0.2)'
                    }}
                    onClick={() => onSelectItem && onSelectItem(item)}
                  >
                    + Add to Trip
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
