import { PROJECT_IMAGES } from './projectImages';

export interface Project {
  id: string;
  name: string;
  subtitle: string;
  category: 'Mobile App' | 'Personal Project' | 'College Project';
  affiliation: string;
  description: string;
  contribution: string;
  highlights: string[];
  technologies: string[];
  caseStudyUrl?: string;
  githubUrl?: string;
  accentColor: string;
  mockupType: 'booking' | 'finance' | 'learning' | 'voice' | 'incident' | 'automation';
  screenshots?: string[];
}

export interface SkillCategory {
  id: string;
  label: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score?: string;
}

export const PROFILE = {
  name: 'FIBIN ALI N',
  shortName: 'Fibin Ali',
  title: 'Flutter Developer',
  secondaryTitle: 'Security Analyst',
  location: 'Kerala, India',
  email: 'fibinali2004@gmail.com',
  phone: '+91 7510336590',
  github: 'https://github.com/fibinali',
  linkedin: 'https://linkedin.com/in/fibin-ali-2a7a16297/',
  resumeUrl: `${import.meta.env.BASE_URL}Fibin_Ali_Flutter_Developer_Resume.pdf`,
  summary:
    'Flutter Developer and Security Analyst with 1+ year of professional experience building cross-platform mobile applications across hotel booking, e-learning, personal finance, incident management, and AI voice domains. Skilled in Flutter, Dart, Clean Architecture, BLoC, REST and GraphQL integration, Stripe, Firebase, and real-time voice application interfaces.',
  aboutParagraphs: [
    'I am a Flutter Developer based in Kerala, India, with a Diploma in Computer Engineering from Seethi Sahib Memorial Polytechnic College, Tirur (CGPA: 8.82). Currently working at Zoftcares Pvt. Ltd., I build and maintain production cross-platform mobile applications.',
    'My engineering approach centers on Clean Architecture, predictable state management with BLoC (alongside GetX and Provider where required), and resilient API integrations across REST, GraphQL, WebRTC, and WebSockets.',
    'Alongside mobile development, I perform web and API security testing—analyzing OWASP Top 10 risks, authentication and authorization flows, IDOR, and SQL injection—which helps me write safer, more defensive client-side code.'
  ],
  metrics: [
    { label: 'Experience', value: '1+ Yr', detail: 'Production Flutter & Security' },
    { label: 'Architecture', value: '30+', detail: 'Domain Use Cases in Stavoya' },
    { label: 'Security', value: '10+', detail: 'Vulnerabilities Found & Reported' },
    { label: 'Projects', value: '6', detail: 'Mobile Apps Built' },
  ],
};

