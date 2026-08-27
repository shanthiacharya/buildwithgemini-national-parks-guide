import React, { useState } from 'react';
import { AlertTriangle, ShieldAlert, Info, ChevronDown, ChevronUp, Database, Radio, Filter } from 'lucide-react';
import { NPSAlert } from '../types';

interface AlertsBannerProps {
  alerts: NPSAlert[];
  parkName: string;
  isOnline: boolean;
}

export const AlertsBanner: React.FC<AlertsBannerProps> = ({ alerts, parkName, isOnline }) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'Closure' | 'Caution' | 'Information'>('all');

  const filteredAlerts = selectedCategory === 'all'
    ? alerts
    : alerts.filter(a => a.category === selectedCategory || (selectedCategory === 'Closure' && a.category === 'Park Closure'));

  const closureCount = alerts.filter(a => a.severity === 'danger').length;
  const cautionCount = alerts.filter(a => a.severity === 'warning').length;

  return (
    <div className="bg-slate-900/90 backdrop-blur-md rounded-2xl border border-slate-800 shadow-xl overflow-hidden">
      
      {/* Header Bar */}
      <div
        onClick={() => setIsExpanded(!isExpanded)}
        className="px-5 py-4 flex items-center justify-between cursor-pointer hover:bg-slate-800/50 transition-colors"
      >
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
            <AlertTriangle className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="text-base font-bold text-slate-100">NPS Real-Time Alerts</h3>
              <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-semibold border border-slate-700">
                {alerts.length} Active
              </span>
            </div>
            <p className="text-xs text-slate-400">Road closures, weather, & hazard updates for {parkName}</p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          {/* Cached/Live Connection Badge */}
          <div className="hidden sm:flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-950 border border-slate-800">
            {isOnline ? (
              <>
                <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                <span className="text-emerald-400">Live NPS Feed</span>
              </>
            ) : (
              <>
                <Database className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-amber-400">Cached Offline</span>
              </>
            )}
          </div>

          <button className="text-slate-400 hover:text-slate-200">
            {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Accordion Content */}
      {isExpanded && (
        <div className="px-5 pb-5 pt-2 border-t border-slate-800 space-y-4">
          
          {/* Category Filter Pills */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-1 text-xs">
            <span className="text-slate-500 flex items-center gap-1 font-semibold shrink-0">
              <Filter className="w-3.5 h-3.5" /> Filter:
            </span>
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3 py-1 rounded-lg font-medium transition ${
                selectedCategory === 'all'
                  ? 'bg-slate-800 text-emerald-400 font-bold border border-slate-700'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              All ({alerts.length})
            </button>
            <button
              onClick={() => setSelectedCategory('Closure')}
              className={`px-3 py-1 rounded-lg font-medium transition ${
                selectedCategory === 'Closure'
                  ? 'bg-rose-950 text-rose-300 font-bold border border-rose-800'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Closures ({closureCount})
            </button>
            <button
              onClick={() => setSelectedCategory('Caution')}
              className={`px-3 py-1 rounded-lg font-medium transition ${
                selectedCategory === 'Caution'
                  ? 'bg-amber-950 text-amber-300 font-bold border border-amber-800'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Warnings ({cautionCount})
            </button>
            <button
              onClick={() => setSelectedCategory('Information')}
              className={`px-3 py-1 rounded-lg font-medium transition ${
                selectedCategory === 'Information'
                  ? 'bg-blue-950 text-blue-300 font-bold border border-blue-800'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Info
            </button>
          </div>

          {/* Alert Items List */}
          <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
            {filteredAlerts.length === 0 ? (
              <div className="p-4 bg-slate-950/40 rounded-xl text-center text-xs text-slate-400">
                No alerts matching the selected category.
              </div>
            ) : (
              filteredAlerts.map(alert => {
                let borderClass = 'border-rose-500/40 bg-rose-950/30 text-rose-200';
                let icon = <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0" />;
                let badgeBg = 'bg-rose-500/20 text-rose-300 border-rose-500/30';

                if (alert.severity === 'warning') {
                  borderClass = 'border-amber-500/40 bg-amber-950/30 text-amber-200';
                  icon = <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />;
                  badgeBg = 'bg-amber-500/20 text-amber-300 border-amber-500/30';
                } else if (alert.severity === 'info') {
                  borderClass = 'border-blue-500/40 bg-blue-950/30 text-blue-200';
                  icon = <Info className="w-5 h-5 text-blue-400 shrink-0" />;
                  badgeBg = 'bg-blue-500/20 text-blue-300 border-blue-500/30';
                }

                return (
                  <div
                    key={alert.id}
                    className={`p-4 rounded-xl border ${borderClass} transition-transform hover:scale-[1.01] space-y-1.5`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center space-x-2.5">
                        {icon}
                        <h4 className="text-sm font-bold text-white">{alert.title}</h4>
                      </div>
                      <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded border uppercase shrink-0 ${badgeBg}`}>
                        {alert.category}
                      </span>
                    </div>

                    <p className="text-xs text-slate-300 pl-7 leading-relaxed">{alert.description}</p>
                    
                    <div className="pl-7 text-[10px] text-slate-400 font-medium flex items-center space-x-2">
                      <span>{alert.date || alert.lastUpdated || 'Recent'}</span>
                      <span>•</span>
                      <span>{!isOnline ? 'Cached on device' : 'Fetched from NPS.gov API'}</span>
                    </div>

                  </div>
                );
              })
            )}
          </div>

        </div>
      )}
    </div>
  );
};
