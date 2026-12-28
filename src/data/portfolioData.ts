export interface SkillGroup {
  index: string;
  title: string;
  items: string[];
  side: 'left' | 'right';
}

export interface ExperienceItem {
  index: string;
  organization: string;
  role: string;
  period: string;
  description: string;
  responsibilities?: string[];
}

export interface EducationRecord {
  index: string;
  level: string;
  institution: string;
  qualification: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
  highlightScore?: boolean;
  metaLabel: string;
  metaValue: string;
}

export interface AchievementItem {
  index: string;
  title: string;
  category?: string;
}

export interface PublicationRecord {
  title: string;
  journal: string;
  year: string;
  doiUrl: string;
  doiLabel: string;
}

export interface CertificateRecord {
  title: string;
  /** Optional real certificate file path under /public/images/certificates/ */
  documentImage?: string;
}

export const PORTFOLIO = {
  name: 'Sandhya Tiwari',
  studioLabel: 'SANDHYA TIWARI / STUDIO',
  portraitSrc: '/images/sandhya-portrait.png',
  portraitAlt: 'Portrait of Sandhya Tiwari, Frontend Developer',
  roleLine: 'Frontend Developer | React.js | Web Development',
  heroEyebrow: "HELLO, I'M",
  heroMotto: 'CREATE. BUILD. IMPACT.',
  headlineLine1: 'BUILDING DIGITAL',
  headlineLine2: 'EXPERIENCES THAT MOVE.',
  intro:
    "A creative problem-solver passionate about frontend development, full-stack technologies, and crafting responsive, interactive digital experiences. I turn ideas into practical solutions that simplify real-world challenges and create meaningful impact through technology.",
  location: 'Mumbai, India',
  email: 'sandhyatiwari.it@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/sandhya-tiwari1752005/',
    github: 'https://github.com/Sandhya175',
    portfolio: 'https://sandhya-tiwari-portfolio.vercel.app/',
  },
  resumePdfPath: '/resume-pdf/sandhya-tiwari-resume.pdf',
  resumeDownloadName: 'sandhya-tiwari-resume.pdf',
} as const;

export const ABOUT = {
  index: '01 / ABOUT ME',
  heading: 'Technology meets creativity.',
  paragraphs: [
    "Curious about how technology works, I focus on frontend development, React.js, and building engaging web experiences using modern technologies.",
    'I enjoy turning ideas into practical digital solutions that bring together functionality, creativity, and smooth user experiences.',
  ],
  metadata: [
    { label: 'GRAD', value: 'B.Sc. Information Technology' },
    { label: 'DISCIPLINE', value: 'Web Development' },
    { label: 'BASE', value: 'Mumbai, India' },
  ],
} as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01',
    title: 'FRONTEND DEVELOPMENT',
    side: 'left',
    items: ['HTML5', 'CSS3', 'SCSS', 'JavaScript', 'React.js', 'TypeScript', 'Tailwind CSS'],
  },
  {
    index: '02',
    title: 'BACKEND DEVELOPMENT',
    side: 'left',
    items: ['Node.js', 'Express.js', 'REST APIs', 'Axios'],
  },
  {
    index: '03',
    title: 'DATABASE',
    side: 'left',
    items: ['SQL', 'MySQL', 'Firebase', 'Firestore', 'DBMS'],
  },
  {
    index: '04',
    title: 'PROGRAMMING AND DATA',
    side: 'right',
    items: [
      'Python',
      'Java',
      'C',
      'C++',
      'R',
      'Microsoft Excel',
      'Google Sheets',
      'Power BI',
    ],
  },
  {
    index: '05',
    title: 'TOOLS AND TECHNOLOGIES',
    side: 'right',
    items: [
      'Git',
      'GitHub',
      'Visual Studio Code',
      'Linux',
      'Postman',
      'OpenCV',
      'MediaPipe',
      'NumPy',
      'Pandas',
      'Scikit-learn',
    ],
  },
  {
    index: '06',
    title: 'CREATIVE SKILLS',
    side: 'right',
    items: [
      'Canva',
      'Figma',
      'Photography',
      'Video Editing',
      'Generative AI Fundamentals',
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    index: '01',
    organization: 'i3Systems',
    role: 'Consultant – Data Annotation',
    period: 'June 2026 – Present',
    description:
      'Working with healthcare-related documents, including diagnostic reports and medical bills, performing data annotation, information extraction, document processing and quality checks.',
    responsibilities: [
      'Medical document interpretation',
      'Healthcare data annotation',
      'Information extraction',
      'Document processing',
      'Quality control and accuracy checks',
    ],
  },
  {
    index: '02',
    organization: 'Talent Corner HR Services Pvt. Ltd.',
    role: 'Web Developer Intern',
    period: 'April 2025 – July 2025',
    description:
      'Worked on web development using React.js, backend/API integration and database management.',
    responsibilities: [
      'Developed responsive React.js interfaces',
      'Worked with functional components and application state',
      'Integrated REST APIs',
      'Worked with Node.js and Express.js',
      'Worked with MySQL and SQL queries',
      'Tested APIs using Postman',
      'Worked with Git, Vercel and Render deployment workflows',
    ],
  },
  {
    index: '03',
    organization: 'Sheth L.U.J. and Sir M.V. College',
    role: 'Head of Logistics Committee',
    period: 'June 2025 – June 2026',
    description: 'Led logistics coordination for college activities and events.',
    responsibilities: [
      'Coordinated a team of approximately 25 members',
      'Managed event logistics and resource allocation',
      'Coordinated college activities and cultural events',
      'Assisted in event planning and scheduling',
      'Participated in organising seminars and college festivals',
    ],
  },
  // {
  //   index: '04',
  //   organization: 'Agnirva.com Space Community',
  //   role: 'Space Intern',
  //   period: 'April 2025 – June 2025',
  //   description:
  //     'Completed an eight-week space-learning internship involving foundational exposure to spacecraft, launch vehicles, orbital mechanics and space technology.',
  // },
  // {
  //   index: '05',
  //   organization: 'Scaler School of Technology',
  //   role: 'Young Innovator Intern',
  //   period: 'April 2024 – June 2024',
  //   description:
  //     'Participated in technology and innovation activities involving generative AI, prompt engineering, website prototyping, chatbot concepts and Chrome extension development.',
  // },
];

