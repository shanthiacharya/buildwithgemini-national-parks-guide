import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Park, Trail, POI, AudioWaypoint } from '../types';

interface MapViewProps {
  park: Park;
  trails: Trail[];
  pois: POI[];
  userLocation: { lat: number; lng: number } | null;
  activeAudioWaypoint: AudioWaypoint | null;
  onPlayAudio?: (waypoint: AudioWaypoint) => void;
  onAddToItinerary?: (item: { title: string; type: 'trail' | 'poi'; targetId: string }) => void;
  onSelectTrail?: (trail: Trail) => void;
  isOffline?: boolean;
}

// Category Icon Generator for Leaflet DivIcons
const getCategoryIconHTML = (category: string, hasAudio: boolean) => {
  let bgColor = 'bg-emerald-600';
  let iconSvg = '';

  switch (category) {
    case 'visitor_center':
      bgColor = 'bg-blue-600';
      iconSvg = `<svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`;
      break;
    case 'viewpoint':
      bgColor = 'bg-amber-600';
      iconSvg = `<svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>`;
      break;
    case 'trailhead':
      bgColor = 'bg-emerald-600';
      iconSvg = `<svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/></svg>`;
      break;
    case 'campground':
      bgColor = 'bg-purple-600';
      iconSvg = `<svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 21h18M12 3L3 18h18L12 3z"/></svg>`;
      break;
    case 'landmark':
    default:
      bgColor = 'bg-rose-600';
      iconSvg = `<svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/></svg>`;
      break;
  }

  const audioBadge = hasAudio
    ? `<span class="absolute -top-1 -right-1 w-3.5 h-3.5 bg-cyan-400 rounded-full border-2 border-slate-900 flex items-center justify-center animate-pulse"><svg class="w-2 h-2 text-slate-950" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3v18l-6-6H2V9h4l6-6z"/></svg></span>`
    : '';

  return `
    <div class="relative w-8 h-8 ${bgColor} rounded-full flex items-center justify-center shadow-lg border-2 border-slate-900 transition-transform hover:scale-125 cursor-pointer">
      ${iconSvg}
      ${audioBadge}
    </div>
  `;
};

