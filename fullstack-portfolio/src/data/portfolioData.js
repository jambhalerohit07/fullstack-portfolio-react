// export const PROFILE = {
//   name: 'Rohit Jambhale',
//   initials: 'AM',
//   role: 'Full Stack Developer',
//   experience: '2.5+ Years',
//   location: 'Mumbai, India (Open to Remote)',
//   email: 'jambhalerohit07@gmail.com',
//   phone: '+91 98765 43210',
//   github: 'https://github.com/yourusername',
//   linkedin: 'https://linkedin.com/in/yourusername',
//   website: 'https://yourportfolio.dev',
//   availability: 'Open to Full-Time & Freelance Roles',
//   headline: 'Building fast, scalable web applications from database schema to pixel-perfect UI.',
//   summary:
//     'Full Stack Developer with 2.5+ years of hands-on experience designing, developing, and deploying production-grade web applications using React, Next.js, Node.js, MySQL, and MongoDB. Passionate about clean architecture, API performance, and intuitive user interfaces.',
//   // Optional: drop your own PDF in /public/resume.pdf and set this to '/resume.pdf'
//   staticResumeUrl: '',
// };

// export const INITIAL_SKILLS = [
//   { id: 'react', name: 'React.js', category: 'Frontend', level: 92, core: true },
//   { id: 'nextjs', name: 'Next.js', category: 'Frontend', level: 88, core: true },
//   { id: 'tailwind', name: 'Tailwind CSS', category: 'Frontend', level: 90, core: false },
//   { id: 'javascript', name: 'JavaScript (ES6+)', category: 'Frontend', level: 92, core: false },
//   { id: 'nodejs', name: 'Node.js', category: 'Backend', level: 90, core: true },
//   { id: 'express', name: 'Express.js', category: 'Backend', level: 88, core: false },
//   { id: 'rest', name: 'REST APIs & Auth (JWT)', category: 'Backend', level: 89, core: false },
//   { id: 'mysql', name: 'MySQL', category: 'Database', level: 86, core: true },
//   { id: 'mongodb', name: 'MongoDB', category: 'Database', level: 87, core: true },
//   { id: 'git', name: 'Git & GitHub', category: 'Tools', level: 88, core: false },
// ];

// export const PROJECTS = [
//   {
//     id: 'saas-analytics',
//     title: 'PulseMetrics — SaaS Analytics Platform',
//     category: 'Full Stack',
//     tagline: 'Real-time revenue, funnel, and customer retention dashboard for B2B teams.',
//     description:
//       'Engineered an end-to-end multi-tenant analytics platform capable of ingesting high-frequency webhook events, aggregating metrics in MySQL, and rendering sub-second interactive charts in Next.js.',
//     tech: ['Next.js', 'React', 'Node.js', 'MySQL', 'Tailwind CSS'],
//     highlights: [
//       'Designed normalized MySQL schemas with composite indexing, cutting dashboard query times by 62%.',
//       'Built role-based access control (RBAC) with JWT refresh token rotation and Express middleware.',
//       'Implemented server-side rendering (SSR) and incremental caching for fast initial loads.',
//     ],
//     liveUrl: 'https://example.com/pulsemetrics',
//     repoUrl: 'https://github.com/yourusername/pulsemetrics',
//     metrics: '62% faster queries • 10k+ daily events',
//   },
//   {
//     id: 'commerce-hub',
//     title: 'CartFlow — Headless E-Commerce Engine',
//     category: 'Full Stack',
//     tagline: 'High-conversion storefront with dynamic inventory, cart sync, and admin CMS.',
//     description:
//       'Full-stack e-commerce suite featuring a Next.js storefront, Node.js order orchestration service, and MongoDB product catalog with faceted search and Stripe checkout integration.',
//     tech: ['React', 'Next.js', 'Node.js', 'MongoDB', 'Express.js'],
//     highlights: [
//       'Structured flexible MongoDB document schemas for multi-variant SKUs and fast text search.',
//       'Created an admin panel for real-time stock tracking, coupon generation, and order fulfillment.',
//       'Optimized Core Web Vitals to 95+ Lighthouse performance score.',
//     ],
//     liveUrl: 'https://example.com/cartflow',
//     repoUrl: 'https://github.com/yourusername/cartflow',
//     metrics: '95+ Lighthouse • Full Admin CMS',
//   },
//   {
//     id: 'collab-board',
//     title: 'SprintSync — Agile Project Tracker',
//     category: 'Frontend',
//     tagline: 'Kanban workflow and sprint planning tool with keyboard-first navigation.',
//     description:
//       'Modern collaborative workspace built in React with optimistic UI updates, drag-and-drop issue boards, custom filters, and dark/light theme support.',
//     tech: ['React', 'Tailwind CSS', 'Node.js', 'MongoDB'],
//     highlights: [
//       'Built reusable component primitives and custom hooks for optimistic state synchronization.',
//       'Implemented advanced multi-filter search across assignees, priorities, and sprint cycles.',
//       'Reduced unnecessary component re-renders by 40% via memoization and state normalization.',
//     ],
//     liveUrl: 'https://example.com/sprintsync',
//     repoUrl: 'https://github.com/yourusername/sprintsync',
//     metrics: '40% fewer re-renders • Responsive UI',
//   },
//   {
//     id: 'api-gateway',
//     title: 'VaultAPI — Multi-Database Auth & Billing Service',
//     category: 'Backend',
//     tagline: 'Production-ready Node.js microservice for authentication, rate limiting, and invoicing.',
//     description:
//       'Modular Express & Node.js backend service bridging transactional MySQL billing records with MongoDB audit logs, complete with Swagger documentation and automated tests.',
//     tech: ['Node.js', 'Express.js', 'MySQL', 'MongoDB', 'REST APIs'],
//     highlights: [
//       'Combined ACID-compliant MySQL transactions for billing with MongoDB TTL collections for audit trails.',
//       'Implemented sliding-window rate limiting, request validation, and centralized error handling.',
//       'Documented 35+ endpoints with OpenAPI/Swagger for seamless frontend integration.',
//     ],
//     liveUrl: 'https://example.com/vaultapi',
//     repoUrl: 'https://github.com/yourusername/vaultapi',
//     metrics: '35+ REST Endpoints • Dual-DB Architecture',
//   },
// ];

