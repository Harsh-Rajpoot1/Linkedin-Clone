import { User, Post, Job, Conversation, Message, NotificationItem } from '../types';
import { companyLogos } from './companyLogos';

export const currentUser: User = {
  id: 'current-user-alex',
  name: 'Alex Johnson',
  headline: 'Senior Staff Software Architect | Distributed Systems, React & Cloud Infrastructure | Ex-AWS',
  avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500&auto=format&fit=crop&q=80',
  coverImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&auto=format&fit=crop&q=80',
  location: 'San Francisco Bay Area, CA',
  about: "Hands-on Senior Staff Architect with 9+ years of experience designing and scaling multi-tenant distributed cloud applications and high-performance React client platforms.\n\nKey Highlights:\n• Architected cloud platforms handling 85,000 requests/sec with p99 latency < 18ms across multi-region AWS & GCP clusters.\n• Spearheaded core micro-frontend architecture at TechFlow reducing initial page bundle size by 46% and eliminating cross-team release bottlenecks for 60+ engineers.\n• Active open-source contributor to TypeScript tooling, Vite plugins, and WebSockets streaming runtimes.\n\nOpen to discussing technical advisory roles, engineering leadership, and speaking at distributed systems conferences.",
  connectionsCount: 1420,
  followersCount: 3890,
  isOpenToWork: true,
  isHiring: false,
  email: 'alex.johnson.dev@gmail.com',
  phone: '+1 (555) 234-5678',
  website: 'https://github.com/alexjohnson-tech',
  experience: [
    {
      id: 'exp-1',
      title: 'Senior Staff Frontend Architect',
      company: 'TechFlow Cloud Solutions',
      companyLogo: companyLogos.stripe,
      location: 'San Francisco, CA (Hybrid)',
      startDate: 'Jan 2022',
      current: true,
      description: 'Lead technical direction for core developer cloud products serving 6.8M monthly developers. Championed zero-runtime CSS tokens and server streaming architecture. Directly mentor 14 senior engineers and tech leads.'
    },
    {
      id: 'exp-2',
      title: 'Senior Distributed Systems Engineer',
      company: 'Amazon Web Services (AWS)',
      companyLogo: companyLogos.amazon,
      location: 'Seattle, WA',
      startDate: 'Mar 2019',
      endDate: 'Dec 2021',
      current: false,
      description: 'Scaled internal telemetry pipelines handling tens of petabytes daily using Go, Rust, and Kafka. Awarded AWS Builder patent for adaptive traffic shedding.'
    },
    {
      id: 'exp-3',
      title: 'Software Engineer (Full Stack)',
      company: 'Apex Digital Labs',
      companyLogo: companyLogos.google,
      location: 'Austin, TX',
      startDate: 'Aug 2016',
      endDate: 'Feb 2019',
      current: false,
      description: 'Built high-throughput GraphQL APIs and real-time React dashboard applications.'
    }
  ],
  education: [
    {
      id: 'edu-1',
      school: 'University of California, Berkeley',
      schoolLogo: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=100&auto=format&fit=crop&q=80',
      degree: "Bachelor of Science (B.S.)",
      fieldOfStudy: 'Computer Science & Cognitive Science',
      startDate: '2012',
      endDate: '2016'
    }
  ],
  skills: [
    { id: 'sk-1', name: 'Distributed Systems', endorsements: 124, endorsedByCurrentUser: false },
    { id: 'sk-2', name: 'React.js & Next.js', endorsements: 158, endorsedByCurrentUser: false },
    { id: 'sk-3', name: 'TypeScript', endorsements: 142, endorsedByCurrentUser: false },
    { id: 'sk-4', name: 'Cloud Architecture (AWS / GCP)', endorsements: 96, endorsedByCurrentUser: false },
    { id: 'sk-5', name: 'Kubernetes & Docker', endorsements: 88, endorsedByCurrentUser: false },
    { id: 'sk-6', name: 'System Design', endorsements: 112, endorsedByCurrentUser: false },
    { id: 'sk-7', name: 'Web Performance Optimization', endorsements: 74, endorsedByCurrentUser: false }
  ]
};

