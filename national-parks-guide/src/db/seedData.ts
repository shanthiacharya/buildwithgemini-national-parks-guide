import { Park, Trail, POI, AudioWaypoint, NPSAlert, Itinerary, SearchItem } from '../types';

export const SEED_PARKS: Park[] = [
  {
    id: 'YELL',
    name: 'Yellowstone',
    fullName: 'Yellowstone National Park',
    states: 'WY, MT, ID',
    description: 'World’s first national park featuring hydrothermal geysers, majestic waterfalls, vast alpine lakes, and teeming wildlife including bison, grizzlies, and wolves.',
    heroImage: 'https://images.unsplash.com/photo-1541079998400-94e224704074?auto=format&fit=crop&w=1200&q=80',
    thumbnailImage: 'https://images.unsplash.com/photo-1541079998400-94e224704074?auto=format&fit=crop&w=400&q=80',
    latitude: 44.4280,
    longitude: -110.5885,
    bounds: {
      minLat: 44.13,
      maxLat: 45.10,
      minLng: -111.10,
      maxLng: -109.83
    },
    stats: {
      totalTrails: 29,
      totalPois: 42,
      areaAcres: 2219791,
      establishedYear: 1872,
      annualVisitors: '4.5 Million'
    },
    weather: {
      currentTemp: 68,
      condition: 'Partly Cloudy',
      humidity: 45,
      windSpeed: '8 mph NW',
      forecast: [
        { day: 'Today', tempHigh: 72, tempLow: 42, condition: 'Sunny', icon: 'sun' },
        { day: 'Fri', tempHigh: 68, tempLow: 39, condition: 'Partly Cloudy', icon: 'cloud-sun' },
        { day: 'Sat', tempHigh: 65, tempLow: 35, condition: 'Showers', icon: 'cloud-rain' },
        { day: 'Sun', tempHigh: 70, tempLow: 40, condition: 'Sunny', icon: 'sun' }
      ]
    },
    offlinePackSizeMB: 85
  },
  {
    id: 'YOSE',
    name: 'Yosemite',
    fullName: 'Yosemite National Park',
    states: 'CA',
    description: 'Famous for its towering granite monoliths El Capitan and Half Dome, cascading waterfalls, ancient giant sequoias, and pristine High Sierra wilderness.',
    heroImage: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?auto=format&fit=crop&w=1200&q=80',
    thumbnailImage: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?auto=format&fit=crop&w=400&q=80',
    latitude: 37.8651,
    longitude: -119.5383,
    bounds: {
      minLat: 37.48,
      maxLat: 38.18,
      minLng: -119.88,
      maxLng: -119.18
    },
    stats: {
      totalTrails: 35,
      totalPois: 38,
      areaAcres: 759620,
      establishedYear: 1890,
      annualVisitors: '3.9 Million'
    },
    weather: {
      currentTemp: 78,
      condition: 'Sunny',
      humidity: 30,
      windSpeed: '5 mph W',
      forecast: [
        { day: 'Today', tempHigh: 82, tempLow: 52, condition: 'Sunny', icon: 'sun' },
        { day: 'Fri', tempHigh: 80, tempLow: 50, condition: 'Clear', icon: 'sun' },
        { day: 'Sat', tempHigh: 84, tempLow: 54, condition: 'Sunny', icon: 'sun' },
        { day: 'Sun', tempHigh: 79, tempLow: 48, condition: 'Partly Cloudy', icon: 'cloud-sun' }
      ]
    },
    offlinePackSizeMB: 92
  },
  {
    id: 'ZION',
    name: 'Zion',
    fullName: 'Zion National Park',
    states: 'UT',
    description: 'Prominent red sandstone cliffs, narrow slot canyons carved by the Virgin River, and iconic adrenaline hikes like Angels Landing and The Narrows.',
    heroImage: 'https://images.unsplash.com/photo-1508873696983-2df515122519?auto=format&fit=crop&w=1200&q=80',
    thumbnailImage: 'https://images.unsplash.com/photo-1508873696983-2df515122519?auto=format&fit=crop&w=400&q=80',
    latitude: 37.2982,
    longitude: -113.0263,
    bounds: {
      minLat: 37.15,
      maxLat: 37.48,
      minLng: -113.18,
      maxLng: -112.85
    },
    stats: {
      totalTrails: 22,
      totalPois: 26,
      areaAcres: 148016,
      establishedYear: 1919,
      annualVisitors: '4.7 Million'
    },
    weather: {
      currentTemp: 88,
      condition: 'Clear',
      humidity: 20,
      windSpeed: '6 mph S',
      forecast: [
        { day: 'Today', tempHigh: 92, tempLow: 64, condition: 'Sunny', icon: 'sun' },
        { day: 'Fri', tempHigh: 95, tempLow: 66, condition: 'Hot & Clear', icon: 'sun' },
        { day: 'Sat', tempHigh: 90, tempLow: 62, condition: 'Partly Cloudy', icon: 'cloud-sun' },
        { day: 'Sun', tempHigh: 88, tempLow: 60, condition: 'Clear', icon: 'sun' }
      ]
    },
    offlinePackSizeMB: 68
  },
  {
    id: 'GRCA',
    name: 'Grand Canyon',
    fullName: 'Grand Canyon National Park',
    states: 'AZ',
    description: 'Immense mile-deep gorge carved by the Colorado River displaying billions of years of geological history across layer upon layer of colorful rock.',
    heroImage: 'https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?auto=format&fit=crop&w=1200&q=80',
    thumbnailImage: 'https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?auto=format&fit=crop&w=400&q=80',
    latitude: 36.0544,
    longitude: -112.1401,
    bounds: {
      minLat: 35.95,
      maxLat: 36.35,
      minLng: -112.45,
      maxLng: -111.75
    },
    stats: {
      totalTrails: 28,
      totalPois: 34,
      areaAcres: 1217403,
      establishedYear: 1919,
      annualVisitors: '4.8 Million'
    },
    weather: {
      currentTemp: 81,
      condition: 'Sunny',
      humidity: 22,
      windSpeed: '10 mph SW',
      forecast: [
        { day: 'Today', tempHigh: 85, tempLow: 55, condition: 'Sunny', icon: 'sun' },
        { day: 'Fri', tempHigh: 87, tempLow: 58, condition: 'Clear', icon: 'sun' },
        { day: 'Sat', tempHigh: 83, tempLow: 53, condition: 'Windy', icon: 'wind' },
        { day: 'Sun', tempHigh: 82, tempLow: 52, condition: 'Sunny', icon: 'sun' }
      ]
    },
    offlinePackSizeMB: 98
  },
  {
    id: 'ACAD',
    name: 'Acadia',
    fullName: 'Acadia National Park',
    states: 'ME',
    description: 'Rugged Atlantic coast meeting rocky granite peaks, historic carriage roads, quiet ponds, and the highest point on the North Atlantic coast.',
    heroImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    thumbnailImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80',
    latitude: 44.3386,
    longitude: -68.2733,
    bounds: {
      minLat: 44.20,
      maxLat: 44.45,
      minLng: -68.42,
      maxLng: -68.10
    },
    stats: {
      totalTrails: 24,
      totalPois: 30,
      areaAcres: 49075,
      establishedYear: 1919,
      annualVisitors: '3.9 Million'
    },
    weather: {
      currentTemp: 64,
      condition: 'Breezy',
      humidity: 60,
      windSpeed: '12 mph E',
      forecast: [
        { day: 'Today', tempHigh: 68, tempLow: 52, condition: 'Partly Cloudy', icon: 'cloud-sun' },
        { day: 'Fri', tempHigh: 66, tempLow: 50, condition: 'Coastal Fog', icon: 'cloud-fog' },
        { day: 'Sat', tempHigh: 70, tempLow: 54, condition: 'Sunny', icon: 'sun' },
        { day: 'Sun', tempHigh: 67, tempLow: 51, condition: 'Showers', icon: 'cloud-rain' }
      ]
    },
    offlinePackSizeMB: 60
  }
];

