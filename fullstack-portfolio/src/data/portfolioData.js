export const PROFILE = {
  name: 'Alex Morgan',
  initials: 'AM',
  role: 'Full Stack Developer',
  experience: '2.5+ Years',
  location: 'Mumbai, India (Open to Remote)',
  email: 'alex.morgan.dev@example.com',
  phone: '+91 98765 43210',
  github: 'https://github.com/yourusername',
  linkedin: 'https://linkedin.com/in/yourusername',
  website: 'https://yourportfolio.dev',
  availability: 'Open to Full-Time & Freelance Roles',
  headline: 'Building fast, scalable web applications from database schema to pixel-perfect UI.',
  summary:
    'Full Stack Developer with 2.5+ years of hands-on experience designing, developing, and deploying production-grade web applications using React, Next.js, Node.js, MySQL, and MongoDB. Passionate about clean architecture, API performance, and intuitive user interfaces.',
  // Optional: drop your own PDF in /public/resume.pdf and set this to '/resume.pdf'
  staticResumeUrl: '',
};

export const INITIAL_SKILLS = [
  { id: 'react', name: 'React.js', category: 'Frontend', level: 92, core: true },
  { id: 'nextjs', name: 'Next.js', category: 'Frontend', level: 88, core: true },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'Frontend', level: 90, core: false },
  { id: 'javascript', name: 'JavaScript (ES6+)', category: 'Frontend', level: 92, core: false },
  { id: 'nodejs', name: 'Node.js', category: 'Backend', level: 90, core: true },
  { id: 'express', name: 'Express.js', category: 'Backend', level: 88, core: false },
  { id: 'rest', name: 'REST APIs & Auth (JWT)', category: 'Backend', level: 89, core: false },
  { id: 'mysql', name: 'MySQL', category: 'Database', level: 86, core: true },
  { id: 'mongodb', name: 'MongoDB', category: 'Database', level: 87, core: true },
  { id: 'git', name: 'Git & GitHub', category: 'Tools', level: 88, core: false },
];

