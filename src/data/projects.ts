import multiDbImg from '../assets/projects/multiDB.png'
import readoneImg from '../assets/projects/readone.png'
import lmsImg from '../assets/projects/lms-home.png'
import readnestImg from '../assets/projects/readnestImg.png'
import smartHireImg from "../assets/projects/smarthire.png"

export interface Project {
  id: string
  heading: string
  tagline: string
  description: string
  image: string
  githubLink?: string
  liveLink?: string
  icon: string
  coverColor: string
  technologies: string[]
  category: string
  year: string
  role: string
  status: 'Completed' | 'Active' | 'In Progress'
  projectType: 'Freelance' | 'Personal Project' | 'Team Project' 
  // Extra detailed fields for the Project Details page:
  longDescription: string
  keyFeatures: string[]
  challenges: string[]
  architecture: string
  metrics?: { label: string; value: string }[]
}

export const projects: Project[] = [
  {
    id: 'mutlidb',
    heading: 'Multi-DB E-Commerce Application',
    tagline: 'The Multi-DB E-Commerce Application is a Node.js and TypeScript backend built around Clean Architecture, Domain-Driven Design (DDD), and Command Query Responsibility Segregation (CQRS).',
    description:
      'A hands-on e-commerce project built to understand and implement multi-database integration using MySQL and MongoDB, with event-driven communication through an Event Bus. Focused on learning database synchronization, event handling, and CQRS architecture.',
    image: multiDbImg,
    githubLink: 'https://github.com/Adithyan408/Multi-DB-Ecom-Application',
    liveLink: '',
    icon: '⚡',
    coverColor: '#10b981',
    technologies: ['TypeScript', 'Node.js', 'SQL', 'Prisma', 'Mongoose', 'JWT', 'Express'],
    category: 'Full-Stack Platform',
    year: '2026',
    role: 'Backend Engineer',
    status: 'Completed',
    projectType: 'Personal Project',
    longDescription:
      'A hands-on e-commerce project built to understand and implement multi-database integration using MySQL and MongoDB, with event-driven communication through an Event Bus. Focused on learning database synchronization, event handling, and CQRS architecture. A hands-on e-commerce project exploring multi-database integration using MySQL for transactional data and MongoDB for product catalog reads. Implemented event-driven synchronization through an Event Bus to keep both databases updated, gaining practical experience with polyglot persistence and CQRS architecture.',
    keyFeatures: [
      'Implemented secure authentication with bcrypt password hashing, JWT access tokens, and rotating refresh tokens.',
      'Applied CQRS to separate product write operations in MySQL from read operations in MongoDB.',
      'Implemented event-driven database synchronization using Domain Events and an Event Bus.',
      'Built product catalog APIs for listing and retrieving products using MongoDB read models.',
      'Developed shopping cart management with quantity handling and atomic database transactions.',
      'Applied Clean Architecture, SOLID principles, and dependency injection for modular, maintainable code.'
    ],
    challenges:[
      'Challenge: Keeping MySQL and MongoDB synchronized without creating tight coupling between database operations.',
      'Solution: Implemented CQRS with Domain Events and an Event Bus to decouple write operations from MongoDB read-model updates and synchronize product data.',  
    ],
    architecture:
      'The project follows Clean Architecture with four layers: Domain, Application, Infrastructure, and Presentation, keeping business logic independent of databases and frameworks. It also uses CQRS to separate write operations in MySQL from read operations in MongoDB, with an Event Bus handling data synchronization.',
    metrics: [
      { label: 'Payload Size', value: '1.8 KB' },
      { label: 'Event Ingestion', value: '10k+ req/sec' },
      { label: 'Lighthouse Score', value: '99/100' },
      { label: 'Query Latency', value: '< 45ms' },
    ],
  },
  {
    id: 'readone-blogs',
    heading: 'ReadOne Blog App',
    tagline: 'A React-based blog application with AI blog Companion.',
    description:
      'A modern, responsive blogging platform built with React and Firebase, enabling writers to create, edit, and publish articles with a rich text editor and readers to discover and engage with content.',
    image: readoneImg,
    githubLink: 'https://github.com/Adithyan408/ReadOne-',
    liveLink: 'https://read-one-blog.vercel.app/',
    icon: '📦',
    coverColor: '#3b82f6',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Firebase Auth', 'Tip Tap','Git', 'GitHub'],
    category: 'Blog App',
    year: '2026',
    role: 'React Developer',
    status: 'Completed',
    projectType: 'Personal Project',
    longDescription:
      'ReadOne is a modern, responsive blogging and content-publishing web application designed to empower writers and readers through a distraction-free digital storytelling experience. Built with a focus on speed, real-time interactivity, and clean typography, ReadOne enables creators to compose rich articles using an intuitive WYSIWYG editor while allowing readers to discover and engage with trending content. The application also integrates AI-powered features, including an AI Blog Companion that helps readers understand, simplify, and translate blog content, along with AI-powered grammar assistance for identifying spelling mistakes and correcting grammatical errors. ReadOne bridges seamless content creation and secure data persistence through a component-driven React architecture and cloud-native serverless services.',
    keyFeatures: [
      'Rich text editor with formatting tools and live word count',
      'Google Sign-In and Email/Password authentication',
      'An AI-powered assistant that helps readers understand, simplify, summarize, and translate blog content for a better reading experience.',
      'Identifies spelling mistakes, corrects grammatical errors, and improves sentence clarity to help writers create polished, error-free content.',
      'User profiles and author-based edit and delete permissions',
      'Protected routes for authenticated users',
      'Lazy loading for improved application performance'
    ],
    challenges:[
      'Interfacing directly with daemon container sockets securely while rendering live terminal streams in the browser required robust WebSocket multiplexing and strict authentication guards.',
      'Solution: Implemented content equality checks and controlled editor updates to prevent redundant re-renders and cursor resets, while ensuring clean editor resets when switching between creating and editing blogs.'
    ],
    architecture:
      'ReadOne follows a serverless SPA architecture built with React 19, TypeScript, Vite, and Tailwind CSS. Firebase Authentication handles user authentication, while Cloud Firestore manages data storage and real-time updates. React Context API manages authentication state, and React Router v7 handles navigation and protected routes.',
    metrics: [
      { label: 'Startup Time', value: '< 2.4s' },
      { label: 'Templates', value: '15+ Runtimes' },
      { label: 'Container Memory', value: '-30% footprint' },
    ],
  },
  {
    id: 'library-management',
    heading: 'AI Powered Library Management System',
    tagline: 'An AI-powered web application for managing library operations, automating book categorization, and recommending optimal shelf locations using similarity algorithms',
    description: 
            'An AI-powered web application for managing library operations, automating book categorization, and recommending optimal shelf locations using similarity algorithms',
    image: lmsImg,
    githubLink: 'https://github.com/Adithyan408/lms-client',
    liveLink: '',
    icon: '🛍️',
    coverColor: '#f59e0b',
    technologies: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS', 'REST API', 'MongoDB', 'Express', 'Git', 'GitHub', 'Firebase Auth'],
    category: 'Management System',
    year: '2026',
    role: 'FullStack Developer',
    status: 'Completed',
    projectType: 'Freelance',
    longDescription:
      'Developed a full-stack Library Management System collaboratively with a team of 3 contributors, focusing on building a practical library solution while following an organized, team-based development workflow. Implemented AI-powered shelf detection using similarity algorithms to recommend suitable shelf locations for books, improving inventory organization. The project also emphasized effective Git and GitHub practices, including task assignment, issue tracking, progress monitoring, pull requests, code reviews, merging, and conflict resolution. This helped maintain code quality, coordinate contributions, and deliver features efficiently as a team.',
    keyFeatures: [
      'Separate Admin and User portals with role-based access.',
      'ISBN scanner integration with Open Library and Google Books APIs to automatically fetch book details and simplify book entry.',
      'Book borrowing, returns, loan tracking, and borrowing history.',
      'Automatically identifies the most suitable shelf location for books using similarity algorithms and AI-based recommendations.',
      'Book inventory management with physical copy tracking and shelf locations.',
      'Generate monthly and quarterly book transaction reports with PDF download functionality for easy record-keeping and analysis',
      'Search and filter books by category, language, publisher, and availability.',
      'Admin dashboard with book, author, publisher, and user management.',
      'User dashboard with borrowing statistics and active loans.',
      'Google Sign-In for users and secure credential-based Admin login.'
    ],
    challenges:[
      'Challenge: Coordinating development among 3 contributors and managing code conflicts.',' Solution: Used Git and GitHub for issue assignment, progress tracking, pull requests, code reviews, merging, and conflict resolution.',
    ],
    architecture:
      'Built with React 19, Vite, TypeScript, and React Router v7 on the frontend, and Node.js, Express, and MongoDB with Mongoose on the backend. Implemented REST APIs, role-based access control, and secure JWT authentication with httpOnly cookies and token refresh.',
    metrics: [
      { label: 'Checkout Conversion', value: '+24%' },
      { label: 'Page Load', value: '0.4s' },
      { label: 'Test Coverage', value: '92%' },
    ],
  },
  {
    id: 'readnest',
    heading: 'ReadNest',
    tagline: 'An E-commerce Book selling application with Blogs',
    description:
      'ReadNest is an e-commerce book-selling application integrated with a blogging platform, designed to build a community for readers and writers.',
    image: readnestImg,
    githubLink: 'https://github.com/Adithyan408/RN-server',
    liveLink: 'https://readnest-client.vercel.app/',
    icon: '✍️',
    coverColor: '#8b5cf6',
    technologies: ['React', 'Typescript', 'Node', 'Express', 'MongoDB', 'CSS Modules', 'Redis'],
    category: 'E-commerce ',
    year: '2025',
    role: 'Solo Creator',
    status: 'Completed',
    projectType: 'Personal Project',
    longDescription:
      'ReadNest is an e-commerce book-selling application integrated with a blogging platform, designed to build a community for readers and writers. The platform allows users to explore and purchase books while also providing a space for readers to share their insights, experiences, and book reviews. It also enables writers to publish and share their stories, ideas, and creativity, helping them connect with readers and other writers.',
    keyFeatures: [
      'Online Bookstore: A platform to browse and purchase paperback, Kindle, and audiobook products with search, filters, wishlist, cart, and secure checkout.',
      'Blogging & Reader Community: Enables readers to share book reviews and reading experiences, while writers can publish stories, ideas, and creative content.',
      'User & Order Management: Provides secure authentication, profile and address management, wallet functionality, order tracking, and return, refund, and payment retry workflows.',
      'Admin Dashboard: Allows administrators to manage books, categories, banners, discount vouchers, and orders while monitoring store operations',
      'Book Discovery & Reading Experience: Helps users discover books through categories, collections, languages, and formats, with multilingual support for Malayalam and English and audiobook voice preferences.'
    ],
    challenges:[
      'Challenge: Handling multiple payment methods, payment failures, retries, and maintaining consistent checkout data.',
      'Solution: Implemented structured checkout session management with Razorpay, COD, and wallet payment flows, including payment retry handling.',
    ],
    architecture:
      'Developed ReadNest using React and TypeScript for the frontend and a layered, repository-based architecture for the backend, integrating MongoDB for data persistence, Redis for caching, and third-party services for payment processing and media management.',
    metrics: [
      { label: 'Typing Latency', value: '< 8ms' },
      { label: 'Active Users', value: '1,200+' },
      { label: 'GitHub Stars', value: '140+' },
    ],
  },
  {
  id: 'smarthire-ai',
  heading: 'SmartHire AI',
  tagline: 'AI-Powered Recruitment and Live Technical Interview Platform',
  description:
    'SmartHire AI is an AI-powered recruitment platform designed to streamline hiring through automated resume screening, real-time technical interviews, coding assessments, and intelligent candidate evaluation.',
  image: smartHireImg,
  githubLink: 'https://github.com/Team-SmartHire-AI',
  liveLink: '',
  icon: '🤖',
  coverColor: '#6366f1',
  technologies: [
    'React',
    'TypeScript',
    'Node.js',
    'Express.js',
    'PostgreSQL',
    'MongoDB',
    'RabbitMQ',
    'Docker',
    'Drizzle ORM',
    'REST API',
    'LLM',
    'GitHub Actions',
    'Vitest',
    'Playwright'
  ],
  category: 'AI & Recruitment SaaS',
  year: '2026',
  role: 'Full Stack Developer',
  status: 'In Progress',
  projectType: 'Team Project',
  longDescription:
    'SmartHire AI is an AI-powered recruitment and technical assessment platform designed to automate and streamline the end-to-end hiring process. The platform enables organizations to publish job vacancies, manage recruitment pipelines, and evaluate candidates through AI-driven resume screening, adaptive technical interviews, and live coding assessments. Candidates can create professional profiles, apply for jobs, attend AI-powered interviews, and track their application progress. The system combines real-time proctoring, automated performance evaluation, and structured candidate scorecards to support informed hiring decisions. Built using an event-driven microservices architecture, SmartHire AI is designed for scalability, maintainability, security, and independent service development.',
  keyFeatures: [
    'AI-Powered Resume Screening: Analyzes candidate resumes against job requirements using semantic matching, qualification analysis, and automated scoring to identify suitable candidates.',

    'Live AI Technical Interviews: Conducts adaptive technical interviews using conversational AI, real-time speech recognition, dynamic question generation, and context-aware follow-up questions.',

    'Live Coding Assessments: Provides a browser-based coding environment with sandboxed code execution, automated test cases, and performance analysis.',

    'Intelligent Interview Evaluation: Generates structured candidate scorecards based on technical knowledge, problem-solving ability, communication skills, and coding performance.',

    'Automated Proctoring: Monitors camera, microphone, and browser activities to identify potential assessment integrity violations and generate incident reports for recruiter review.',

    'Multi-Tenant Organization Management: Enables organizations to manage recruitment teams, role-based permissions, job postings, hiring workflows, and subscription plans.',

    'Recruitment Pipeline Management: Supports job publishing, candidate applications, automated shortlisting, interview scheduling, and hiring-stage progression.',

    'Secure Authentication and Notifications: Supports email OTP verification, OAuth authentication, JWT-based session management, password recovery, and event-driven notifications.'
  ],
  challenges: [],
  architecture:
    'SmartHire AI follows an event-driven microservices architecture with a centralized API Gateway and a database-per-service strategy. Individual services are structured using Clean Architecture or the Repository Pattern, with dependency injection and separation of concerns. RabbitMQ enables asynchronous inter-service communication, while PostgreSQL and MongoDB support service-specific persistence requirements. Docker-based infrastructure, automated testing, and CI workflows support consistent development and independent service deployment.',
  metrics: [
    { label: 'Microservices', value: '7' },
    { label: 'Functional Modules', value: '15' },
    { label: 'User Roles', value: '3' },
  ],
},
]