export const MapView: React.FC<MapViewProps> = ({
  park,
  trails,
  pois,
  userLocation,
  activeAudioWaypoint,
  onPlayAudio,
  onAddToItinerary,
  onSelectTrail,
  isOffline = false
}) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.LayerGroup | null>(null);

  // Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    const centerLat = park.location?.lat ?? park.latitude ?? 44.428;
    const centerLng = park.location?.lng ?? park.longitude ?? -110.588;

    if (!mapInstanceRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [centerLat, centerLng],
        zoom: 12,
        zoomControl: false,
        scrollWheelZoom: false
      });


      L.control.zoom({ position: 'bottomright' }).addTo(map);

      // Tile Layer (Supports caching/offline tiles)
      const tileUrl = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

      L.tileLayer(tileUrl, {
        attribution: '&copy; OpenStreetMap contributors | Chimani Guide',
        maxZoom: 18,
        minZoom: 8
      }).addTo(map);

      markersRef.current = L.layerGroup().addTo(map);
      mapInstanceRef.current = map;
    } else {
      mapInstanceRef.current.setView([centerLat, centerLng], 12);
    }
  }, [park, isOffline]);

  // Update Markers, Trails, User Location & Audio Trigger Circles
  useEffect(() => {
    const map = mapInstanceRef.current;
    const layerGroup = markersRef.current;
    if (!map || !layerGroup) return;

    layerGroup.clearLayers();

    // 1. Draw Trail Paths
    trails.forEach(trail => {
      let strokeColor = '#10b981'; // Easy: Emerald
      if (trail.difficulty === 'Moderate') strokeColor = '#3b82f6'; // Blue
      if (trail.difficulty === 'Strenuous') strokeColor = '#f97316'; // Orange
      if (trail.difficulty === 'Extreme') strokeColor = '#ef4444'; // Red

      const polyline = L.polyline(trail.coordinates, {
        color: strokeColor,
        weight: 4,
        opacity: 0.85,
        dashArray: trail.difficulty === 'Extreme' ? '6, 6' : undefined
      }).addTo(layerGroup);

      // Trail Click Popup
      polyline.bindPopup(`
        <div class="p-3 bg-slate-900 text-slate-100 rounded-lg max-w-xs font-sans">
          <div class="text-xs uppercase font-bold text-emerald-400 tracking-wider">Trail Path</div>
          <div class="text-base font-bold text-white mt-0.5">${trail.name}</div>
          <div class="flex items-center space-x-2 text-xs text-slate-300 mt-1">
            <span>${trail.distanceMiles} mi</span>
            <span>•</span>
            <span>${trail.elevationGainFt} ft gain</span>
            <span>•</span>
            <span class="px-1.5 py-0.5 rounded text-[10px] font-semibold bg-slate-800 border border-slate-700">${trail.difficulty}</span>
          </div>
          <p class="text-xs text-slate-400 mt-2 line-clamp-2">${trail.description}</p>
          <div class="mt-3 flex gap-2">
            <button id="add-trail-${trail.id}" class="w-full text-center px-2 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold rounded text-xs transition">
              + Add to Itinerary
            </button>
          </div>
        </div>
      `);

      polyline.on('popupopen', () => {
        const btn = document.getElementById(`add-trail-${trail.id}`);
        if (btn && onAddToItinerary) {
          btn.onclick = () => onAddToItinerary({ title: trail.name, type: 'trail', targetId: trail.id });
        }
      });
    });

    // 2. Draw POI Markers and Audio Trigger Circles
    pois.forEach(poi => {
      const poiLat = poi.lat ?? poi.latitude ?? 0;
      const poiLng = poi.lng ?? poi.longitude ?? 0;
      const hasAudio = !!poi.audioTour;
      const customIcon = L.divIcon({
        className: 'custom-poi-marker',
        html: getCategoryIconHTML(poi.category, hasAudio),
        iconSize: [32, 32],
        iconAnchor: [16, 16]
      });

      const marker = L.marker([poiLat, poiLng], { icon: customIcon }).addTo(layerGroup);

      // Audio Trigger Radius Circle
      const radius = poi.audioTriggerRadius ?? poi.audioTour?.radiusMeters ?? poi.audioTour?.triggerRadiusMeters;
      if (radius && poi.audioTour) {
        L.circle([poiLat, poiLng], {
          radius,
          color: activeAudioWaypoint?.id === poi.audioTour.id ? '#06b6d4' : '#0d9488',
          fillColor: activeAudioWaypoint?.id === poi.audioTour.id ? '#06b6d4' : '#14b8a6',
          fillOpacity: 0.15,
          weight: 1.5,
          dashArray: '4, 4'
        }).addTo(layerGroup);
      }


      // POI Popup
      marker.bindPopup(`
        <div class="p-3.5 bg-slate-900 text-slate-100 rounded-xl max-w-xs font-sans">
          <div class="text-[10px] uppercase font-bold text-amber-400 tracking-wider capitalize">${poi.category.replace('_', ' ')}</div>
          <div class="text-base font-bold text-white mt-0.5">${poi.name}</div>
          <p class="text-xs text-slate-300 mt-1.5 leading-relaxed">${poi.description}</p>
          
          ${
            poi.audioTour
              ? `
              <div class="mt-3 p-2 bg-slate-950/80 rounded-lg border border-cyan-500/30 flex items-center justify-between">
                <div>
                  <div class="text-[11px] font-bold text-cyan-300">Audio Guide Ready</div>
                  <div class="text-[10px] text-slate-400">${poi.audioTour.duration}</div>
                </div>
                <button id="play-audio-${poi.id}" class="px-2.5 py-1 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded text-xs flex items-center gap-1 transition">
                  ▶ Listen
                </button>
              </div>
            `
              : ''
          }

          <div class="mt-3 flex gap-2">
            <button id="add-poi-${poi.id}" class="w-full text-center px-2 py-1.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-emerald-400 font-semibold rounded text-xs transition">
              + Add to Itinerary
            </button>
          </div>
        </div>
      `);

      marker.on('popupopen', () => {
        const addBtn = document.getElementById(`add-poi-${poi.id}`);
        if (addBtn && onAddToItinerary) {
          addBtn.onclick = () => onAddToItinerary({ title: poi.name, type: 'poi', targetId: poi.id });
        }
        if (poi.audioTour) {
          const audioBtn = document.getElementById(`play-audio-${poi.id}`);
          if (audioBtn && onPlayAudio) {
            audioBtn.onclick = () => onPlayAudio(poi.audioTour!);
          }
        }
      });
    });

    // 3. User GPS Marker with Pulse Ring
    if (userLocation) {
      const userIcon = L.divIcon({
        className: 'user-marker',
        html: `
          <div class="relative w-7 h-7 flex items-center justify-center">
            <div class="absolute inset-0 bg-emerald-400 rounded-full opacity-40 animate-ping"></div>
            <div class="w-5 h-5 bg-emerald-500 border-2 border-white rounded-full shadow-lg flex items-center justify-center">
              <div class="w-2 h-2 bg-white rounded-full"></div>
            </div>
          </div>
        `,
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      });

      L.marker([userLocation.lat, userLocation.lng], { icon: userIcon })
        .addTo(layerGroup)
        .bindPopup('<div class="p-2 text-xs font-semibold text-slate-200">You Are Here (Simulated GPS)</div>');
    }
  }, [park, trails, pois, userLocation, activeAudioWaypoint, onPlayAudio, onAddToItinerary, onSelectTrail]);

  return (
    <div className="relative w-full h-[500px] lg:h-[600px] rounded-2xl overflow-hidden border border-slate-800 shadow-2xl">
      <div ref={mapContainerRef} className="w-full h-full" />

      {/* Map Overlay Badge */}
      <div className="absolute top-4 left-4 z-10 flex items-center space-x-2 bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-slate-700/80 shadow-md">
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
        <span className="text-xs font-medium text-slate-200">
          {park.name} Map
        </span>
        {isOffline && (
          <span className="text-[10px] bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded border border-amber-500/30">
            Offline Cached
          </span>
        )}
      </div>

      {/* Map Legend */}
      <div className="absolute bottom-4 left-4 z-10 hidden sm:flex items-center space-x-3 bg-slate-900/90 backdrop-blur-md px-3 py-2 rounded-xl border border-slate-800 text-xs text-slate-300">
        <div className="flex items-center space-x-1">
          <span className="w-3 h-1 bg-emerald-500 rounded"></span>
          <span>Easy</span>
        </div>
        <div className="flex items-center space-x-1">
          <span className="w-3 h-1 bg-blue-500 rounded"></span>
          <span>Mod</span>
        </div>
        <div className="flex items-center space-x-1">
          <span className="w-3 h-1 bg-orange-500 rounded"></span>
          <span>Hard</span>
        </div>
        <div className="flex items-center space-x-1">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span>
          <span>Audio Tour</span>
        </div>
      </div>
    </div>
  );
};