export const sampleUsers: User[] = [
  {
    id: 'user-satya',
    name: 'Satya Nadella',
    headline: 'Chairman and Chief Executive Officer at Microsoft',
    avatar: 'https://upload.wikimedia.org/wikipedia/commons/7/78/MS-Exec-Nadella-Satya-2017-08-31-22_%28cropped%29.jpg',
    coverImage: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200&auto=format&fit=crop&q=80',
    location: 'Redmond, Washington',
    about: 'At Microsoft, our mission is to empower every person and every organization on the planet to achieve more. Focused on generative AI transformation, cloud infrastructure, and quantum computing.',
    connectionsCount: 1540000,
    followersCount: 11200000,
    mutualConnections: 84,
    isOpenToWork: false,
    isHiring: true,
    isConnected: true,
    experience: [
      {
        id: 'sn-exp1',
        title: 'Chairman & CEO',
        company: 'Microsoft',
        companyLogo: companyLogos.microsoft,
        location: 'Redmond, WA',
        startDate: 'Feb 2014',
        current: true,
        description: 'Leading global cloud computing, productivity platforms, hardware, and AI innovations.'
      }
    ],
    education: [
      {
        id: 'sn-edu1',
        school: 'University of Chicago Booth School of Business',
        degree: 'Master of Business Administration (MBA)',
        fieldOfStudy: 'Business Administration',
        startDate: '1995',
        endDate: '1997'
      }
    ],
    skills: [
      { id: 'sn-sk1', name: 'Cloud Computing', endorsements: 4892 },
      { id: 'sn-sk2', name: 'Executive Leadership', endorsements: 5310 },
      { id: 'sn-sk3', name: 'Artificial Intelligence', endorsements: 3940 }
    ]
  },
  {
    id: 'user-sam',
    name: 'Sam Altman',
    headline: 'CEO @ OpenAI | Co-Founder Tools for Humanity',
    avatar: 'https://upload.wikimedia.org/wikipedia/commons/5/5a/Meeting_with_Masayoshi_Son_and_Sam_Altman_%28February_3%2C_2025%29_%283x4_cropped_on_Altman%29.jpg',
    coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80',
    location: 'San Francisco, California',
    about: 'Working on safe AGI to benefit all of humanity.',
    connectionsCount: 890000,
    followersCount: 3450000,
    mutualConnections: 62,
    isOpenToWork: false,
    isHiring: true,
    isConnected: false,
    experience: [
      {
        id: 'sa-exp1',
        title: 'Chief Executive Officer',
        company: 'OpenAI',
        companyLogo: companyLogos.openai,
        location: 'San Francisco, CA',
        startDate: '2019',
        current: true,
        description: 'Advancing frontier artificial intelligence research and products.'
      }
    ],
    education: [],
    skills: [
      { id: 'sa-sk1', name: 'Artificial Intelligence', endorsements: 3100 },
      { id: 'sa-sk2', name: 'Venture Capital & Startups', endorsements: 2840 }
    ]
  },
  {
    id: 'user-elena',
    name: 'Elena Rostova',
    headline: 'Lead Technical Recruiter @ Stripe | Hiring Senior & Staff Engineers Globally',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1556742049-0a67c5574f73?w=1200&auto=format&fit=crop&q=80',
    location: 'New York, NY (Remote)',
    about: 'Passionate about connecting exceptional engineers with mission-critical infrastructure teams. Currently scaling Stripe’s Core Payments Engine, Ledger Consistency, and Web Platform.\n\nReach out if you are passionate about distributed reliability, high-scale APIs, or sleek developer tools!',
    connectionsCount: 8940,
    followersCount: 24500,
    mutualConnections: 38,
    isOpenToWork: false,
    isHiring: true,
    isConnected: true,
    experience: [
      {
        id: 'er-exp1',
        title: 'Lead Technical Talent Partner',
        company: 'Stripe',
        companyLogo: companyLogos.stripe,
        location: 'New York, NY',
        startDate: '2020',
        current: true,
        description: 'Overseeing global hiring for Distributed Infrastructure, Platform Engineering, and Core UI.'
      }
    ],
    education: [
      {
        id: 'er-edu1',
        school: 'Columbia University',
        degree: 'Bachelor of Arts',
        fieldOfStudy: 'Industrial & Organizational Psychology',
        startDate: '2012',
        endDate: '2016'
      }
    ],
    skills: [
      { id: 'er-sk1', name: 'Technical Talent Acquisition', endorsements: 240 },
      { id: 'er-sk2', name: 'Distributed Systems Recruiting', endorsements: 189 },
      { id: 'er-sk3', name: 'Compensation & Sourcing Strategy', endorsements: 145 }
    ]
  },
  {
    id: 'user-guillermo',
    name: 'Guillermo Rauch',
    headline: 'CEO @ Vercel | Creator of Next.js, Socket.io, Mongoose',
    avatar: 'https://avatars.githubusercontent.com/u/13041?v=4',
    coverImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&auto=format&fit=crop&q=80',
    location: 'San Francisco Bay Area',
    about: 'Making the Web. Faster. Creator of Next.js, Socket.io, and Mongoose. Passionate about developer workflows, frontend cloud infrastructure, and AI UX.',
    connectionsCount: 42000,
    followersCount: 312000,
    mutualConnections: 45,
    isOpenToWork: false,
    isHiring: true,
    isConnected: false,
    experience: [
      {
        id: 'gr-exp1',
        title: 'Founder & CEO',
        company: 'Vercel',
        companyLogo: companyLogos.apple,
        location: 'San Francisco, CA',
        startDate: 'Nov 2015',
        current: true,
        description: 'Building the Frontend Cloud platform for Next.js, React, and generative AI.'
      }
    ],
    education: [],
    skills: [
      { id: 'gr-sk1', name: 'Next.js & React', endorsements: 2840 },
      { id: 'gr-sk2', name: 'Cloud Infrastructure', endorsements: 1980 },
      { id: 'gr-sk3', name: 'Developer Experience (DX)', endorsements: 2420 }
    ]
  },
  {
    id: 'user-dan',
    name: 'Dan Abramov',
    headline: 'Software Engineer @ Bluesky | React Core Team Alum | Redux & Create React App',
    avatar: 'https://avatars.githubusercontent.com/u/810438?v=4',
    coverImage: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&auto=format&fit=crop&q=80',
    location: 'London, United Kingdom',
    about: 'Building decentralized social protocols at Bluesky. Former member of the React team at Meta.',
    connectionsCount: 18400,
    followersCount: 198000,
    mutualConnections: 29,
    isOpenToWork: false,
    isHiring: false,
    isConnected: false,
    experience: [
      {
        id: 'da-exp1',
        title: 'Senior Software Engineer',
        company: 'Bluesky',
        location: 'London, UK',
        startDate: '2023',
        current: true,
        description: 'Building modern social clients and AT Protocol tooling.'
      },
      {
        id: 'da-exp2',
        title: 'Software Engineer (React Core)',
        company: 'Meta',
        companyLogo: companyLogos.meta,
        location: 'London, UK',
        startDate: '2015',
        endDate: '2023',
        current: false,
        description: 'Co-created Redux, contributed to React Concurrent Mode, React Server Components, and official docs.'
      }
    ],
    education: [],
    skills: [
      { id: 'da-sk1', name: 'React.js', endorsements: 4890 },
      { id: 'da-sk2', name: 'JavaScript / TypeScript', endorsements: 3950 }
    ]
  },
  {
    id: 'user-priya',
    name: 'Priya Sharma',
    headline: 'Director of Engineering @ Meta | Core Messaging Infrastructure & End-to-End Encryption',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1200&auto=format&fit=crop&q=80',
    location: 'Menlo Park, CA',
    about: 'Leading a passionate engineering organization of 65+ distributed systems developers handling billions of encrypted messages every single day.',
    connectionsCount: 5200,
    followersCount: 18700,
    mutualConnections: 41,
    isOpenToWork: false,
    isHiring: true,
    isConnected: true,
    experience: [
      {
        id: 'ps-exp1',
        title: 'Director of Engineering',
        company: 'Meta',
        companyLogo: companyLogos.meta,
        location: 'Menlo Park, CA',
        startDate: '2020',
        current: true,
        description: 'Directing real-time streaming and storage architecture.'
      }
    ],
    education: [
      {
        id: 'ps-edu1',
        school: 'Stanford University',
        degree: 'M.S. in Computer Science',
        fieldOfStudy: 'Distributed Computing',
        startDate: '2012',
        endDate: '2014'
      }
    ],
    skills: [
      { id: 'ps-sk1', name: 'Engineering Leadership', endorsements: 340 },
      { id: 'ps-sk2', name: 'Distributed Systems', endorsements: 290 }
    ]
  },
  {
    id: 'user-marcus',
    name: 'Marcus Brody',
    headline: 'Principal Design Technologist @ Airbnb | Design Systems, Accessibility & Micro-Interactions',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=1200&auto=format&fit=crop&q=80',
    location: 'San Francisco, CA',
    about: 'Fusing design craft with software engineering rigor. Overseeing Airbnb’s cross-platform design token pipeline.',
    connectionsCount: 3100,
    followersCount: 14200,
    mutualConnections: 21,
    isOpenToWork: false,
    isHiring: true,
    isConnected: false,
    experience: [
      {
        id: 'mb-exp1',
        title: 'Principal Design Technologist',
        company: 'Airbnb',
        companyLogo: companyLogos.airbnb,
        location: 'San Francisco, CA',
        startDate: '2019',
        current: true,
        description: 'Architecting universal design systems spanning React web, iOS, and Android.'
      }
    ],
    education: [],
    skills: [
      { id: 'mb-sk1', name: 'Design Systems', endorsements: 210 },
      { id: 'mb-sk2', name: 'Figma & UI Engineering', endorsements: 185 }
    ]
  },
  {
    id: 'user-liam',
    name: 'Liam Vance',
    headline: 'VP of Cloud Infrastructure & SRE @ Netflix | Chaos Engineering, Multi-Region High Availability',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80',
    coverImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&auto=format&fit=crop&q=80',
    location: 'Los Gatos, CA',
    about: 'Obsessed with zero-downtime distributed systems, chaos testing in production, and autonomous remediation.',
    connectionsCount: 4800,
    followersCount: 22400,
    mutualConnections: 33,
    isOpenToWork: false,
    isHiring: true,
    isConnected: false,
    experience: [
      {
        id: 'lv-exp1',
        title: 'VP of Cloud Infrastructure & SRE',
        company: 'Netflix',
        companyLogo: companyLogos.netflix,
        location: 'Los Gatos, CA',
        startDate: '2018',
        current: true,
        description: 'Directing the global streaming backplane serving 280M+ active subscribers.'
      }
    ],
    education: [],
    skills: [
      { id: 'lv-sk1', name: 'Site Reliability Engineering (SRE)', endorsements: 380 },
      { id: 'lv-sk2', name: 'Chaos Engineering', endorsements: 320 }
    ]
  }
];

