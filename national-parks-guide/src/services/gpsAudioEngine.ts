import {
  GPSCoordinates,
  AudioWaypoint,
  SpeechState,
  LocationUpdateListener,
  WaypointTriggeredListener,
  SpeechStateChangeListener,
} from '../types';

/**
 * Calculates the Haversine distance between two geographic coordinates in meters.
 */
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const EARTH_RADIUS_METERS = 6371000;
  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return EARTH_RADIUS_METERS * c;
}

function toRadians(degrees: number): number {
  return (degrees * Math.PI) / 180;
}

/**
 * Controller to simulate movement along a GPS route at variable speeds (1x, 2x, 5x, etc.)
 */
export class SimulatedGPSController {
  private engine: GPSAudioEngine;
  private route: GPSCoordinates[] = [];
  private currentIndex: number = 0;
  private speedMultiplier: number = 1;
  private timerId: number | null = null;
  private isSimulating: boolean = false;
  private baseIntervalMs: number = 2000;

  constructor(engine: GPSAudioEngine) {
    this.engine = engine;
  }

  public setRoute(route: GPSCoordinates[]): void {
    this.route = route;
    this.currentIndex = 0;
  }

  public startSimulation(routePoints?: GPSCoordinates[], speed: number = 1): void {
    if (routePoints) {
      this.setRoute(routePoints);
    }
    if (this.route.length === 0) return;

    this.speedMultiplier = speed;
    this.isSimulating = true;
    this.step();
  }

  public setSpeed(speed: number): void {
    this.speedMultiplier = Math.max(0.1, speed);
    if (this.isSimulating) {
      this.pauseSimulation();
      this.resumeSimulation();
    }
  }

  public pauseSimulation(): void {
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    this.isSimulating = false;
  }

  public resumeSimulation(): void {
    if (this.route.length === 0 || this.currentIndex >= this.route.length) return;
    this.isSimulating = true;
    this.step();
  }

  public stopSimulation(): void {
    this.pauseSimulation();
    this.currentIndex = 0;
  }

  public getCurrentIndex(): number {
    return this.currentIndex;
  }

  public getIsSimulating(): boolean {
    return this.isSimulating;
  }

  public getSpeed(): number {
    return this.speedMultiplier;
  }

  private step = (): void => {
    if (!this.isSimulating || this.currentIndex >= this.route.length) {
      this.isSimulating = false;
      return;
    }

    const currentPoint = this.route[this.currentIndex];
    this.engine.processPositionUpdate(currentPoint);

    this.currentIndex++;
    if (this.currentIndex < this.route.length) {
      const interval = Math.max(100, this.baseIntervalMs / this.speedMultiplier);
      this.timerId = window.setTimeout(this.step, interval);
    } else {
      this.isSimulating = false;
    }
  };
}

/**
 * Core GPS Audio Tour Engine managing position updates, proximity detection,
 * text-to-speech audio announcements, and UI event subscriptions.
 */
export class GPSAudioEngine {
  private waypoints: AudioWaypoint[] = [];
  private triggerCooldowns: Map<string, number> = new Map();
  private watchId: number | null = null;
  private currentPosition: GPSCoordinates | null = null;
  private isTracking: boolean = false;
  private defaultCooldownMs: number = 60000;

  private locationListeners: Set<LocationUpdateListener> = new Set();
  private waypointListeners: Set<WaypointTriggeredListener> = new Set();
  private speechListeners: Set<SpeechStateChangeListener> = new Set();

  private speechState: SpeechState = {
    isSpeaking: false,
    isPaused: false,
    currentText: null,
    currentWaypointId: null,
  };

  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private fallbackAudio: HTMLAudioElement | null = null;
  private simulatedController: SimulatedGPSController;

  constructor(waypoints: AudioWaypoint[] = []) {
    this.waypoints = waypoints;
    this.simulatedController = new SimulatedGPSController(this);
  }

  public setWaypoints(waypoints: AudioWaypoint[]): void {
    this.waypoints = waypoints;
  }