// export const EXPERIENCE = [
//   {
//     id: 'exp-1',
//     role: 'Full Stack Developer',
//     company: 'TechNova Solutions',
//     period: 'May 2024 — Present',
//     location: 'Mumbai, India',
//     summary:
//       'Leading frontend and backend feature delivery across customer-facing SaaS products using React, Next.js, Node.js, MySQL, and MongoDB.',
//     achievements: [
//       'Architected and shipped 4 major Next.js & Node.js modules serving 25,000+ monthly active users.',
//       'Optimized slow MySQL reporting queries and introduced pagination, reducing average API latency from 820ms to 190ms.',
//       'Built reusable React component libraries with Tailwind CSS, cutting new UI feature turnaround time by 35%.',
//       'Integrated MongoDB aggregation pipelines for real-time activity feeds and notification workflows.',
//     ],
//     tech: ['React', 'Next.js', 'Node.js', 'MySQL', 'MongoDB'],
//   },
//   {
//     id: 'exp-2',
//     role: 'Junior Full Stack Developer',
//     company: 'PixelCraft Digital',
//     period: 'Jun 2023 — Apr 2024',
//     location: 'Remote / Hybrid',
//     summary:
//       'Developed full-stack web applications, RESTful APIs, and responsive dashboards for startup and mid-market clients.',
//     achievements: [
//       'Built responsive React interfaces and integrated 40+ Node.js/Express REST endpoints with JWT authentication.',
//       'Migrated legacy jQuery views to modular React components, improving page load speed by 45%.',
//       'Designed relational MySQL tables and MongoDB collections for client CRM and inventory apps.',
//       'Collaborated in Agile sprints, code reviews, and CI/CD deployments.',
//     ],
//     tech: ['React', 'Node.js', 'Express.js', 'MySQL', 'MongoDB'],
//   },
// ];

// export const EDUCATION = [
//   {
//     degree: 'B.Tech / B.E. in Computer Science & Engineering',
//     institution: 'University of Mumbai',
//     period: '2019 — 2023',
//     details: 'Focused on Data Structures, Database Management Systems, Web Technologies, and Software Engineering.',
//   },
// ];

