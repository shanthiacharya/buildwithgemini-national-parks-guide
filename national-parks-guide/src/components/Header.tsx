import React, { useState, useEffect, useRef } from 'react';
import { Compass, Search, Wifi, WifiOff, MapPin, Navigation, Mountain, Trees, X, ChevronDown } from 'lucide-react';
import { Park, Trail, POI } from '../types';

interface HeaderProps {
  parks: Park[];
  trails: Trail[];
  pois: POI[];
  selectedPark: Park | null;
  onSelectPark: (park: Park) => void;
  onSelectSearchResult: (type: 'park' | 'trail' | 'poi', item: Park | Trail | POI) => void;
  isOnline: boolean;
  onToggleOnline: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  parks,
  trails,
  pois,
  selectedPark,
  onSelectPark,
  onSelectSearchResult,
  isOnline,
  onToggleOnline
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [isParkDropdownOpen, setIsParkDropdownOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Close search dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearching(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filter search results
  const matchingParks = searchQuery.trim()
    ? parks.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || (p.state || p.states || '').toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  
  const matchingTrails = searchQuery.trim()
    ? trails.filter(t => t.name.toLowerCase().includes(searchQuery.toLowerCase()) || t.description.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  const matchingPOIs = searchQuery.trim()
    ? pois.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  const hasResults = matchingParks.length > 0 || matchingTrails.length > 0 || matchingPOIs.length > 0;

  return (
    <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo Brand */}
          <div className="flex items-center space-x-3 shrink-0">
            <div className="relative group cursor-pointer" onClick={() => selectedPark && onSelectPark(selectedPark)}>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-400 p-0.5 shadow-md shadow-emerald-950/40 group-hover:scale-105 transition-transform">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <Compass className="w-6 h-6 text-emerald-400 animate-spin-slow group-hover:rotate-45 transition-transform" />
                </div>
              </div>
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
            </div>

            <div className="hidden sm:block">
              <h1 className="text-lg font-bold bg-gradient-to-r from-emerald-400 via-teal-200 to-cyan-400 bg-clip-text text-transparent leading-none">
                Chimani ParkGuide
              </h1>
              <p className="text-[10px] text-slate-400 tracking-wider uppercase font-medium mt-0.5">
                Offline Field Audio & Maps
              </p>
            </div>
          </div>

          {/* Park Selector Dropdown */}
          <div className="relative shrink-0">
            <button
              onClick={() => setIsParkDropdownOpen(!isParkDropdownOpen)}
              className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-800 border border-slate-700 text-sm font-medium text-slate-200 transition-colors"
            >
              <Trees className="w-4 h-4 text-emerald-400" />
              <span className="max-w-[120px] sm:max-w-[180px] truncate">
                {selectedPark ? selectedPark.name : 'Select Park'}
              </span>
              <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isParkDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {isParkDropdownOpen && (
              <div className="absolute left-0 mt-2 w-64 rounded-xl bg-slate-900 border border-slate-700 shadow-2xl z-50 overflow-hidden py-1">
                <div className="px-3 py-2 border-b border-slate-800 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  Featured National Parks
                </div>
                {parks.map(park => (
                  <button
                    key={park.id}
                    onClick={() => {
                      onSelectPark(park);
                      setIsParkDropdownOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2.5 text-sm flex items-center justify-between hover:bg-emerald-950/40 hover:text-emerald-300 transition-colors ${
                      selectedPark?.id === park.id ? 'bg-emerald-900/30 text-emerald-400 font-semibold border-l-2 border-emerald-500' : 'text-slate-300'
                    }`}
                  >
                    <div>
                      <div className="font-medium">{park.name}</div>
                      <div className="text-xs text-slate-500">{park.state}</div>
                    </div>
                    {selectedPark?.id === park.id && (
                      <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Search Bar with Auto-Suggest */}
          <div ref={searchRef} className="relative flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search parks, trails, geysers, viewpoints..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsSearching(true);
                }}
                onFocus={() => setIsSearching(true)}
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-full pl-9 pr-8 py-1.5 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Auto-suggest Results Dropdown */}
            {isSearching && searchQuery.trim().length > 0 && (
              <div className="absolute left-0 right-0 mt-2 rounded-xl bg-slate-900/95 backdrop-blur-xl border border-slate-700 shadow-2xl max-h-96 overflow-y-auto z-50">
                {!hasResults ? (
                  <div className="p-4 text-center text-sm text-slate-400">
                    No matching places or trails found offline.
                  </div>
                ) : (
                  <div className="py-2 divide-y divide-slate-800">
                    {/* Parks */}
                    {matchingParks.length > 0 && (
                      <div className="px-2 py-1">
                        <div className="px-2 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                          Parks
                        </div>
                        {matchingParks.map(park => (
                          <div
                            key={park.id}
                            onClick={() => {
                              onSelectSearchResult('park', park);
                              setIsSearching(false);
                              setSearchQuery('');
                            }}
                            className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-slate-800 cursor-pointer text-slate-200 transition-colors"
                          >
                            <Trees className="w-4 h-4 text-emerald-400 shrink-0" />
                            <div>
                              <div className="text-sm font-medium">{park.name}</div>
                              <div className="text-xs text-slate-400">{park.state}</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Trails */}
                    {matchingTrails.length > 0 && (
                      <div className="px-2 py-1">
                        <div className="px-2 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                          Trails
                        </div>
                        {matchingTrails.map(trail => (
                          <div
                            key={trail.id}
                            onClick={() => {
                              onSelectSearchResult('trail', trail);
                              setIsSearching(false);
                              setSearchQuery('');
                            }}
                            className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-slate-800 cursor-pointer text-slate-200 transition-colors"
                          >
                            <Mountain className="w-4 h-4 text-cyan-400 shrink-0" />
                            <div>
                              <div className="text-sm font-medium">{trail.name}</div>
                              <div className="text-xs text-slate-400">
                                {trail.distanceMiles} mi • {trail.difficulty} • {trail.elevationGainFt} ft gain
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* POIs */}
                    {matchingPOIs.length > 0 && (
                      <div className="px-2 py-1">
                        <div className="px-2 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                          Points of Interest
                        </div>
                        {matchingPOIs.map(poi => (
                          <div
                            key={poi.id}
                            onClick={() => {
                              onSelectSearchResult('poi', poi);
                              setIsSearching(false);
                              setSearchQuery('');
                            }}
                            className="flex items-center space-x-3 px-3 py-2 rounded-lg hover:bg-slate-800 cursor-pointer text-slate-200 transition-colors"
                          >
                            <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                            <div>
                              <div className="text-sm font-medium">{poi.name}</div>
                              <div className="text-xs text-slate-400 capitalize">
                                {poi.category.replace('_', ' ')} {poi.audioTour ? '• Audio Tour Available' : ''}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Online/Offline Connection Status Toggle */}
          <div className="shrink-0 flex items-center">
            <button
              onClick={onToggleOnline}
              title={isOnline ? 'Online Mode (Click to test Offline Mode)' : 'Offline Mode Active'}
              className={`flex items-center space-x-2 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                isOnline
                  ? 'bg-emerald-950/60 border-emerald-600/60 text-emerald-300 hover:bg-emerald-900/60'
                  : 'bg-amber-950/60 border-amber-600/60 text-amber-300 hover:bg-amber-900/60'
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${isOnline ? 'bg-emerald-400 animate-pulse' : 'bg-amber-400'}`} />
              {isOnline ? (
                <>
                  <Wifi className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">Online</span>
                </>
              ) : (
                <>
                  <WifiOff className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">Offline Map Mode</span>
                </>
              )}
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