export const SEED_TRAILS: Trail[] = [
  // Yellowstone
  {
    id: 'trail-yell-1',
    parkId: 'YELL',
    name: 'Old Faithful to Morning Glory Pool',
    description: 'Paved boardwalk trail traversing the Upper Geyser Basin, passing dozens of hydrothermal features including Castle Geyser, Grotto Geyser, and the brilliantly blue Morning Glory Pool.',
    difficulty: 'Easy',
    lengthMiles: 2.8,
    elevationGainFt: 65,
    estimatedDurationMinutes: 75,
    routeType: 'Out & Back',
    coordinates: [
      [44.4605, -110.8281],
      [44.4628, -110.8312],
      [44.4670, -110.8370],
      [44.4715, -110.8415],
      [44.4752, -110.8436]
    ],
    elevationProfile: [
      { distanceMiles: 0.0, elevationFt: 7350 },
      { distanceMiles: 0.7, elevationFt: 7355 },
      { distanceMiles: 1.4, elevationFt: 7362 },
      { distanceMiles: 2.1, elevationFt: 7380 },
      { distanceMiles: 2.8, elevationFt: 7415 }
    ],
    heroImage: 'https://images.unsplash.com/photo-1563299796-b729d0af54a5?auto=format&fit=crop&w=800&q=80',
    tags: ['Boardwalk', 'Geysers', 'Family Friendly', 'Paved'],
    rating: 4.8,
    reviewCount: 1420
  },
  {
    id: 'trail-yell-2',
    parkId: 'YELL',
    name: 'Mount Washburn Trail',
    description: 'Steadily climbing trail rewarding hikers with 360-degree panoramic views across Yellowstone, Dunraven Pass, and distant Tetons. Active fire lookout at the summit.',
    difficulty: 'Strenuous',
    lengthMiles: 6.2,
    elevationGainFt: 1400,
    estimatedDurationMinutes: 210,
    routeType: 'Out & Back',
    coordinates: [
      [44.7865, -110.4320],
      [44.7920, -110.4370],
      [44.7965, -110.4395],
      [44.7980, -110.4340]
    ],
    elevationProfile: [
      { distanceMiles: 0.0, elevationFt: 8859 },
      { distanceMiles: 1.5, elevationFt: 9320 },
      { distanceMiles: 3.1, elevationFt: 10243 },
      { distanceMiles: 4.6, elevationFt: 9320 },
      { distanceMiles: 6.2, elevationFt: 8859 }
    ],
    heroImage: 'https://images.unsplash.com/photo-1541079998400-94e224704074?auto=format&fit=crop&w=800&q=80',
    tags: ['Summit', 'Wildlife', 'Wildflowers', 'Panoramas'],
    rating: 4.7,
    reviewCount: 980
  },
  {
    id: 'trail-yell-3',
    parkId: 'YELL',
    name: 'Grand Canyon North Rim Trail',
    description: 'Dramatic rim walk showcasing precipitous drop-offs into the colorful canyon and spectacular viewpoints of 308-foot Lower Falls.',
    difficulty: 'Moderate',
    lengthMiles: 3.0,
    elevationGainFt: 320,
    estimatedDurationMinutes: 90,
    routeType: 'Out & Back',
    coordinates: [
      [44.7180, -110.4950],
      [44.7205, -110.4910],
      [44.7225, -110.4850],
      [44.7250, -110.4810]
    ],
    elevationProfile: [
      { distanceMiles: 0.0, elevationFt: 7710 },
      { distanceMiles: 0.8, elevationFt: 7740 },
      { distanceMiles: 1.5, elevationFt: 7690 },
      { distanceMiles: 2.2, elevationFt: 7730 },
      { distanceMiles: 3.0, elevationFt: 7710 }
    ],
    heroImage: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80',
    tags: ['Waterfalls', 'Canyon', 'Scenic Overlooks'],
    rating: 4.9,
    reviewCount: 1650
  },

  // Yosemite
  {
    id: 'trail-yose-1',
    parkId: 'YOSE',
    name: 'Mist Trail to Vernal & Nevada Falls',
    description: 'Yosemite’s signature hike ascending stone staircases directly adjacent to roaring Vernal Fall and Nevada Fall, frequently sprayed with cool mist.',
    difficulty: 'Strenuous',
    lengthMiles: 5.4,
    elevationGainFt: 2000,
    estimatedDurationMinutes: 240,
    routeType: 'Out & Back',
    coordinates: [
      [37.7340, -119.5660],
      [37.7320, -119.5580],
      [37.7280, -119.5460],
      [37.7250, -119.5340]
    ],
    elevationProfile: [
      { distanceMiles: 0.0, elevationFt: 4000 },
      { distanceMiles: 1.2, elevationFt: 5044 },
      { distanceMiles: 2.7, elevationFt: 6000 },
      { distanceMiles: 4.2, elevationFt: 5044 },
      { distanceMiles: 5.4, elevationFt: 4000 }
    ],
    heroImage: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80',
    tags: ['Waterfalls', 'Granite Stairs', 'Iconic', 'Popular'],
    rating: 4.9,
    reviewCount: 3100
  },
  {
    id: 'trail-yose-2',
    parkId: 'YOSE',
    name: 'Half Dome Cable Route',
    description: 'Unforgettable world-renowned challenge ascending 4,800 feet above Yosemite Valley, culminating in the steep cable climb up the granite dome summit.',
    difficulty: 'Strenuous',
    lengthMiles: 14.2,
    elevationGainFt: 4800,
    estimatedDurationMinutes: 600,
    routeType: 'Out & Back',
    coordinates: [
      [37.7340, -119.5660],
      [37.7280, -119.5460],
      [37.7420, -119.5380],
      [37.7460, -119.5330]
    ],
    elevationProfile: [
      { distanceMiles: 0.0, elevationFt: 4000 },
      { distanceMiles: 3.5, elevationFt: 6000 },
      { distanceMiles: 7.1, elevationFt: 8839 },
      { distanceMiles: 10.7, elevationFt: 6000 },
      { distanceMiles: 14.2, elevationFt: 4000 }
    ],
    heroImage: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?auto=format&fit=crop&w=800&q=80',
    tags: ['Permit Required', 'Summit', 'Cables', 'Bucket List'],
    rating: 4.95,
    reviewCount: 2150
  },
  {
    id: 'trail-yose-3',
    parkId: 'YOSE',
    name: 'Lower Yosemite Fall Trail',
    description: 'Easy, accessible loop leading to the base of North America’s tallest waterfall with rushing waters and granite boulders.',
    difficulty: 'Easy',
    lengthMiles: 1.2,
    elevationGainFt: 50,
    estimatedDurationMinutes: 35,
    routeType: 'Loop',
    coordinates: [
      [37.7505, -119.5960],
      [37.7530, -119.5975],
      [37.7520, -119.5940],
      [37.7505, -119.5960]
    ],
    elevationProfile: [
      { distanceMiles: 0.0, elevationFt: 3960 },
      { distanceMiles: 0.6, elevationFt: 4010 },
      { distanceMiles: 1.2, elevationFt: 3960 }
    ],
    heroImage: 'https://images.unsplash.com/photo-1548625361-18544d9f6764?auto=format&fit=crop&w=800&q=80',
    tags: ['Accessible', 'Waterfall', 'Family Friendly', 'Loop'],
    rating: 4.6,
    reviewCount: 1890
  },

  // Zion
  {
    id: 'trail-zion-1',
    parkId: 'ZION',
    name: 'Angels Landing via West Rim Trail',
    description: 'Thrilling cliffside ridge trail with narrow walkways, chain handholds, and sheer 1,000-foot drops on both sides ending at Scout Lookout and the Landing.',
    difficulty: 'Strenuous',
    lengthMiles: 5.4,
    elevationGainFt: 1488,
    estimatedDurationMinutes: 210,
    routeType: 'Out & Back',
    coordinates: [
      [37.2592, -112.9515],
      [37.2650, -112.9480],
      [37.2690, -112.9472],
      [37.2693, -112.9479]
    ],
    elevationProfile: [
      { distanceMiles: 0.0, elevationFt: 4280 },
      { distanceMiles: 1.2, elevationFt: 4800 },
      { distanceMiles: 2.1, elevationFt: 5400 },
      { distanceMiles: 2.7, elevationFt: 5768 },
      { distanceMiles: 5.4, elevationFt: 4280 }
    ],
    heroImage: 'https://images.unsplash.com/photo-1508873696983-2df515122519?auto=format&fit=crop&w=800&q=80',
    tags: ['Chains', 'Exposed Cliff', 'Permit Required', 'Panoramic'],
    rating: 4.9,
    reviewCount: 4200
  },
  {
    id: 'trail-zion-2',
    parkId: 'ZION',
    name: 'The Narrows (Bottom-Up to Wall Street)',
    description: 'Wading hike up the Virgin River surrounded by towering 1,000-foot canyon walls that narrow to just 20-30 feet wide at Wall Street.',
    difficulty: 'Moderate',
    lengthMiles: 9.4,
    elevationGainFt: 330,
    estimatedDurationMinutes: 300,
    routeType: 'Out & Back',
    coordinates: [
      [37.2852, -112.9475],
      [37.2920, -112.9480],
      [37.3010, -112.9460],
      [37.3070, -112.9440]
    ],
    elevationProfile: [
      { distanceMiles: 0.0, elevationFt: 4420 },
      { distanceMiles: 2.3, elevationFt: 4500 },
      { distanceMiles: 4.7, elevationFt: 4610 },
      { distanceMiles: 9.4, elevationFt: 4420 }
    ],
    heroImage: 'https://images.unsplash.com/photo-1563299796-b729d0af54a5?auto=format&fit=crop&w=800&q=80',
    tags: ['Water Hike', 'Slot Canyon', 'Unique Experience'],
    rating: 4.95,
    reviewCount: 3800
  },
  {
    id: 'trail-zion-3',
    parkId: 'ZION',
    name: 'Canyon Overlook Trail',
    description: 'Short rocky trail winding over sandstone pine groves and carved alcoves ending at a breathtaking ledge above Pine Creek Canyon.',
    difficulty: 'Moderate',
    lengthMiles: 1.0,
    elevationGainFt: 163,
    estimatedDurationMinutes: 45,
    routeType: 'Out & Back',
    coordinates: [
      [37.2135, -112.9405],
      [37.2148, -112.9430],
      [37.2139, -112.9460]
    ],
    elevationProfile: [
      { distanceMiles: 0.0, elevationFt: 5120 },
      { distanceMiles: 0.5, elevationFt: 5283 },
      { distanceMiles: 1.0, elevationFt: 5120 }
    ],
    heroImage: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80',
    tags: ['Short Hike', 'Sunset Views', 'Family Friendly'],
    rating: 4.8,
    reviewCount: 2200
  },

  // Grand Canyon
  {
    id: 'trail-grca-1',
    parkId: 'GRCA',
    name: 'Bright Angel Trail to Havasupai Gardens',
    description: 'Classic well-maintained corridor trail descending along switchbacks beneath massive canyon walls to a shady cottonwood oasis.',
    difficulty: 'Strenuous',
    lengthMiles: 9.0,
    elevationGainFt: 3040,
    estimatedDurationMinutes: 330,
    routeType: 'Out & Back',
    coordinates: [
      [36.0573, -112.1438],
      [36.0680, -112.1480],
      [36.0780, -112.1520],
      [36.0760, -112.1540]
    ],
    elevationProfile: [
      { distanceMiles: 0.0, elevationFt: 6860 },
      { distanceMiles: 1.5, elevationFt: 5720 },
      { distanceMiles: 4.5, elevationFt: 3820 },
      { distanceMiles: 7.5, elevationFt: 5720 },
      { distanceMiles: 9.0, elevationFt: 6860 }
    ],
    heroImage: 'https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?auto=format&fit=crop&w=800&q=80',
    tags: ['Corridor Trail', 'Rest Houses', 'Water Stations', 'Intense Climb'],
    rating: 4.85,
    reviewCount: 2900
  },
  {
    id: 'trail-grca-2',
    parkId: 'GRCA',
    name: 'South Kaibab Trail to Ooh Aah Point',
    description: 'Steep ridgeline descend showcasing open 360-degree canyon vistas without sidewalls blocking the view.',
    difficulty: 'Moderate',
    lengthMiles: 1.8,
    elevationGainFt: 790,
    estimatedDurationMinutes: 90,
    routeType: 'Out & Back',
    coordinates: [
      [36.0528, -112.0838],
      [36.0575, -112.0865],
      [36.0620, -112.0890]
    ],
    elevationProfile: [
      { distanceMiles: 0.0, elevationFt: 7260 },
      { distanceMiles: 0.9, elevationFt: 6470 },
      { distanceMiles: 1.8, elevationFt: 7260 }
    ],
    heroImage: 'https://images.unsplash.com/photo-1527605151291-151658a2d3bd?auto=format&fit=crop&w=800&q=80',
    tags: ['Ridgeline', 'Sunrise Point', 'Steep'],
    rating: 4.9,
    reviewCount: 2450
  },

  // Acadia
  {
    id: 'trail-acad-1',
    parkId: 'ACAD',
    name: 'Beehive Loop Trail',
    description: 'Exhilarating iron-rung climb up vertical granite cliffs over looking Sand Beach and Great Head with stunning ocean panoramas.',
    difficulty: 'Strenuous',
    lengthMiles: 1.4,
    elevationGainFt: 450,
    estimatedDurationMinutes: 75,
    routeType: 'Loop',
    coordinates: [
      [44.3325, -68.1835],
      [44.3340, -68.1850],
      [44.3355, -68.1840],
      [44.3325, -68.1835]
    ],
    elevationProfile: [
      { distanceMiles: 0.0, elevationFt: 70 },
      { distanceMiles: 0.7, elevationFt: 520 },
      { distanceMiles: 1.4, elevationFt: 70 }
    ],
    heroImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    tags: ['Iron Rungs', 'Cliffs', 'Ocean Views', 'Thrilling'],
    rating: 4.88,
    reviewCount: 3100
  },
  {
    id: 'trail-acad-2',
    parkId: 'ACAD',
    name: 'Jordan Pond Path',
    description: 'Gently winding loop around crystalline Jordan Pond with serene reflections of the iconic twin granite peaks known as The Bubbles.',
    difficulty: 'Easy',
    lengthMiles: 3.3,
    elevationGainFt: 96,
    estimatedDurationMinutes: 90,
    routeType: 'Loop',
    coordinates: [
      [44.3210, -68.2530],
      [44.3280, -68.2560],
      [44.3340, -68.2540],
      [44.3210, -68.2530]
    ],
    elevationProfile: [
      { distanceMiles: 0.0, elevationFt: 275 },
      { distanceMiles: 1.65, elevationFt: 295 },
      { distanceMiles: 3.3, elevationFt: 275 }
    ],
    heroImage: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80',
    tags: ['Boardwalk', 'Lake Loop', 'Family Friendly', 'The Bubbles'],
    rating: 4.75,
    reviewCount: 2600
  }
];

