export interface ElevationPoint {
  distanceMiles: number;
  elevationFt: number;
  // Optional compatibility properties
  distance?: number;
  elevation?: number;
  label?: string;
}

export interface ParkBounds {
  minLat: number;
  maxLat: number;
  minLng: number;
  maxLng: number;
}

export interface ParkStats {
  totalTrails: number;
  totalPois: number;
  areaAcres: number;
  establishedYear: number;
  annualVisitors?: string;
}

export interface WeatherForecast {
  day: string;
  tempHigh: number;
  tempLow: number;
  condition: string;
  icon: string;
}

export interface ParkWeather {
  currentTemp: number;
  condition: string;
  humidity?: number;
  windSpeed?: string;
  forecast: WeatherForecast[];
  parkCode?: string;
  temperature?: number;
}

export type WeatherData = ParkWeather;

export interface Park {
  id: string; // 'YELL', 'YOSE', 'ZION', 'GRCA', 'ACAD'
  name: string;
  fullName: string;
  states: string;
  description: string;
  heroImage: string;
  thumbnailImage: string;
  latitude: number;
  longitude: number;
  bounds: ParkBounds;
  stats: ParkStats;
  weather: ParkWeather;
  offlinePackSizeMB: number;
  isOfflineAvailable?: boolean;
  downloadedAt?: string;

  // Optional compatibility properties
  code?: string;
  state?: string;
  imageUrl?: string;
  location?: { lat: number; lng: number };
  acreage?: number;
  established?: string;
  establishedYear?: number;
  designation?: string;
  rating?: number;
  visitorsPerYear?: string;
  elevationMin?: number;
  elevationMax?: number;
}

export type TrailDifficulty = 'Easy' | 'Moderate' | 'Strenuous' | 'Extreme' | string;
export type RouteType = 'Loop' | 'Out & Back' | 'Point to Point';

export interface Trail {
  id: string;
  parkId: string;
  name: string;
  description: string;
  difficulty: TrailDifficulty;
  lengthMiles: number;
  elevationGainFt: number;
  estimatedDurationMinutes: number;
  routeType: RouteType;
  coordinates: [number, number][]; // [lat, lng]
  elevationProfile: ElevationPoint[];
  heroImage?: string;
  tags: string[];
  rating: number;
  reviewCount: number;

  // Optional compatibility properties
  distanceMiles?: number;
  distance?: number;
  elevationGain?: number;
  estimatedMinutes?: number;
  estimatedDuration?: string;
}

export type POICategory = 
  | 'Visitor Center' 
  | 'Campground' 
  | 'Scenic Overlook' 
  | 'Trailhead' 
  | 'Waterfall' 
  | 'Geyser' 
  | 'Historic Site' 
  | 'Restroom' 
  | 'Lodging'
  | 'Picnic Area'
  | 'landmark'
  | 'viewpoint'
  | 'visitor_center'
  | 'campground'
  | string;

export interface POI {
  id: string;
  parkId: string;
  name: string;
  category: POICategory;
  description: string;
  latitude: number;
  longitude: number;
  imageUrl?: string;
  amenities?: string[];
  operatingHours?: string;

  // Optional compatibility properties
  lat?: number;
  lng?: number;
  audioTour?: AudioWaypoint;
  audioTriggerRadius?: number;
}

export interface AudioWaypoint {
  id: string;
  parkId: string;
  trailId?: string;
  title: string;
  narrator: string;
  durationSeconds: number;
  latitude: number;
  longitude: number;
  triggerRadiusMeters: number;
  audioUrl?: string;
  narrationTranscript: string;
  imageUrl?: string;

  // Optional compatibility properties
  lat?: number;
  lng?: number;
  duration?: number;
  radiusMeters?: number;
  textContent?: string;
  cooldownMs?: number;
  narration?: string;
}

export type AlertCategory = 'Danger' | 'Warning' | 'Information' | 'Park Closure' | 'Closure' | 'Caution' | string;
export type AlertSeverity = 'High' | 'Medium' | 'Low' | 'danger' | 'warning' | 'info' | string;

export interface NPSAlert {
  id: string;
  parkId: string;
  title: string;
  description: string;
  category: AlertCategory;
  severity: AlertSeverity;
  lastUpdated: string;
  url?: string;

  // Optional compatibility properties
  date?: string;
  isCached?: boolean;
}

export type ParkAlert = NPSAlert;

export interface ItineraryItem {
  id: string;
  dayNumber?: number;
  day?: number;
  timeOfDay?: 'Morning' | 'Afternoon' | 'Evening';
  title: string;
  description?: string;
  notes?: string;
  poiId?: string;
  trailId?: string;
  type?: 'poi' | 'trail' | string;
  targetId?: string;
  category?: string;
  estimatedDurationMinutes?: number;
  estimatedMinutes?: number;
}

export interface Itinerary {
  id: string;
  parkId: string;
  title: string;
  description: string;
  durationDays: number;
  items: ItineraryItem[];
  isCustom?: boolean;
  createdAt?: string;
}

export type OfflineDownloadState = 'not_downloaded' | 'downloading' | 'downloaded' | 'error';

export interface OfflinePackStatus {
  id?: string;
  parkId: string;
  parkName?: string;
  status: OfflineDownloadState;
  progress?: number; // 0 - 100
  downloadProgress?: number;
  totalTiles?: number;
  downloadedTiles?: number;
  tileCount?: number;
  sizeBytes?: number;
  sizeMB?: number;
  lastUpdated?: string;
}

export type OfflinePack = OfflinePackStatus;

export interface MapTile {
  id: string; // format: "z_x_y" or "${parkId}_${z}_${x}_${y}"
  parkId?: string;
  z: number;
  x: number;
  y: number;
  data: Blob | string;
  timestamp: number;
}

export interface SearchItem {
  id: string;
  type: 'park' | 'trail' | 'poi' | 'audio';
  parkId: string;
  title: string;
  subtitle: string;
  keywords: string;
  entityId: string;
}

export interface GPSCoordinates {
  latitude: number;
  longitude: number;
  lat?: number;
  lng?: number;
  altitude?: number | null;
  accuracy?: number | null;
  heading?: number | null;
  speed?: number | null;
  timestamp?: number | null;
}

export interface SpeechState {
  isSpeaking: boolean;
  isPaused: boolean;
  currentText: string | null;
  currentWaypointId: string | null;
}

export type LocationUpdateListener = (location: GPSCoordinates) => void;
export type WaypointTriggeredListener = (waypoint: AudioWaypoint, distanceMeters?: number) => void;
export type SpeechStateChangeListener = (state: SpeechState) => void;
