import React from 'react';
import { TouristPlace } from '@travelov/types';
import { formatINR } from '@travelov/utilities';
import { Card, CardBody } from './Card';
import { Badge } from './Badge';

export interface PlaceCardProps {
  place: TouristPlace;
  onClick?: () => void;
}

export const PlaceCard: React.FC<PlaceCardProps> = ({ place, onClick }) => {
  return (
    <Card hoverable onClick={onClick} className="flex flex-col h-full">
      <div className="relative h-44 bg-slate-100 overflow-hidden">
        <img src={place.heroImageUrl} alt={place.name} className="w-full h-full object-cover" />
        <div className="absolute top-2 left-2">
          <Badge variant="primary">{place.category.replace('_', ' ')}</Badge>
        </div>
        <div className="absolute bottom-2 right-2 bg-slate-900/70 text-white text-xs px-2 py-0.5 rounded backdrop-blur-sm">
          ⏱ {place.estimatedDurationMinutes} mins
        </div>
      </div>
      <CardBody className="flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between mb-1">
            <h4 className="text-base font-bold text-slate-900 line-clamp-1">{place.name}</h4>
            <span className="text-xs font-bold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded">
              ★ {place.ratingAverage}
            </span>
          </div>
          <p className="text-xs text-slate-500 line-clamp-2 mb-3">{place.description}</p>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
          <span className="text-slate-500">Entry: {place.entryFeeDomestic === 0 ? 'Free' : formatINR(place.entryFeeDomestic)}</span>
          <span className="text-indigo-600 font-medium">{place.bestTimeToVisitDayPeriod}</span>
        </div>
      </CardBody>
    </Card>
  );
};
