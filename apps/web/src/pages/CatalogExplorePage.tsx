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
    <div style={{ backgroundColor: '#0B1120', minHeight: '100vh', padding: '36px 24px', color: '#F8FAFC' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        {/* Header & Search */}
        <div style={{ marginBottom: 32 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <Badge variant="primary">Verified Catalog</Badge>
            <span style={{ fontSize: 13, color: '#94A3B8' }}>Zero External APIs • Local Datasets</span>
          </div>
          <h1 style={{ fontSize: 32, fontWeight: 800, margin: '0 0 16px', color: '#FFFFFF' }}>
            Explore Travel Directory
          </h1>

          {/* Filter Bar */}
          <div style={{
            display: 'flex',
            gap: 16,
            flexWrap: 'wrap',
            alignItems: 'center',
            backgroundColor: '#1E293B',
            padding: 16,
            borderRadius: 12,
            border: '1px solid #334155'
          }}>
            {/* Search Input */}
            <input
              type="text"
              placeholder="Search by name, cuisine, activity..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              style={{
                flex: 1,
                minWidth: 240,
                padding: '10px 14px',
                borderRadius: 8,
                backgroundColor: '#0F172A',
                color: '#FFF',
                border: '1px solid #334155',
                fontSize: 14
              }}
            />

            {/* City Dropdown */}
            <select
              value={selectedCity}
              onChange={e => setSelectedCity(e.target.value)}
              style={{
                padding: '10px 14px',
                borderRadius: 8,
                backgroundColor: '#0F172A',
                color: '#FFF',
                border: '1px solid #334155',
                fontSize: 14
              }}
            >
              <option value="All">All Indian Cities</option>
              <option value="Goa">Goa</option>
              <option value="Jaipur">Jaipur</option>
              <option value="Manali">Manali</option>
              <option value="Munnar">Munnar</option>
              <option value="Ladakh">Ladakh</option>
              <option value="Varanasi">Varanasi</option>
              <option value="Udaipur">Udaipur</option>
            </select>

            {/* Category Buttons */}
            <div style={{ display: 'flex', gap: 6 }}>
              {['ALL', 'HOTEL', 'RESTAURANT', 'PLACE', 'ACTIVITY'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    padding: '8px 14px',
                    borderRadius: 6,
                    backgroundColor: selectedCategory === cat ? '#0284C7' : '#0F172A',
                    color: selectedCategory === cat ? '#FFF' : '#CBD5E1',
                    border: '1px solid #334155',
                    fontSize: 12,
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 24 }}>
          {filteredItems.map(item => (
            <div
              key={item.id}
              style={{
                backgroundColor: '#1E293B',
                borderRadius: 12,
                overflow: 'hidden',
                border: '1px solid #334155',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              <div style={{ height: 180, position: 'relative' }}>
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <span style={{
                  position: 'absolute',
                  top: 10,
                  right: 10,
                  backgroundColor: 'rgba(15, 23, 42, 0.85)',
                  padding: '4px 8px',
                  borderRadius: 16,
                  fontSize: 12,
                  fontWeight: 700,
                  color: '#F59E0B'
                }}>
                  ★ {item.rating} ({item.reviewsCount})
                </span>
                <span style={{
                  position: 'absolute',
                  bottom: 10,
                  left: 10,
                  backgroundColor: '#0284C7',
                  padding: '3px 8px',
                  borderRadius: 4,
                  fontSize: 11,
                  fontWeight: 700,
                  color: '#FFF'
                }}>
                  {item.category}
                </span>
              </div>

              <div style={{ padding: 20, display: 'flex', flexDirection: 'column', flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 4 }}>
                  <h3 style={{ fontSize: 18, fontWeight: 700, margin: 0, color: '#F1F5F9' }}>
                    {item.title}
                  </h3>
                </div>
                <div style={{ fontSize: 12, color: '#94A3B8', marginBottom: 12 }}>
                  📍 {item.city}
                </div>
                <p style={{ fontSize: 13, color: '#CBD5E1', lineHeight: 1.5, margin: '0 0 16px', flex: 1 }}>
                  {item.description}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
                  {item.tags.map(t => (
                    <span
                      key={t}
                      style={{
                        fontSize: 11,
                        backgroundColor: '#0F172A',
                        padding: '2px 8px',
                        borderRadius: 4,
                        color: '#94A3B8',
                        border: '1px solid #334155'
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingTop: 12,
                  borderTop: '1px solid #334155'
                }}>
                  <div>
                    <span style={{ fontSize: 18, fontWeight: 800, color: '#38BDF8' }}>
                      ₹{item.priceOrCost.toLocaleString('en-IN')}
                    </span>
                    <span style={{ fontSize: 11, color: '#94A3B8', marginLeft: 4 }}>
                      /{item.priceLabel}
                    </span>
                  </div>
                  <Button
                    variant="primary"
                    size="sm"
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
