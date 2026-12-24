export interface ProjectRecord {
  index: string;
  id: string;
  name: string;
  liveUrl?: string;
  githubUrl?: string;
}

/**
 * Primary Featured Projects (visually prioritized)
 * Intentionally minimal: project names and verified links only.
 */
export const FEATURED_PROJECTS: ProjectRecord[] = [
  {
    index: '01',
    id: 'scanalyzer',
    name: 'Scanalyzer',
    liveUrl: 'https://scanalyzer-eight.vercel.app',
    githubUrl: 'https://github.com/Sandhya175/Scanalyzer',
  },
  {
    index: '02',
    id: 'avora',
    name: 'AVORA',
    liveUrl: 'https://avora-productivity-app.netlify.app/',
    githubUrl: 'https://github.com/Sandhya175/AVORA',
  },
  {
    index: '03',
    id: 'sign-language-translation',
    name: 'Real-Time Sign Language Translation and Audio Translation',
    githubUrl: 'https://github.com/Sandhya175/Aavishkar_Project',
  },
  {
    index: '04',
    id: 'fintrack',
    name: 'FinTrack Expense Management System',
    githubUrl: 'https://github.com/Sandhya175/fintrack-expense-management-system',
  },
  {
    index: '05',
    id: 'ewaste-monitoring',
    name: 'E-Waste Monitoring System',
    liveUrl: 'https://e-waste-monitoring-system.vercel.app',
    githubUrl: 'https://github.com/Sandhya175/E-Waste-Monitoring-System',
  },
];

/**
 * Additional Projects (compact secondary editorial list)
 * Only verified live/GitHub URLs are included.
 */
export const SECONDARY_PROJECTS: ProjectRecord[] = [
  {
    index: '06',
    id: 'growlio',
    name: 'Growlio',
    liveUrl: 'https://growlio-portfolio.vercel.app',
    githubUrl: 'https://github.com/Sandhya175/Growlio',
  },
  {
    index: '07',
    id: 'trippygo',
    name: 'TrippyGo',
    githubUrl: 'https://github.com/Sandhya175/TrippyGo',
  },
  {
    index: '08',
    id: 'safar-tours-travel',
    name: 'Safar Tours & Travel Website',
    githubUrl: 'https://github.com/Sandhya175/Tours-and-Travel-Website',
  },
  {
    index: '09',
    id: 'scafe',
    name: 'Scafe',
    githubUrl: 'https://github.com/Sandhya175/Scafe',
  },
  {
    index: '10',
    id: 'library-management-system',
    name: 'Library Management System',
    githubUrl: 'https://github.com/Sandhya175/Library-Management',
  },
  {
    index: '11',
    id: 'live-gesture-image-puzzle',
    name: 'Live Gesture Image Puzzle',
    githubUrl: 'https://github.com/Sandhya175/LIVE-GESTURE-IMAGE-PUZZLE',
  },
  {
    index: '12',
    id: 'mobilitymate-smart-wheelchair',
    name: 'MobilityMate Smart Wheelchair',
    // No verified live or repository URL available.
  },
];
