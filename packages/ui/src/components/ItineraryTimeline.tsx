import React from 'react';
import { DayPlan, ItineraryItem, DayPeriod } from '@travelov/types';
import { formatINR } from '@travelov/utilities';
import { Badge } from './Badge';

export interface ItineraryTimelineProps {
  dayPlan: DayPlan;
  onToggleLock?: (itemId: string, currentLocked: boolean) => void;
  onRemoveItem?: (itemId: string) => void;
}

export const ItineraryTimeline: React.FC<ItineraryTimelineProps> = ({
  dayPlan,
  onToggleLock,
  onRemoveItem
}) => {
  const periodIconMap: Record<DayPeriod, string> = {
    [DayPeriod.MORNING]: '🌅',
    [DayPeriod.AFTERNOON]: '☀️',
    [DayPeriod.EVENING]: '🌇',
    [DayPeriod.NIGHT]: '🌙'
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between bg-indigo-50/50 p-4 rounded-xl border border-indigo-100">
        <div>
          <h3 className="text-lg font-bold text-slate-900">Day {dayPlan.dayNumber} — {dayPlan.date}</h3>
          <p className="text-xs text-slate-500">
            {dayPlan.items.length} scheduled stops • {Math.round(dayPlan.totalTravelMinutes)} mins estimated transit
          </p>
        </div>
        <div className="text-right">
          <span className="text-xs text-slate-400">Day Cost</span>
          <div className="text-base font-bold text-indigo-600">{formatINR(dayPlan.estimatedDayCost)}</div>
        </div>
      </div>

      <div className="relative pl-6 border-l-2 border-indigo-200 ml-4 space-y-6">
        {dayPlan.items.map((item: ItineraryItem) => (
          <div key={item.id} className="relative group">
            {/* Timeline pin indicator */}
            <div className="absolute -left-[31px] top-1.5 w-6 h-6 rounded-full bg-white border-2 border-indigo-500 flex items-center justify-center text-xs shadow-sm">
              {periodIconMap[item.period] || '📍'}
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm group-hover:border-indigo-300 transition-colors">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                      {item.startTime} - {item.endTime}
                    </span>
                    <Badge variant="neutral">{item.category.replace('_', ' ')}</Badge>
                    {item.isLocked && <Badge variant="warning">Locked 🔒</Badge>}
                  </div>
                  <h4 className="text-base font-bold text-slate-900">{item.title}</h4>
                  <p className="text-xs text-slate-500">{item.locationName}</p>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-sm font-bold text-slate-700">
                    {item.estimatedCost === 0 ? 'Free' : formatINR(item.estimatedCost)}
                  </span>
                  <button
                    onClick={() => onToggleLock?.(item.id, item.isLocked)}
                    className="p-1 text-slate-400 hover:text-indigo-600 rounded"
                    title={item.isLocked ? 'Unlock item' : 'Lock item'}
                  >
                    {item.isLocked ? '🔒' : '🔓'}
                  </button>
                  {onRemoveItem && !item.isLocked && (
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="p-1 text-slate-400 hover:text-rose-600 rounded"
                      title="Remove activity"
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>

              {item.transitDistanceMeters && item.transitDistanceMeters > 0 ? (
                <div className="mt-3 pt-2 border-t border-slate-100 flex items-center text-xs text-slate-400 space-x-3">
                  <span>🚗 {Math.round((item.transitDistanceMeters / 1000) * 10) / 10} km</span>
                  <span>⏱ {item.transitDurationMinutes} min drive</span>
                  <span className="text-indigo-500 font-medium">Via {item.transitMethodFromPrevious}</span>
                </div>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