export const initialPosts: Post[] = [
  {
    id: 'post-satya',
    author: sampleUsers[0], // Satya Nadella
    content: "Today marks an exciting new chapter across our developer platforms as we expand GitHub Copilot Workspace into general availability! 🚀\n\nWhat began as an experimental research prototype is now empowering over 100 million developers to move from a natural language specification to a fully tested, ready-to-merge pull request 5x faster.\n\nThe future of software engineering isn't just about syntax completion—it's about orchestrating intelligence. When you remove mechanical friction from the development loop, human ingenuity flourishes.\n\nGrateful to our brilliant engineering and research teams across Microsoft, GitHub, and OpenAI who push the boundaries of what is possible every single day.\n\nWhat has been the most transformative AI workflow in your organization this year?",
    mediaUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&auto=format&fit=crop&q=80',
    mediaType: 'image',
    reactions: {
      like: 4892,
      celebrate: 1840,
      support: 340,
      love: 980,
      insightful: 1420,
      funny: 18
    },
    userReaction: 'like',
    commentsCount: 384,
    repostsCount: 612,
    isSaved: true,
    createdAt: '2 hours ago',
    visibility: 'Public',
    comments: [
      {
        id: 'c-satya-1',
        author: {
          id: 'user-sam',
          name: 'Sam Altman',
          headline: 'CEO @ OpenAI',
          avatar: sampleUsers[1].avatar
        },
        content: "Huge congratulations Satya and team! Watching developers use reasoning models to debug distributed systems end-to-end is one of the most exciting shifts in software history.",
        likesCount: 542,
        userLiked: false,
        createdAt: '1 hour ago'
      },
      {
        id: 'c-satya-2',
        author: {
          id: 'current-user-alex',
          name: 'Alex Johnson',
          headline: 'Senior Staff Software Architect | Ex-AWS',
          avatar: currentUser.avatar
        },
        content: "The biggest bottleneck was always context-switching between issue tracking, repo navigation, and CI validation. Bringing all three into a single agentic environment changes the game.",
        likesCount: 88,
        userLiked: true,
        createdAt: '45m ago'
      }
    ]
  },
  {
    id: 'post-poll-guillermo',
    author: sampleUsers[3], // Guillermo Rauch
    content: "📊 Architecture Poll for Web Engineers in 2026:\n\nWhen architecting a new high-scale enterprise customer dashboard, what is your team's default rendering strategy today?\n\nCast your vote and let me know why in the replies! 👇",
    mediaType: 'poll',
    pollData: {
      question: "Primary frontend rendering strategy for production dashboards:",
      options: [
        { id: 'opt-ssr', text: 'Server-Side Rendering (SSR) with streaming HTML', votes: 1420 },
        { id: 'opt-spa', text: 'Client-Side SPA (Vite + React + TanStack)', votes: 1890 },
        { id: 'opt-edge', text: 'Edge Compute (Distributed Workers)', votes: 780 },
        { id: 'opt-hybrid', text: 'Hybrid ISR / Static Site with dynamic hydration', votes: 1110 }
      ],
      totalVotes: 5200,
      expiresIn: '3 days left'
    },
    reactions: {
      like: 894,
      celebrate: 45,
      support: 28,
      love: 67,
      insightful: 340,
      funny: 22
    },
    commentsCount: 168,
    repostsCount: 94,
    isSaved: false,
    createdAt: '4 hours ago',
    visibility: 'Public',
    comments: [
      {
        id: 'c-gr-1',
        author: {
          id: 'user-dan',
          name: 'Dan Abramov',
          headline: 'Software Engineer @ Bluesky',
          avatar: sampleUsers[4].avatar
        },
        content: "For rich authenticated dashboards with 20+ real-time websocket subscriptions, a snappy SPA with optimistic updates still feels unbeatable from a DX and latency standpoint.",
        likesCount: 210,
        userLiked: false,
        createdAt: '3 hours ago'
      }
    ]
  },
  {
    id: 'post-elena-stripe',
    author: sampleUsers[2], // Elena Rostova (Stripe Recruiter)
    content: "💳 WE ARE OFFICIALLY HIRING AT STRIPE! 💳\n\nStripe's core payments infrastructure processed over $1 Trillion in volume last year with 99.999% uptime. To keep pace with global internet commerce, my team is actively hiring for:\n\n• Staff Distributed Systems Engineers (Core Ledger & Financial Integrity)\n• Senior Frontend Architects (React, Micro-Frontends, WebGL, Design Tokens)\n• Principal SRE & Infrastructure Engineers (Multi-region active-active)\n• Product Design Leads (Checkout & Global Billing)\n\n📍 Locations: San Francisco, New York, Seattle, Dublin, or Remote (US/Canada/EU).\n💰 Base Compensation: $210,000 – $320,000 + Top 1% Equity + 401(k) 50% match + 20 weeks parental leave.\n\n👉 Apply directly via the 'Jobs' tab on my profile or send me a DM with your GitHub/portfolio. Let's build the future of the internet economy together!",
    mediaUrl: 'https://images.unsplash.com/photo-1556742049-0a67c5574f73?w=1200&auto=format&fit=crop&q=80',
    mediaType: 'image',
    reactions: {
      like: 1620,
      celebrate: 410,
      support: 195,
      love: 280,
      insightful: 140,
      funny: 9
    },
    userReaction: null,
    commentsCount: 98,
    repostsCount: 145,
    isSaved: true,
    createdAt: '1 day ago',
    visibility: 'Public',
    comments: []
  },
  {
    id: 'post-dan-abramov',
    author: sampleUsers[4], // Dan Abramov
    content: "Engineering reminder for the week:\n\nBefore you spend three full sprints building a custom state machine, a distributed caching layer, a pub/sub bus, and 12 abstract factories to optimize a dropdown menu...\n\nTake a deep breath and ask yourself if a `useState` with a simple callback was already completely fine. 😄\n\nPremature architecture is the most enjoyable way to burn velocity.",
    reactions: {
      like: 3410,
      celebrate: 180,
      support: 65,
      love: 420,
      insightful: 1840,
      funny: 1290
    },
    userReaction: 'funny',
    commentsCount: 245,
    repostsCount: 480,
    isSaved: false,
    createdAt: '1 day ago',
    visibility: 'Public',
    comments: [
      {
        id: 'c-da-1',
        author: {
          id: 'user-marcus',
          name: 'Marcus Brody',
          headline: 'Principal Design Technologist @ Airbnb',
          avatar: sampleUsers[6].avatar
        },
        content: "Guilty as charged. But what if the dropdown needs to support 100,000 virtualized options with webgl particle effects? 😂",
        likesCount: 164,
        userLiked: false,
        createdAt: '20 hours ago'
      }
    ]
  },
  {
    id: 'post-marcus-airbnb',
    author: sampleUsers[6], // Marcus Brody (Airbnb)
    content: "🎨 Design systems are not component libraries. They are communication protocols between designers and software engineers.\n\nHere are 3 rules we implemented at Airbnb that reduced frontend visual regressions by over 80%:\n\n1. Tokens are the single source of truth: Figma variables automatically synchronize via GitHub Actions into Tailwind config & CSS variables on every push.\n2. WCAG AAA compliance built-in: Every interactive primitive handles focus rings, keyboard navigation, and screen reader announcements by default.\n3. Zero custom inline styles in product PRs: If an engineer finds a spacing or color value that doesn't exist in the token registry, they bring it to design critique instead of hacking arbitrary pixels.\n\nCraft is not an accident—it is a repeatable system. #DesignSystems #UIEngineering #Accessibility #Frontend",
    mediaUrl: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=1200&auto=format&fit=crop&q=80',
    mediaType: 'image',
    reactions: {
      like: 1890,
      celebrate: 420,
      support: 140,
      love: 310,
      insightful: 780,
      funny: 12
    },
    commentsCount: 84,
    repostsCount: 190,
    isSaved: false,
    createdAt: '2 days ago',
    visibility: 'Public',
    comments: []
  }
];