export const SEED_POIS: POI[] = [
  // Yellowstone POIs
  {
    id: 'poi-yell-1',
    parkId: 'YELL',
    name: 'Old Faithful Visitor Education Center',
    category: 'Visitor Center',
    description: 'State-of-the-art center offering eruption predictions, interactive hydrothermal exhibits, ranger talks, and bookstore.',
    latitude: 44.4598,
    longitude: -110.8285,
    imageUrl: 'https://images.unsplash.com/photo-1563299796-b729d0af54a5?auto=format&fit=crop&w=600&q=80',
    amenities: ['Restrooms', 'Information Desk', 'Gift Shop', 'Water Refill', 'WiFi'],
    operatingHours: '8:00 AM - 7:00 PM'
  },
  {
    id: 'poi-yell-2',
    parkId: 'YELL',
    name: 'Grand Prismatic Spring',
    category: 'Geyser',
    description: 'Largest hot spring in the US, world-renowned for vivid rainbow ring patterns created by thermophilic bacterial mats.',
    latitude: 44.5250,
    longitude: -110.8382,
    imageUrl: 'https://images.unsplash.com/photo-1541079998400-94e224704074?auto=format&fit=crop&w=600&q=80',
    amenities: ['Boardwalk', 'Parking Lot', 'Vault Toilets'],
    operatingHours: '24 Hours'
  },
  {
    id: 'poi-yell-3',
    parkId: 'YELL',
    name: 'Mammoth Hot Springs Terraces',
    category: 'Scenic Overlook',
    description: 'Ever-changing travertine terraces created over thousands of years as geothermal waters dissolve underground limestone.',
    latitude: 44.9760,
    longitude: -110.7015,
    imageUrl: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=600&q=80',
    amenities: ['Parking', 'Accessible Walkways', 'Restrooms'],
    operatingHours: '24 Hours'
  },
  {
    id: 'poi-yell-4',
    parkId: 'YELL',
    name: 'Lower Falls Overlook (Artist Point)',
    category: 'Scenic Overlook',
    description: 'The iconic view of Yellowstone River cascading 308 feet down into yellow and ochre canyon walls.',
    latitude: 44.7198,
    longitude: -110.4800,
    imageUrl: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=600&q=80',
    amenities: ['Viewpoint Ledge', 'Paved Access', 'Restrooms'],
    operatingHours: '24 Hours'
  },
  {
    id: 'poi-yell-5',
    parkId: 'YELL',
    name: 'Madison Campground',
    category: 'Campground',
    description: 'Centrally located forested campground along the Madison River, popular for fly fishing and elk sightings.',
    latitude: 44.6465,
    longitude: -110.8605,
    imageUrl: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=600&q=80',
    amenities: ['Flush Toilets', 'Dump Station', 'Fire Rings', 'Amphitheater'],
    operatingHours: 'Seasonally May - Oct'
  },

  // Yosemite POIs
  {
    id: 'poi-yose-1',
    parkId: 'YOSE',
    name: 'Yosemite Valley Visitor Center',
    category: 'Visitor Center',
    description: 'Primary hub for trip planning, wilderness permits, film screenings, and natural history museum exhibits.',
    latitude: 37.7485,
    longitude: -119.5872,
    imageUrl: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?auto=format&fit=crop&w=600&q=80',
    amenities: ['Permit Desk', 'Restrooms', 'Bookstore', 'Shuttle Stop', 'WiFi'],
    operatingHours: '9:00 AM - 5:00 PM'
  },
  {
    id: 'poi-yose-2',
    parkId: 'YOSE',
    name: 'Tunnel View',
    category: 'Scenic Overlook',
    description: 'Breathtaking classic panorama of El Capitan, Half Dome, and Bridalveil Fall framing Yosemite Valley.',
    latitude: 37.7156,
    longitude: -119.6775,
    imageUrl: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?auto=format&fit=crop&w=600&q=80',
    amenities: ['Parking Area', 'Photo Ledge'],
    operatingHours: '24 Hours'
  },
  {
    id: 'poi-yose-3',
    parkId: 'YOSE',
    name: 'Glacier Point',
    category: 'Scenic Overlook',
    description: 'Perched 3,200 feet directly above Curry Village, offering sweeping views of Half Dome, Vernal, and Nevada Falls.',
    latitude: 37.7304,
    longitude: -119.5736,
    imageUrl: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=600&q=80',
    amenities: ['Restrooms', 'Gift Shop', 'Snack Bar', 'Telescopes'],
    operatingHours: 'Seasonal Open'
  },
  {
    id: 'poi-yose-4',
    parkId: 'YOSE',
    name: 'Mariposa Grove of Giant Sequoias',
    category: 'Historic Site',
    description: 'Home to over 500 mature giant sequoias including the 3,000-year-old Grizzly Giant and California Tunnel Tree.',
    latitude: 37.5140,
    longitude: -119.6010,
    imageUrl: 'https://images.unsplash.com/photo-1548625361-18544d9f6764?auto=format&fit=crop&w=600&q=80',
    amenities: ['Shuttle Stop', 'Paved Trails', 'Restrooms', 'Information Plaza'],
    operatingHours: '24 Hours (Shuttle Seasonal)'
  },

  // Zion POIs
  {
    id: 'poi-zion-1',
    parkId: 'ZION',
    name: 'Zion Canyon Visitor Center',
    category: 'Visitor Center',
    description: 'Main park entrance center featuring outdoor exhibit plaza, shuttle terminal, and ranger assistance.',
    latitude: 37.2001,
    longitude: -112.9868,
    imageUrl: 'https://images.unsplash.com/photo-1508873696983-2df515122519?auto=format&fit=crop&w=600&q=80',
    amenities: ['Shuttle Departure', 'Water Station', 'Restrooms', 'Store'],
    operatingHours: '8:00 AM - 6:00 PM'
  },
  {
    id: 'poi-zion-2',
    parkId: 'ZION',
    name: 'Temple of Sinawava',
    category: 'Trailhead',
    description: 'Final shuttle stop in Zion Canyon, serving as the gateway to the Riverside Walk and The Narrows.',
    latitude: 37.2850,
    longitude: -112.9472,
    imageUrl: 'https://images.unsplash.com/photo-1563299796-b729d0af54a5?auto=format&fit=crop&w=600&q=80',
    amenities: ['Restrooms', 'Water Station', 'Shuttle Stop'],
    operatingHours: '24 Hours'
  },
  {
    id: 'poi-zion-3',
    parkId: 'ZION',
    name: 'Weeping Wall',
    category: 'Waterfall',
    description: 'Spring-fed water weeping continuously out of porous Navajo sandstone cliffs, creating lush hanging gardens.',
    latitude: 37.2710,
    longitude: -112.9378,
    imageUrl: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=600&q=80',
    amenities: ['Shuttle Stop', 'Exhibit Signage'],
    operatingHours: '24 Hours'
  },

  // Grand Canyon POIs
  {
    id: 'poi-grca-1',
    parkId: 'GRCA',
    name: 'Mather Point Visitor Center',
    category: 'Visitor Center',
    description: 'The starting point for most South Rim visitors, featuring a 20-minute park film, bicycle rental, and shuttle access.',
    latitude: 36.0595,
    longitude: -112.1090,
    imageUrl: 'https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?auto=format&fit=crop&w=600&q=80',
    amenities: ['Shuttle Terminal', 'Bike Rentals', 'Theater', 'Restrooms', 'Café'],
    operatingHours: '8:00 AM - 5:00 PM'
  },
  {
    id: 'poi-grca-2',
    parkId: 'GRCA',
    name: 'Desert View Watchtower',
    category: 'Historic Site',
    description: '70-foot stone tower designed by Mary Colter in 1932 inspired by ancient Ancestral Puebloan architecture with mural walls.',
    latitude: 36.0428,
    longitude: -111.8262,
    imageUrl: 'https://images.unsplash.com/photo-1527605151291-151658a2d3bd?auto=format&fit=crop&w=600&q=80',
    amenities: ['Observation Deck', 'Trading Post', 'Gas Station', 'Restrooms'],
    operatingHours: '9:00 AM - 5:00 PM'
  },

  // Acadia POIs
  {
    id: 'poi-acad-1',
    parkId: 'ACAD',
    name: 'Cadillac Mountain Summit',
    category: 'Scenic Overlook',
    description: 'The highest point along the North Atlantic seaboard, famous for catching the very first morning sunrise in the US.',
    latitude: 44.3526,
    longitude: -68.2246,
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
    amenities: ['Parking (Reservation Req)', 'Gift Shop', 'Restrooms', 'Paved Loop'],
    operatingHours: '24 Hours'
  },
  {
    id: 'poi-acad-2',
    parkId: 'ACAD',
    name: 'Jordan Pond House',
    category: 'Historic Site',
    description: 'Historic restaurant operating since 1893 famous for serving warm popovers with strawberry jam and tea on the lawn.',
    latitude: 44.3212,
    longitude: -68.2538,
    imageUrl: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=600&q=80',
    amenities: ['Dining Room', 'Lawn Seating', 'Gift Shop', 'Restrooms', 'Shuttle Stop'],
    operatingHours: '11:00 AM - 6:00 PM'
  }
];

