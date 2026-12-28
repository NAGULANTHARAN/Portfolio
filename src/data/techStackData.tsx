import React from 'react';

export interface TechEntry {
  name: string;
  color: string;
  icon: React.ReactNode;
}

export interface TechGroup {
  id: string;
  title: string;
  items: TechEntry[];
}

export const TECH_GROUPS: TechGroup[] = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    items: [
      {
        name: 'React',
        color: '#087ea4',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none" />
            <ellipse cx="12" cy="12" rx="10" ry="4" />
            <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" />
          </svg>
        ),
      },
      {
        name: 'Next.js',
        color: '#192C50',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="12" cy="12" r="9.5" />
            <path d="M9 16V8l7.5 9.5" />
            <path d="M15 8v4.5" />
          </svg>
        ),
      },
      {
        name: 'TypeScript',
        color: '#2563eb',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <rect x="3" y="3" width="18" height="18" rx="3" />
            <path d="M7.5 10.5h5M10 10.5V17" />
            <path d="M17.5 12c-.4-.5-1-.8-1.7-.8-1 0-1.7.5-1.7 1.3 0 .9.8 1.2 1.8 1.5 1 .3 1.8.7 1.8 1.6 0 .9-.8 1.5-1.9 1.5-1 0-1.7-.4-2.2-1" />
          </svg>
        ),
      },
      {
        name: 'JavaScript',
        color: '#ca8a04',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <rect x="3" y="3" width="18" height="18" rx="3" />
            <path d="M10 15.5c0 1.2-.7 2-2 2-.8 0-1.4-.3-1.8-.8" />
            <path d="M17.5 13.5c-.4-.6-1-.9-1.8-.9-1.1 0-1.8.6-1.8 1.4 0 1 .9 1.3 2 1.6 1.1.3 1.9.7 1.9 1.8 0 1-.8 1.6-2 1.6-1 0-1.8-.4-2.3-1.1" />
          </svg>
        ),
      },
      {
        name: 'Tailwind CSS',
        color: '#0891b2',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C15.6 7.1 14.5 6 12 6z" />
            <path d="M7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C10.6 13.1 9.5 12 7 12z" />
          </svg>
        ),
      },
      {
        name: 'HTML5 & CSS3',
        color: '#E34F26',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M4 3h16l-1.5 15.5L12 21l-6.5-2.5L4 3z" />
            <path d="M8 8h8l-.5 4H9.5l.3 3 2.2.8 2.2-.8.2-2" />
          </svg>
        ),
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    items: [
      {
        name: 'Node.js',
        color: '#2e7d32',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M12 2.5l8.5 4.9v9.2L12 21.5l-8.5-4.9V7.4L12 2.5z" />
            <path d="M9.5 14.5c0 1 .9 1.7 2.5 1.7 1.5 0 2.5-.7 2.5-1.7 0-1.1-.8-1.5-2.5-1.9-1.6-.4-2.3-.8-2.3-1.8 0-.9.9-1.6 2.3-1.6 1.3 0 2.2.6 2.4 1.4" />
          </svg>
        ),
      },
      {
        name: 'Express.js',
        color: '#192C50',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M4 16V8h5" />
            <path d="M4 12h4" />
            <path d="M4 16h5" />
            <path d="M13 10l6 6M19 10l-6 6" />
          </svg>
        ),
      },
      {
        name: 'PHP',
        color: '#5a5f94',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <ellipse cx="12" cy="12" rx="10" ry="6" />
            <path d="M7 14V10h1.8c.9 0 1.4.4 1.4 1.1s-.5 1.1-1.4 1.1H7" />
            <path d="M12 14v-4m0 2h2v2" />
            <path d="M16 14V10h1.8c.9 0 1.4.4 1.4 1.1s-.5 1.1-1.4 1.1H16" />
          </svg>
        ),
      },
      {
        name: 'REST APIs',
        color: '#F1501B',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M8 7l-4 5 4 5M16 7l4 5-4 5M14 5l-4 14" />
          </svg>
        ),
      },
    ],
  },
  {
    id: 'database',
    title: 'Database Management',
    items: [
      {
        name: 'MongoDB',
        color: '#47A248',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M12 3c3.5 3.5 5 7 5 10.5 0 3-2 5.5-5 7.5-3-2-5-4.5-5-7.5C7 10 8.5 6.5 12 3z" />
            <path d="M12 10v11" />
          </svg>
        ),
      },
      {
        name: 'MySQL',
        color: '#4479A1',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <ellipse cx="12" cy="6" rx="7" ry="3" />
            <path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
            <path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" />
          </svg>
        ),
      },
      {
        name: 'Firebase',
        color: '#d97706',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M5 18L7.5 4.5l4 7.5 3-5.5L19 18l-7 3.5L5 18z" />
          </svg>
        ),
      },
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile Application Development',
    items: [
      {
        name: 'React Native',
        color: '#07BCB4',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <rect x="6.5" y="2.5" width="11" height="19" rx="2.2" />
            <circle cx="12" cy="11.5" r="2.2" />
            <path d="M10.5 18.5h3" />
          </svg>
        ),
      },
    ],
  },
  {
    id: 'cloud-tools',
    title: 'Cloud & Developer Tools',
    items: [
      {
        name: 'Git',
        color: '#F05032',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M12 3l9 9-9 9-9-9 9-9z" />
            <circle cx="12" cy="12" r="1.5" fill="currentColor" />
            <circle cx="12" cy="16.5" r="1.5" fill="currentColor" />
            <path d="M12 7.5v7.5" />
          </svg>
        ),
      },
      {
        name: 'GitHub',
        color: '#192C50',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M9 19c-4.5 1.4-4.5-2.3-6-2.8m12 5.6v-3.5c0-1 .3-1.8.8-2.2 2.8-.3 5.7-1.4 5.7-6.2a4.8 4.8 0 00-1.3-3.4 4.5 4.5 0 00-.1-3.3s-1-.3-3.5 1.3a12 12 0 00-6.2 0C8 2.9 7 3.2 7 3.2a4.5 4.5 0 00-.1 3.3A4.8 4.8 0 005.6 9.9c0 4.8 2.9 5.9 5.7 6.2.4.4.8 1.1.8 2.2v3.5" />
          </svg>
        ),
      },
      {
        name: 'AWS',
        color: '#d97706',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M6.5 15.5a4 4 0 01-.5-7.9A5.5 5.5 0 0116.8 6a4.5 4.5 0 011.7 8.7" />
            <path d="M5 18.5c4.5 2.2 9.5 2.2 14 0" />
          </svg>
        ),
      },
      {
        name: 'Vercel',
        color: '#192C50',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M12 4l9 15.5H3L12 4z" />
          </svg>
        ),
      },
      {
        name: 'Power BI',
        color: '#ca8a04',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <rect x="4" y="13" width="3.5" height="7" rx="1" />
            <rect x="10.25" y="9" width="3.5" height="11" rx="1" />
            <rect x="16.5" y="5" width="3.5" height="15" rx="1" />
          </svg>
        ),
      },
      {
        name: 'Postman',
        color: '#FF6C37',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="12" cy="12" r="9" />
            <path d="M9 15l6-6M11 9h4v4" />
          </svg>
        ),
      },
      {
        name: 'WordPress & Shopify',
        color: '#21759B',
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <path d="M6 7l1.5-3h9L18 7v13H6V7z" />
            <path d="M9.5 7a2.5 2.5 0 015 0" />
          </svg>
        ),
      },
    ],
  },
];
