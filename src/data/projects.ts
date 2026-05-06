export interface Project {
  id: string
  name: string
  fullName: string
  description: string
  hue: 'frontend' | 'backend' | 'devops' | 'aiml' | 'data' | 'mobile'
  useCases: string[]
  techStack: string[]
  language: string
  stars: number
  forks: number
  license: string
  lastUpdated: string
  beginnerFriendly: boolean
  scores: {
    securityEase: number
    innovation: number
    communityVitality: number
    blendability: number
    business: number
    aiNative: number
  }
}

export const HUE_COLORS: Record<Project['hue'], string> = {
  frontend: '#E07A5F',
  backend: '#B8A9C9',
  devops: '#81B29A',
  aiml: '#E9C46A',
  data: '#C8553D',
  mobile: '#5E81AC',
}

export const HUE_LABELS: Record<Project['hue'], string> = {
  frontend: 'Frontend',
  backend: 'Backend',
  devops: 'DevOps',
  aiml: 'AI/ML',
  data: 'Data',
  mobile: 'Mobile',
}

export const USE_CASE_OPTIONS = [
  'Blog & Content',
  'E-Commerce',
  'SaaS & Dashboard',
  'AI & Automation',
  'Mobile App',
  'Dev & Workflow',
  'Social & Community',
  'Portfolio & Landing',
]

export const TECH_STACK_OPTIONS = [
  'Frontend UI',
  'Full-Stack Framework',
  'Backend & API',
  'Database',
  'AI/ML Runtime',
  'Backend-as-a-Service',
  'DevOps & Infra',
  'Design & Styling',
]

export const QUALITY_FILTERS = [
  { key: 'securityEase', label: 'Secure & Easy', icon: 'shield' },
  { key: 'communityVitality', label: 'Active Community', icon: 'users' },
  { key: 'innovation', label: 'Innovative', icon: 'check-circle' },
  { key: 'blendability', label: 'Rich Blendability', icon: 'puzzle' },
  { key: 'business', label: 'Business Ready', icon: 'trending-up' },
  { key: 'aiNative', label: 'AI Native', icon: 'graduation-cap' },
] as const

