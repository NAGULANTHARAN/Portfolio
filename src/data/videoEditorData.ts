import { EDITOR_PROJECTS, EDITOR_SERVICES, PERSONAL_CONFIG, ProjectItem } from './portfolioData';

export type PortfolioModeValue = 'developer' | 'video-editor';

export interface EditingToolItem {
  id: string;
  name: string;
  category: string;
  note: string;
}

export interface ReelItem {
  id: string;
  title: string;
  category: string;
  videoUrl: string;
  thumbnailUrl?: string;
  instagramUrl?: string;
}

export interface ReelCollectionSet {
  id: string;
  setNumber: string;
  title: string;
  category: string;
  items: ReelItem[];
}

export const VIDEO_EDITOR_PROFILE = {
  fullName: 'NGULANTHARAN.G',
  handle: 'NAGULANTHARAN',
  role: 'Video Editor',
  tagline: 'Commercial Edits, Cinematic Storytelling, 9:16 Reels, Color Grading & Motion Graphics',
  location: PERSONAL_CONFIG.location,
  email: PERSONAL_CONFIG.email,
  mailto: PERSONAL_CONFIG.mailto,
  instagramUrl: 'https://www.instagram.com/nag_ulvr4/',
  instagramHandle: '@nag_ulvr4',
  portraitUrl: PERSONAL_CONFIG.aboutPortraitUrl,
  portraitFallbackUrl: PERSONAL_CONFIG.portraitUrl,
  logoUrl: '/logo-es.png',
  social: PERSONAL_CONFIG.social,
} as const;

export const VIDEO_EDITOR_ABOUT = {
  eyebrow: 'ABOUT · VIDEO EDITOR',
  headline: 'Crafting visual rhythm, story, and retention.',
  lead:
    "I'm NGULANTHARAN.G, a Video Editor focused on transforming raw footage into rhythmic commercial edits, narrative brand films, high-retention 9:16 social reels, and cinema-grade color work.",
  approach:
    'My post-production approach combines tempo-matched cutting, clean sound design, DaVinci Resolve color grading pipelines, and kinetic motion graphics designed to hold viewer attention from the opening frame.',
  focusAreas: [
    'Commercial & Brand Storytelling',
    'High-Retention 9:16 Reels',
    'DaVinci Resolve Color Grading',
    'Motion Design & Visuals',
  ],
  services: EDITOR_SERVICES,
} as const;

/**
 * Editing tools retrieved strictly from the existing Video Editor repository showcase
 * (EDITOR_PROJECTS deliverables and Subpages showcase descriptions).
 */
export const VIDEO_EDITING_TOOLS: EditingToolItem[] = [
  {
    id: 'premiere-pro',
    name: 'Adobe Premiere Pro',
    category: 'Non-Linear Editing',
    note: 'Rhythmic commercial assembly, tempo matching, and narrative cutdowns.',
  },
  {
    id: 'davinci-resolve',
    name: 'DaVinci Resolve Studio',
    category: 'Color Grading & Finishing',
    note: 'ACES color management, film print emulation LUTs, and skin-tone grading.',
  },
  {
    id: 'after-effects',
    name: 'Adobe After Effects',
    category: 'Motion Graphics & Reels',
    note: 'Kinetic captions, speed-ramp masking, HUD UI animation, and social hooks.',
  },
  {
    id: 'cinema4d-blender',
    name: 'Cinema 4D / Blender',
    category: '3D Visuals & Stingers',
    note: '3D product scenes, lighting, camera moves, and logo reveals.',
  },
  {
    id: 'octane-render',
    name: 'Octane Render',
    category: '3D Look & Lighting',
    note: 'High-contrast 3D visual renders for motion design packages.',
  },
];

/**
 * Configurable 3-set Reel Collection schema.
 * Note: Actual reel video files, thumbnails, and Instagram reel links were not present
 * in the repository or public GitHub history, so sets remain cleanly awaiting verified assets.
 */
export const REEL_COLLECTIONS: ReelCollectionSet[] = [
  {
    id: 'reel-set-01',
    setNumber: '01',
    title: 'Set 01',
    category: 'Awaiting Verified Reel Assets',
    items: [],
  },
  {
    id: 'reel-set-02',
    setNumber: '02',
    title: 'Set 02',
    category: 'Awaiting Verified Reel Assets',
    items: [],
  },
  {
    id: 'reel-set-03',
    setNumber: '03',
    title: 'Set 03',
    category: 'Awaiting Verified Reel Assets',
    items: [],
  },
];

export const VIDEO_EDITOR_SHOWCASE: ProjectItem[] = EDITOR_PROJECTS;
