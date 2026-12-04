import React from 'react';
import { Restaurant } from '@travelov/types';
import { formatINR } from '@travelov/utilities';
import { Card, CardBody } from './Card';
import { Badge } from './Badge';

export interface RestaurantCardProps {
  restaurant: Restaurant;
  onSelect?: (restaurant: Restaurant) => void;
}

export const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant, onSelect }) => {
  return (
    <Card hoverable onClick={() => onSelect?.(restaurant)} className="flex flex-col h-full">
      <div className="relative h-40 bg-slate-100 overflow-hidden">
        <img src={restaurant.heroImageUrl} alt={restaurant.name} className="w-full h-full object-cover" />
        <div className="absolute top-2 right-2">
          <Badge variant="neutral">{restaurant.priceTier}</Badge>
        </div>
      </div>
      <CardBody className="flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between">
            <h4 className="text-base font-bold text-slate-900 line-clamp-1">{restaurant.name}</h4>
            <div className="text-xs font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
              ★ {restaurant.ratingAverage}
            </div>
          </div>
          <p className="text-xs text-slate-500 mb-2">{restaurant.cuisines.join(', ')}</p>
          <div className="text-xs text-slate-600 mb-3">
            Hours: {restaurant.openingTime} - {restaurant.closingTime}
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
          <span className="text-slate-500">Avg for two:</span>
          <span className="font-bold text-slate-900">{formatINR(restaurant.averageCostForTwo)}</span>
        </div>
      </CardBody>
    </Card>
  );
};