export const projects: Project[] = [
  {
    id: 'react',
    name: 'React',
    fullName: 'facebook/react',
    description: 'A declarative, efficient, and flexible JavaScript library for building user interfaces.',
    hue: 'frontend',
    useCases: ['SaaS & Dashboard', 'Portfolio & Landing'],
    techStack: ['Frontend UI'],
    language: 'JavaScript',
    stars: 228547,
    forks: 46891,
    license: 'MIT',
    lastUpdated: '2024-11-28',
    beginnerFriendly: true,
    scores: { securityEase: 95, communityVitality: 96, innovation: 88, blendability: 98, business: 92, aiNative: 94 },
  },
  {
    id: 'vue',
    name: 'Vue.js',
    fullName: 'vuejs/core',
    description: 'An approachable, performant and versatile framework for building web user interfaces.',
    hue: 'frontend',
    useCases: ['SaaS & Dashboard', 'Portfolio & Landing'],
    techStack: ['Frontend UI'],
    language: 'TypeScript',
    stars: 208000,
    forks: 35000,
    license: 'MIT',
    lastUpdated: '2024-11-25',
    beginnerFriendly: true,
    scores: { securityEase: 92, communityVitality: 90, innovation: 90, blendability: 92, business: 88, aiNative: 90 },
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    fullName: 'vercel/next.js',
    description: 'The React Framework for the Web — enabling server-side rendering and static site generation.',
    hue: 'frontend',
    useCases: ['Blog & Content', 'SaaS & Dashboard'],
    techStack: ['Full-Stack Framework', 'Frontend UI'],
    language: 'TypeScript',
    stars: 127000,
    forks: 27000,
    license: 'MIT',
    lastUpdated: '2024-11-30',
    beginnerFriendly: true,
    scores: { securityEase: 90, communityVitality: 88, innovation: 92, blendability: 90, business: 90, aiNative: 88 },
  },
  {
    id: 'tailwindcss',
    name: 'Tailwind CSS',
    fullName: 'tailwindlabs/tailwindcss',
    description: 'A utility-first CSS framework for rapidly building custom user interfaces.',
    hue: 'frontend',
    useCases: ['Portfolio & Landing', 'SaaS & Dashboard'],
    techStack: ['Design & Styling', 'Frontend UI'],
    language: 'CSS',
    stars: 96000,
    forks: 4800,
    license: 'MIT',
    lastUpdated: '2024-11-20',
    beginnerFriendly: true,
    scores: { securityEase: 96, communityVitality: 85, innovation: 92, blendability: 88, business: 90, aiNative: 82 },
  },
  {
    id: 'shadcn-ui',
    name: 'shadcn/ui',
    fullName: 'shadcn-ui/ui',
    description: 'Beautifully designed components built with Radix UI and Tailwind CSS, copy-paste ready.',
    hue: 'frontend',
    useCases: ['SaaS & Dashboard', 'Portfolio & Landing'],
    techStack: ['Frontend UI', 'Design & Styling'],
    language: 'TypeScript',
    stars: 72000,
    forks: 3100,
    license: 'MIT',
    lastUpdated: '2024-12-01',
    beginnerFriendly: true,
    scores: { securityEase: 94, communityVitality: 78, innovation: 88, blendability: 85, business: 85, aiNative: 75 },
  },
  {
    id: 'express',
    name: 'Express',
    fullName: 'expressjs/express',
    description: 'Fast, unopinionated, minimalist web framework for Node.js.',
    hue: 'backend',
    useCases: ['SaaS & Dashboard', 'E-Commerce'],
    techStack: ['Backend & API'],
    language: 'JavaScript',
    stars: 66000,
    forks: 15000,
    license: 'MIT',
    lastUpdated: '2024-10-15',
    beginnerFriendly: true,
    scores: { securityEase: 90, communityVitality: 88, innovation: 85, blendability: 90, business: 85, aiNative: 88 },
  },
  {
    id: 'fastapi',
    name: 'FastAPI',
    fullName: 'tiangolo/fastapi',
    description: 'A modern, fast web framework for building APIs with Python based on standard type hints.',
    hue: 'backend',
    useCases: ['SaaS & Dashboard', 'AI & Automation'],
    techStack: ['Backend & API'],
    language: 'Python',
    stars: 82000,
    forks: 11000,
    license: 'MIT',
    lastUpdated: '2024-11-18',
    beginnerFriendly: true,
    scores: { securityEase: 92, communityVitality: 82, innovation: 88, blendability: 85, business: 80, aiNative: 78 },
  },
  {
    id: 'django',
    name: 'Django',
    fullName: 'django/django',
    description: 'A high-level Python web framework that encourages rapid development and clean design.',
    hue: 'backend',
    useCases: ['E-Commerce', 'SaaS & Dashboard'],
    techStack: ['Full-Stack Framework', 'Backend & API'],
    language: 'Python',
    stars: 83000,
    forks: 30000,
    license: 'BSD',
    lastUpdated: '2024-11-22',
    beginnerFriendly: true,
    scores: { securityEase: 88, communityVitality: 90, innovation: 90, blendability: 88, business: 92, aiNative: 85 },
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    fullName: 'postgres/postgres',
    description: 'Advanced object-relational database management system with strong reliability and correctness.',
    hue: 'data',
    useCases: ['SaaS & Dashboard', 'E-Commerce'],
    techStack: ['Database'],
    language: 'C',
    stars: 150000,
    forks: 15000,
    license: 'PostgreSQL',
    lastUpdated: '2024-11-15',
    beginnerFriendly: false,
    scores: { securityEase: 85, communityVitality: 92, innovation: 95, blendability: 90, business: 95, aiNative: 88 },
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    fullName: 'mongodb/mongo',
    description: 'A document-oriented NoSQL database designed for ease of development and scaling.',
    hue: 'data',
    useCases: ['SaaS & Dashboard', 'Mobile App'],
    techStack: ['Database'],
    language: 'C++',
    stars: 27000,
    forks: 9000,
    license: 'SSPL',
    lastUpdated: '2024-10-30',
    beginnerFriendly: false,
    scores: { securityEase: 82, communityVitality: 88, innovation: 88, blendability: 88, business: 85, aiNative: 82 },
  },
  {
    id: 'docker',
    name: 'Docker',
    fullName: 'moby/moby',
    description: 'An open platform for developing, shipping, and running applications in containers.',
    hue: 'devops',
    useCases: ['Dev & Workflow', 'SaaS & Dashboard'],
    techStack: ['DevOps & Infra'],
    language: 'Go',
    stars: 189000,
    forks: 32000,
    license: 'Apache-2.0',
    lastUpdated: '2024-11-29',
    beginnerFriendly: false,
    scores: { securityEase: 88, communityVitality: 92, innovation: 90, blendability: 95, business: 90, aiNative: 90 },
  },
  {
    id: 'kubernetes',
    name: 'Kubernetes',
    fullName: 'kubernetes/kubernetes',
    description: 'An open-source system for automating deployment, scaling, and management of containerized applications.',
    hue: 'devops',
    useCases: ['Dev & Workflow', 'SaaS & Dashboard'],
    techStack: ['DevOps & Infra'],
    language: 'Go',
    stars: 114000,
    forks: 39000,
    license: 'Apache-2.0',
    lastUpdated: '2024-11-26',
    beginnerFriendly: false,
    scores: { securityEase: 82, communityVitality: 95, innovation: 88, blendability: 92, business: 88, aiNative: 85 },
  },
  {
    id: 'tensorflow',
    name: 'TensorFlow',
    fullName: 'tensorflow/tensorflow',
    description: 'An end-to-end open-source platform for machine learning with comprehensive tools and libraries.',
    hue: 'aiml',
    useCases: ['AI & Automation', 'Mobile App'],
    techStack: ['AI/ML Runtime'],
    language: 'Python',
    stars: 185000,
    forks: 74000,
    license: 'Apache-2.0',
    lastUpdated: '2024-11-21',
    beginnerFriendly: false,
    scores: { securityEase: 80, communityVitality: 92, innovation: 88, blendability: 90, business: 90, aiNative: 85 },
  },
  {
    id: 'pytorch',
    name: 'PyTorch',
    fullName: 'pytorch/pytorch',
    description: 'A flexible deep learning framework that puts Python first with an intuitive tensor library.',
    hue: 'aiml',
    useCases: ['AI & Automation', 'SaaS & Dashboard'],
    techStack: ['AI/ML Runtime'],
    language: 'Python',
    stars: 92000,
    forks: 25000,
    license: 'BSD',
    lastUpdated: '2024-11-27',
    beginnerFriendly: false,
    scores: { securityEase: 82, communityVitality: 90, innovation: 90, blendability: 88, business: 88, aiNative: 82 },
  },
  {
    id: 'langchain',
    name: 'LangChain',
    fullName: 'langchain-ai/langchain',
    description: 'A framework for developing applications powered by large language models through composable pipelines.',
    hue: 'aiml',
    useCases: ['AI & Automation', 'SaaS & Dashboard'],
    techStack: ['AI/ML Runtime', 'Backend & API'],
    language: 'Python',
    stars: 96000,
    forks: 15000,
    license: 'MIT',
    lastUpdated: '2024-11-30',
    beginnerFriendly: true,
    scores: { securityEase: 85, communityVitality: 85, innovation: 75, blendability: 82, business: 70, aiNative: 80 },
  },
  {
    id: 'flutter',
    name: 'Flutter',
    fullName: 'flutter/flutter',
    description: 'Google\'s UI toolkit for building natively compiled applications for mobile, web, and desktop.',
    hue: 'mobile',
    useCases: ['Mobile App', 'E-Commerce'],
    techStack: ['Frontend UI'],
    language: 'Dart',
    stars: 166000,
    forks: 27000,
    license: 'BSD',
    lastUpdated: '2024-11-24',
    beginnerFriendly: true,
    scores: { securityEase: 90, communityVitality: 88, innovation: 88, blendability: 92, business: 85, aiNative: 85 },
  },
  {
    id: 'react-native',
    name: 'React Native',
    fullName: 'facebook/react-native',
    description: 'A framework for building native apps using React and JavaScript for iOS and Android.',
    hue: 'mobile',
    useCases: ['Mobile App', 'Social & Community'],
    techStack: ['Frontend UI'],
    language: 'JavaScript',
    stars: 120000,
    forks: 24000,
    license: 'MIT',
    lastUpdated: '2024-11-19',
    beginnerFriendly: true,
    scores: { securityEase: 88, communityVitality: 85, innovation: 85, blendability: 88, business: 80, aiNative: 82 },
  },
  {
    id: 'supabase',
    name: 'Supabase',
    fullName: 'supabase/supabase',
    description: 'An open-source Firebase alternative providing Postgres database, auth, and real-time subscriptions.',
    hue: 'backend',
    useCases: ['SaaS & Dashboard', 'Social & Community'],
    techStack: ['Backend-as-a-Service', 'Database'],
    language: 'TypeScript',
    stars: 78000,
    forks: 5000,
    license: 'Apache-2.0',
    lastUpdated: '2024-11-28',
    beginnerFriendly: true,
    scores: { securityEase: 92, communityVitality: 80, innovation: 85, blendability: 85, business: 78, aiNative: 88 },
  },
  {
    id: 'prisma',
    name: 'Prisma',
    fullName: 'prisma/prisma',
    description: 'Next-generation ORM for Node.js and TypeScript with type-safe database access and migrations.',
    hue: 'data',
    useCases: ['SaaS & Dashboard'],
    techStack: ['Database', 'Backend & API'],
    language: 'TypeScript',
    stars: 42000,
    forks: 1500,
    license: 'Apache-2.0',
    lastUpdated: '2024-11-16',
    beginnerFriendly: true,
    scores: { securityEase: 88, communityVitality: 78, innovation: 88, blendability: 82, business: 80, aiNative: 85 },
  },
  {
    id: 'redis',
    name: 'Redis',
    fullName: 'redis/redis',
    description: 'An in-memory data structure store used as a database, cache, and message broker.',
    hue: 'data',
    useCases: ['SaaS & Dashboard', 'E-Commerce'],
    techStack: ['Database'],
    language: 'C',
    stars: 26000,
    forks: 11000,
    license: 'BSD',
    lastUpdated: '2024-10-20',
    beginnerFriendly: false,
    scores: { securityEase: 85, communityVitality: 88, innovation: 92, blendability: 90, business: 90, aiNative: 82 },
  },
  {
    id: 'nuxt',
    name: 'Nuxt',
    fullName: 'nuxt/nuxt',
    description: 'The intuitive Vue framework for building full-stack web applications with server-side rendering.',
    hue: 'frontend',
    useCases: ['Blog & Content', 'SaaS & Dashboard'],
    techStack: ['Full-Stack Framework', 'Frontend UI'],
    language: 'TypeScript',
    stars: 55000,
    forks: 5200,
    license: 'MIT',
    lastUpdated: '2024-11-23',
    beginnerFriendly: true,
    scores: { securityEase: 88, communityVitality: 82, innovation: 85, blendability: 82, business: 80, aiNative: 78 },
  },
  {
    id: 'astro',
    name: 'Astro',
    fullName: 'withastro/astro',
    description: 'The all-in-one web framework designed for speed — serving zero JavaScript by default.',
    hue: 'frontend',
    useCases: ['Blog & Content', 'Portfolio & Landing'],
    techStack: ['Frontend UI'],
    language: 'JavaScript',
    stars: 48000,
    forks: 2500,
    license: 'MIT',
    lastUpdated: '2024-11-17',
    beginnerFriendly: true,
    scores: { securityEase: 92, communityVitality: 78, innovation: 85, blendability: 80, business: 82, aiNative: 75 },
  },
  {
    id: 'sveltekit',
    name: 'SvelteKit',
    fullName: 'sveltejs/kit',
    description: 'A framework for rapidly developing robust, performant web applications using Svelte.',
    hue: 'frontend',
    useCases: ['SaaS & Dashboard', 'Portfolio & Landing'],
    techStack: ['Full-Stack Framework', 'Frontend UI'],
    language: 'JavaScript',
    stars: 22000,
    forks: 2100,
    license: 'MIT',
    lastUpdated: '2024-11-14',
    beginnerFriendly: true,
    scores: { securityEase: 90, communityVitality: 80, innovation: 82, blendability: 78, business: 78, aiNative: 72 },
  },
  {
    id: 'bun',
    name: 'Bun',
    fullName: 'oven-sh/bun',
    description: 'A fast all-in-one JavaScript runtime with bundler, test runner, and package manager built in.',
    hue: 'devops',
    useCases: ['Dev & Workflow', 'SaaS & Dashboard'],
    techStack: ['DevOps & Infra'],
    language: 'Zig',
    stars: 75000,
    forks: 2500,
    license: 'MIT',
    lastUpdated: '2024-11-25',
    beginnerFriendly: false,
    scores: { securityEase: 85, communityVitality: 75, innovation: 70, blendability: 82, business: 65, aiNative: 78 },
  },
  {
    id: 'vite',
    name: 'Vite',
    fullName: 'vitejs/vite',
    description: 'Next-generation frontend tooling providing instant server start and lightning-fast HMR.',
    hue: 'devops',
    useCases: ['Dev & Workflow', 'Portfolio & Landing'],
    techStack: ['DevOps & Infra', 'Frontend UI'],
    language: 'JavaScript',
    stars: 70000,
    forks: 6500,
    license: 'MIT',
    lastUpdated: '2024-11-29',
    beginnerFriendly: true,
    scores: { securityEase: 92, communityVitality: 85, innovation: 90, blendability: 88, business: 85, aiNative: 80 },
  },
  {
    id: 'zustand',
    name: 'Zustand',
    fullName: 'pmndrs/zustand',
    description: 'A small, fast, and scalable bearbones state-management solution for React applications.',
    hue: 'frontend',
    useCases: ['SaaS & Dashboard', 'Social & Community'],
    techStack: ['Frontend UI'],
    language: 'TypeScript',
    stars: 54000,
    forks: 1700,
    license: 'MIT',
    lastUpdated: '2024-11-10',
    beginnerFriendly: true,
    scores: { securityEase: 88, communityVitality: 72, innovation: 85, blendability: 78, business: 80, aiNative: 70 },
  },
  {
    id: 'trpc',
    name: 'tRPC',
    fullName: 'trpc/trpc',
    description: 'End-to-end typesafe APIs made easy — move fast and break nothing with full-stack TypeScript.',
    hue: 'backend',
    useCases: ['SaaS & Dashboard'],
    techStack: ['Backend & API'],
    language: 'TypeScript',
    stars: 35000,
    forks: 1200,
    license: 'MIT',
    lastUpdated: '2024-11-12',
    beginnerFriendly: false,
    scores: { securityEase: 85, communityVitality: 75, innovation: 82, blendability: 75, business: 75, aiNative: 72 },
  },
  {
    id: 'threejs',
    name: 'Three.js',
    fullName: 'mrdoob/three.js',
    description: 'A JavaScript 3D library that makes WebGL-powered 3D graphics accessible in the browser.',
    hue: 'frontend',
    useCases: ['Portfolio & Landing', 'AI & Automation'],
    techStack: ['Frontend UI', 'Design & Styling'],
    language: 'JavaScript',
    stars: 105000,
    forks: 35000,
    license: 'MIT',
    lastUpdated: '2024-11-20',
    beginnerFriendly: false,
    scores: { securityEase: 88, communityVitality: 85, innovation: 90, blendability: 88, business: 85, aiNative: 75 },
  },
  {
    id: 'framer-motion',
    name: 'Framer Motion',
    fullName: 'motiondivision/motion',
    description: 'A production-ready motion library for React that makes creating animations effortless.',
    hue: 'frontend',
    useCases: ['Portfolio & Landing', 'Mobile App'],
    techStack: ['Design & Styling', 'Frontend UI'],
    language: 'TypeScript',
    stars: 24000,
    forks: 900,
    license: 'MIT',
    lastUpdated: '2024-11-15',
    beginnerFriendly: true,
    scores: { securityEase: 90, communityVitality: 78, innovation: 88, blendability: 82, business: 80, aiNative: 70 },
  },
  {
    id: 'openai-sdk',
    name: 'OpenAI SDK',
    fullName: 'openai/openai-python',
    description: 'The official Python library for accessing OpenAI\'s API with async support and streaming.',
    hue: 'aiml',
    useCases: ['AI & Automation', 'SaaS & Dashboard'],
    techStack: ['AI/ML Runtime'],
    language: 'Python',
    stars: 14000,
    forks: 1800,
    license: 'Apache-2.0',
    lastUpdated: '2024-11-08',
    beginnerFriendly: true,
    scores: { securityEase: 85, communityVitality: 82, innovation: 82, blendability: 85, business: 80, aiNative: 78 },
  },
]

