import { experienceDocuments, portraitAssets, resumeConfig } from '../config/assetsConfig';

export type Lang = 'en' | 'es';
export type PageRoute = 'home' | 'work' | 'studio' | 'services' | 'journey' | 'contact';
export type DevSectionId = 'home' | 'about' | 'journey' | 'work' | 'tech-stack' | 'contact';

export const PERSONAL_CONFIG = {
  fullName: 'NGULANTHARAN.G',
  originalName: 'NGULANTHARAN.G',
  title: 'Full Stack Developer & App Developer',
  availability: 'Available for Hire',
  portraitUrl: portraitAssets.hero,
  aboutPortraitUrl: portraitAssets.about,
  email: 'nagulantharan26@gmail.com',
  mailto: 'mailto:nagulantharan26@gmail.com',
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || '',
  githubUsername: 'NAGULANTHARAN',
  githubUrl: 'https://github.com/NAGULANTHARAN',
  resumeUrl: resumeConfig.enabled ? resumeConfig.fileUrl : '',
  location: 'Rasipuram, Namakkal, Tamil Nadu, India',
  social: [
    { name: 'GitHub', url: 'https://github.com/NAGULANTHARAN' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/nagulantharan-g-b6a179302/' },
    { name: 'Instagram', url: 'https://www.instagram.com/nag_ulvr4/' },
  ],
  academic: {
    cgpa: '',
    degree: 'B.Tech in Information Technology',
    department: 'Information Technology',
    college: 'Karpagam College of Engineering, Coimbatore',
    graduationYear: '2026',
  },
};

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  categoryEs: string;
  status?: 'Live';
  summary: string;
  summaryEs: string;
  year: string;
  startDate: string;
  endDate: string;
  durationNote: string;
  deliverables: string[];
  features: string[];
  githubUrl?: string;
  projectUrl?: string;
  imageUrl?: string;
  accent: string;
  cardBg: string;
  bgGradient: string;
  outcome: string;
  challenge: string;
}

export interface JournalArticle {
  id: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  website?: string;
  body: string[];
}

export const DEVELOPER_PROJECTS: ProjectItem[] = [
  {
    id: 'real-estate-website',
    slug: 'real-estate-website',
    title: 'Real Estate Website',
    category: 'Full-Stack Web Development',
    categoryEs: 'Full-Stack Web Development',
    status: 'Live',
    summary:
      'A full-stack real estate platform designed to help users explore property listings through a modern and user-friendly interface.',
    summaryEs:
      'A full-stack real estate platform designed to help users explore property listings through a modern and user-friendly interface.',
    year: '2025',
    startDate: 'Sep 29, 2025',
    endDate: 'Sep 29, 2025',
    durationNote: 'Full-stack MERN web application',
    deliverables: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    features: [
      'Property listings, search filtering & image uploads via ImageKit',
      'Express.js & MongoDB REST API for property and user management',
      'Appointment scheduling, contact forms & email notifications',
      'JWT user authentication & admin property management dashboard',
    ],
    githubUrl: 'https://github.com/NAGULANTHARAN/Real-Estate-Project',
    projectUrl: '',
    imageUrl: '/real-estate-preview.jpg',
    accent: '#F1501B',
    cardBg: '#ffffff',
    bgGradient: 'linear-gradient(135deg, #192C50 0%, #263d68 100%)',
    challenge:
      'Combine a responsive property discovery experience with full-stack listing management and appointment workflows.',
    outcome:
      'Implemented a complete MERN stack platform with clean property browsing and administrative management.',
  },
  {
    id: 'library-management-system',
    slug: 'library-management-system',
    title: 'Library Management System',
    category: 'Full-Stack Web Application',
    categoryEs: 'Full-Stack Web Application',
    status: 'Live',
    summary:
      'A complete digital library management application designed to simplify book discovery, library operations, and borrowing management.',
    summaryEs:
      'A complete digital library management application designed to simplify book discovery, library operations, and borrowing management.',
    year: '2024',
    startDate: 'Oct 2, 2024',
    endDate: 'Nov 5, 2024',
    durationNote: 'Full-stack digital library application',
    deliverables: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    features: [
      'Book catalog discovery, search & availability tracking',
      'Member records & user account management',
      'Borrowing, issuing & returning workflow management',
      'Structured library operations & catalog administration',
    ],
    githubUrl: 'https://github.com/NAGULANTHARAN/Library-Management-System',
    projectUrl: '',
    accent: '#F1501B',
    cardBg: '#ffffff',
    bgGradient: 'linear-gradient(135deg, #192C50 0%, #263d68 100%)',
    challenge:
      'Streamline book discovery, user records, and borrowing/returning operations in one unified web interface.',
    outcome:
      'Delivered an organized digital library management application covering catalog and circulation workflows.',
  },
];

