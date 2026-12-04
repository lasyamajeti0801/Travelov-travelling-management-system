import React from 'react';
import { Hotel } from '@travelov/types';
import { formatINR } from '@travelov/utilities';
import { Card, CardBody } from './Card';
import { Badge } from './Badge';
import { Button } from './Button';

export interface HotelCardProps {
  hotel: Hotel;
  onSelect?: (hotel: Hotel) => void;
  isSelected?: boolean;
}

export const HotelCard: React.FC<HotelCardProps> = ({ hotel, onSelect, isSelected = false }) => {
  return (
    <Card className={`flex flex-col sm:flex-row overflow-hidden ${isSelected ? 'ring-2 ring-indigo-600' : ''}`}>
      <div className="sm:w-56 h-48 sm:h-auto bg-slate-100 relative shrink-0">
        <img src={hotel.heroImageUrl} alt={hotel.name} className="w-full h-full object-cover" />
        <div className="absolute top-2 left-2">
          <Badge variant="warning">{hotel.starRating} ★</Badge>
        </div>
      </div>
      <CardBody className="flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between">
            <div>
              <h4 className="text-lg font-bold text-slate-900">{hotel.name}</h4>
              <p className="text-xs text-slate-500 mb-2">{hotel.address}, {hotel.city}</p>
            </div>
            <div className="flex items-center space-x-1 bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded text-xs font-bold">
              <span>★</span>
              <span>{hotel.ratingAverage}</span>
              <span className="text-emerald-500 font-normal">({hotel.ratingCount})</span>
            </div>
          </div>
          <p className="text-sm text-slate-600 line-clamp-2 mb-3">{hotel.description}</p>
          <div className="flex flex-wrap gap-1 mb-3">
            {hotel.amenities?.slice(0, 4).map(amenity => (
              <span key={amenity.id} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                {amenity.name}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-slate-100">
          <div>
            <span className="text-xs text-slate-400">From </span>
            <span className="text-lg font-bold text-indigo-600">{formatINR(hotel.minPricePerNight)}</span>
            <span className="text-xs text-slate-500"> / night</span>
          </div>
          <Button size="sm" variant={isSelected ? 'secondary' : 'primary'} onClick={() => onSelect?.(hotel)}>
            {isSelected ? 'Selected ✓' : 'Select Hotel'}
          </Button>
        </div>
      </CardBody>
    </Card>
  );
};