export function calculateSpectrumScore(scores: Project['scores']): number {
  return Math.round(
    scores.securityEase * 0.20 +
    scores.communityVitality * 0.20 +
    scores.innovation * 0.15 +
    scores.blendability * 0.15 +
    scores.business * 0.15 +
    scores.aiNative * 0.15
  )
}

export function filterByHue(projects: Project[], hue: Project['hue'] | null): Project[] {
  if (!hue) return projects
  return projects.filter((p) => p.hue === hue)
}

export function filterByUseCase(projects: Project[], useCases: string[]): Project[] {
  if (useCases.length === 0) return projects
  return projects.filter((p) => useCases.some((uc) => p.useCases.includes(uc)))
}

export function filterByTechStack(projects: Project[], techStacks: string[]): Project[] {
  if (techStacks.length === 0) return projects
  return projects.filter((p) => techStacks.some((ts) => p.techStack.includes(ts)))
}

export function filterByQuality(
  projects: Project[],
  qualities: string[]
): Project[] {
  if (qualities.length === 0) return projects
  return projects.filter((p) => {
    return qualities.every((q) => {
      switch (q) {
        case 'securityEase':
          return p.scores.securityEase >= 85
        case 'communityVitality':
          return p.scores.communityVitality >= 85
        case 'innovation':
          return p.scores.innovation >= 80
        case 'ecosystem':
          return p.scores.blendability >= 80
        case 'business':
          return p.scores.business >= 75
        case 'aiNative':
          return p.scores.aiNative >= 70
        default:
          return true
      }
    })
  })
}