export const initialJobs: Job[] = [
  {
    id: 'job-stripe-architect',
    title: 'Staff Frontend Platform Architect',
    company: 'Stripe',
    companyLogo: companyLogos.stripe,
    location: 'San Francisco, CA or Remote (US/Canada)',
    workplaceType: 'Remote',
    jobType: 'Full-time',
    salary: '$225,000 – $295,000 • Top-tier Equity • Comprehensive Benefits',
    description: "Stripe powers economic infrastructure for millions of businesses worldwide. As a Staff Frontend Platform Architect, you will establish the technical vision and foundations for web developer velocity across 500+ product engineers.\n\nYou will drive performance engineering (Core Web Vitals, sub-second p95 load times), design scalable React micro-frontends, architect zero-runtime styling engines, and establish best-in-class automated CI profiling benchmarks.\n\nWe care deeply about craftsmanship, typography, micro-interactions, and pristine code hygiene.",
    requirements: [
      '7+ years specializing in complex web application frontends and client-side architecture',
      'Proven track record leading multi-team technical roadmaps in TypeScript and React',
      'Deep mastery of browser rendering internals, V8 performance profiling, and bundle optimization',
      'Obsessive eye for user experience craft, accessibility (WCAG AA), and resilience'
    ],
    skillsRequired: ['TypeScript', 'React.js', 'Web Performance', 'Micro-Frontends', 'Architecture'],
    applicantsCount: 74,
    postedAt: '1 day ago',
    isSaved: true,
    hasApplied: false
  },
  {
    id: 'job-openai-systems',
    title: 'Senior Research Systems & Infrastructure Engineer',
    company: 'OpenAI',
    companyLogo: companyLogos.openai,
    location: 'San Francisco, CA (Hybrid)',
    workplaceType: 'Hybrid',
    jobType: 'Full-time',
    salary: '$250,000 – $360,000 + Generous Equity (PPU)',
    description: "At OpenAI, we are dedicated to building safe and beneficial Artificial General Intelligence. We are seeking a Senior Research Systems Engineer to build the ultra-low-latency distributed infrastructure powering our next-generation reasoning and agentic models.\n\nYou will design distributed caching systems, coordinate GPU cluster orchestration across tens of thousands of accelerators, and build real-time streaming inference gateways handling millions of concurrent token streams.",
    requirements: [
      '5+ years building and running large-scale distributed systems in Go, Rust, or C++',
      'Production experience with high-throughput streaming systems, WebSockets, or gRPC',
      'Strong grasp of Linux kernel networking, eBPF, or low-latency network protocols',
      'Demonstrated passion for expanding human potential through machine intelligence'
    ],
    skillsRequired: ['Distributed Systems', 'Go', 'Rust', 'Kubernetes', 'Inference Optimization'],
    applicantsCount: 142,
    postedAt: '3 days ago',
    isSaved: false,
    hasApplied: false
  },
  {
    id: 'job-netflix-sre',
    title: 'Principal Chaos & SRE Cloud Architect',
    company: 'Netflix',
    companyLogo: companyLogos.netflix,
    location: 'Los Gatos, CA (Remote Friendly)',
    workplaceType: 'Remote',
    jobType: 'Full-time',
    salary: '$320,000 – $440,000 (All-Cash Option Available)',
    description: "Netflix is the world's leading streaming entertainment service with over 280 million paid memberships in over 190 countries. Our platform delivers tens of petabytes of video traffic every single hour.\n\nAs a Principal SRE Cloud Architect, you will pioneer automated chaos injection into live production environments, engineer multi-region AWS failover systems with zero dropped viewer sessions, and establish predictive anomaly detection across thousands of microservices.",
    requirements: [
      '8+ years in SRE, Cloud Infrastructure, or Distributed High-Availability Systems',
      'Expertise designing multi-region cloud resilience on AWS (EC2, EKS, DynamoDB, S3)',
      'Fluency with Chaos Engineering methodologies, Terraform, Prometheus, and distributed tracing',
      'Outstanding communication and leadership across executive and engineering stakeholders'
    ],
    skillsRequired: ['AWS', 'Kubernetes', 'Chaos Engineering', 'Go', 'Prometheus'],
    applicantsCount: 51,
    postedAt: '4 days ago',
    isSaved: false,
    hasApplied: false
  },
  {
    id: 'job-airbnb-design',
    title: 'Lead Design Technologist (Design Systems)',
    company: 'Airbnb',
    companyLogo: companyLogos.airbnb,
    location: 'San Francisco, CA (Hybrid)',
    workplaceType: 'Hybrid',
    jobType: 'Full-time',
    salary: '$195,000 – $260,000 • RSU Grants • Travel Credit',
    description: "Airbnb is looking for a visionary Lead Design Technologist to bridge the creative vision of our product design org and the engineering systems powering millions of guest and host stays.\n\nYou will create the next iteration of Airbnb's celebrated design system across web and mobile, build interactive prototypes for novel trip-planning workflows, and develop tooling that compiles Figma tokens directly into clean React and React Native components.",
    requirements: [
      '6+ years crafting enterprise design systems and high-fidelity interaction prototypes',
      'Deep expertise in modern CSS/Tailwind, Radix UI patterns, animations, and WCAG AAA',
      'Strong portfolio showcasing visual craftsmanship, motion design, and developer tooling'
    ],
    skillsRequired: ['Design Systems', 'Figma', 'React', 'Tailwind CSS', 'Accessibility'],
    applicantsCount: 92,
    postedAt: '5 days ago',
    isSaved: false,
    hasApplied: false
  },
  {
    id: 'job-google-staff',
    title: 'Staff Full-Stack AI Product Engineer',
    company: 'Google',
    companyLogo: companyLogos.google,
    location: 'Mountain View, CA or New York, NY',
    workplaceType: 'Hybrid',
    jobType: 'Full-time',
    salary: '$215,000 – $300,000 + Bonus + Google Equity (GSUs)',
    description: "Join the Google DeepMind & Developer Platform team building developer tools powered by the Gemini model family. You will design web interfaces that help millions of developers inspect multi-modal embeddings, fine-tune models, and debug autonomous workflows in real-time.",
    requirements: [
      '6+ years of full-stack engineering experience with React, TypeScript, and Python/Go',
      'Experience building interactive developer consoles, IDE plugins, or canvas-based visualizers',
      'Proven ability to navigate large codebases and deliver features with high velocity'
    ],
    skillsRequired: ['React', 'TypeScript', 'Python', 'LLMs', 'System Architecture'],
    applicantsCount: 168,
    postedAt: '2 days ago',
    isSaved: false,
    hasApplied: false
  },
  {
    id: 'job-microsoft-cloud',
    title: 'Principal Cloud Platform Engineer',
    company: 'Microsoft',
    companyLogo: companyLogos.microsoft,
    location: 'Redmond, WA or Remote',
    workplaceType: 'Remote',
    jobType: 'Full-time',
    salary: '$190,000 – $270,000 + Annual Stock Awards',
    description: "Help scale Azure Kubernetes Service (AKS) and cloud developer tools underpinning Microsoft Cloud. You will architect high-scale control plane services, design declarative GitOps pipelines, and partner directly with Fortune 500 customers.",
    requirements: [
      '7+ years cloud infrastructure experience with Kubernetes, Go, and Azure or AWS',
      'Experience optimizing Linux kernel networking and container runtimes (containerd/CRI-O)',
      'Strong track record in open-source collaboration (CNCF ecosystem)'
    ],
    skillsRequired: ['Azure', 'Kubernetes', 'Go', 'Terraform', 'Linux'],
    applicantsCount: 83,
    postedAt: '4 days ago',
    isSaved: false,
    hasApplied: false
  }
];

