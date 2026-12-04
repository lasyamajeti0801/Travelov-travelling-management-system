import React, { useState } from 'react';
import { GeoCoordinates } from '@travelov/types';
import { coordinatesToSvgPolyline } from '@travelov/utilities';

export interface MapMarker {
  id: string;
  name: string;
  coordinate: GeoCoordinates;
  category?: string;
  orderNumber?: number;
}

export interface InternalMapViewerProps {
  markers: MapMarker[];
  activeMarkerId?: string;
  onSelectMarker?: (marker: MapMarker) => void;
  width?: number;
  height?: number;
  showRoutePolyline?: boolean;
}

export const InternalMapViewer: React.FC<InternalMapViewerProps> = ({
  markers,
  activeMarkerId,
  onSelectMarker,
  width = 800,
  height = 500,
  showRoutePolyline = true
}) => {
  const [zoomLevel, setZoomLevel] = useState(1);
  const coords = markers.map(m => m.coordinate);
  const { svgPath, points } = coordinatesToSvgPolyline(coords, width, height, 60);

  return (
    <div className="relative bg-slate-900 rounded-2xl overflow-hidden shadow-xl border border-slate-800">
      {/* Map Header & Controls Overlay */}
      <div className="absolute top-4 left-4 z-10 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-700 text-xs text-slate-300 flex items-center space-x-2">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
        <span className="font-semibold text-white">Travelov Internal Vector Map Engine</span>
        <span className="text-slate-500">•</span>
        <span>Offline Local GIS</span>
      </div>

      <div className="absolute top-4 right-4 z-10 flex flex-col space-y-1">
        <button
          onClick={() => setZoomLevel(z => Math.min(2.0, z + 0.2))}
          className="w-8 h-8 bg-slate-800 hover:bg-slate-700 text-white rounded-lg flex items-center justify-center font-bold text-sm border border-slate-700 shadow"
        >
          +
        </button>
        <button
          onClick={() => setZoomLevel(z => Math.max(0.6, z - 0.2))}
          className="w-8 h-8 bg-slate-800 hover:bg-slate-700 text-white rounded-lg flex items-center justify-center font-bold text-sm border border-slate-700 shadow"
        >
          -
        </button>
      </div>

      {/* SVG Canvas Map */}
      <div className="overflow-auto flex items-center justify-center p-4 min-h-[400px]">
        <svg
          width={width * zoomLevel}
          height={height * zoomLevel}
          viewBox={`0 0 ${width} ${height}`}
          className="transition-transform duration-300 ease-out"
        >
          <defs>
            {/* Ambient topographic grid */}
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1e293b" strokeWidth="1" />
            </pattern>
            {/* Polyline route glow */}
            <filter id="routeGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#6366f1" floodOpacity="0.8" />
            </filter>
          </defs>

          {/* Grid Background */}
          <rect width={width} height={height} fill="url(#grid)" />

          {/* Route Polyline */}
          {showRoutePolyline && svgPath && (
            <>
              <path
                d={svgPath}
                fill="none"
                stroke="#6366f1"
                strokeWidth="3"
                strokeDasharray="6 4"
                filter="url(#routeGlow)"
              />
            </>
          )}

          {/* Waypoint Pins */}
          {points.map((pt, index) => {
            const marker = markers[index];
            if (!marker) return null;
            const isActive = marker.id === activeMarkerId;

            return (
              <g
                key={marker.id}
                transform={`translate(${pt.x}, ${pt.y})`}
                onClick={() => onSelectMarker?.(marker)}
                className="cursor-pointer group"
              >
                {/* Outer ring */}
                <circle
                  r={isActive ? 16 : 12}
                  className={`transition-all ${
                    isActive ? 'fill-indigo-600 stroke-indigo-300' : 'fill-slate-800 stroke-slate-500'
                  }`}
                  strokeWidth="2"
                />
                {/* Pin order number */}
                <text
                  textAnchor="middle"
                  dy="4"
                  fill="#ffffff"
                  fontSize="10"
                  fontWeight="bold"
                >
                  {marker.orderNumber ?? index + 1}
                </text>

                {/* Marker label tooltip */}
                <g className="opacity-80 group-hover:opacity-100 transition-opacity">
                  <rect
                    x="-60"
                    y="-34"
                    width="120"
                    height="20"
                    rx="6"
                    fill="#0f172a"
                    stroke="#334155"
                    strokeWidth="1"
                  />
                  <text
                    x="0"
                    y="-20"
                    textAnchor="middle"
                    fill="#e2e8f0"
                    fontSize="9"
                    fontWeight="600"
                  >
                    {marker.name.slice(0, 16)}
                  </text>
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Map Legend Footer */}
      <div className="bg-slate-950 px-4 py-2 border-t border-slate-800 text-xs text-slate-400 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <span className="flex items-center space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
            <span>Waypoints ({markers.length})</span>
          </span>
          <span className="flex items-center space-x-1.5">
            <span className="w-4 h-0.5 bg-indigo-500 border-dashed" />
            <span>Optimized TSP Route</span>
          </span>
        </div>
        <span>Zero External API • Pure Vector GIS</span>
      </div>
    </div>
  );
};
