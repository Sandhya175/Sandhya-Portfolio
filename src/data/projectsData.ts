export interface ProjectRecord {
  index: string;
  id: string;
  name: string;
  /** Short verified category or discipline label */
  category?: string;
  /** Short verified stack summary (only verified implemented tech) */
  stack?: string;
  liveUrl?: string;
  githubUrl?: string;
}

/**
 * Primary Featured Projects (6 balanced across React/Frontend, Python/Data Analytics & Java)
 * Intentionally minimal: names, short verified category/stack label, and verified links only.
 */
export const FEATURED_PROJECTS: ProjectRecord[] = [
  {
    index: '01',
    id: 'scanalyzer',
    name: 'Scanalyzer',
    category: 'React / Full Stack',
    liveUrl: 'https://scanalyzer-eight.vercel.app',
    githubUrl: 'https://github.com/Sandhya175/Scanalyzer',
  },
  {
    index: '02',
    id: 'avora',
    name: 'AVORA',
    category: 'Frontend / React',
    liveUrl: 'https://avora-productivity-app.netlify.app/',
    githubUrl: 'https://github.com/Sandhya175/AVORA',
  },
  {
    index: '03',
    id: 'spendwise-analytics',
    name: 'SpendWise Analytics — Personal Finance & Expense Intelligence System',
    category: 'Python / Data Analytics',
    stack: 'Python · Pandas · NumPy · SQLite · Streamlit · Plotly · Excel · Power BI CSV',
    githubUrl: 'https://github.com/Sandhya175/Spendwise-analytics',
    // Local project has no Git remote or deployed URL configured yet.
  },
  {
    index: '04',
    id: 'sign-language-translation',
    name: 'Real-Time Sign Language Translation and Audio Translation',
    category: 'Python / Computer Vision',
    githubUrl: 'https://github.com/Sandhya175/Aavishkar_Project',
  },
  {
    index: '05',
    id: 'fintrack',
    name: 'FinTrack Expense Management System',
    category: 'Java / Database',
    githubUrl: 'https://github.com/Sandhya175/fintrack-expense-management-system',
  },
  {
    index: '06',
    id: 'ewaste-monitoring',
    name: 'E-Waste Monitoring System',
    category: 'React',
    liveUrl: 'https://e-waste-monitoring-system.vercel.app',
    githubUrl: 'https://github.com/Sandhya175/E-Waste-Monitoring-System',
  },
];

/**
 * Additional Projects (collapsed behind "Explore More Projects" on desktop and mobile)
 * Only verified live/GitHub URLs are included.
 */
export const SECONDARY_PROJECTS: ProjectRecord[] = [
  {
    index: '07',
    id: 'growlio',
    name: 'Growlio',
    liveUrl: 'https://growlio-portfolio.vercel.app',
    githubUrl: 'https://github.com/Sandhya175/Growlio',
  },
  {
    index: '08',
    id: 'trippygo',
    name: 'TrippyGo',
    githubUrl: 'https://github.com/Sandhya175/TrippyGo',
  },
  {
    index: '09',
    id: 'safar-tours-travel',
    name: 'Safar Tours & Travel Website',
    githubUrl: 'https://github.com/Sandhya175/Tours-and-Travel-Website',
  },
  {
    index: '10',
    id: 'scafe',
    name: 'Scafe',
    githubUrl: 'https://github.com/Sandhya175/Scafe',
  },
  {
    index: '11',
    id: 'library-management-system',
    name: 'Library Management System',
    githubUrl: 'https://github.com/Sandhya175/Library-Management',
  },
  {
    index: '12',
    id: 'live-gesture-image-puzzle',
    name: 'Live Gesture Image Puzzle',
    githubUrl: 'https://github.com/Sandhya175/LIVE-GESTURE-IMAGE-PUZZLE',
  },
  {
    index: '13',
    id: 'mobilitymate-smart-wheelchair',
    name: 'MobilityMate Smart Wheelchair',
    // No verified live or repository URL available.
  },
];
