import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Mountain, ArrowUpRight, ArrowDownRight, Activity } from 'lucide-react';
import { Trail, ElevationPoint } from '../types';

interface ElevationProfileProps {
  trail: Trail;
}

export const ElevationProfile: React.FC<ElevationProfileProps> = ({ trail }) => {
  const data: ElevationPoint[] = trail.elevationProfile || [];

  if (data.length === 0) {
    return (
      <div className="p-4 bg-slate-900/60 rounded-xl border border-slate-800 text-center text-xs text-slate-400">
        No elevation data recorded for this trail.
      </div>
    );
  }

  const normalizedData = data.map(d => ({
    ...d,
    distance: d.distance ?? d.distanceMiles ?? 0,
    elevation: d.elevation ?? d.elevationFt ?? 0
  }));

  const minElevation = Math.min(...data.map(d => d.elevation ?? d.elevationFt ?? 0));
  const maxElevation = Math.max(...data.map(d => d.elevation ?? d.elevationFt ?? 0));

  // Difficulty badge colors
  let difficultyColor = 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
  if (trail.difficulty === 'Moderate') difficultyColor = 'bg-blue-500/20 text-blue-300 border-blue-500/40';
  if (trail.difficulty === 'Strenuous') difficultyColor = 'bg-orange-500/20 text-orange-300 border-orange-500/40';
  if (trail.difficulty === 'Extreme') difficultyColor = 'bg-rose-500/20 text-rose-300 border-rose-500/40';

  return (
    <div className="bg-slate-900/80 backdrop-blur-md rounded-2xl p-5 border border-slate-800 shadow-xl space-y-4">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800">
        <div>
          <div className="flex items-center space-x-2">
            <Mountain className="w-5 h-5 text-emerald-400" />
            <h3 className="text-base font-bold text-slate-100">{trail.name} Profile</h3>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">Interactive Elevation & Terrain Contour</p>
        </div>

        <div className="flex items-center space-x-2">
          <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${difficultyColor}`}>
            {trail.difficulty}
          </span>
          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700">
            {trail.distanceMiles} mi
          </span>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800/80">
          <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
            <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400" />
            Max Elev
          </div>
          <div className="text-lg font-extrabold text-slate-100 mt-1">
            {maxElevation.toLocaleString()} <span className="text-xs font-normal text-slate-400">ft</span>
          </div>
        </div>

        <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800/80">
          <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
            <ArrowDownRight className="w-3.5 h-3.5 text-blue-400" />
            Min Elev
          </div>
          <div className="text-lg font-extrabold text-slate-100 mt-1">
            {minElevation.toLocaleString()} <span className="text-xs font-normal text-slate-400">ft</span>
          </div>
        </div>

        <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800/80">
          <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
            <Activity className="w-3.5 h-3.5 text-amber-400" />
            Total Gain
          </div>
          <div className="text-lg font-extrabold text-emerald-400 mt-1">
            +{trail.elevationGainFt} <span className="text-xs font-normal text-slate-400">ft</span>
          </div>
        </div>

        <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-800/80">
          <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
            Est Duration
          </div>
          <div className="text-lg font-extrabold text-cyan-300 mt-1">
            {trail.estimatedDuration}
          </div>
        </div>
      </div>

      {/* Chart Area */}
      <div className="h-52 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={normalizedData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="elevationGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.6} />
                <stop offset="95%" stopColor="#0f172a" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <XAxis
              dataKey="distance"
              unit=" mi"
              tick={{ fill: '#64748b', fontSize: 10 }}
              stroke="#334155"
            />
            <YAxis
              domain={[Math.floor(minElevation - 100), Math.ceil(maxElevation + 100)]}
              unit=" ft"
              tick={{ fill: '#64748b', fontSize: 10 }}
              stroke="#334155"
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const point = payload[0].payload;
                  return (
                    <div className="bg-slate-900 border border-slate-700 p-2.5 rounded-lg shadow-xl text-xs font-sans">
                      <div className="font-bold text-emerald-400">{point.label || 'Waypoint'}</div>
                      <div className="text-slate-200 mt-0.5">
                        Distance: <span className="font-semibold">{point.distance} mi</span>
                      </div>
                      <div className="text-slate-200">
                        Elevation: <span className="font-semibold">{(point.elevation ?? 0).toLocaleString()} ft</span>
                      </div>
                    </div>
                  );
                }
                return null;
              }}
            />

            <Area
              type="monotone"
              dataKey="elevation"
              stroke="#10b981"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#elevationGrad)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
