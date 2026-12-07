export type ProjectCategory = 'All' | 'AI / RAG' | 'Real-Time' | 'FinTech' | 'Commerce';

export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  accentFrom: string;
  accentTo: string;
  badgeText: string;
  summary: string;
  highlights: string[];
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  metrics: { label: string; value: string }[];
}

export const PROJECTS: Project[] = [
  {
    id: 'sourcelens',
    title: 'SourceLens',
    tagline: 'Full-Stack PDF & GitHub RAG Knowledge Workspace',
    category: 'AI / RAG',
    year: '2026',
    accentFrom: 'from-rose-500/25',
    accentTo: 'to-violet-500/20',
    badgeText: 'AI + Vector RAG',
    summary:
      'A full-stack retrieval-augmented generation workspace that ingests PDFs and GitHub repositories into MongoDB Atlas Vector Search for fast, grounded, citation-backed AI answers.',
    highlights: [
      'Ingests uploaded PDFs and live GitHub repositories with chunking and batched vector embeddings.',
      'MongoDB Atlas Vector Search retrieval pipeline paired with Gemini LLM for context-aware Q&A.',
      'Persistent MongoDB file storage with an editorial cream-and-ink UI and split-curtain transitions.',
      'Dockerized Node/Express backend deployed on Render with a responsive React + Vite client.',
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB Vector Search', 'Gemini API', 'Docker'],
    githubUrl: 'https://github.com/ayushashish21/SourceLens',
    liveUrl: 'https://sourcelens-2erk.onrender.com',
    metrics: [
      { label: 'Engine', value: 'Atlas Vector RAG' },
      { label: 'Sources', value: 'PDFs & GitHub' },
      { label: 'Deploy', value: 'Docker + Render' },
    ],
  },
  {
    id: 'tulsi-and-clay',
    title: 'Tulsi & Clay',
    tagline: 'Real-Time Restaurant Table Ordering & Kitchen Display Platform',
    category: 'Real-Time',
    year: '2026',
    accentFrom: 'from-amber-500/30',
    accentTo: 'to-emerald-500/20',
    badgeText: 'MERN + Socket.IO',
    summary:
      'A full-stack pure-vegetarian restaurant operations platform uniting Customer Table QR ordering, Reception Desk approval gatekeeping, and a live Kitchen Display System over real-time WebSockets.',
    highlights: [
      'QR table check-in with 4-digit auto-verified OTP and isolated customer sessions.',
      'Reception desk approval workflow before routing tickets to the live kitchen display.',
      'Dual Cash & Razorpay online payment tracking with automated reception totals.',
      'Role-isolated staff PIN access deployed across Vercel (frontend) & Render (backend).',
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB Atlas', 'Socket.IO', 'Razorpay'],
    githubUrl: 'https://github.com/ayushashish21/Tulsi-and-Clay',
    liveUrl: 'https://tulsi-and-clay.vercel.app/',
    metrics: [
      { label: 'Views', value: '3 Role Dashboards' },
      { label: 'Sync', value: 'Live Socket.IO' },
      { label: 'Payments', value: 'Razorpay + Cash' },
    ],
  },
  {
    id: 'alphadesk',
    title: 'AlphaDesk',
    tagline: 'NSE/BSE & Global Paper Trading Terminal in INR',
    category: 'FinTech',
    year: '2026',
    accentFrom: 'from-violet-500/30',
    accentTo: 'to-sky-500/20',
    badgeText: 'Trading Terminal',
    summary:
      'A high-density paper trading terminal denominated in INR featuring an authentication-gated dashboard, independently scrollable market panels, and a fixed central chart workspace.',
    highlights: [
      'Independently scrollable left watchlist and right execution panel without disturbing the active chart.',
      'Authentication-gated landing dashboard with clean portfolio summary cards.',
      'Responsive terminal ergonomics designed for rapid symbol switching and order execution.',
      'Modular Vite + React + Tailwind architecture built for 60 FPS UI updates.',
    ],
    stack: ['React', 'Vite', 'Tailwind CSS', 'TypeScript', 'Auth Gating'],
    githubUrl: 'https://github.com/ayushashish21/AlphaDesk',
    liveUrl: 'https://alpha-desk-red.vercel.app/',
    metrics: [
      { label: 'Currency', value: 'INR Native' },
      { label: 'Layout', value: 'Split Scroll UI' },
      { label: 'Markets', value: 'NSE / BSE / Global' },
    ],
  },
  {
    id: 'veloride',
    title: 'VeloRide',
    tagline: 'Full-Stack Real-Time Ride-Hailing Web Application',
    category: 'Real-Time',
    year: '2026',
    accentFrom: 'from-sky-500/30',
    accentTo: 'to-indigo-500/20',
    badgeText: 'Mobility + Maps',
    summary:
      'An end-to-end ride-booking platform engineered with real-time driver-rider matching, interactive Mapbox routing, and integrated Razorpay checkout across mobile and desktop.',
    highlights: [
      'Live ride request lifecycle and status updates powered by Socket.IO.',
      'Interactive Mapbox geolocation, pickup/dropoff routing, and fare estimation.',
      'Integrated Razorpay payment flow with responsive mobile-first booking UX.',
      'Deployed on Vercel with cross-device testing across desktop and mobile viewports.',
    ],
    stack: ['React', 'Vite', 'Node.js', 'Express', 'MongoDB', 'Socket.IO', 'Mapbox', 'Razorpay'],
    githubUrl: 'https://github.com/ayushashish21/VeloRide',
    liveUrl: 'https://veloride-app.vercel.app/',
    metrics: [
      { label: 'Mapping', value: 'Mapbox API' },
      { label: 'Matching', value: 'Real-Time Socket' },
      { label: 'Checkout', value: 'Razorpay' },
    ],
  },
  {
    id: 'greencart',
    title: 'GreenCart',
    tagline: 'Full-Stack Grocery E-Commerce & Verified Checkout Platform',
    category: 'Commerce',
    year: '2026',
    accentFrom: 'from-emerald-500/30',
    accentTo: 'to-teal-500/20',
    badgeText: 'E-Commerce',
    summary:
      'A full-stack online grocery and e-commerce platform backed by MongoDB Atlas, featuring dynamic cart management, order tracking, and end-to-end Razorpay payment verification.',
    highlights: [
      'Full RESTful Express backend connected to MongoDB Atlas for products, carts, and orders.',
      'End-to-end Razorpay order creation and server-side payment verification.',
      'Fast Vite + React storefront with category browsing and instant cart updates.',
      'Production-ready environment configuration deployed on Vercel.',
    ],
    stack: ['React', 'Vite', 'Node.js', 'Express', 'MongoDB Atlas', 'Razorpay'],
    githubUrl: 'https://github.com/ayushashish21/greencart',
    liveUrl: 'https://greencart-xi-one.vercel.app/',
    metrics: [
      { label: 'Database', value: 'MongoDB Atlas' },
      { label: 'Checkout', value: 'Verified Razorpay' },
      { label: 'Deploy', value: 'Vercel Full-Stack' },
    ],
  },
];
