export const BROWSE_CATEGORIES = [
  {
    id: 'Trending',
    name: 'Trending',
    slug: 'trending',
    description: 'The biggest global hits and most-watched blockbusters right now.',
  },
  {
    id: 'Popular Movies',
    name: 'Popular Movies',
    slug: 'popular',
    description: 'Crowd-favorite films and modern box-office icons.',
  },
  {
    id: 'Action',
    name: 'Action',
    slug: 'action',
    description: 'High-octane blockbusters, chases, and adrenaline-fueled thrills.',
  },
  {
    id: 'Comedy',
    name: 'Comedy',
    slug: 'comedy',
    description: 'Laugh-out-loud hits, clever whodunits, and feel-good favorites.',
  },
  {
    id: 'Romance',
    name: 'Romance',
    slug: 'romance',
    description: 'Timeless love stories and acclaimed romantic dramas.',
  },
  {
    id: 'Horror',
    name: 'Horror',
    slug: 'horror',
    description: 'Spine-chilling thrillers, haunted classics, and supernatural suspense.',
  },
  {
    id: 'Sci-Fi',
    name: 'Sci-Fi',
    slug: 'sci-fi',
    description: 'Futuristic worlds, space epics, and visionary science fiction.',
  },
];

// Publicly accessible, authorized Creative Commons / open-source sample streams for player demonstration
export const SAMPLE_STREAMS = [
  {
    id: 'tears-of-steel',
    label: 'StreamPrime Demo Feature (4K/HD Master)',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    sourceCredit: 'Blender Foundation — Tears of Steel (Open Movie Demo Stream)',
  },
  {
    id: 'sintel',
    label: 'Alternate Sample Stream — Sintel',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    sourceCredit: 'Blender Foundation — Sintel (Open Movie Demo Stream)',
  },
  {
    id: 'big-buck-bunny',
    label: 'Family Sample Stream — Big Buck Bunny',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    sourceCredit: 'Blender Foundation — Big Buck Bunny (Open Movie Demo Stream)',
  },
];

export const LIVE_CHANNELS = [
  {
    id: 'ch-cinema-now',
    name: 'StreamPrime Cinema Live',
    category: 'Movies 24/7',
    program: 'Sci-Fi & Action Showcase',
    description: 'Continuous curated theatrical previews and open cinema showcases.',
    streamUrl: SAMPLE_STREAMS[0].url,
    badge: 'LIVE',
  },
  {
    id: 'ch-originals-pulse',
    name: 'Originals Spotlight',
    category: 'Originals',
    program: 'Director Cuts & Behind the Scenes',
    description: 'Featured original storytelling, cast interviews, and special features.',
    streamUrl: SAMPLE_STREAMS[1].url,
    badge: 'LIVE',
  },
  {
    id: 'ch-family-hub',
    name: 'Family & Animation HD',
    category: 'Kids & Family',
    program: 'Animated Short Film Festival',
    description: 'All-ages animated classics and award-winning open studio shorts.',
    streamUrl: SAMPLE_STREAMS[2].url,
    badge: 'LIVE',
  },
];