export const SEED_AUDIO_WAYPOINTS: AudioWaypoint[] = [
  // Yellowstone Audio
  {
    id: 'audio-yell-1',
    parkId: 'YELL',
    trailId: 'trail-yell-1',
    title: 'Old Faithful Eruption Mechanics',
    narrator: 'Dr. Sarah Jenkins, Geologist',
    durationSeconds: 145,
    latitude: 44.4605,
    longitude: -110.8281,
    triggerRadiusMeters: 40,
    narrationTranscript: 'Welcome to Old Faithful! What makes this geyser so remarkably predictable isn’t magic—it’s a unique subterranean plumbing system. Underground water is heated by magma just 3 to 8 miles beneath your feet. As the trapped water exceeds boiling point under immense pressure, steam bubbles rise, pushing water out and triggering the explosive 140-foot eruption!',
    imageUrl: 'https://images.unsplash.com/photo-1563299796-b729d0af54a5?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'audio-yell-2',
    parkId: 'YELL',
    title: 'Colors of Grand Prismatic',
    narrator: 'Mark Vance, Park Ranger',
    durationSeconds: 110,
    latitude: 44.5250,
    longitude: -110.8382,
    triggerRadiusMeters: 50,
    narrationTranscript: 'Notice the astonishing colors encircling Grand Prismatic Spring. Deep blue in the center indicates extreme heat over 189°F where life cannot survive. The vivid yellow, orange, and red bands around the perimeter are created by billions of thermophilic bacteria that thrive in progressively cooler water zones.',
    imageUrl: 'https://images.unsplash.com/photo-1541079998400-94e224704074?auto=format&fit=crop&w=400&q=80'
  },

  // Yosemite Audio
  {
    id: 'audio-yose-1',
    parkId: 'YOSE',
    trailId: 'trail-yose-1',
    title: 'Mist Trail & Vernal Fall Rainbows',
    narrator: 'Elena Rostova, Naturalist',
    durationSeconds: 130,
    latitude: 37.7320,
    longitude: -119.5580,
    triggerRadiusMeters: 35,
    narrationTranscript: 'As you climb the 600 stone steps of the Mist Trail, listen closely to the roar of Vernal Fall dropping 317 feet. In the afternoon sunlight, water droplets suspended in mid-air create brilliant circular rainbows known as solar halos across the canyon floor.',
    imageUrl: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'audio-yose-2',
    parkId: 'YOSE',
    title: 'El Capitan: The Dawn Wall Story',
    narrator: 'Alex Honnold, Climber',
    durationSeconds: 180,
    latitude: 37.7156,
    longitude: -119.6775,
    triggerRadiusMeters: 75,
    narrationTranscript: 'Looking across at El Capitan, you are looking at 3,000 vertical feet of sheer granite carved by ancient glaciers over thousands of years. It remains the ultimate test piece for free climbers worldwide.',
    imageUrl: 'https://images.unsplash.com/photo-1426604966848-d7adac402bff?auto=format&fit=crop&w=400&q=80'
  },

  // Zion Audio
  {
    id: 'audio-zion-1',
    parkId: 'ZION',
    trailId: 'trail-zion-1',
    title: 'Engineering Walter’s Wiggles',
    narrator: 'Ranger Dave Miller',
    durationSeconds: 125,
    latitude: 37.2650,
    longitude: -112.9480,
    triggerRadiusMeters: 30,
    narrationTranscript: 'You’ve just arrived at Walter’s Wiggles—21 tight, paved switchbacks engineered by park superintendent Walter Ruesch in 1926. This masonry marvel allows hikers to gain 250 vertical feet in a tiny canyon recess!',
    imageUrl: 'https://images.unsplash.com/photo-1508873696983-2df515122519?auto=format&fit=crop&w=400&q=80'
  },

  // Grand Canyon Audio
  {
    id: 'audio-grca-1',
    parkId: 'GRCA',
    title: 'Two Billion Years in Stone',
    narrator: 'Geologist Clara Hughes',
    durationSeconds: 160,
    latitude: 36.0595,
    longitude: -112.1090,
    triggerRadiusMeters: 60,
    narrationTranscript: 'Stand at the rim and cast your gaze downward. The layers of rock exposed here represent nearly half of Earth’s geological history—from the upper Kaibab Limestone formed 270 million years ago to the dark Vishnu Schist at the river bed, over 1.7 billion years old!',
    imageUrl: 'https://images.unsplash.com/photo-1474044159687-1ee9f3a51722?auto=format&fit=crop&w=400&q=80'
  },

  // Acadia Audio
  {
    id: 'audio-acad-1',
    parkId: 'ACAD',
    title: 'First Sunrise in America',
    narrator: 'Captain Thomas Reed',
    durationSeconds: 140,
    latitude: 44.3526,
    longitude: -68.2246,
    triggerRadiusMeters: 50,
    narrationTranscript: 'From October through March, Cadillac Mountain is the very first spot in the entire United States to greet the morning sun as light beams across the Atlantic horizon.',
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80'
  }
];

