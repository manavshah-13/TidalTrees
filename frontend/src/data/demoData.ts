import type { Guardian, LeaderboardUser, Report } from '../types';

/**
 * Sample fallback records used ONLY when the backend API is unreachable.
 * Always surfaced with a clear "Demo preview data" badge in the UI.
 */
export const DEMO_REPORTS: Report[] = [
  {
    id: 101,
    title: 'Suspected illegal clearing near estuary channel',
    description: 'Several mature Rhizophora trunks observed felled along the eastern tidal bend during low tide.',
    location: 'Sundarbans Sector B4, West Bengal',
    latitude: 21.9497,
    longitude: 89.1833,
    severity: 'critical',
    status: 'validated',
    ai_confidence: 0.91,
    author_id: 1,
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
  },
  {
    id: 102,
    title: 'Elevated salinity crust along juvenile saplings',
    description: 'White salt deposits visible on mudflat roots after consecutive spring tides and reduced freshwater inflow.',
    location: 'Gulf of Kutch Creek, Gujarat',
    latitude: 22.8394,
    longitude: 69.517,
    severity: 'high',
    status: 'pending',
    ai_confidence: 0.84,
    author_id: 2,
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 14).toISOString(),
  },
  {
    id: 103,
    title: 'Surface oil sheen drifting toward nursery bed',
    description: 'Thin iridescent sheen noted around prop roots near the mooring point. Needs containment check.',
    location: 'Everglades Ten Thousand Islands',
    latitude: 25.851,
    longitude: -81.384,
    severity: 'high',
    status: 'validated',
    ai_confidence: 0.88,
    author_id: 3,
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 28).toISOString(),
  },
  {
    id: 104,
    title: 'Sediment accumulation blocking tidal flushing',
    description: 'Runoff silt partially filling secondary tidal channel; young seedlings remain healthy on higher banks.',
    location: 'Mekong Estuary Transect 7',
    latitude: 10.214,
    longitude: 106.712,
    severity: 'medium',
    status: 'pending',
    ai_confidence: 0.76,
    author_id: 4,
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 46).toISOString(),
  },
  {
    id: 105,
    title: 'Healthy canopy regrowth after replanting',
    description: 'Dense pneumatophore cover and new propagules establishing cleanly along the restored bund.',
    location: 'Bhitarkanika Delta Watchpoint',
    latitude: 20.718,
    longitude: 86.872,
    severity: 'low',
    status: 'validated',
    ai_confidence: 0.94,
    author_id: 5,
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(),
  },
  {
    id: 106,
    title: 'Plastic debris trapped in seaward root zone',
    description: 'Moderate accumulation of discarded fishing nets and bottles along a 40m shoreline stretch.',
    location: 'Mombasa Tudor Creek',
    latitude: -4.022,
    longitude: 39.654,
    severity: 'medium',
    status: 'pending',
    ai_confidence: 0.81,
    author_id: 6,
    created_at: new Date(Date.now() - 1000 * 60 * 60 * 96).toISOString(),
  },
];

export const DEMO_LEADERBOARD: LeaderboardUser[] = [
  { id: 1, username: 'coastal_ranger_mira', points: 1420, reports_count: 28 },
  { id: 2, username: 'delta_watch_arjun', points: 1185, reports_count: 23 },
  { id: 3, username: 'estuary_scout_lina', points: 960, reports_count: 19 },
  { id: 4, username: 'tide_mapper_kenji', points: 810, reports_count: 16 },
  { id: 5, username: 'mangrove_keeper_sara', points: 725, reports_count: 14 },
  { id: 6, username: 'reef_and_root_dev', points: 640, reports_count: 12 },
];

export const DEMO_GUARDIANS: Guardian[] = [
  {
    id: 1,
    name: 'Sundarbans Coastal Watch Unit',
    contact: 'sundarbans-watch@example.org',
    location: 'West Bengal Delta, India',
  },
  {
    id: 2,
    name: 'Kutch Creek Patrol Network',
    contact: 'kutch-patrol@example.org',
    location: 'Gujarat Coast, India',
  },
  {
    id: 3,
    name: 'Bhitarkanika Restoration Team',
    contact: 'bhitarkanika@example.org',
    location: 'Odisha Estuary, India',
  },
];