export const EDUCATION_RECORDS: EducationRecord[] = [
  {
    index: '01',
    level: 'SCHOOL',
    institution: 'St. Agnes English High School',
    qualification: 'SSC',
    period: '2009–2021',
    scoreLabel: 'PERCENTAGE',
    scoreValue: '90.40%',
    metaLabel: 'BOARD',
    metaValue: 'Maharashtra State Board',
  },
  {
    index: '02',
    level: 'JUNIOR COLLEGE',
    institution: 'Mithibai College',
    qualification: 'HSC',
    period: '2021–2023',
    scoreLabel: '',
    scoreValue: '',
    metaLabel: 'BOARD',
    metaValue: 'Maharashtra State Board',
  },
  {
    index: '03',
    level: 'GRADUATION',
    institution:
      "Laxmi Charitable Trust's Sheth L.U.J. Jhaveri College of Arts & Sir M.V. College of Science & Commerce",
    qualification: 'B.Sc. Information Technology',
    period: '2023–2026',
    scoreLabel: 'FINAL CGPI',
    scoreValue: '8.92/10',
    highlightScore: true,
    metaLabel: 'UNIVERSITY',
    metaValue: 'University of Mumbai',
  },
];

export const RESEARCH_PUBLICATION: PublicationRecord = {
  title: 'REAL TIME SIGN LANGUAGE TRANSLATION AND AUDIO TRANSLATION ON VIDEO CALLS',
  journal: 'International Journal of Advance and Innovative Research (IJAIR)',
  year: '2026',
  doiUrl: 'https://doi.org/10.5281/zenodo.20352667',
  doiLabel: 'DOI: https://doi.org/10.5281/zenodo.20352667',
};

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    index: '01',
    title: '20th Aavishkar Research Convention — Zonal Round Winner',
    category: 'RESEARCH',
  },
  {
    index: '02',
    title: 'Java Programming — Semi-Finalist',
    category: 'CODING',
  },
  {
    index: '03',
    title:
      'Published Research Paper — IJAIR (2026), “Real Time Sign Language Translation and Audio Translation on Video Calls”',
    category: 'PUBLICATION',
  },
  {
    index: '04',
    title:
      'Coding Execution Championship 2025 — C, Python, Java Programming Grand Finalist',
    category: 'CODING',
  },
  {
    index: '05',
    title: 'DLLE Extension Work Academic Scholar – 120+ hours (2024–2025)',
    category: 'COMMUNITY',
  },
  {
    index: '06',
    title: 'Selected for the Final Round of the University of Mumbai Aavishkar Convention',
    category: 'UNIVERSITY',
  },
  {
    index: '07',
    title: 'Coding Execution Championship 2025 — C Programming Semi-Finalist & Merit Achiever',
    category: 'CODING',
  },
  {
    index: '08',
    title: 'Coding Execution Championship 2025 — Java First Stage Qualifier',
    category: 'CODING',
  },
  {
    index: '09',
    title: 'MVLU Hackathon 2025 participation',
    category: 'HACKATHON',
  },
  {
    index: '10',
    title:
      "Guinness World Records official attempt participation organised by L'Oréal Paris India (March 2025)",
    category: 'RECOGNITION',
  },
  {
    index: '11',
    title: 'College Green Campus Audit project contribution',
    category: 'CAMPUS',
  },
  {
    index: '12',
    title: 'IPR National Seminar hosting and anchoring (2025)',
    category: 'SEMINAR',
  },
  {
    index: '13',
    title: 'VIBES Festival Singing Lead Coordinator appreciation',
    category: 'LEADERSHIP',
  },
];