export const EDITOR_PROJECTS: ProjectItem[] = [
  {
    id: 'commercial-reel',
    slug: 'commercial-reel',
    title: 'Commercial Showreel',
    category: 'COMMERCIAL · CINEMATIC EDIT',
    categoryEs: 'COMMERCIAL · CINEMATIC EDIT',
    summary:
      'High-energy commercial montage combining rhythmic pacing, dynamic sound design, precision match-cuts, and premium color grading for tech and lifestyle brands.',
    summaryEs:
      'High-energy commercial montage combining rhythmic pacing, dynamic sound design, precision match-cuts, and premium color grading for tech and lifestyle brands.',
    year: '2026',
    startDate: 'Jan 2026',
    endDate: 'Present',
    durationNote: 'Premier Commercial Showcase',
    deliverables: [
      'Premiere Pro',
      'DaVinci Resolve',
      'Sound Design',
      'Match Cutting',
      'Color Grading',
      '4K Master',
    ],
    features: [
      'Bespoke tempo matching and audio sync to original soundtrack',
      'DaVinci Resolve color pipeline with film emulation LUTs',
      'Precision masking, seamless object transitions and speed ramps',
      'Optimized deliverable exports for Broadcast, Web and Social',
    ],
    accent: '#07BCB4',
    cardBg: '#1a2b2f',
    bgGradient: 'linear-gradient(135deg, #0e1e21 0%, #1a3a3f 60%, #07BCB4 130%)',
    challenge:
      'Maintain continuous viewer engagement across 60 seconds with relentless rhythm and high-retention pacing.',
    outcome:
      'Crafted an evocative narrative rhythm that maximizes brand recall and audience retention.',
  },
  {
    id: 'cinematic-brand-film',
    slug: 'cinematic-brand-film',
    title: 'Cinematic Brand Film',
    category: 'NARRATIVE · BRAND STORY',
    categoryEs: 'NARRATIVE · BRAND STORY',
    summary:
      'Documentary-style brand narrative highlighting founder vision and engineering craftsmanship through intimate cinematography and cinematic pacing.',
    summaryEs:
      'Documentary-style brand narrative highlighting founder vision and engineering craftsmanship through intimate cinematography and cinematic pacing.',
    year: '2025',
    startDate: 'Nov 2025',
    endDate: 'Dec 2025',
    durationNote: 'Documentary Short Film',
    deliverables: [
      'Cinematic Editing',
      'Story Architecture',
      'Dialogue Leveling',
      'Color Pass',
      'Soundscapes',
    ],
    features: [
      'Non-linear story structure interweaving founder interviews and B-roll',
      'Multitrack audio balancing with subtle ambient foley and orchestral score',
      'Naturalistic color science with soft contrast and rich skin tones',
    ],
    accent: '#DE4818',
    cardBg: '#362824',
    bgGradient: 'linear-gradient(135deg, #201715 0%, #3e2620 60%, #DE4818 130%)',
    challenge: 'Balance an emotional narrative arc with clear corporate messaging.',
    outcome: 'Delivered an emotionally compelling brand piece praised by stakeholders.',
  },
  {
    id: 'short-form-suite',
    slug: 'short-form-suite',
    title: 'Short-Form & Reels Suite',
    category: 'VIRAL EDITING · 9:16 REELS',
    categoryEs: 'VIRAL EDITING · 9:16 REELS',
    summary:
      'High-retention vertical video campaign optimized for Instagram Reels, YouTube Shorts, and TikTok with kinetic typography and sound fx hooks.',
    summaryEs:
      'High-retention vertical video campaign optimized for Instagram Reels, YouTube Shorts, and TikTok with kinetic typography and sound fx hooks.',
    year: '2026',
    startDate: 'Feb 2026',
    endDate: 'Present',
    durationNote: 'Social Video Architecture',
    deliverables: [
      'After Effects',
      'Kinetic Captions',
      'Sound FX Design',
      'Pattern Interrupts',
      'B-Roll Sourcing',
    ],
    features: [
      '3-second hook design engineered for maximum scroll-stopping power',
      'Dynamic on-beat pop-up typography with custom emoji animations',
      'Seamless infinite loops engineered to multiply average watch time',
    ],
    accent: '#07BCB4',
    cardBg: '#281e33',
    bgGradient: 'linear-gradient(135deg, #1b1324 0%, #331e42 60%, #07BCB4 130%)',
    challenge: 'Maximize 100% completion rates on short-form social feeds.',
    outcome: 'Engineered high-velocity edits generating outstanding organic engagement.',
  },
  {
    id: 'color-grading-master',
    slug: 'color-grading-master',
    title: 'Color Grading Suite',
    category: 'COLOR SCIENCE · DAVINCI RESOLVE',
    categoryEs: 'COLOR SCIENCE · DAVINCI RESOLVE',
    summary:
      'Advanced digital color grading showcase featuring custom look creation, Kodak 2383 print emulation, and skin-tone isolation across mixed camera formats.',
    summaryEs:
      'Advanced digital color grading showcase featuring custom look creation, Kodak 2383 print emulation, and skin-tone isolation across mixed camera formats.',
    year: '2025',
    startDate: 'Aug 2025',
    endDate: 'Oct 2025',
    durationNote: 'Colorist Portfolio Pass',
    deliverables: [
      'DaVinci Resolve Studio',
      'ACES Color Managed',
      'Film Print Emulation',
      'Split Toning',
      'HDR Mastering',
    ],
    features: [
      'ACES 1.3 color-managed workflow matching Sony S-Log3 and ARRI LogC',
      'Precision qualifier masking and skin tone luminance isolation',
      'Custom 35mm film grain overlays, halation and bloom generation',
    ],
    accent: '#07BCB4',
    cardBg: '#1f2b24',
    bgGradient: 'linear-gradient(135deg, #121c16 0%, #1d3326 60%, #07BCB4 130%)',
    challenge: 'Match wildly disparate color spaces and lighting set-ups into a unified film look.',
    outcome: 'Established a consistent, rich cinema-grade aesthetic across all footage.',
  },
  {
    id: 'motion-graphics-3d',
    slug: 'motion-graphics-3d',
    title: 'Motion Design & Visuals',
    category: 'MOTION DESIGN · 3D ANIMATION',
    categoryEs: 'MOTION DESIGN · 3D ANIMATION',
    summary:
      'Kinetic motion design package with 3D product renders, sleek HUD user interface elements, and animated logo reveals for digital tech brands.',
    summaryEs:
      'Kinetic motion design package with 3D product renders, sleek HUD user interface elements, and animated logo reveals for digital tech brands.',
    year: '2026',
    startDate: 'Jan 2026',
    endDate: 'Feb 2026',
    durationNote: 'Kinetic 3D Motion Graphics',
    deliverables: [
      'After Effects',
      'Cinema 4D / Blender',
      'Octane Render',
      'Typography',
      'Logo Stingers',
    ],
    features: [
      'Custom 3D model texturing, lighting and camera moves in Blender',
      'Procedural particle effects and clean geometric brand transitions',
      'Modular motion graphics templates (MOGRTs) for rapid publishing',
    ],
    accent: '#DE4818',
    cardBg: '#2b2230',
    bgGradient: 'linear-gradient(135deg, #1e1523 0%, #35213b 60%, #DE4818 130%)',
    challenge: 'Translate complex abstract software capabilities into punchy 3D visuals.',
    outcome: 'Delivered a signature 3D motion kit elevating brand perception.',
  },
];

