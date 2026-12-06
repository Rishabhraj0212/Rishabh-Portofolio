export const personal = {
  name: 'Rishabh Raj Gupta',
  shortName: 'Rishabh Raj',
  initials: 'RG',
  role: 'AI Software Developer',
  tagline: 'Building secure, scalable mobile and web applications',
  email: 'rishabhraj021official@gmail.com',
  phone: '+91 88266 08330',
  github: 'https://github.com/Rishabhraj0212',
  linkedin: 'https://www.linkedin.com/in/rishabh-raj-a28118220/',
  resumeUrl: '/Rishabh_Raj_Gupta_Resume.pdf',
  location: 'Delhi, India',
};

export const summary =
  'AI full-stack app and web developer with 2+ years of experience delivering secure, scalable mobile and web applications for fintech, security, and enterprise clients. Specializes in Flutter (BLoC, Provider) and Node.js/React full-stack systems, with hands-on expertise in application security, offline-first architecture, Azure cloud deployment, RAG, LangGraph, and prompt engineering. Delivered production platforms serving 500+ users with zero critical security vulnerabilities.';

export const stats = [
  { value: '2+', label: 'Years Experience' },
  { value: '2+', label: 'Years Experience' },
  { value: '500+', label: 'Users Served' },
  { value: '3', label: 'Production Releases' },
  { value: '0', label: 'Critical Vulnerabilities' },
];

export const highlights = [
  'Flutter / BLoC / Provider',
  'Full-Stack Development',
  'AI / LLM / RAG / LangGraph',
  'Application Security',
  'Offline-First / SQLite',
  'Node.js + React',
  'Azure Cloud',
];

export const skillGroups = [
  {
    title: 'Languages & Mobile',
    skills: [
      { name: 'Dart / Flutter', pct: 92 },
      { name: 'BLoC / Provider', pct: 88 },
      { name: 'Android Development', pct: 78 },
      { name: 'Python / Kotlin', pct: 76 },
    ],
  },
  {
    title: 'AI, Frontend & Backend',
    skills: [
      { name: 'LLM / RAG / LangGraph', pct: 78 },
      { name: 'React.js', pct: 82 },
      { name: 'Node.js / Express.js', pct: 85 },
      { name: 'FastAPI / REST API Design', pct: 80 },
      { name: 'Prompt Engineering', pct: 78 },
    ],
  },
  {
    title: 'Data, Security & Cloud',
    skills: [
      { name: 'PostgreSQL / MongoDB / SQLite', pct: 80 },
      { name: 'Application Security', pct: 88 },
      { name: 'Azure / Firebase', pct: 78 },
      { name: 'Git / GitHub / CI/CD', pct: 72 },
    ],
  },
];

export const skillTags = [
  'Dart',
  'Flutter',
  'BLoC',
  'Provider',
  'Android Development',
  'Kotlin',
  'JavaScript',
  'Python',
  'C++',
  'React.js',
  'HTML',
  'CSS',
  'Node.js',
  'Express.js',
  'FastAPI',
  'REST APIs',
  'PostgreSQL',
  'MongoDB',
  'SQLite',
  'Drift',
  'Firebase',
  'Redis',
  'LLM',
  'RAG',
  'LangGraph',
  'AI Chatbot',
  'Prompt Engineering',
  'Application Security',
  'SSL Pinning',
  'Root Detection',
  'Emulator Detection',
  'Token-Based Authentication',
  'Signature Verification',
  'Azure',
  'Git',
  'GitHub',
  'CI/CD',
  'OOP',
  'DBMS',
  'Data Structures & Algorithms',
];

export const experience = [
  {
    period: 'Jan 2026 - Present',
    role: 'Software Developer',
    company: 'BNB Cognira',
    current: true,
    bullets: [
      'Build enterprise-grade Flutter and Node.js applications serving 500+ end users, architecting modular systems that support rapid feature delivery across multiple product teams.',
      'Lead Flutter UI development on Integra CRM for a security and automation client, redesigning the sales dashboard, lead and opportunity management, and onboarding screens while preserving existing business logic.',
      'Build animated custom-painter module icons and implement BLoC state management across 10+ feature modules, reducing UI rebuild overhead by 35% and improving widget re-render performance.',
      'Architect offline-first data solutions using SQLite with bidirectional sync mechanisms, ensuring app functionality in zero-connectivity environments for field users.',
      'Drive Agile sprint cycles with structured planning and retrospectives, delivering 3 production releases on schedule within the first 6 months.',
    ],
    tags: ['Flutter', 'Dart', 'BLoC', 'Node.js', 'SQLite', 'CRM', 'Agile'],
  },
  {
    period: 'Nov 2024 - Dec 2025',
    role: 'Software Developer',
    company: 'Sarabhai Information Technology',
    current: false,
    bullets: [
      'Developed and shipped 3 Flutter applications with integrated RESTful APIs, serving enterprise clients across security-sensitive operational domains.',
      'Implemented end-to-end application security including SSL pinning, root detection, emulator detection, and token-based authentication, achieving zero critical security vulnerabilities in production.',
      'Built Node.js backend APIs with PostgreSQL integration, handling 50+ endpoints across user management, reporting, and file operations.',
      'Integrated Firebase Cloud Messaging for real-time push notifications, lazy loading for performance optimization, and a multi-file upload pipeline supporting 10+ file formats.',
    ],
    tags: [
      'Flutter',
      'Dart',
      'Application Security',
      'Node.js',
      'PostgreSQL',
      'Firebase',
    ],
  },
];