/**
 * Verified Certifications Registry
 * Prioritized with technical/AI/LinkedIn/programming credentials first.
 * Text-only editorial archive until actual certificate files are placed under /public/images/certificates/.
 * Do not add placeholder thumbnails or invented credential IDs.
 */
export const CERTIFICATIONS: CertificateRecord[] = [
  // Top 12 (Desktop initial view; Mobile shows first 9)
  { title: 'Mastering Prompt Engineering — Sheth L.U.J. and Sir M.V. College' },
  { title: 'SQL Practice: Intermediate Queries — LinkedIn' },
  { title: 'Career Essentials in Generative AI — Microsoft & LinkedIn' },
  { title: 'Introduction to Artificial Intelligence — LinkedIn' },
  { title: 'Ethics in the Age of Generative AI — LinkedIn' },
  { title: 'Microsoft 365 Copilot First Look — LinkedIn' },
  { title: 'Streamlining Your Work with Microsoft Bing Chat — LinkedIn' },
  { title: 'Generative AI: The Evolution of Thoughtful Online Search — LinkedIn' },
  { title: 'What Is Generative AI? — LinkedIn' },
  { title: 'What Is Business Analysis? — LinkedIn' },
  { title: 'TCS iON Career Edge – Young Professional' },
  { title: '20th Aavishkar Research Zonal Round Merit Certificate' },
  // Expanded credentials
  { title: 'Aavishkar Final Round Recognition' },
  { title: 'Sign Language Project State Round Selection Letter' },
  { title: 'Coding Execution Championship – C Grand Finalist' },
  { title: 'Coding Execution Championship – C Semi-Finalist' },
  { title: 'Coding Execution Championship – C Merit Achiever' },
  { title: 'Coding Execution Championship – Java Semi-Finalist' },
  { title: 'Coding Execution Championship – Java First Stage Qualifier' },
  { title: 'Technical Web Developer Internship – Talent Corner' },
  { title: 'IJAIR Research Article Publication Credential' },
  { title: 'MVLU Hackathon 2025 Participation Certificate' },
  { title: 'Project Management Foundation – PMI' },
  { title: 'TCS Presentation Skills' },
  { title: 'TCS Communication Skills' },
  { title: 'Aavishkar Zonal Round Winner Announcement' },
  { title: '20th Aavishkar Research Convention Participation' },
  { title: 'DLLE Extension Work Academic Scholar Certificate' },
  { title: 'Knowledge Sharing Seminar Speaker Certificate' },
  { title: 'Adani Power Industrial Visit & Technological Training' },
  { title: 'College Green Campus Audit Certificate' },
  { title: 'National Seminar on Intellectual Property Rights' },
  { title: 'CMCA Workshop Volunteer Certificate' },
  { title: 'Guinness World Records Participation' },
  { title: 'VIBES Festival Singing Lead Coordinator Appreciation' },
  { title: 'Singing Competition Coordinator Excellence' },
];
