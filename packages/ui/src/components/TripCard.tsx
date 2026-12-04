import React from 'react';
import { Trip } from '@travelov/types';
import { formatINR } from '@travelov/utilities';
import { Card, CardBody } from './Card';
import { Badge } from './Badge';

export interface TripCardProps {
  trip: Trip;
  onClick?: () => void;
}

export const TripCard: React.FC<TripCardProps> = ({ trip, onClick }) => {
  const budgetUtilization = trip.totalBudget > 0
    ? Math.min(100, Math.round((trip.actualSpent / trip.totalBudget) * 100))
    : 0;

  const statusVariantMap: Record<string, 'primary' | 'success' | 'warning' | 'neutral' | 'danger'> = {
    PLANNING: 'primary',
    ITINERARY_GENERATED: 'warning',
    BOOKED: 'success',
    IN_PROGRESS: 'success',
    COMPLETED: 'neutral',
    CANCELLED: 'danger'
  };

  return (
    <Card hoverable onClick={onClick} className="flex flex-col h-full">
      <div className="relative h-44 bg-slate-100 overflow-hidden">
        {trip.coverImageUrl ? (
          <img src={trip.coverImageUrl} alt={trip.title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-tr from-indigo-500 to-indigo-800 text-white font-bold text-xl">
            {trip.destinationCity}
          </div>
        )}
        <div className="absolute top-3 right-3">
          <Badge variant={statusVariantMap[trip.status] || 'primary'}>
            {trip.status.replace('_', ' ')}
          </Badge>
        </div>
      </div>
      <CardBody className="flex-1 flex flex-col justify-between">
        <div>
          <div className="text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-1">
            {trip.originCity} &rarr; {trip.destinationCity}
          </div>
          <h4 className="text-lg font-bold text-slate-900 line-clamp-1 mb-2">{trip.title}</h4>
          <p className="text-sm text-slate-500 line-clamp-2 mb-4">
            {trip.description || `A ${trip.durationDays}-day trip with ${trip.travelerCount} travelers.`}
          </p>
        </div>

        <div>
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
            <span>Budget: {formatINR(trip.totalBudget)}</span>
            <span>Spent: {formatINR(trip.actualSpent)} ({budgetUtilization}%)</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
            <div
              className={`h-full rounded-full ${
                budgetUtilization > 90 ? 'bg-rose-500' : (budgetUtilization > 70 ? 'bg-amber-500' : 'bg-emerald-500')
              }`}
              style={{ width: `${budgetUtilization}%` }}
            />
          </div>
        </div>
      </CardBody>
    </Card>
  );
};
