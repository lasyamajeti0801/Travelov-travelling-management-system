import React from 'react';
import { TransitSchedule } from '@travelov/types';
import { formatINR } from '@travelov/utilities';
import { Card, CardBody } from './Card';
import { Badge } from './Badge';
import { Button } from './Button';

export interface TransportCardProps {
  schedule: TransitSchedule;
  onBook?: (schedule: TransitSchedule) => void;
}

export const TransportCard: React.FC<TransportCardProps> = ({ schedule, onBook }) => {
  const modeBadgeMap: Record<string, 'primary' | 'success' | 'warning' | 'neutral'> = {
    FLIGHT: 'primary',
    TRAIN: 'success',
    BUS: 'warning',
    CAB: 'neutral'
  };

  const hours = Math.floor(schedule.durationMinutes / 60);
  const minutes = schedule.durationMinutes % 60;
  const durationText = `${hours}h ${minutes > 0 ? `${minutes}m` : ''}`;

  return (
    <Card className="hover:border-indigo-200 transition-colors">
      <CardBody className="p-5 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-4 w-full md:w-auto">
          <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center font-bold text-lg shrink-0">
            {schedule.mode === 'FLIGHT' ? '✈' : (schedule.mode === 'TRAIN' ? '🚆' : '🚌')}
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-bold text-slate-900">{schedule.providerName}</span>
              <span className="text-xs text-slate-400">({schedule.serviceNumber})</span>
              <Badge variant={modeBadgeMap[schedule.mode] || 'primary'}>{schedule.travelClass}</Badge>
            </div>
            <div className="text-xs text-slate-500 mt-0.5">
              Available Seats: <span className="text-emerald-600 font-semibold">{schedule.availableSeats}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-6 text-center">
          <div>
            <div className="text-lg font-bold text-slate-900">{schedule.departureTime}</div>
            <div className="text-xs text-slate-500 font-medium">{schedule.originStationCode}</div>
          </div>

          <div className="flex flex-col items-center">
            <span className="text-xs text-slate-400">{durationText}</span>
            <div className="w-20 h-0.5 bg-slate-200 relative my-1">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-indigo-500" />
            </div>
            <span className="text-xs text-emerald-600">Direct</span>
          </div>

          <div>
            <div className="text-lg font-bold text-slate-900">{schedule.arrivalTime}</div>
            <div className="text-xs text-slate-500 font-medium">{schedule.destinationStationCode}</div>
          </div>
        </div>

        <div className="flex items-center justify-between md:justify-end space-x-4 w-full md:w-auto border-t md:border-t-0 pt-3 md:pt-0 border-slate-100">
          <div className="text-right">
            <div className="text-xl font-extrabold text-indigo-600">{formatINR(schedule.fareAmount)}</div>
            <div className="text-xs text-slate-400">+ taxes</div>
          </div>
          <Button size="sm" onClick={() => onBook?.(schedule)}>
            Book Seat
          </Button>
        </div>
      </CardBody>
    </Card>
  );
};
