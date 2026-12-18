import type { Course } from '@/lib/api';

export const FALLBACK_COURSES: Course[] = [
  {
    id: 'ui-ux-design',
    slug: 'ui-ux-design',
    title: 'UI/UX Product Design',
    subtitle: 'Master user research, wireframing, design systems, and high-fidelity prototyping in Figma.',
    category: 'Design',
    level: 'Beginner to Intermediate',
    priceNaira: 55000,
    durationLabel: '12 weeks',
    thumbnailUrl: '/images/course-section1-uiux.png',
    status: 'PUBLISHED',
    instructorName: 'MERP Design Faculty',
    outcomes: [
      'Conduct user interviews, usability tests, and synthesize actionable insights',
      'Build scalable component libraries and design tokens in Figma',
      'Deliver portfolio-ready mobile and web product case studies',
    ],
    modules: [
      {
        id: 'm1',
        title: 'Foundations of Product Design',
        orderIndex: 1,
        lessons: [
          { id: 'l1', title: 'Design Thinking & Problem Framing', type: 'VIDEO', durationMinutes: 35, orderIndex: 1, isPreview: true },
          { id: 'l2', title: 'User Flows & Information Architecture', type: 'VIDEO', durationMinutes: 42, orderIndex: 2 },
        ],
      },
      {
        id: 'm2',
        title: 'Visual Systems & Prototyping',
        orderIndex: 2,
        lessons: [
          { id: 'l3', title: 'Typography, Grid Systems & Color Tokens', type: 'VIDEO', durationMinutes: 48, orderIndex: 1 },
          { id: 'l4', title: 'Interactive Prototyping & Capstone Brief', type: 'ASSIGNMENT', durationMinutes: 60, orderIndex: 2 },
        ],
      },
    ],
  },
  {
    id: 'frontend-web-development',
    slug: 'frontend-web-development',
    title: 'Frontend Web Engineering',
    subtitle: 'Build modern, accessible React & TypeScript applications from first principles to production.',
    category: 'Engineering',
    level: 'Beginner to Intermediate',
    priceNaira: 120000,
    durationLabel: '16 weeks',
    thumbnailUrl: '/images/course-section1-frontend.jpeg',
    status: 'PUBLISHED',
    instructorName: 'MERP Engineering Faculty',
    outcomes: [
      'Architect type-safe React + TypeScript applications with modern state management',
      'Ship responsive, accessible interfaces with Tailwind CSS',
      'Integrate REST APIs, authentication, and automated testing workflows',
    ],
    modules: [
      {
        id: 'fe-m1',
        title: 'Modern JavaScript, TypeScript & DOM',
        orderIndex: 1,
        lessons: [
          { id: 'fe-l1', title: 'Semantic HTML5 & Modern CSS Layouts', type: 'VIDEO', durationMinutes: 40, orderIndex: 1, isPreview: true },
          { id: 'fe-l2', title: 'TypeScript Fundamentals for React', type: 'VIDEO', durationMinutes: 50, orderIndex: 2 },
        ],
      },
    ],
  },
  {
    id: 'graphics-design',
    slug: 'graphics-design',
    title: 'Brand & Graphics Design',
    subtitle: 'Craft memorable brand identities, editorial layouts, and commercial visual assets.',
    category: 'Design',
    level: 'Beginner to Intermediate',
    priceNaira: 100000,
    durationLabel: '12 weeks',
    thumbnailUrl: '/images/course-section1-graphics.png',
    status: 'PUBLISHED',
    instructorName: 'MERP Creative Studio',
    outcomes: [
      'Master Adobe Photoshop & Illustrator workflows for brand systems',
      'Design cohesive logo suites, packaging, and campaign collateral',
    ],
  },
  {
    id: 'backend-web-development',
    slug: 'backend-web-development',
    title: 'Backend & API Engineering',
    subtitle: 'Design resilient REST APIs, relational databases, authentication, and cloud deployments.',
    category: 'Engineering',
    level: 'Intermediate',
    priceNaira: 135000,
    durationLabel: '16 weeks',
    thumbnailUrl: '/images/course-section1-backend.jpeg',
    status: 'PUBLISHED',
    instructorName: 'MERP Engineering Faculty',
    outcomes: [
      'Model PostgreSQL schemas with Prisma and enforce row-level security',
      'Build JWT auth, role-based access control, and background job workers',
    ],
  },
  {
    id: 'digital-marketing',
    slug: 'digital-marketing',
    title: 'Growth & Digital Marketing',
    subtitle: 'Plan performance campaigns, SEO funnels, and analytics-driven customer acquisition.',
    category: 'Growth',
    level: 'Beginner to Intermediate',
    priceNaira: 85000,
    durationLabel: '10 weeks',
    thumbnailUrl: '/images/course-section1-digital.png',
    status: 'PUBLISHED',
    instructorName: 'MERP Growth Team',
    outcomes: [
      'Execute paid acquisition campaigns across Meta and Google Ads',
      'Measure CAC, ROAS, and conversion funnels with analytics',
    ],
  },
  {
    id: 'video-editing',
    slug: 'video-editing',
    title: 'Video Editing & Motion Storytelling',
    subtitle: 'Edit commercial narratives, color grade footage, and produce high-retention social video.',
    category: 'Media',
    level: 'Beginner to Intermediate',
    priceNaira: 150000,
    durationLabel: '12 weeks',
    thumbnailUrl: '/images/course-section1-video.jpeg',
    status: 'PUBLISHED',
    instructorName: 'MERP Media Lab',
    outcomes: [
      'Master pacing, sound design, and color grading in Premiere Pro & DaVinci',
      'Produce a commercial-grade showreel',
    ],
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What makes MERP Academy different from self-paced video platforms?',
    answer:
      'Every course pairs structured weekly lessons with real hands-on projects and direct feedback from practicing designers and engineers—so you build confidence as you learn.',
  },
  {
    question: 'How do cohorts and the MERP 500 initiative work?',
    answer:
      'MERP 500 runs focused 4-week cohorts designed to train 500 new designers and developers with practical projects and mentor support.',
  },
  {
    question: 'Are certificates verifiable by employers?',
    answer:
      'Yes. Every graduate receives an official completion certificate that employers and clients can verify anytime on our verification page.',
  },
  {
    question: 'What payment methods are supported?',
    answer:
      'You can start your first modules for free, and when you are ready to continue, payments are processed securely through Paystack with instant access.',
  },
];

export const TESTIMONIALS = [
  {
    name: 'Collins Nweke',
    role: 'Product Designer',
    track: 'UI/UX Product Design',
    quote:
      'The curriculum pushed us beyond watching tutorials—every unit ended with a real design critique that sharpened my product thinking.',
  },
  {
    name: 'Emmanuella Adeyemi',
    role: 'Brand & Visual Designer',
    track: 'Brand & Graphics Design',
    quote:
      'Before MERP Academy my workflow was unstructured. The mentors gave actionable feedback every week until I completed my portfolio.',
  },
  {
    name: 'Oreoluwa Balogun',
    role: 'Graphics & Motion Specialist',
    track: 'Digital Arts & Motion',
    quote:
      'Hands-on projects and a supportive peer community gave me the confidence to take on paid client work right after finishing.',
  },
];
