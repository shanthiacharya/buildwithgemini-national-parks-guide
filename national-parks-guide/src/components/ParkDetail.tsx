import React, { useState } from 'react';
import { Park, Trail, POI, NPSAlert, AudioWaypoint, OfflinePack, ItineraryItem } from '../types';
import { MapView } from './MapView';
import { ElevationProfile } from './ElevationProfile';
import { AudioTourPlayer } from './AudioTourPlayer';
import { AlertsBanner } from './AlertsBanner';
import { ItineraryPlanner } from './ItineraryPlanner';
import { OfflineManager } from './OfflineManager';
import { Map, Mountain, MapPin, Radio, Calendar, AlertTriangle, HardDrive, Star, Users, Compass, ChevronRight, Volume2 } from 'lucide-react';

interface ParkDetailProps {
  park: Park;
  trails: Trail[];
  pois: POI[];
  alerts: NPSAlert[];
  offlinePacks: OfflinePack[];
  itinerary: ItineraryItem[];
  userLocation: { lat: number; lng: number } | null;
  activeAudioWaypoint: AudioWaypoint | null;
  onSelectWaypoint: (waypoint: AudioWaypoint) => void;
  isSimulating: boolean;
  onToggleSimulate: () => void;
  simSpeed: number;
  onSetSimSpeed: (speed: number) => void;
  onSkipNextWaypoint?: () => void;
  onAddToItinerary: (item: Omit<ItineraryItem, 'id'>) => void;
  onRemoveFromItinerary: (id: string) => void;
  onReorderItinerary: (id: string, direction: 'up' | 'down') => void;
  onUpdateItineraryNotes: (id: string, notes: string) => void;
  onRefreshOfflinePacks: () => void;
  isOnline: boolean;
  initialTab?: string;
}