export const SEED_ALERTS: NPSAlert[] = [
  {
    id: 'alert-yell-1',
    parkId: 'YELL',
    title: 'Bear Activity Warning - Mount Washburn',
    description: 'Grizzly bears with cubs actively foraging on whitebark pine seeds near Dunraven Pass. Carry bear spray and hike in groups of 3+.',
    category: 'Warning',
    severity: 'Medium',
    lastUpdated: '2026-08-25T14:30:00Z',
    url: 'https://nps.gov/yell/alerts'
  },
  {
    id: 'alert-yell-2',
    parkId: 'YELL',
    title: 'Upper Geyser Basin Trail Repairs',
    description: 'Boardwalk repair between Castle Geyser and Crested Pool. Follow detours as marked.',
    category: 'Information',
    severity: 'Low',
    lastUpdated: '2026-08-26T09:00:00Z'
  },
  {
    id: 'alert-yose-1',
    parkId: 'YOSE',
    title: 'Glacier Point Road Single Lane Delay',
    description: 'Road work near Sentinel Dome trailhead causing 15-minute traffic delays between 8 AM and 4 PM weekdays.',
    category: 'Warning',
    severity: 'Medium',
    lastUpdated: '2026-08-24T11:20:00Z'
  },
  {
    id: 'alert-zion-1',
    parkId: 'ZION',
    title: 'Flash Flood Watch in Slot Canyons',
    description: 'Monsoon weather forecast predicts sudden heavy rainfall. The Narrows and Subway are closed until threat subsides.',
    category: 'Danger',
    severity: 'High',
    lastUpdated: '2026-08-27T08:00:00Z'
  },
  {
    id: 'alert-grca-1',
    parkId: 'GRCA',
    title: 'Extreme Heat Warning Below Rim',
    description: 'Temperatures inside the canyon exceed 105°F (40°C). Hiking into the canyon between 10 AM and 4 PM is strongly discouraged.',
    category: 'Danger',
    severity: 'High',
    lastUpdated: '2026-08-27T06:00:00Z'
  },
  {
    id: 'alert-acad-1',
    parkId: 'ACAD',
    title: 'Cadillac Summit Road Vehicle Reservation Required',
    description: 'Timed vehicle entry tickets are required for driving up Cadillac Summit Road between 4:00 AM and 9:00 PM.',
    category: 'Information',
    severity: 'Medium',
    lastUpdated: '2026-08-20T10:00:00Z'
  }
];