export const EDITOR_SERVICES = [
  'Video Editing',
  'Cinematic Storytelling',
  'Reels & Short-Form Content',
  'Motion Graphics',
  'Color Grading & LUTs',
  'Sound Design & Foley',
  'Social & Ad Creative',
];

export const TESTIMONIALS = [
  {
    quote:
      'Super 8 Studio delivered an exceptional brand overhaul and website redesign under extreme time pressure, with outstanding responsiveness and consistently high-quality work throughout.',
    author: 'Alexandra Loppnow',
    company: 'Ripple',
  },
  {
    quote:
      'Working with Super 8 is incredibly rewarding. They take your ideas and transform them into stunning visuals you would never have imagined.',
    author: 'Andy Wilson',
    company: 'Co-founder & former CEO of Logikcull',
  },
  {
    quote:
      'Super 8 puts their unique stamp on each project. It’s a joy to work with people who really care and put their best foot forward every single day, despite the grind.',
    author: 'Robert Hilson',
    company: 'Reveal',
  },
];

export interface JourneyMilestone {
  id: string;
  duration: string;
  organization: string;
  role: string;
  category: 'Education' | 'Experience';
  location?: string;
  website?: string;
  documentUrl?: string;
  documentFileName?: string;
  documentLabel?: string;
  verifiedRecord?: {
    joined: string;
    left: string;
    designation: string;
  };
  shortDescription: string;
  details: string[];
  skills: string[];
}

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'diploma-mechanical-2020-2023',
    duration: '2020 – 2023',
    organization: 'Completed in 2023',
    role: 'Diploma in Mechanical Engineering',
    category: 'Education',
    shortDescription:
      'The starting point of my technical journey. Studying Mechanical Engineering built a strong foundation in analytical thinking, systematic problem-solving, and engineering principles.',
    details: [
      'Completed my Diploma in Mechanical Engineering (2020–2023), establishing a disciplined foundation in technical analysis, structured problem-solving, and core engineering principles.',
      'Working through mechanical systems and technical workflows sparked my curiosity for how software and digital systems power modern technology, motivating my transition into Information Technology.',
    ],
    skills: ['Analytical Thinking', 'Problem Solving', 'Engineering Fundamentals'],
  },
  {
    id: 'btech-it-2023-2026',
    duration: '2023 – 2026',
    organization: 'Karpagam College of Engineering',
    role: 'B.Tech in Information Technology',
    category: 'Education',
    location: 'Coimbatore, Tamil Nadu',
    website: 'https://kce.ac.in',
    shortDescription:
      'Transitioned from Mechanical Engineering into Information Technology to pursue software development, web & application development, databases, and modern software engineering.',
    details: [
      'Pursued a Bachelor of Technology in Information Technology (2023–2026) at Karpagam College of Engineering, Coimbatore (kce.ac.in).',
      'Focused on web development, application development, databases, and modern software engineering—establishing the core foundation for my developer career.',
    ],
    skills: ['Web Development', 'App Development', 'Databases', 'Software Engineering'],
  },
  {
    id: 'episode-technologies-2026',
    duration: 'Apr 2026 – Oct 2026 · 6 Months',
    organization: 'Episode Technologies Private Limited',
    role: 'Jr. Software Developer',
    category: 'Experience',
    location: 'PN Palayam, Coimbatore, Tamil Nadu',
    website: 'https://episodetechnologies.com',
    documentUrl: experienceDocuments.episodeTechnologies.fileUrl,
    documentFileName: experienceDocuments.episodeTechnologies.fileName,
    documentLabel: experienceDocuments.episodeTechnologies.label,
    verifiedRecord: {
      joined: '24-April-2026',
      left: '25-October-2026',
      designation: 'Jr. Software Developer',
    },
    shortDescription:
      'Served as Jr. Software Developer (24-April-2026 to 25-October-2026) at a boutique software solution and digital technology startup, building web and mobile applications.',
    details: [
      'Episode Technologies Private Limited is a boutique software solution and digital technology startup based in PN Palayam, Coimbatore, Tamil Nadu.',
      'Service Record (Experience Letter dated October 25, 2026): Joined on 24-April-2026, relieved on 25-October-2026 as Jr. Software Developer.',
      'Gained hands-on experience in software, web, and application development while collaborating in a fast-paced startup environment.',
    ],
    skills: ['Web & App Development', 'UI/UX Implementation', 'Startup Collaboration'],
  },
  {
    id: 'techvedhu-present',
    duration: '2026 – Present',
    organization: 'Tech Vedhu',
    role: 'Software Developer',
    category: 'Experience',
    location: 'Koramangala, Bengaluru, Karnataka, India',
    website: 'https://techvedhu.com',
    shortDescription:
      'Currently continuing my professional journey in software development at Tech Vedhu, focusing on modern web technologies and continuous growth.',
    details: [
      'Continuing my professional software development journey at Tech Vedhu in Bengaluru.',
      'Focused on building modern web applications, mobile experiences, and reliable backend systems with continuous learning.',
    ],
    skills: ['Software Development', 'Modern Web Tech', 'Continuous Learning'],
  },
];