export const ParkDetail: React.FC<ParkDetailProps> = ({
  park,
  trails,
  pois,
  alerts,
  offlinePacks,
  itinerary,
  userLocation,
  activeAudioWaypoint,
  onSelectWaypoint,
  isSimulating,
  onToggleSimulate,
  simSpeed,
  onSetSimSpeed,
  onSkipNextWaypoint,
  onAddToItinerary,
  onRemoveFromItinerary,
  onReorderItinerary,
  onUpdateItineraryNotes,
  onRefreshOfflinePacks,
  isOnline,
  initialTab = 'overview'
}) => {
  const [activeTab, setActiveTab] = useState<string>(initialTab);
  const [selectedTrailForProfile, setSelectedTrailForProfile] = useState<Trail | null>(trails[0] || null);

  const parkAlerts = alerts.filter(a => a.parkId === park.id);
  const audioWaypoints = pois.filter(p => p.audioTour).map(p => p.audioTour!);

  const handlePlayAudio = (waypoint: AudioWaypoint) => {
    onSelectWaypoint(waypoint);
    setActiveTab('audio');
  };

  const handleAddMapItemToItinerary = (item: { title: string; type: 'trail' | 'poi'; targetId: string }) => {
    onAddToItinerary({
      day: 1,
      type: item.type,
      targetId: item.targetId,
      title: item.title,
      category: item.type === 'trail' ? 'Trail' : 'Point of Interest',
      estimatedMinutes: item.type === 'trail' ? 90 : 45
    });
  };

  return (
    <div className="space-y-6">
      
      {/* Hero Header Banner */}
      <div className="relative w-full h-80 sm:h-96 rounded-3xl overflow-hidden shadow-2xl border border-slate-800">
        <img
          src={park.heroImage}
          alt={park.name}
          className="w-full h-full object-cover brightness-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />

        <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4 z-10">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center space-x-2">
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold uppercase tracking-wider">
                {park.designation}
              </span>
              <span className="text-xs text-slate-300 font-semibold">{park.state}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              {park.name}
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 line-clamp-2 leading-relaxed">
              {park.description}
            </p>
          </div>

          {/* Stat Chips */}
          <div className="flex flex-wrap gap-2">
            <div className="px-3 py-2 bg-slate-900/80 backdrop-blur-md rounded-xl border border-slate-700/80 text-xs text-slate-200 flex items-center space-x-1.5">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              <span className="font-bold">{park.rating}</span>
            </div>
            <div className="px-3 py-2 bg-slate-900/80 backdrop-blur-md rounded-xl border border-slate-700/80 text-xs text-slate-200">
              <span className="text-slate-400">Est.</span> <strong className="text-white">{park.establishedYear}</strong>
            </div>
            <div className="px-3 py-2 bg-slate-900/80 backdrop-blur-md rounded-xl border border-slate-700/80 text-xs text-slate-200 flex items-center space-x-1.5">
              <Users className="w-3.5 h-3.5 text-cyan-400" />
              <span>{park.visitorsPerYear}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 border-b border-slate-800">
        {[
          { id: 'overview', label: 'Overview', icon: Compass },
          { id: 'map', label: 'Interactive Map', icon: Map },
          { id: 'trails', label: `Trails (${trails.length})`, icon: Mountain },
          { id: 'pois', label: `POIs (${pois.length})`, icon: MapPin },
          { id: 'audio', label: `Audio Tour (${audioWaypoints.length})`, icon: Radio },
          { id: 'itinerary', label: `Itinerary (${itinerary.length})`, icon: Calendar },
          { id: 'alerts', label: `Alerts (${parkAlerts.length})`, icon: AlertTriangle },
          { id: 'offline', label: 'Offline Download', icon: HardDrive }
        ].map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center space-x-2 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-500 text-slate-950 shadow-lg shadow-emerald-950/40'
                  : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Contents */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <AlertsBanner alerts={parkAlerts} parkName={park.name} isOnline={isOnline} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-slate-900/80 backdrop-blur-md rounded-2xl p-6 border border-slate-800 space-y-4">
                <h3 className="text-lg font-bold text-white">About {park.name}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{park.description}</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                  <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
                    <div className="text-[10px] font-bold text-slate-400 uppercase">Acreage</div>
                    <div className="text-base font-extrabold text-white mt-0.5">{(park.acreage || 2200000).toLocaleString()} acres</div>

                  </div>
                  <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800">
                    <div className="text-[10px] font-bold text-slate-400 uppercase">Elev Range</div>
                    <div className="text-base font-extrabold text-white mt-0.5">{park.elevationMin} - {park.elevationMax} ft</div>
                  </div>
                  <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800 col-span-2 sm:col-span-1">
                    <div className="text-[10px] font-bold text-slate-400 uppercase">State</div>
                    <div className="text-base font-extrabold text-white mt-0.5">{park.state}</div>
                  </div>
                </div>
              </div>

              {/* Map Preview */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-bold text-white">Park Topo & Trail Map</h3>
                  <button
                    onClick={() => setActiveTab('map')}
                    className="text-xs text-emerald-400 hover:underline flex items-center gap-1 font-semibold"
                  >
                    Open Full Map <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <MapView
                  park={park}
                  trails={trails}
                  pois={pois}
                  userLocation={userLocation}
                  activeAudioWaypoint={activeAudioWaypoint}
                  onPlayAudio={handlePlayAudio}
                  onAddToItinerary={handleAddMapItemToItinerary}
                  isOffline={!isOnline}
                />
              </div>
            </div>

            {/* Sidebar quick actions */}
            <div className="space-y-6">
              <AudioTourPlayer
                waypoints={audioWaypoints}
                activeWaypoint={activeAudioWaypoint}
                onSelectWaypoint={onSelectWaypoint}
                isSimulating={isSimulating}
                onToggleSimulate={onToggleSimulate}
                simSpeed={simSpeed}
                onSetSimSpeed={onSetSimSpeed}
                onSkipNextWaypoint={onSkipNextWaypoint}
              />
            </div>
          </div>
        </div>
      )}

      {activeTab === 'map' && (
        <MapView
          park={park}
          trails={trails}
          pois={pois}
          userLocation={userLocation}
          activeAudioWaypoint={activeAudioWaypoint}
          onPlayAudio={handlePlayAudio}
          onAddToItinerary={handleAddMapItemToItinerary}
          isOffline={!isOnline}
        />
      )}

      {activeTab === 'trails' && (
        <div className="space-y-6">
          {selectedTrailForProfile && (
            <ElevationProfile trail={selectedTrailForProfile} />
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {trails.map(trail => (
              <div
                key={trail.id}
                className={`p-5 rounded-2xl border transition-all cursor-pointer space-y-3 ${
                  selectedTrailForProfile?.id === trail.id
                    ? 'bg-emerald-950/30 border-emerald-500/50 shadow-xl ring-1 ring-emerald-500/30'
                    : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
                }`}
                onClick={() => setSelectedTrailForProfile(trail)}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-base font-bold text-white">{trail.name}</h4>
                    <p className="text-xs text-slate-400 mt-1">{trail.description}</p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between pt-2 border-t border-slate-800 text-xs text-slate-300">
                  <div className="flex items-center space-x-3">
                    <span>{trail.distanceMiles} mi</span>
                    <span>•</span>
                    <span>+{trail.elevationGainFt} ft gain</span>
                    <span>•</span>
                    <span className="font-semibold text-emerald-400">{trail.difficulty}</span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onAddToItinerary({
                        day: 1,
                        type: 'trail',
                        targetId: trail.id,
                        title: trail.name,
                        category: 'Trail',
                        estimatedMinutes: 90
                      });
                    }}
                    className="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold rounded-lg text-xs transition"
                  >
                    + Add to Itinerary
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'pois' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {pois.map(poi => (
            <div key={poi.id} className="p-5 bg-slate-900/80 rounded-2xl border border-slate-800 space-y-3">
              <div className="flex items-start justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-800 text-amber-400 border border-slate-700">
                  {poi.category.replace('_', ' ')}
                </span>
                {poi.audioTour && (
                  <span className="flex items-center space-x-1 text-[10px] font-bold text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                    <Volume2 className="w-3 h-3" />
                    <span>AUDIO</span>
                  </span>
                )}
              </div>

              <h4 className="text-base font-bold text-white">{poi.name}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{poi.description}</p>

              <div className="flex gap-2 pt-2 border-t border-slate-800">
                {poi.audioTour && (
                  <button
                    onClick={() => handlePlayAudio(poi.audioTour!)}
                    className="w-full py-1.5 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold rounded-xl text-xs transition"
                  >
                    ▶ Listen Audio
                  </button>
                )}
                <button
                  onClick={() =>
                    onAddToItinerary({
                      day: 1,
                      type: 'poi',
                      targetId: poi.id,
                      title: poi.name,
                      category: 'Point of Interest',
                      estimatedMinutes: 45
                    })
                  }
                  className="w-full py-1.5 bg-slate-800 hover:bg-slate-700 text-emerald-400 font-semibold rounded-xl text-xs transition border border-slate-700"
                >
                  + Add to Itinerary
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'audio' && (
        <AudioTourPlayer
          waypoints={audioWaypoints}
          activeWaypoint={activeAudioWaypoint}
          onSelectWaypoint={onSelectWaypoint}
          isSimulating={isSimulating}
          onToggleSimulate={onToggleSimulate}
          simSpeed={simSpeed}
          onSetSimSpeed={onSetSimSpeed}
          onSkipNextWaypoint={onSkipNextWaypoint}
        />
      )}

      {activeTab === 'itinerary' && (
        <ItineraryPlanner
          itinerary={itinerary}
          onAddItem={onAddToItinerary}
          onRemoveItem={onRemoveFromItinerary}
          onReorderItem={onReorderItinerary}
          onUpdateNotes={onUpdateItineraryNotes}
          parkName={park.name}
        />
      )}

      {activeTab === 'alerts' && (
        <AlertsBanner alerts={parkAlerts} parkName={park.name} isOnline={isOnline} />
      )}

      {activeTab === 'offline' && (
        <OfflineManager packs={offlinePacks} onRefreshPacks={onRefreshOfflinePacks} />
      )}

    </div>
  );
};
