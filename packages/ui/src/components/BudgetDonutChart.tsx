import React from 'react';
import { BudgetBreakdown } from '@travelov/types';
import { formatINR } from '@travelov/utilities';

export interface BudgetDonutChartProps {
  breakdown: BudgetBreakdown;
  size?: number;
}

export const BudgetDonutChart: React.FC<BudgetDonutChartProps> = ({
  breakdown,
  size = 260
}) => {
  const slices = [
    { label: 'Hotels', amount: breakdown.hotel, color: '#6366f1' },
    { label: 'Transport', amount: breakdown.transport, color: '#10b981' },
    { label: 'Food', amount: breakdown.food, color: '#f59e0b' },
    { label: 'Activities', amount: breakdown.activities, color: '#ec4899' },
    { label: 'Local Transit', amount: breakdown.localTransport, color: '#8b5cf6' },
    { label: 'Remaining', amount: breakdown.remainingBuffer, color: '#94a3b8' }
  ];

  const total = breakdown.totalEstimatedCost || 1;
  const radius = size * 0.35;
  const circumference = 2 * Math.PI * radius;
  let accumulatedPercent = 0;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row items-center gap-8">
      {/* Donut SVG */}
      <div className="relative shrink-0 flex items-center justify-center">
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
          {slices.map((slice, idx) => {
            const percent = slice.amount / total;
            const strokeDasharray = `${percent * circumference} ${circumference}`;
            const strokeDashoffset = -(accumulatedPercent * circumference);
            accumulatedPercent += percent;

            return (
              <circle
                key={idx}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="transparent"
                stroke={slice.color}
                strokeWidth={size * 0.12}
                strokeDasharray={strokeDasharray}
                strokeDashoffset={strokeDashoffset}
                className="transition-all duration-500 ease-out hover:opacity-80"
              />
            );
          })}
        </svg>
        <div className="absolute flex flex-col items-center justify-center text-center">
          <span className="text-xs text-slate-400 font-medium uppercase tracking-wider">Total Est.</span>
          <span className="text-xl font-extrabold text-slate-900">{formatINR(breakdown.totalEstimatedCost)}</span>
          <span className="text-xs text-indigo-600 font-semibold">{formatINR(breakdown.perPersonCost)} / person</span>
        </div>
      </div>

      {/* Breakdown Legend */}
      <div className="flex-1 w-full grid grid-cols-2 gap-3">
        {slices.map((slice, idx) => {
          const pct = Math.round((slice.amount / total) * 100);
          return (
            <div key={idx} className="flex items-center space-x-2.5 p-2 rounded-lg bg-slate-50 border border-slate-100">
              <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: slice.color }} />
              <div className="min-w-0 flex-1">
                <div className="text-xs text-slate-500 truncate">{slice.label} ({pct}%)</div>
                <div className="text-xs font-bold text-slate-900">{formatINR(slice.amount)}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