export const initialConversations: Conversation[] = [
  {
    id: 'conv-elena',
    participant: sampleUsers[2], // Elena Rostova (Stripe Recruiter)
    lastMessage: "Hi Alex! Loved your recent breakdown of multi-tenant cloud micro-frontends. Are you open to a quick 15-min chat regarding our Staff Frontend Architect opening at Stripe?",
    lastMessageTimestamp: '10:45 AM',
    unreadCount: 1
  },
  {
    id: 'conv-satya',
    participant: sampleUsers[0], // Satya Nadella
    lastMessage: "Alex, congratulations on the TechFlow platform milestone. The telemetry numbers look exceptional.",
    lastMessageTimestamp: 'Yesterday',
    unreadCount: 0
  },
  {
    id: 'conv-priya',
    participant: sampleUsers[5], // Priya Sharma (Meta)
    lastMessage: "Hey Alex! Would love to get your thoughts on our distributed ledger consistency paper when you have a moment.",
    lastMessageTimestamp: 'Nov 18',
    unreadCount: 0
  }
];

export const initialMessages: Record<string, Message[]> = {
  'conv-elena': [
    {
      id: 'm-e1',
      conversationId: 'conv-elena',
      senderId: 'user-elena',
      text: "Hi Alex! I came across your profile through your work on high-throughput React architectures and distributed micro-frontends.",
      timestamp: '10:42 AM',
      read: true
    },
    {
      id: 'm-e2',
      conversationId: 'conv-elena',
      senderId: 'user-elena',
      text: "Loved your recent breakdown of multi-tenant cloud micro-frontends. Are you open to a quick 15-min chat regarding our Staff Frontend Architect opening at Stripe?",
      timestamp: '10:45 AM',
      read: false
    }
  ],
  'conv-satya': [
    {
      id: 'm-s1',
      conversationId: 'conv-satya',
      senderId: 'current-user-alex',
      text: "Satya, huge congratulations on the Copilot Workspace general availability announcement! The latency improvements in the agent loop are remarkable.",
      timestamp: 'Yesterday 2:15 PM',
      read: true
    },
    {
      id: 'm-s2',
      conversationId: 'conv-satya',
      senderId: 'user-satya',
      text: "Alex, congratulations on the TechFlow platform milestone. The telemetry numbers look exceptional.",
      timestamp: 'Yesterday 3:30 PM',
      read: true
    }
  ],
  'conv-priya': [
    {
      id: 'm-p1',
      conversationId: 'conv-priya',
      senderId: 'user-priya',
      text: "Hey Alex! Would love to get your thoughts on our distributed ledger consistency paper when you have a moment.",
      timestamp: 'Nov 18 4:12 PM',
      read: true
    }
  ]
};