export const DEVELOPER_JOURNAL: JournalArticle[] = JOURNEY_MILESTONES.map((m) => ({
  id: m.id,
  category: m.category,
  author: m.organization,
  date: m.duration,
  readTime: m.location || m.category,
  title: m.role,
  excerpt: m.shortDescription,
  website: m.website,
  body: m.details,
}));

export const EDITOR_JOURNAL: JournalArticle[] = DEVELOPER_JOURNAL;

export const STUDIO_ZONES = [
  { code: 'IST', label: 'India', tz: 'Asia/Kolkata' },
  { code: 'SLST', label: 'Sri Lanka', tz: 'Asia/Colombo' },
  { code: 'SGT', label: 'Singapore', tz: 'Asia/Singapore' },
];

export const COPY = {
  en: {
    mode: 'developer' as const,
    name: 'NGULANTHARAN.G',
    headline: 'DEVELOPER',
    subtitle: 'Full Stack Developer & App Developer',
    availability: 'Available for Hire',
    accent: '#F1501B',
    logo: '/logo-en.png',
    nav: { work: 'Work', studio: 'About', journey: 'Journey', contact: 'Contact' },
  },
  es: {
    mode: 'editor' as const,
    name: 'NAGULANTHARAN',
    headline: 'EDITOR',
    subtitle: 'Full Stack Developer & App Developer',
    availability: 'Available for Hire',
    accent: '#07BCB4',
    logo: '/logo-es.png',
    nav: { work: 'Work', studio: 'Studio', services: 'Services', journey: 'Journal', cta: 'Start a project ↗' },
    hero: {
      name: 'NAGULANTHARAN',
      headline: 'EDITOR',
      subtitle: 'Full Stack Developer & App Developer',
      availability: 'Available for Hire',
      meta: [
        { dt: 'Role', dd: 'Video Editor & Developer' },
        { dt: 'Education', dd: 'B.Tech IT (2026)' },
        { dt: 'Status', dd: 'Available for Hire' },
      ],
      ctaWork: 'See the work',
    },
    work: {
      title: 'Featured edits',
      viewAll: 'View all edits',
      teamTitle: 'Education & Academic Highlights',
      teamDesc:
        'Bachelor of Technology in Information Technology at Karpagam College of Engineering, Coimbatore (2023–2026).',
      howWeWork: 'View Journey',
    },
    cta: {
      title: 'HAVE AN OPPORTUNITY? LET’S CONNECT.',
      button: 'Hire Me',
    },
  },
};
