import Dexie, { type Table } from 'dexie';
import {
  Park,
  Trail,
  POI,
  AudioWaypoint,
  Itinerary,
  ItineraryItem,
  MapTile,
  NPSAlert,
  SearchItem,
  OfflinePackStatus
} from '../types';
import {
  SEED_PARKS,
  SEED_TRAILS,
  SEED_POIS,
  SEED_AUDIO_WAYPOINTS,
  SEED_ALERTS,
  SEED_ITINERARIES,
  generateSearchIndex
} from './seedData';

export class ChimaniParksDB extends Dexie {
  parks!: Table<Park, string>;
  trails!: Table<Trail, string>;
  pois!: Table<POI, string>;
  audioWaypoints!: Table<AudioWaypoint, string>;
  itineraries!: Table<Itinerary, string>;
  itinerary!: Table<ItineraryItem, string>;
  mapTiles!: Table<MapTile, string>;
  alerts!: Table<NPSAlert, string>;
  searchIndex!: Table<SearchItem, string>;
  offlinePacks!: Table<OfflinePackStatus, string>;

  constructor() {
    super('ChimaniParksDB');
    
    this.version(1).stores({
      parks: 'id, name, states',
      trails: 'id, parkId, difficulty, name',
      pois: 'id, parkId, category, name',
      audioWaypoints: 'id, parkId, trailId, title',
      itineraries: 'id, parkId, title',
      itinerary: 'id, day, type, targetId',
      mapTiles: 'id, parkId, z, [z+x+y]',
      alerts: 'id, parkId, category, severity',
      searchIndex: 'id, type, parkId, keywords',
      offlinePacks: 'id, parkId, status'
    });
  }
}

export const db = new ChimaniParksDB();

/**
 * Seeds the IndexedDB database with default park dataset.
 */
export async function seedDB(): Promise<void> {
  await db.transaction('rw', [
    db.parks,
    db.trails,
    db.pois,
    db.audioWaypoints,
    db.itineraries,
    db.alerts,
    db.searchIndex
  ], async () => {
    await db.parks.clear();
    await db.trails.clear();
    await db.pois.clear();
    await db.audioWaypoints.clear();
    await db.itineraries.clear();
    await db.alerts.clear();
    await db.searchIndex.clear();

    await db.parks.bulkAdd(SEED_PARKS);
    await db.trails.bulkAdd(SEED_TRAILS);
    await db.pois.bulkAdd(SEED_POIS);
    await db.audioWaypoints.bulkAdd(SEED_AUDIO_WAYPOINTS);
    await db.itineraries.bulkAdd(SEED_ITINERARIES);
    await db.alerts.bulkAdd(SEED_ALERTS);

    const searchItems = generateSearchIndex();
    await db.searchIndex.bulkAdd(searchItems);
  });
}

/**
 * Initializes DB if not already initialized.
 */
export async function initializeDB(): Promise<void> {
  try {
    if (!db.isOpen()) {
      await db.open();
    }
    const count = await db.parks.count();
    if (count === 0) {
      await seedDB();
    }
  } catch (error) {
    console.error('Failed to initialize Dexie database:', error);
  }
}

/**
 * Reset database to original seed state.
 */
export async function resetDatabase(): Promise<void> {
  await seedDB();
}

/**
 * Queries the offline search index with fuzzy/keyword matching.
 */
export async function searchOfflineIndex(query: string, parkId?: string): Promise<SearchItem[]> {
  const normalizedQuery = query.toLowerCase().trim();
  if (!normalizedQuery) {
    if (parkId) {
      return await db.searchIndex.where('parkId').equals(parkId).toArray();
    }
    return await db.searchIndex.limit(20).toArray();
  }

  const terms = normalizedQuery.split(/\s+/);

  const allItems = parkId
    ? await db.searchIndex.where('parkId').equals(parkId).toArray()
    : await db.searchIndex.toArray();

  return allItems.filter(item => {
    const haystack = `${item.title} ${item.subtitle} ${item.keywords}`.toLowerCase();
    return terms.every(term => haystack.includes(term));
  });
}

/**
 * Helper to fetch complete park data bundle for a single park.
 */
export async function getParkDetails(parkId: string) {
  const park = await db.parks.get(parkId);
  const trails = await db.trails.where('parkId').equals(parkId).toArray();
  const pois = await db.pois.where('parkId').equals(parkId).toArray();
  const audioWaypoints = await db.audioWaypoints.where('parkId').equals(parkId).toArray();
  const alerts = await db.alerts.where('parkId').equals(parkId).toArray();
  const itineraries = await db.itineraries.where('parkId').equals(parkId).toArray();

  return {
    park,
    trails,
    pois,
    audioWaypoints,
    alerts,
    itineraries
  };
}