  public addWaypoint(waypoint: AudioWaypoint): void {
    this.waypoints.push(waypoint);
  }

  public getWaypoints(): AudioWaypoint[] {
    return this.waypoints;
  }

  public getCurrentPosition(): GPSCoordinates | null {
    return this.currentPosition;
  }

  public getSpeechState(): SpeechState {
    return { ...this.speechState };
  }

  public getSimulatedController(): SimulatedGPSController {
    return this.simulatedController;
  }

  public startTracking(options?: PositionOptions): boolean {
    if (typeof window === 'undefined' || !('geolocation' in navigator)) {
      console.warn('Geolocation API is not available in this environment.');
      return false;
    }

    if (this.isTracking) {
      return true;
    }

    const defaultOptions: PositionOptions = {
      enableHighAccuracy: true,
      maximumAge: 5000,
      timeout: 10000,
      ...options,
    };

    this.watchId = navigator.geolocation.watchPosition(
      (position) => {
        const coords: GPSCoordinates = {
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          altitude: position.coords.altitude,
          accuracy: position.coords.accuracy,
          speed: position.coords.speed,
          heading: position.coords.heading,
          timestamp: position.timestamp,
        };
        this.processPositionUpdate(coords);
      },
      (error) => {
        console.error('Geolocation error:', error.message);
      },
      defaultOptions
    );

    this.isTracking = true;
    return true;
  }

  public stopTracking(): void {
    if (this.watchId !== null && typeof window !== 'undefined' && 'geolocation' in navigator) {
      navigator.geolocation.clearWatch(this.watchId);
      this.watchId = null;
    }
    this.isTracking = false;
  }

  public processPositionUpdate(coords: GPSCoordinates): void {
    this.currentPosition = coords;
    this.notifyLocationListeners(coords);
    this.checkProximity(coords);
  }

  private checkProximity(coords: GPSCoordinates): void {
    const now = Date.now();

    for (const waypoint of this.waypoints) {
      const radius = waypoint.radiusMeters ?? waypoint.triggerRadiusMeters ?? 50;
      const wpLat = waypoint.lat ?? waypoint.latitude;
      const wpLng = waypoint.lng ?? waypoint.longitude;
      if (wpLat === undefined || wpLng === undefined) continue;

      const distance = calculateDistance(
        coords.latitude,
        coords.longitude,
        wpLat,
        wpLng
      );


      if (distance <= radius) {
        const cooldown = waypoint.cooldownMs ?? this.defaultCooldownMs;
        const lastTriggered = this.triggerCooldowns.get(waypoint.id) || 0;

        if (now - lastTriggered >= cooldown) {
          this.triggerCooldowns.set(waypoint.id, now);
          this.triggerWaypoint(waypoint, distance);
        }
      }
    }
  }

  public triggerWaypoint(waypoint: AudioWaypoint, distanceMeters: number): void {
    this.notifyWaypointListeners(waypoint, distanceMeters);
    const text = waypoint.narration || waypoint.narrationTranscript || '';
    if (text) {
      this.speak(text, waypoint.id, waypoint.audioUrl);
    }
  }

