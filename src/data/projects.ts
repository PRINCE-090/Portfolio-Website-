export interface ProjectMetric {
  label: string;
  value: string;
}

export interface PortfolioProject {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  role?: string;
  achievement?: string;
  disclaimer?: string;
  technologies: string[];
  highlightsLabel: string;
  highlights: string[];
  metrics?: ProjectMetric[];
  githubUrl: string;
  featured: boolean;
  visualVariant: 'algosense' | 'retinex' | 'netinspect';
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'algo-sense',
    index: '01',
    title: 'ALGO-SENSE',
    category: 'Hybrid DSA Pattern Classification Platform',
    description:
      'A hybrid platform that analyzes coding problems and identifies relevant Data Structures and Algorithms patterns.',
    technologies: [
      'React',
      'Vite',
      'Node.js',
      'Express.js',
      'Chrome Extension',
      'Vitest',
      'GitHub Actions',
    ],
    highlightsLabel: 'Key Features',
    highlights: [
      'POST /analyze REST API.',
      'Chrome extension for problem analysis.',
      'Supports raw problem statements and LeetCode URLs.',
      'Identifies 8 DSA patterns.',
      'Combines weighted heuristic analysis and TF-IDF classification.',
      'Automated testing and GitHub Actions CI.',
    ],
    metrics: [
      { label: 'Accuracy', value: '95.31%' },
      { label: 'Macro F1', value: '0.95' },
      { label: 'Measured Latency', value: '13.37 ms' },
      { label: 'Benchmark Dataset', value: '64 problems' },
    ],
    githubUrl: 'https://github.com/PRINCE-090/ALGO-SENSE',
    featured: true,
    visualVariant: 'algosense',
  },
  {
    id: 'retinex',
    index: '02',
    title: 'RetinEx',
    category: 'Retinopathy Screening Platform',
    description:
      'An AI-assisted diabetic retinopathy screening platform integrating backend services, patient workflows, and retinal image inference.',
    role: 'Backend, API and Database Lead',
    achievement:
      'SIH Internal Tekathone 5.0 — Top 50 among approximately 800 teams.',
    disclaimer:
      'AI-assisted screening workflow prototype; not clinically validated for medical diagnosis.',
    technologies: [
      'Node.js',
      'Express.js',
      'MongoDB',
      'Mongoose',
      'JWT',
      'bcrypt',
      'MATLAB',
    ],
    highlightsLabel: 'Key Features',
    highlights: [
      'REST APIs for patients and screening workflows.',
      'JWT authentication and bcrypt password hashing.',
      'Role-based access control.',
      'Doctor review and approval workflow.',
      'Asynchronous inference pipeline.',
      'Secure image serving.',
      'MATLAB image-quality checks and AI inference integration.',
    ],
    githubUrl: 'https://github.com/PRINCE-090/Retinex',
    featured: false,
    visualVariant: 'retinex',
  },
  {
    id: 'netinspect',
    index: '03',
    title: 'NetInspect',
    category: 'Deep Packet Inspection Engine',
    description:
      'A C++ network packet inspection engine designed to inspect network traffic and apply rule-based filtering to identify unwanted traffic.',
    technologies: [
      'C++',
      'AddressSanitizer',
      'UndefinedBehaviorSanitizer (UBSan)',
    ],
    highlightsLabel: 'Engineering Highlights',
    highlights: [
      'Rule-based network packet filtering.',
      'Fixed a segmentation fault caused by member-initialization order.',
      'Diagnosed deterministic packet starvation caused by correlated hash-modulus behavior.',
      'Improved packet distribution logic.',
    ],
    githubUrl:
      'https://github.com/PRINCE-090/NetInspect-Deep-Packet-Inspection-Engine',
    featured: false,
    visualVariant: 'netinspect',
  },
];