export const education = {
  period: '2020 - 2024',
  degree: 'B.Tech, Information Technology',
  school: 'Maharaja Agrasen Institute of Technology, Delhi',
  detail: 'CGPA: 8.13 / 10',
  bullets: [
    'Relevant computer science foundations: OOP, DBMS, and Data Structures & Algorithms.',
  ],
  tags: ['C++', 'Python', 'OOP', 'DBMS', 'Data Structures & Algorithms'],
};

export const projects = [
  {
    icon: '🚨',
    color: 'blue',
    title: 'Incident Reporting & Monitoring Application',
    badge: 'Enterprise',
    badgeType: 'conf',
    stack: ['Flutter', 'Node.js', 'Firebase', 'SQLite', 'REST APIs'],
    desc: 'Secure incident management platform with real-time Firebase notifications, interactive incident maps, severity tracking, offline support, and stakeholder updates.',
    features: [
      'Interactive map with color-coded Minor, Major, and Critical severity levels and multi-criteria filtering',
      'SSL pinning, signature verification, token-based authentication, and SQLite offline support',
      'Multi-file upload supporting 10+ file types with progress tracking and memory-optimized handling, reducing documentation time by 40%',
      'Email-sharing feature with grouped recipient selection sourced from a live recipients API',
    ],
    metric: null,
    noLinkLabel: 'Confidential',
    link: null,
  },
  {
    icon: '📊',
    color: 'purple',
    title: 'Sales Management System',
    badge: 'Live Project',
    badgeType: 'demo',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    desc: 'Full-stack sales and inventory management platform for tracking products, purchases, invoices, dashboard metrics, and stock status.',
    features: [
      'Product and inventory management with stock status',
      'Invoice and purchase tracking workflow',
      'Dashboard analytics for sales and inventory insights',
    ],
    metric: null,
    link: 'https://salesmanagementfrontend.vercel.app/',
    linkLabel: 'View Live',
  },
  {
    icon: '💳',
    color: 'green',
    title: 'UPI Expense Tracker',
    badge: 'AI-Powered',
    badgeType: 'demo',
    stack: [
      'Android',
      'Kotlin',
      'Flutter',
      'Dart',
      'Riverpod',
      'Drift / SQLite',
      'Google Sheets',
      'Grok API',
    ],
    desc: 'Expense tracking application with real-time UPI SMS and payment-notification parsing, offline-first transaction processing, Google Sheets sync, and an AI-powered expense assistant.',
    features: [
      'Implemented real-time UPI SMS and payment-notification parsing with duplicate transaction detection',
      'Built offline-first transaction processing and local expense organization using Drift / SQLite',
      'Integrated Google Sheets synchronization',
      'Added a Grok-powered LLM expense agent for natural-language spending analysis and AI-assisted transaction queries',
    ],
    metric: null,
    link: null,
    noLinkLabel: 'Personal Project',
  },
  {
    icon: '💬',
    color: 'green',
    title: 'Motivational Quotes App',
    badge: 'Demo Available',
    badgeType: 'demo',
    stack: ['Flutter', 'REST API'],
    desc: 'A lightweight Flutter app that fetches and displays motivational quotes dynamically via API integration with smooth, clean UI.',
    features: [
      'Dynamic API-driven content',
      'Clean, minimal Flutter UI',
      'Lightweight & fast performance',
    ],
    metric: null,
    link: 'https://www.loom.com/share/8a823591eac947a9b0c78d0a6c1c12b3',
    linkLabel: '▶ Watch Demo',
  },
  {
    icon: '🏢',
    color: 'purple',
    title: 'CRM Application',
    badge: 'Confidential',
    badgeType: 'conf',
    stack: ['Flutter', 'Node.js', 'PostgreSQL'],
    desc: 'Full-featured Flutter CRM system built under NDA for managing leads, opportunities, accounts, and products with role-based access and secure backend.',
    features: [
      'Lead & opportunity pipeline tracking',
      'Role-based access control',
      'Secure Node.js + PostgreSQL backend',
    ],
    metric: null,
    noLinkLabel: '🔒 Under NDA',
    link: null,
  },
  {
    icon: '📸',
    color: 'amber',
    title: 'Smart Screenshot Manager',
    badge: 'Personal Project',
    badgeType: 'personal',
    stack: ['Android', 'Kotlin', 'Flutter'],
    desc: 'Android utility app that automatically manages and cleans up screenshots to reduce storage clutter and improve device storage efficiency.',
    features: [
      'Implemented an automated cleanup scheduler with background processing and configurable rules',
      'Developed background services for efficient screenshot detection and file management',
      'Built storage optimization logic with minimal user intervention',
    ],
    metric: null,
    link: 'https://drive.google.com/file/d/1gAs0u3NCUvNcw_edGyA7i3rQ-IKj-HW0/view?usp=sharing',
    linkLabel: '▶ Watch Demo',
  },
];

export const certifications = [
  {
    name: 'Microsoft Certified: Azure Fundamentals (AZ-900)',
    issuer: 'Microsoft',
    icon: '☁️',
  },
];

export const achievements = [
  {
    title: 'TCS CodeVita Season 11',
    detail:
      'Qualified Round 1 with Rank 2740 out of 100,000+ global participants; solved 200+ problems spanning arrays, graphs, dynamic programming, and system design.',
    icon: '🏆',
  },
];

export const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#resume', label: 'Resume' },
  { href: '#contact', label: 'Contact' },
];