  public speak(text: string, waypointId: string | null = null, fallbackAudioUrl?: string): void {
    this.stopSpeech();

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 1.0;
        utterance.pitch = 1.0;

        utterance.onstart = () => {
          this.updateSpeechState({
            isSpeaking: true,
            isPaused: false,
            currentText: text,
            currentWaypointId: waypointId,
          });
        };

        utterance.onend = () => {
          this.updateSpeechState({
            isSpeaking: false,
            isPaused: false,
            currentText: null,
            currentWaypointId: null,
          });
          this.currentUtterance = null;
        };

        utterance.onerror = (event) => {
          console.warn('SpeechSynthesis error:', event);
          this.updateSpeechState({
            isSpeaking: false,
            isPaused: false,
            currentText: null,
            currentWaypointId: null,
          });
          this.currentUtterance = null;
          if (fallbackAudioUrl) {
            this.playFallbackAudio(fallbackAudioUrl, text, waypointId);
          }
        };

        this.currentUtterance = utterance;
        window.speechSynthesis.speak(utterance);
        return;
      } catch (e) {
        console.warn('SpeechSynthesis failed, attempting audio fallback:', e);
      }
    }

    if (fallbackAudioUrl) {
      this.playFallbackAudio(fallbackAudioUrl, text, waypointId);
    } else {
      // Direct simulation state for environment without TTS engine
      this.updateSpeechState({
        isSpeaking: true,
        isPaused: false,
        currentText: text,
        currentWaypointId: waypointId,
      });
      setTimeout(() => {
        if (this.speechState.currentWaypointId === waypointId) {
          this.updateSpeechState({
            isSpeaking: false,
            isPaused: false,
            currentText: null,
            currentWaypointId: null,
          });
        }
      }, 3000);
    }
  }

  private playFallbackAudio(url: string, text: string, waypointId: string | null): void {
    if (typeof window === 'undefined') return;

    if (this.fallbackAudio) {
      this.fallbackAudio.pause();
    }

    this.fallbackAudio = new Audio(url);
    this.fallbackAudio.onplay = () => {
      this.updateSpeechState({
        isSpeaking: true,
        isPaused: false,
        currentText: text,
        currentWaypointId: waypointId,
      });
    };
    this.fallbackAudio.onended = () => {
      this.updateSpeechState({
        isSpeaking: false,
        isPaused: false,
        currentText: null,
        currentWaypointId: null,
      });
      this.fallbackAudio = null;
    };
    this.fallbackAudio.onerror = () => {
      this.updateSpeechState({
        isSpeaking: false,
        isPaused: false,
        currentText: null,
        currentWaypointId: null,
      });
      this.fallbackAudio = null;
    };

    this.fallbackAudio.play().catch((err) => {
      console.warn('Fallback audio playback failed:', err);
    });
  }

  public stopSpeech(): void {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (this.fallbackAudio) {
      this.fallbackAudio.pause();
      this.fallbackAudio = null;
    }
    this.updateSpeechState({
      isSpeaking: false,
      isPaused: false,
      currentText: null,
      currentWaypointId: null,
    });
  }

  public pauseSpeech(): void {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window && this.speechState.isSpeaking) {
      window.speechSynthesis.pause();
      this.updateSpeechState({ ...this.speechState, isPaused: true });
    } else if (this.fallbackAudio) {
      this.fallbackAudio.pause();
      this.updateSpeechState({ ...this.speechState, isPaused: true });
    }
  }

  public resumeSpeech(): void {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window && this.speechState.isPaused) {
      window.speechSynthesis.resume();
      this.updateSpeechState({ ...this.speechState, isPaused: false });
    } else if (this.fallbackAudio && this.speechState.isPaused) {
      this.fallbackAudio.play();
      this.updateSpeechState({ ...this.speechState, isPaused: false });
    }
  }

  private updateSpeechState(newState: SpeechState): void {
    this.speechState = newState;
    this.speechListeners.forEach((listener) => listener({ ...this.speechState }));
  }

  public onLocationUpdate(listener: LocationUpdateListener): () => void {
    this.locationListeners.add(listener);
    return () => this.locationListeners.delete(listener);
  }

  public onWaypointTriggered(listener: WaypointTriggeredListener): () => void {
    this.waypointListeners.add(listener);
    return () => this.waypointListeners.delete(listener);
  }

  public onSpeechStateChange(listener: SpeechStateChangeListener): () => void {
    this.speechListeners.add(listener);
    return () => this.speechListeners.delete(listener);
  }

  private notifyLocationListeners(coords: GPSCoordinates): void {
    this.locationListeners.forEach((listener) => listener(coords));
  }

  private notifyWaypointListeners(waypoint: AudioWaypoint, distance: number): void {
    this.waypointListeners.forEach((listener) => listener(waypoint, distance));
  }
}