export const SEED_ITINERARIES: Itinerary[] = [
  {
    id: 'itin-yell-1',
    parkId: 'YELL',
    title: 'Yellowstone Wonders Express (2 Days)',
    description: 'Experience Old Faithful, Grand Prismatic Spring, Grand Canyon of the Yellowstone, and Mammoth Hot Springs.',
    durationDays: 2,
    items: [
      {
        id: 'item-1',
        dayNumber: 1,
        timeOfDay: 'Morning',
        title: 'Old Faithful Eruption & Basin Hike',
        description: 'Watch Old Faithful erupt, then walk the Upper Geyser Basin boardwalk to Morning Glory Pool.',
        poiId: 'poi-yell-1',
        trailId: 'trail-yell-1',
        estimatedDurationMinutes: 120
      },
      {
        id: 'item-2',
        dayNumber: 1,
        timeOfDay: 'Afternoon',
        title: 'Grand Prismatic Spring Overlook',
        description: 'Marvel at the rainbow-colored bacterial mats from the boardwalk trail.',
        poiId: 'poi-yell-2',
        estimatedDurationMinutes: 90
      },
      {
        id: 'item-3',
        dayNumber: 2,
        timeOfDay: 'Morning',
        title: 'Grand Canyon of Yellowstone & Lower Falls',
        description: 'Hike the Rim trail and view the 308-foot cascade from Artist Point.',
        poiId: 'poi-yell-4',
        trailId: 'trail-yell-3',
        estimatedDurationMinutes: 150
      },
      {
        id: 'item-4',
        dayNumber: 2,
        timeOfDay: 'Afternoon',
        title: 'Mammoth Hot Springs Terraces',
        description: 'Explore travertine step terraces and historical Fort Yellowstone.',
        poiId: 'poi-yell-3',
        estimatedDurationMinutes: 120
      }
    ]
  },
  {
    id: 'itin-yose-1',
    parkId: 'YOSE',
    title: 'Yosemite Highlights Tour (2 Days)',
    description: 'Covering Tunnel View, Mist Trail, Yosemite Falls, and Glacier Point.',
    durationDays: 2,
    items: [
      {
        id: 'item-y1',
        dayNumber: 1,
        timeOfDay: 'Morning',
        title: 'Tunnel View & Mist Trail Hike',
        description: 'Start with classic morning photos at Tunnel View, then take on the Mist Trail to Vernal Fall.',
        poiId: 'poi-yose-2',
        trailId: 'trail-yose-1',
        estimatedDurationMinutes: 240
      },
      {
        id: 'item-y2',
        dayNumber: 1,
        timeOfDay: 'Afternoon',
        title: 'Lower Yosemite Fall Walk',
        description: 'Stroll the paved loop to the base of Lower Yosemite Fall.',
        trailId: 'trail-yose-3',
        estimatedDurationMinutes: 60
      },
      {
        id: 'item-y3',
        dayNumber: 2,
        timeOfDay: 'Morning',
        title: 'Glacier Point Sunset & High Sierra Views',
        description: 'Drive up to Glacier Point for panoramic valley vistas.',
        poiId: 'poi-yose-3',
        estimatedDurationMinutes: 180
      }
    ]
  },
  {
    id: 'itin-zion-1',
    parkId: 'ZION',
    title: 'Zion Canyon Adventure (2 Days)',
    description: 'Hike Angels Landing and experience wading through The Narrows.',
    durationDays: 2,
    items: [
      {
        id: 'item-z1',
        dayNumber: 1,
        timeOfDay: 'Morning',
        title: 'Angels Landing Summit Hike',
        description: 'Climb Walter’s Wiggles and navigate the chained ridge to Scout Lookout.',
        trailId: 'trail-zion-1',
        estimatedDurationMinutes: 240
      },
      {
        id: 'item-z2',
        dayNumber: 2,
        timeOfDay: 'Morning',
        title: 'The Narrows River Walk',
        description: 'Rent neoprene gear and wade up the Virgin River to Wall Street.',
        poiId: 'poi-zion-2',
        trailId: 'trail-zion-2',
        estimatedDurationMinutes: 300
      }
    ]
  }
];