export const PROJECTS = [
  {
    id: 'saas-analytics',
    title: 'PulseMetrics — SaaS Analytics Platform',
    category: 'Full Stack',
    tagline: 'Real-time revenue, funnel, and customer retention dashboard for B2B teams.',
    description:
      'Engineered an end-to-end multi-tenant analytics platform capable of ingesting high-frequency webhook events, aggregating metrics in MySQL, and rendering sub-second interactive charts in Next.js.',
    tech: ['Next.js', 'React', 'Node.js', 'MySQL', 'Tailwind CSS'],
    highlights: [
      'Designed normalized MySQL schemas with composite indexing, cutting dashboard query times by 62%.',
      'Built role-based access control (RBAC) with JWT refresh token rotation and Express middleware.',
      'Implemented server-side rendering (SSR) and incremental caching for fast initial loads.',
    ],
    liveUrl: 'https://example.com/pulsemetrics',
    repoUrl: 'https://github.com/yourusername/pulsemetrics',
    metrics: '62% faster queries • 10k+ daily events',
  },
  {
    id: 'commerce-hub',
    title: 'CartFlow — Headless E-Commerce Engine',
    category: 'Full Stack',
    tagline: 'High-conversion storefront with dynamic inventory, cart sync, and admin CMS.',
    description:
      'Full-stack e-commerce suite featuring a Next.js storefront, Node.js order orchestration service, and MongoDB product catalog with faceted search and Stripe checkout integration.',
    tech: ['React', 'Next.js', 'Node.js', 'MongoDB', 'Express.js'],
    highlights: [
      'Structured flexible MongoDB document schemas for multi-variant SKUs and fast text search.',
      'Created an admin panel for real-time stock tracking, coupon generation, and order fulfillment.',
      'Optimized Core Web Vitals to 95+ Lighthouse performance score.',
    ],
    liveUrl: 'https://example.com/cartflow',
    repoUrl: 'https://github.com/yourusername/cartflow',
    metrics: '95+ Lighthouse • Full Admin CMS',
  },
  {
    id: 'collab-board',
    title: 'SprintSync — Agile Project Tracker',
    category: 'Frontend',
    tagline: 'Kanban workflow and sprint planning tool with keyboard-first navigation.',
    description:
      'Modern collaborative workspace built in React with optimistic UI updates, drag-and-drop issue boards, custom filters, and dark/light theme support.',
    tech: ['React', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    highlights: [
      'Built reusable component primitives and custom hooks for optimistic state synchronization.',
      'Implemented advanced multi-filter search across assignees, priorities, and sprint cycles.',
      'Reduced unnecessary component re-renders by 40% via memoization and state normalization.',
    ],
    liveUrl: 'https://example.com/sprintsync',
    repoUrl: 'https://github.com/yourusername/sprintsync',
    metrics: '40% fewer re-renders • Responsive UI',
  },
  {
    id: 'api-gateway',
    title: 'VaultAPI — Multi-Database Auth & Billing Service',
    category: 'Backend',
    tagline: 'Production-ready Node.js microservice for authentication, rate limiting, and invoicing.',
    description:
      'Modular Express & Node.js backend service bridging transactional MySQL billing records with MongoDB audit logs, complete with Swagger documentation and automated tests.',
    tech: ['Node.js', 'Express.js', 'MySQL', 'MongoDB', 'REST APIs'],
    highlights: [
      'Combined ACID-compliant MySQL transactions for billing with MongoDB TTL collections for audit trails.',
      'Implemented sliding-window rate limiting, request validation, and centralized error handling.',
      'Documented 35+ endpoints with OpenAPI/Swagger for seamless frontend integration.',
    ],
    liveUrl: 'https://example.com/vaultapi',
    repoUrl: 'https://github.com/yourusername/vaultapi',
    metrics: '35+ REST Endpoints • Dual-DB Architecture',
  },
];

export const EXPERIENCE = [
  {
    id: 'exp-1',
    role: 'Full Stack Developer',
    company: 'TechNova Solutions',
    period: 'May 2024 — Present',
    location: 'Mumbai, India',
    summary:
      'Leading frontend and backend feature delivery across customer-facing SaaS products using React, Next.js, Node.js, MySQL, and MongoDB.',
    achievements: [
      'Architected and shipped 4 major Next.js & Node.js modules serving 25,000+ monthly active users.',
      'Optimized slow MySQL reporting queries and introduced pagination, reducing average API latency from 820ms to 190ms.',
      'Built reusable React component libraries with Tailwind CSS, cutting new UI feature turnaround time by 35%.',
      'Integrated MongoDB aggregation pipelines for real-time activity feeds and notification workflows.',
    ],
    tech: ['React', 'Next.js', 'Node.js', 'MySQL', 'MongoDB'],
  },
  {
    id: 'exp-2',
    role: 'Junior Full Stack Developer',
    company: 'PixelCraft Digital',
    period: 'Jun 2023 — Apr 2024',
    location: 'Remote / Hybrid',
    summary:
      'Developed full-stack web applications, RESTful APIs, and responsive dashboards for startup and mid-market clients.',
    achievements: [
      'Built responsive React interfaces and integrated 40+ Node.js/Express REST endpoints with JWT authentication.',
      'Migrated legacy jQuery views to modular React components, improving page load speed by 45%.',
      'Designed relational MySQL tables and MongoDB collections for client CRM and inventory apps.',
      'Collaborated in Agile sprints, code reviews, and CI/CD deployments.',
    ],
    tech: ['React', 'Node.js', 'Express.js', 'MySQL', 'MongoDB'],
  },
];

export const EDUCATION = [
  {
    degree: 'B.Tech / B.E. in Computer Science & Engineering',
    institution: 'University of Mumbai',
    period: '2019 — 2023',
    details: 'Focused on Data Structures, Database Management Systems, Web Technologies, and Software Engineering.',
  },
];