export const initialNotifications: NotificationItem[] = [
  {
    id: 'notif-1',
    type: 'like',
    title: 'Reaction to your comment',
    description: 'Satya Nadella and 87 others liked your comment on "Expanding GitHub Copilot Workspace"',
    actor: {
      id: 'user-satya',
      name: 'Satya Nadella',
      avatar: sampleUsers[0].avatar
    },
    timestamp: '45m ago',
    read: false,
    targetId: 'post-satya'
  },
  {
    id: 'notif-2',
    type: 'connection_request',
    title: 'New Connection Request',
    description: 'Guillermo Rauch (CEO @ Vercel) invited you to connect.',
    actor: {
      id: 'user-guillermo',
      name: 'Guillermo Rauch',
      avatar: sampleUsers[3].avatar
    },
    timestamp: '2h ago',
    read: false,
    targetId: 'user-guillermo'
  },
  {
    id: 'notif-3',
    type: 'job_alert',
    title: 'Job Recommendation Match (98%)',
    description: 'Stripe is hiring: "Staff Frontend Platform Architect (Remote / $225k-$295k)" matching your profile skills.',
    actor: {
      id: 'user-elena',
      name: 'Stripe Recruiting',
      avatar: sampleUsers[2].avatar
    },
    timestamp: '5h ago',
    read: true,
    targetId: 'job-stripe-architect'
  },
  {
    id: 'notif-4',
    type: 'profile_view',
    title: 'Profile Analytics Alert',
    description: 'Your profile appeared in 142 search results this week, including talent partners from OpenAI, Stripe, and Apple.',
    actor: {
      id: 'current-user-alex',
      name: 'LinkedIn Analytics',
      avatar: currentUser.avatar
    },
    timestamp: '1d ago',
    read: true
  }
];

export const initialPendingInvitations = [
  {
    id: 'inv-guillermo',
    user: sampleUsers[3], // Guillermo Rauch
    note: "Hi Alex, really enjoyed your articles on web streaming architecture and TypeScript DX. Would love to stay connected!"
  },
  {
    id: 'inv-marcus',
    user: sampleUsers[6], // Marcus Brody
    note: "Hey Alex! Love your work on frontend design systems and component architecture. Connecting from the SF engineering circle!"
  }
];
