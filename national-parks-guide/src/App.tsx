import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { ParkDetail } from './components/ParkDetail';
import { MapView } from './components/MapView';
import { AudioTourPlayer } from './components/AudioTourPlayer';
import { ItineraryPlanner } from './components/ItineraryPlanner';
import { OfflineManager } from './components/OfflineManager';
import { AlertsBanner } from './components/AlertsBanner';
import { Compass, Trees, Radio, Calendar, HardDrive, Map, AlertTriangle, ShieldCheck } from 'lucide-react';
import { Park, Trail, POI, NPSAlert, AudioWaypoint, OfflinePack, ItineraryItem } from './types';
import { db, seedDatabase } from './db/database';
import { getParkOfflineStatus } from './services/tileCache';

export const App: React.FC = () => {
  const [isInitialized, setIsInitialized] = useState(false);
  const [parks, setParks] = useState<Park[]>([]);
  const [trails, setTrails] = useState<Trail[]>([]);
  const [pois, setPois] = useState<POI[]>([]);
  const [alerts, setAlerts] = useState<NPSAlert[]>([]);
  const [offlinePacks, setOfflinePacks] = useState<OfflinePack[]>([]);
  const [itinerary, setItinerary] = useState<ItineraryItem[]>([]);

  const [selectedPark, setSelectedPark] = useState<Park | null>(null);
  const [activeTab, setActiveTab] = useState<'explore' | 'parks' | 'audio' | 'itinerary' | 'offline'>('explore');

  // Connection mode simulation
  const [isOnline, setIsOnline] = useState(true);

  // GPS & Simulator state
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [activeAudioWaypoint, setActiveAudioWaypoint] = useState<AudioWaypoint | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [simSpeed, setSimSpeed] = useState<number>(1);
  const [simStepIndex, setSimStepIndex] = useState<number>(0);

  // Load database data
  const loadData = async () => {
    await seedDatabase();
    const loadedParks = await db.parks.toArray();
    const loadedTrails = await db.trails.toArray();
    const loadedPois = await db.pois.toArray();
    const loadedAlerts = await db.alerts.toArray();
    const loadedPacks = await Promise.all(loadedParks.map(p => getParkOfflineStatus(p.id)));
    const loadedItin = await db.itinerary.toArray();


    setParks(loadedParks);
    setTrails(loadedTrails);
    setPois(loadedPois);
    setAlerts(loadedAlerts);
    setOfflinePacks(loadedPacks);
    setItinerary(loadedItin);

    if (loadedParks.length > 0 && !selectedPark) {
      const firstPark = loadedParks[0];
      setSelectedPark(firstPark);
      setUserLocation(firstPark.location || { lat: firstPark.latitude || 44.428, lng: firstPark.longitude || -110.588 });
    }
    setIsInitialized(true);
  };

  useEffect(() => {
    loadData();
  }, []);

  // Filter items for selected park
  const currentParkTrails = selectedPark ? trails.filter(t => t.parkId === selectedPark.id) : [];
  const currentParkPois = selectedPark ? pois.filter(p => p.parkId === selectedPark.id) : [];
  const currentParkAlerts = selectedPark ? alerts.filter(a => a.parkId === selectedPark.id) : [];
  const audioWaypoints = currentParkPois.filter(p => p.audioTour).map(p => p.audioTour!);

  // Route Simulator loop
  useEffect(() => {
    let interval: any;
    if (isSimulating && currentParkTrails.length > 0) {
      const trailCoords = currentParkTrails[0].coordinates;

      interval = setInterval(() => {
        setSimStepIndex(prev => {
          const nextIndex = (prev + 1) % trailCoords.length;
          const nextLoc = { lat: trailCoords[nextIndex][0], lng: trailCoords[nextIndex][1] };
          setUserLocation(nextLoc);

          // Check proximity to audio trigger POIs
          audioWaypoints.forEach(wp => {
            const wpLat = wp.lat ?? wp.latitude;
            const wpLng = wp.lng ?? wp.longitude;
            if (wpLat !== undefined && wpLng !== undefined) {
              const distMeters = getDistanceInMeters(nextLoc.lat, nextLoc.lng, wpLat, wpLng);
              const radius = wp.radiusMeters ?? wp.triggerRadiusMeters ?? 50;
              if (distMeters <= radius) {
                if (activeAudioWaypoint?.id !== wp.id) {
                  setActiveAudioWaypoint(wp);
                }
              }
            }
          });


          return nextIndex;
        });
      }, 3000 / simSpeed);
    }
    return () => clearInterval(interval);
  }, [isSimulating, currentParkTrails, simSpeed, audioWaypoints, activeAudioWaypoint]);

  // Helper for GPS distance calculation (Haversine formula)
  function getDistanceInMeters(lat1: number, lon1: number, lat2: number, lon2: number) {
    const R = 6371e3; // meters
    const phi1 = (lat1 * Math.PI) / 180;
    const phi2 = (lat2 * Math.PI) / 180;
    const deltaPhi = ((lat2 - lat1) * Math.PI) / 180;
    const deltaLambda = ((lon2 - lon1) * Math.PI) / 180;

    const a =
      Math.sin(deltaPhi / 2) * Math.sin(deltaPhi / 2) +
      Math.cos(phi1) * Math.cos(phi2) * Math.sin(deltaLambda / 2) * Math.sin(deltaLambda / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  // Itinerary handlers
  const handleAddToItinerary = async (item: Omit<ItineraryItem, 'id'>) => {
    const newItem: ItineraryItem = {
      ...item,
      id: 'itin-' + Date.now()
    };
    await db.itinerary.add(newItem);
    setItinerary(await db.itinerary.toArray());
  };

  const handleRemoveFromItinerary = async (id: string) => {
    await db.itinerary.delete(id);
    setItinerary(await db.itinerary.toArray());
  };

  const handleReorderItinerary = async (id: string, direction: 'up' | 'down') => {
    const items = [...itinerary];
    const index = items.findIndex(i => i.id === id);
    if (index === -1) return;

    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= items.length) return;

    // Swap items
    const temp = items[index];
    items[index] = items[targetIndex];
    items[targetIndex] = temp;

    setItinerary(items);
  };

  const handleUpdateItineraryNotes = async (id: string, notes: string) => {
    await db.itinerary.update(id, { notes });
    setItinerary(await db.itinerary.toArray());
  };

  const handleSelectSearchResult = (type: 'park' | 'trail' | 'poi', item: Park | Trail | POI) => {
    if (type === 'park') {
      const p = item as Park;
      setSelectedPark(p);
      setUserLocation(p.location || { lat: p.latitude || 44.428, lng: p.longitude || -110.588 });
      setActiveTab('explore');
    } else if (type === 'trail') {
      const trail = item as Trail;
      const park = parks.find(p => p.id === trail.parkId);
      if (park) setSelectedPark(park);
      setActiveTab('explore');
    } else if (type === 'poi') {
      const poi = item as POI;
      const park = parks.find(p => p.id === poi.parkId);
      if (park) setSelectedPark(park);
      if (poi.audioTour) {
        setActiveAudioWaypoint(poi.audioTour);
      }
      setActiveTab('explore');
    }
  };

  if (!isInitialized || !selectedPark) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center space-y-4">
          <Compass className="w-12 h-12 text-emerald-400 mx-auto animate-spin" />
          <p className="text-sm font-bold text-slate-300">Loading Chimani National Parks Guide...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans antialiased pb-20 md:pb-0">
      
      {/* Top Header Navbar */}
      <Header
        parks={parks}
        trails={trails}
        pois={pois}
        selectedPark={selectedPark}
        onSelectPark={(park) => {
          setSelectedPark(park);
          setUserLocation(park.location || { lat: park.latitude || 44.428, lng: park.longitude || -110.588 });
        }}

        onSelectSearchResult={handleSelectSearchResult}
        isOnline={isOnline}
        onToggleOnline={() => setIsOnline(!isOnline)}
      />

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'explore' && (
          <ParkDetail
            park={selectedPark}
            trails={currentParkTrails}
            pois={currentParkPois}
            alerts={alerts}
            offlinePacks={offlinePacks}
            itinerary={itinerary}
            userLocation={userLocation}
            activeAudioWaypoint={activeAudioWaypoint}
            onSelectWaypoint={(wp) => setActiveAudioWaypoint(wp)}
            isSimulating={isSimulating}
            onToggleSimulate={() => setIsSimulating(!isSimulating)}
            simSpeed={simSpeed}
            onSetSimSpeed={setSimSpeed}
            onSkipNextWaypoint={() => {
              if (audioWaypoints.length > 0) {
                const currentIndex = audioWaypoints.findIndex(w => w.id === activeAudioWaypoint?.id);
                const nextIndex = (currentIndex + 1) % audioWaypoints.length;
                setActiveAudioWaypoint(audioWaypoints[nextIndex]);
              }
            }}
            onAddToItinerary={handleAddToItinerary}
            onRemoveFromItinerary={handleRemoveFromItinerary}
            onReorderItinerary={handleReorderItinerary}
            onUpdateItineraryNotes={handleUpdateItineraryNotes}
            onRefreshOfflinePacks={loadData}
            isOnline={isOnline}
          />
        )}

        {activeTab === 'parks' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-extrabold text-white">All National Parks</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {parks.map(park => (
                <div
                  key={park.id}
                  onClick={() => {
                    setSelectedPark(park);
                    setUserLocation(park.location || { lat: park.latitude || 44.428, lng: park.longitude || -110.588 });
                    setActiveTab('explore');
                  }}
                  className="group bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden cursor-pointer hover:border-emerald-500/50 hover:shadow-2xl transition duration-300"
                >
                  <div className="h-48 relative overflow-hidden">
                    <img
                      src={park.imageUrl}
                      alt={park.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                    <span className="absolute bottom-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full bg-slate-900/80 text-emerald-400 border border-slate-700">
                      {park.state}
                    </span>
                  </div>
                  <div className="p-5 space-y-2">
                    <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition">
                      {park.name}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-2">{park.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'audio' && (
          <div className="space-y-6">
            <AudioTourPlayer
              waypoints={audioWaypoints}
              activeWaypoint={activeAudioWaypoint}
              onSelectWaypoint={(wp) => setActiveAudioWaypoint(wp)}
              isSimulating={isSimulating}
              onToggleSimulate={() => setIsSimulating(!isSimulating)}
              simSpeed={simSpeed}
              onSetSimSpeed={setSimSpeed}
              onSkipNextWaypoint={() => {
                if (audioWaypoints.length > 0) {
                  const currentIndex = audioWaypoints.findIndex(w => w.id === activeAudioWaypoint?.id);
                  const nextIndex = (currentIndex + 1) % audioWaypoints.length;
                  setActiveAudioWaypoint(audioWaypoints[nextIndex]);
                }
              }}
            />
          </div>
        )}

        {activeTab === 'itinerary' && (
          <div className="space-y-6">
            <ItineraryPlanner
              itinerary={itinerary}
              onAddItem={handleAddToItinerary}
              onRemoveItem={handleRemoveFromItinerary}
              onReorderItem={handleReorderItinerary}
              onUpdateNotes={handleUpdateItineraryNotes}
              parkName={selectedPark.name}
            />
          </div>
        )}

        {activeTab === 'offline' && (
          <div className="space-y-6">
            <OfflineManager packs={offlinePacks} onRefreshPacks={loadData} />
          </div>
        )}
      </main>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-slate-900/95 backdrop-blur-xl border-t border-slate-800 md:hidden">
        <div className="grid grid-cols-5 h-16 text-center">
          <button
            onClick={() => setActiveTab('explore')}
            className={`flex flex-col items-center justify-center space-y-1 transition ${
              activeTab === 'explore' ? 'text-emerald-400 font-bold' : 'text-slate-400'
            }`}
          >
            <Compass className="w-5 h-5" />
            <span className="text-[10px]">Explore</span>
          </button>

          <button
            onClick={() => setActiveTab('parks')}
            className={`flex flex-col items-center justify-center space-y-1 transition ${
              activeTab === 'parks' ? 'text-emerald-400 font-bold' : 'text-slate-400'
            }`}
          >
            <Trees className="w-5 h-5" />
            <span className="text-[10px]">Parks</span>
          </button>

          <button
            onClick={() => setActiveTab('audio')}
            className={`flex flex-col items-center justify-center space-y-1 transition relative ${
              activeTab === 'audio' ? 'text-cyan-400 font-bold' : 'text-slate-400'
            }`}
          >
            <Radio className={`w-5 h-5 ${isSimulating ? 'animate-pulse text-cyan-400' : ''}`} />
            <span className="text-[10px]">Audio</span>
          </button>

          <button
            onClick={() => setActiveTab('itinerary')}
            className={`flex flex-col items-center justify-center space-y-1 transition relative ${
              activeTab === 'itinerary' ? 'text-emerald-400 font-bold' : 'text-slate-400'
            }`}
          >
            <Calendar className="w-5 h-5" />
            <span className="text-[10px]">Plan</span>
          </button>

          <button
            onClick={() => setActiveTab('offline')}
            className={`flex flex-col items-center justify-center space-y-1 transition ${
              activeTab === 'offline' ? 'text-amber-400 font-bold' : 'text-slate-400'
            }`}
          >
            <HardDrive className="w-5 h-5" />
            <span className="text-[10px]">Offline</span>
          </button>
        </div>
      </nav>

    </div>
  );
};

export default App;