export const EXPERIENCE = [
  {
    company: 'Zoftcares Pvt. Ltd.',
    role: 'Flutter Developer & Security Analyst',
    period: 'May 2025 – Present',
    location: 'Kerala, India',
    highlights: [
      'Develop and maintain cross-platform mobile applications for booking, incident management, learning, and AI voice workflows using Flutter and Dart.',
      'Build application features using Clean Architecture and BLoC, with GetX and Provider where required.',
      'Integrate REST and GraphQL APIs; implement Stripe payments, Firebase push notifications, and deep linking.',
      'Prepare release builds and support internal and closed testing through Google Play Console.',
      'Test authentication, authorization, and common OWASP Top 10 risks across web applications and APIs; review requests, responses, and application behavior and communicate findings to developers.',
      'Identified 10+ vulnerabilities in a hotel booking platform, mainly IDOR and authentication bypass, and reported them for remediation.',
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    label: 'Programming Languages',
    items: ['Dart', 'Python', 'Go', 'C', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    id: 'mobile',
    label: 'Mobile Development',
    items: ['Flutter', 'Dart', 'Android Studio', 'Google Play Console'],
  },
  {
    id: 'state',
    label: 'State Management',
    items: ['Clean Architecture', 'Feature-based Structure', 'BLoC', 'GetX', 'Provider'],
  },
  {
    id: 'backend-apis',
    label: 'Backend & APIs',
    items: [
      'REST API',
      'GraphQL',
      'Stripe',
      'Firebase Cloud Messaging',
      'Deep Linking',
      'WebRTC',
      'WebSockets',
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    items: ['Firebase', 'Cloud Firestore', 'SQLite', 'PostgreSQL'],
  },
  {
    id: 'tools',
    label: 'Development Tools',
    items: ['Git', 'GitHub', 'Docker', 'Android Studio', 'Google Play Console'],
  },
  {
    id: 'other',
    label: 'Other Technologies',
    items: [
      'Burp Suite',
      'Nmap',
      'Kali Linux',
      'Metasploit',
      'OWASP Top 10',
      'PortSwigger Web Security Academy',
      'TryHackMe',
      'Hack The Box',
      'HTTP/HTTPS',
      'TCP/IP',
      'DNS',
      'AI/LLM Fundamentals',
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'stavoya',
    name: 'Stavoya',
    subtitle: 'Hotel Booking & Rental App',
    category: 'Mobile App',
    affiliation: 'Zoftcares',
    description:
      'A PropTech booking application for property discovery, availability checks, reservations, and stay extensions.',
    contribution:
      'Developed the Flutter mobile frontend with Clean Architecture and BLoC, integrating Stripe payment-sheet checkout, Google Maps discovery, and REST APIs.',
    highlights: [
      'Implemented booking workflows, dynamic pricing, wishlists, Stripe payment-sheet checkout, and digital invoice generation.',
      'Integrated Google Maps property discovery, Firebase notifications, and deep linking.',
      'Structured the application with Clean Architecture and more than 30 domain use cases, entities, and repository contracts.',
    ],
    technologies: ['Flutter', 'Dart', 'Clean Architecture', 'BLoC', 'Stripe', 'Google Maps', 'REST API', 'Firebase'],
    caseStudyUrl: 'https://fibinali.github.io/projects/stavoya/',
    accentColor: '#6366f1',
    mockupType: 'booking',
    screenshots: PROJECT_IMAGES.stavoya,
  },
  {
    id: 'where-money-goes',
    name: 'Where Money Goes',
    subtitle: 'Personal Finance App',
    category: 'Personal Project',
    affiliation: 'Personal Project',
    description:
      'A cross-platform personal finance app for tracking income, expenses, budgets, and financial activity.',
    contribution:
      'Designed and developed the full Flutter application, Firebase Auth, Cloud Firestore real-time sync, and Firestore security rules.',
    highlights: [
      'Implemented authentication, transaction management, category-based analytics, and interactive charts.',
      'Added real-time cloud synchronization with Cloud Firestore and user-level data isolation through Firestore security rules.',
      'Used Clean Architecture, BLoC, declarative routing (go_router), and dependency injection.',
    ],
    technologies: ['Flutter', 'Dart', 'Clean Architecture', 'BLoC', 'Firebase Auth', 'Cloud Firestore', 'go_router', 'fl_chart'],
    caseStudyUrl: 'https://fibinali.github.io/projects/where-money-goes/',
    accentColor: '#10b981',
    mockupType: 'finance',
    screenshots: PROJECT_IMAGES.where_money_goes,
  },
  {
    id: 'aigosys',
    name: 'Aigosys',
    subtitle: 'Learning App',
    category: 'Mobile App',
    affiliation: 'Zoftcares',
    description:
      'A student-focused learning platform featuring video lessons, articles, timed quizzes, and course review sheets.',
    contribution:
      'Developed the Flutter mobile frontend backed by a Go REST API (backend developed by the backend team).',
    highlights: [
      'Implemented course discovery and learning experiences across video lessons, articles, timed quizzes, and course review sheets.',
      'Built student progress tracking, learning analytics interfaces, Firebase push notifications, and deep linking.',
      'Applied Clean Architecture and BLoC, with network fallback handling for server-error and offline states.',
    ],
    technologies: ['Flutter', 'Dart', 'Clean Architecture', 'BLoC', 'Cloudflare Stream', 'Dio', 'Firebase', 'Go REST API'],
    caseStudyUrl: 'https://fibinali.github.io/projects/aigosys/',
    accentColor: '#3b82f6',
    mockupType: 'learning',
    screenshots: PROJECT_IMAGES.aigosys,
  },
  {
    id: 'zyli',
    name: 'Zyli',
    subtitle: 'AI Voice Assistant App',
    category: 'Mobile App',
    affiliation: 'Zoftcares',
    description:
      'A real-time conversational AI voice assistant with live voice sessions and streaming transcriptions.',
    contribution:
      'Developed the Flutter interface, live voice session states, WebRTC peer connections, and WebSocket signaling.',
    highlights: [
      'Implemented UI states for live voice sessions, streaming transcriptions, connection status, and call controls.',
      'Worked with WebRTC peer connections and WebSocket signaling, including audio-session configuration and acoustic echo cancellation support.',
      'Built responsive voice interaction screens and animated visual elements for the live assistant experience.',
    ],
    technologies: ['Flutter', 'Dart', 'Clean Architecture', 'BLoC', 'WebRTC', 'WebSockets', 'Audio DSP'],
    caseStudyUrl: 'https://fibinali.github.io/projects/zyli/',
    accentColor: '#ec4899',
    mockupType: 'voice',
    screenshots: PROJECT_IMAGES.zyli,
  },
  {
    id: 'aitiq',
    name: 'Aitiq',
    subtitle: 'Incident Management App',
    category: 'Mobile App',
    affiliation: 'Zoftcares',
    description:
      'An incident management mobile application for creating, tracking, and managing incident records in real time.',
    contribution:
      'Built Flutter features consuming GraphQL queries and mutations, state handling, and push notifications.',
    highlights: [
      'Built Flutter features for creating, tracking, and managing incident records through GraphQL queries and mutations.',
      'Implemented state handling, incident update notifications, and interface animations.',
    ],
    technologies: ['Flutter', 'Dart', 'GraphQL', 'BLoC', 'GetX', 'Provider', 'Firebase Cloud Messaging'],
    accentColor: '#f59e0b',
    mockupType: 'incident',
  },
  {
    id: 'silent-companion',
    name: 'Silent Companion',
    subtitle: 'Android Automation App',
    category: 'College Project',
    affiliation: 'College Project',
    description:
      'An Android automation application that switches a phone to silent mode based on user-defined schedules and location.',
    contribution:
      'Designed and built the native Android application in Java with SQLite persistence and Location Services.',
    highlights: [
      'Developed an Android application that automatically switches a phone to silent mode based on user-defined schedules and location.',
    ],
    technologies: ['Android', 'Java', 'XML', 'SQLite', 'Location Services'],
    accentColor: '#06b6d4',
    mockupType: 'automation',
  },
];

export interface SecurityProject {
  id: string;
  name: string;
  subtitle: string;
  affiliation: string;
  highlights: string[];
  tags: string[];
}

export const SECURITY_PROJECTS: SecurityProject[] = [
  {
    id: 'stavoya-security',
    name: 'Stavoya',
    subtitle: 'API & Booking Workflow Security Testing',
    affiliation: 'Zoftcares',
    highlights: [
      'Tested REST APIs and booking workflows for authentication and authorization weaknesses.',
      'Identified 10+ vulnerabilities, mainly IDOR and authentication bypass, and reported them to the development team for fixes.',
    ],
    tags: ['REST API', 'IDOR', 'Auth Bypass', 'Access Control'],
  },
  {
    id: 'aitiq-security',
    name: 'Aitiq',
    subtitle: 'GraphQL API Security Testing',
    affiliation: 'Zoftcares',
    highlights: [
      'Tested GraphQL queries and mutations for authentication and authorization weaknesses.',
      'Reviewed incident-management workflows for OWASP Top 10 issues, including SQL injection and XSS.',
    ],
    tags: ['GraphQL', 'OWASP Top 10', 'SQL Injection', 'XSS'],
  },
  {
    id: 'sharjah-press-club',
    name: 'Sharjah Press Club',
    subtitle: 'Web Security Testing',
    affiliation: 'Zoftcares',
    highlights: [
      'Reviewed updated web application functionality after development changes.',
      'Documented security observations and provided remediation recommendations to developers.',
    ],
    tags: ['Web Security', 'Vulnerability Assessment', 'Remediation'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Diploma in Computer Engineering',
    institution: 'Seethi Sahib Memorial Polytechnic College, Tirur',
    period: '2022 – 2025',
    score: 'CGPA: 8.82',
  },
  {
    degree: 'Higher Secondary Education',
    institution: 'GHSS Areekode',
    period: '2020 – 2022',
  },
  {
    degree: 'High School (SSLC)',
    institution: 'GHSS Areekode',
    period: '2019 – 2020',
  },
];