export const generateSearchIndex = (): SearchItem[] => {
  const items: SearchItem[] = [];

  // Parks
  SEED_PARKS.forEach(park => {
    items.push({
      id: `search-park-${park.id}`,
      type: 'park',
      parkId: park.id,
      title: park.fullName || park.name,
      subtitle: `National Park in ${park.states || park.state || ''}`,
      keywords: `${park.name} ${park.fullName || ''} ${park.states || park.state || ''} geysers waterfalls granite canyon`,
      entityId: park.id
    });
  });

  // Trails
  SEED_TRAILS.forEach(trail => {
    const park = SEED_PARKS.find(p => p.id === trail.parkId);
    items.push({
      id: `search-trail-${trail.id}`,
      type: 'trail',
      parkId: trail.parkId,
      title: trail.name,
      subtitle: `${trail.difficulty} • ${trail.lengthMiles || trail.distanceMiles || 0} mi • ${park?.name || ''}`,
      keywords: `${trail.name} ${(trail.tags || []).join(' ')} ${trail.difficulty} ${park?.name || ''}`,
      entityId: trail.id
    });
  });


  // POIs
  SEED_POIS.forEach(poi => {
    const park = SEED_PARKS.find(p => p.id === poi.parkId);
    items.push({
      id: `search-poi-${poi.id}`,
      type: 'poi',
      parkId: poi.parkId,
      title: poi.name,
      subtitle: `${poi.category} • ${park?.name ?? ''}`,
      keywords: `${poi.name} ${poi.category} ${poi.description} ${park?.name ?? ''}`,
      entityId: poi.id
    });
  });

  // Audio Waypoints
  SEED_AUDIO_WAYPOINTS.forEach(audio => {
    const park = SEED_PARKS.find(p => p.id === audio.parkId);
    items.push({
      id: `search-audio-${audio.id}`,
      type: 'audio',
      parkId: audio.parkId,
      title: audio.title,
      subtitle: `Audio Tour by ${audio.narrator} • ${park?.name || ''}`,
      keywords: `${audio.title} ${audio.narrator} audio tour narration ${park?.name || ''}`,
      entityId: audio.id
    });
  });

  return items;
};