export const PROFILE = {
    name: "Rohit Jambhale",
    initials: "RJ",
    role: "Full Stack Developer",
    experience: "2.5+ Years",
    location: "Navi Mumbai, India",
    email: "jambhalerohit07@gmail.com",
    phone: "+91 9922630699",
    github: "https://github.com/jambhalerohit07",
    linkedin: "https://www.linkedin.com/in/rohitjambhale",
    website: "https://github.com/jambhalerohit07",
    availability: "Open to Full-Time & Freelance Roles",
    headline:
        "Designing, developing, and maintaining scalable web applications across React.js, Next.js, Node.js, Express.js, and SQL databases.",
    summary:
        "Full Stack Developer with 2.5+ years of experience designing, developing, and maintaining scalable web applications using React.js, Next.js, Node.js, Express.js, and SQL databases. Experienced in building end-to-end solutions including frontend development, REST API design, authentication, database management, and cloud deployment. Strong expertise in developing role-based applications, payment systems, ERP solutions, and secure API integrations." /* Optional: copy Rohit_Jambhale.pdf into public/resume.pdf and set this to '/resume.pdf' staticResumeUrl: '',*/,
};
export const INITIAL_SKILLS = [
  /* Frontend*/ {
        id: "react",
        name: "React.js",
        category: "Frontend",
        level: 94,
        core: true,
    },
    {
        id: "nextjs",
        name: "Next.js",
        category: "Frontend",
        level: 88,
        core: true,
    },
    {
        id: "javascript",
        name: "JavaScript (ES6+)",
        category: "Frontend",
        level: 92,
        core: true,
    },
    {
        id: "typescript",
        name: "TypeScript",
        category: "Frontend",
        level: 85,
        core: false,
    },
    {
        id: "redux-zustand",
        name: "Redux Toolkit / Zustand",
        category: "Frontend",
        level: 90,
        core: false,
    },
    {
        id: "react-query",
        name: "React Query",
        category: "Frontend",
        level: 88,
        core: false,
    },
    {
        id: "tailwind",
        name: "Tailwind CSS",
        category: "Frontend",
        level: 90,
        core: false,
    },
    {
        id: "mui-bootstrap",
        name: "Material UI & Bootstrap",
        category: "Frontend",
        level: 86,
        core: false,
    },
    {
        id: "html-css",
        name: "HTML5 & CSS3",
        category: "Frontend",
        level: 92,
        core: false,
    },
  /* Backend */ {
        id: "nodejs",
        name: "Node.js",
        category: "Backend",
        level: 88,
        core: true,
    },
    {
        id: "express",
        name: "Express.js",
        category: "Backend",
        level: 87,
        core: false,
    },
    {
        id: "rest-api",
        name: "REST APIs & Axios",
        category: "Backend",
        level: 92,
        core: false,
    },
    {
        id: "auth-rbac",
        name: "JWT Auth & RBAC",
        category: "Backend",
        level: 90,
        core: false,
    },
    { id: "redis", name: "Redis", category: "Backend", level: 80, core: false },
  /* Database */ {
        id: "sql-mysql",
        name: "SQL / MySQL",
        category: "Database",
        level: 86,
        core: true,
    },
    {
        id: "mongodb",
        name: "MongoDB",
        category: "Database",
        level: 84,
        core: true,
    },
  /* Tools*/ {
        id: "git-github",
        name: "Git, GitHub & Bitbucket",
        category: "Tools",
        level: 90,
        core: false,
    },
    {
        id: "testing",
        name: "Jest & ESLint",
        category: "Tools",
        level: 84,
        core: false,
    },
    {
        id: "postman-jenkins",
        name: "Postman & Jenkins",
        category: "Tools",
        level: 85,
        core: false,
    },
];
export const PROJECTS = [
    {
        id: "employee-benefits-portal",
        title: "Employee Benefits & Health Insurance Portal",
        category: "Frontend",
        tagline:
            "Role-based employee and HR/Admin platform for managing insurance policies, enrollments, and claims.",
        description:
            "Built a data-driven employee benefits and health insurance portal with protected role-based dashboards, dynamic enrollment forms, and high-performance searchable tables synchronized with backend REST APIs.",
        tech: [
            "JavaScript",
            "React.js",
            "Redux Toolkit",
            "Vite",
            "REST APIs",
            "JWT",
            "React Query",
        ],
        highlights: [
            "Integrated RESTful APIs using Axios to retrieve and update employee profiles, insurance policies, enrollment details, and claim information.",
            "Built employee and HR/Admin dashboards with role-based access control (RBAC) and protected routes.",
            "Developed dynamic forms with client-side validation for employee enrollment, dependent management, and benefits updates.",
            "Implemented searchable, filterable, and paginated data tables for employee records, insurance policies, and claims.",
            "Optimized application performance using reusable components, lazy loading, and code splitting.",
        ],
        liveUrl: "https://github.com/jambhalerohit07",
        repoUrl: "https://github.com/jambhalerohit07",
        metrics: "RBAC Dashboards • Lazy Loading & Code Splitting",
    },
    {
        id: "apix-verification-gateway",
        title: "Apix — Verification API Gateway",
        category: "Frontend",
        tagline:
            "Real-time verification and API response dashboard built for merchant operations.",
        description:
            "Enhanced an interactive merchant dashboard for monitoring live verification workflows and API response data, backed by reusable UI primitives and optimized rendering.",
        tech: [
            "React.js",
            "Material UI",
            "Tailwind CSS",
            "REST APIs",
            "Redux",
            "Async Thunk",
        ],
        highlights: [
            "Enhanced interactive dashboards to display real-time verification and API response data, improving visibility for merchant operations.",
            "Developed reusable and scalable UI components using Material UI and Tailwind CSS for consistency and faster feature delivery.",
            "Improved overall frontend performance and user experience by optimizing data rendering and minimizing unnecessary re-renders.",
        ],
        liveUrl: "https://github.com/jambhalerohit07",
        repoUrl: "https://github.com/jambhalerohit07",
        metrics: "Real-Time Merchant Dashboard • Optimized Rendering",
    },
];
export const EXPERIENCE = [
    {
        id: "exp-fyntune",
        role: "Software Engineer",
        company: "Fyntune Solutions Pvt. Ltd.",
        period: "April 2026 — Present",
        location: "Mumbai",
        summary:
            "Owning frontend feature development and architecture for an employee benefits and health insurance platform using React.js and JavaScript.",
        achievements: [
            "Owned frontend feature development and architecture for an employee benefits and health insurance platform using React.js and JavaScript.",
            "Designed reusable UI components and modular frontend structures to improve maintainability and consistency across application modules.",
            "Integrated REST APIs using Axios and React Query to fetch, manage, and synchronize insurance policy, claims, and reporting data.",
            "Implemented state management using Redux Toolkit and developed data-driven interfaces with search, filtering, and pagination.",
            "Improved application reliability through centralized API error handling, loading states, and robust data handling.",
        ],
        tech: [
            "React.js",
            "JavaScript",
            "Redux Toolkit",
            "React Query",
            "Axios",
            "REST APIs",
        ],
    },
    {
        id: "exp-inttech",
        role: "Software Developer",
        company: "Int Tech Solutions Pvt. Ltd.",
        period: "Nov 2024 — March 2026",
        location: "Mumbai",
        summary:
            "Led frontend development for role-based React applications used across internal and client-facing fintech systems.",
        achievements: [
            "Led frontend development for role-based React applications used across internal and client-facing fintech systems.",
            "Reduced API-related UI failures by 30% by implementing centralized Axios interceptors and error handling.",
            "Designed scalable global state architecture using Redux Toolkit, improving state predictability and reducing data inconsistency issues by 25%.",
            "Integrated 20+ REST APIs with optimized data handling and token-based authentication.",
        ],
        tech: ["React.js", "Redux Toolkit", "Axios", "REST APIs", "JWT", "RBAC"],
    },
    {
        id: "exp-commtex",
        role: "Jr. Software Developer",
        company: "Commtex Solutions Pvt. Ltd.",
        period: "Feb 2024 — Nov 2024",
        location: "Mumbai",
        summary:
            "Developed and maintained frontend modules for ERP systems using HTML, CSS, and JavaScript.",
        achievements: [
            "Developed and maintained frontend modules using HTML, CSS, and JavaScript for ERP systems.",
            "Resolved 50+ UI and functional bugs, improving application usability and stability.",
        ],
        tech: ["HTML5", "CSS3", "JavaScript", "ERP Systems"],
    },
];
export const EDUCATION = [
    {
        degree: "Bachelor of Engineering (Computer Engineering) — CGPA: 8.63/10",
        institution: "Savitribai Phule Pune University, Pune",
        period: "Aug 2020 — June 2023",
        details: "CGPA: 8.63/10",
    },
    {
        degree: "Diploma in Computer Engineering — CGPA: 8.52/10",
        institution: "Babasaheb Ambedkar Technological University, Lonere",
        period: "Aug 2017 — June 2020",
        details: "CGPA: 8.52/10",
    },
];
