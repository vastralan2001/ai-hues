export interface DimensionScore {
  score: number
  evidence: string[]
}

export interface ProjectDetailData {
  id: string
  title: string
  tagline: string
  description: string
  longDescription: string[]
  whyRecommend: string
  iconColor: string
  domain: string
  tags: string[]
  overallScore: number
  grade: string
  securityEase: DimensionScore
  innovation: DimensionScore
  communityVitality: DimensionScore
  ecosystem: DimensionScore
  business: DimensionScore
  aiNative: DimensionScore
  githubStars: string
  githubForks: string
  latestRelease: string
  license: string
  language: string
  lastUpdated: string
  teamSize: string
  funding: string
  installCommand: string
  githubUrl: string
  showcase: ShowcaseItem[]
  relatedIds: string[]
}

export interface ShowcaseItem {
  title: string
  author: string
  description: string
  gradient: string
}

export const DIMENSION_META = [
  { key: 'securityEase', label: 'Security & Ease', short: 'Security', weight: 20, color: '#5E81AC' },
  { key: 'innovation', label: 'Innovation', short: 'Innovation', weight: 15, color: '#E07A5F' },
  { key: 'communityVitality', label: 'Community Vitality', short: 'Community', weight: 20, color: '#81B29A' },
  { key: 'ecosystem', label: 'Ecosystem', short: 'Ecosystem', weight: 15, color: '#B8A9C9' },
  { key: 'business', label: 'Business Potential', short: 'Business', weight: 15, color: '#E9C46A' },
  { key: 'aiNative', label: 'AI Native', short: 'AI Native', weight: 15, color: '#C8553D' },
] as const

export const DIMENSION_QUESTIONS: Record<string, string> = {
  securityEase: 'How secure and easy is it to use?',
  innovation: 'How innovative and unique is this project?',
  communityVitality: 'Is the community active and growing?',
  ecosystem: 'Does it integrate well with other tools?',
  business: 'Can this drive real business value?',
  aiNative: 'How deeply integrated with AI capabilities?',
}

export function getDimensionQuestion(index: number): string {
  const key = DIMENSION_META[index]?.key
  return key ? DIMENSION_QUESTIONS[key] : ''
}

export function getDimensionWeight(index: number): number {
  return DIMENSION_META[index]?.weight ?? 0
}

export function getProjectScoresArray(project: ProjectDetailData): number[] {
  return [
    project.securityEase.score,
    project.communityVitality.score,
    project.innovation.score,
    project.ecosystem.score,
    project.business.score,
    project.aiNative.score,
  ]
}

export function getGrade(score: number): string {
  if (score >= 95) return 'A+'
  if (score >= 90) return 'A'
  if (score >= 85) return 'B+'
  if (score >= 80) return 'B'
  if (score >= 75) return 'C+'
  if (score >= 70) return 'C'
  return 'D'
}

export const DOMAIN_COLORS: Record<string, string> = {
  frontend: '#E07A5F',
  backend: '#B8A9C9',
  devops: '#81B29A',
  aiml: '#E9C46A',
  data: '#C8553D',
  mobile: '#5E81AC',
  'backend-as-service': '#B8A9C9',
  database: '#C8553D',
}

export const DOMAIN_LABELS: Record<string, string> = {
  frontend: 'Frontend',
  backend: 'Backend',
  devops: 'DevOps',
  aiml: 'AI / ML',
  data: 'Data',
  mobile: 'Mobile',
  'backend-as-service': 'Backend as a Service',
  database: 'Database',
}

export const projectDetails: Record<string, ProjectDetailData> = {
  supabase: {
    id: 'supabase',
    title: 'Supabase',
    tagline: 'Open-source Firebase alternative',
    description:
      'Real-time database, auth, storage — everything you need to ship fast. Built on PostgreSQL with auto-generated APIs.',
    longDescription: [
      'Supabase is an open-source Firebase alternative that provides all the backend infrastructure you need to build a product. It is built on top of PostgreSQL, which means you get a full relational database with real-time capabilities.',
      'With Supabase, you get authentication, instant APIs, real-time subscriptions, and storage out of the box. The platform is designed to scale from hobby projects to enterprise workloads.',
    ],
    whyRecommend:
      'Supabase hits a sweet spot between power and simplicity. You get the reliability of PostgreSQL with the developer experience of a modern backend-as-a-service. The generous free tier and clear upgrade path make it ideal for MVPs and production apps alike.',
    iconColor: '#3ECF8E',
    domain: 'database',
    tags: ['Web Apps', 'Backend', 'Database'],
    overallScore: 87,
    grade: 'A',
    securityEase: {
      score: 92,
      evidence: [
        'Row Level Security (RLS) built into Postgres',
        'Auto-generated TypeScript types reduce errors',
        'Auth with 10+ providers out of the box',
      ],
    },
    innovation: {
      score: 85,
      evidence: [
        'Real-time subscriptions over WebSocket',
        'Edge functions running Deno at the edge',
        'Unique positioning as "open-source Firebase"',
      ],
    },
    communityVitality: {
      score: 88,
      evidence: [
        '70K+ GitHub stars, growing 10% quarterly',
        'Very active Discord with daily maintainers',
        'Regular community calls and blog updates',
      ],
    },
    ecosystem: {
      score: 90,
      evidence: [
        'Native SDKs for JS, Dart, Python, Swift, Kotlin',
        'Vercel, Netlify, and AWS deployment guides',
        'Stripe billing integration in official templates',
      ],
    },
    business: {
      score: 78,
      evidence: [
        'Clear paid tiers with generous free limits',
        'Used by YC startups and indie hackers alike',
        'Managed hosting revenue model is proven',
      ],
    },
    aiNative: {
      score: 82,
      evidence: [
        'pgvector extension for AI embeddings storage',
        'Edge functions can call OpenAI/Claude APIs',
        'AI-generated SQL queries in dashboard (beta)',
      ],
    },
    githubStars: '70.2K',
    githubForks: '4.1K',
    latestRelease: 'v1.145.2',
    license: 'Apache-2.0',
    language: 'TypeScript',
    lastUpdated: '2 days ago',
    teamSize: '80+',
    funding: '$116M',
    installCommand: 'npm install @supabase/supabase-js',
    githubUrl: 'https://github.com/supabase/supabase',
    showcase: [
      {
        title: 'SaaS Starter Kit',
        author: 'by Vercel + Supabase',
        description: 'Full-stack Next.js template with auth, billing, and dashboard.',
        gradient: 'linear-gradient(135deg, #E07A5F 0%, #F4A261 100%)',
      },
      {
        title: 'Community Platform',
        author: 'by OpenSaas',
        description: 'Real-time forum with voting, comments, and notifications.',
        gradient: 'linear-gradient(135deg, #81B29A 0%, #A8D5BA 100%)',
      },
      {
        title: 'AI Chatbot Backend',
        author: 'by LangChain',
        description: 'Store embeddings with pgvector and serve via edge functions.',
        gradient: 'linear-gradient(135deg, #5E81AC 0%, #88A4C8 100%)',
      },
      {
        title: 'E-commerce API',
        author: 'by Medusa',
        description: 'Headless commerce with Supabase as the data layer.',
        gradient: 'linear-gradient(135deg, #B8A9C9 0%, #D4C8E0 100%)',
      },
      {
        title: 'Portfolio CMS',
        author: 'by Creative Dev',
        description: 'Image storage + rich content with real-time previews.',
        gradient: 'linear-gradient(135deg, #E9C46A 0%, #F4E285 100%)',
      },
    ],
    relatedIds: ['nextjs', 'strapi'],
  },

  nextjs: {
    id: 'nextjs',
    title: 'Next.js',
    tagline: 'React framework for production',
    description:
      'Server components, static generation, and the ecosystem that powers modern web apps. The default choice for React deployments.',
    longDescription: [
      'Next.js is the React framework for the web. Used by some of the world\'s largest companies, it enables you to create full-stack web applications by extending the latest React features.',
      'With built-in support for React Server Components, streaming, and edge rendering, Next.js delivers exceptional performance while maintaining an incredible developer experience.',
    ],
    whyRecommend:
      'Next.js is the safest bet for any React project in 2024. The combination of App Router, Server Components, and the Vercel ecosystem means you can start simple and scale to millions of users without changing frameworks.',
    iconColor: '#2D2D2D',
    domain: 'frontend',
    tags: ['Web Apps', 'Frontend', 'React'],
    overallScore: 91,
    grade: 'A+',
    securityEase: {
      score: 95,
      evidence: [
        'Zero-config TypeScript and ESLint',
        'Built-in image optimization and CSP helpers',
        'Vercel deployment is one-click and reliable',
      ],
    },
    innovation: {
      score: 88,
      evidence: [
        'Invented App Router with React Server Components',
        'Partial Prerendering (PPR) is industry-first',
        'Turbopack incremental bundler in development',
      ],
    },
    communityVitality: {
      score: 94,
      evidence: [
        '127K+ GitHub stars, fastest-growing React meta-framework',
        'Massive ecosystem: 5000+ tutorials and courses',
        'Vercel team and community are highly responsive',
      ],
    },
    ecosystem: {
      score: 96,
      evidence: [
        'Deep integration with React, Tailwind, Prisma, Auth.js',
        'Deploy to Vercel, Netlify, AWS, Docker with one config',
        'Plugin-based architecture for CMS, analytics, commerce',
      ],
    },
    business: {
      score: 82,
      evidence: [
        'Enterprise adoption (Netflix, TikTok, Twitch)',
        'Vercel commercial hosting is a clear business model',
        'Large talent pool makes hiring easy',
      ],
    },
    aiNative: {
      score: 90,
      evidence: [
        'First-class AI SDK with streaming UI helpers',
        'Vercel AI SDK is the default for React AI apps',
        'Native support for OpenAI, Anthropic, Llama models',
      ],
    },
    githubStars: '127.5K',
    githubForks: '27.1K',
    latestRelease: 'v14.2.5',
    license: 'MIT',
    language: 'TypeScript',
    lastUpdated: '1 week ago',
    teamSize: '200+',
    funding: 'N/A (Vercel)',
    installCommand: 'npx create-next-app@latest',
    githubUrl: 'https://github.com/vercel/next.js',
    showcase: [
      {
        title: 'SaaS Dashboard',
        author: 'by Vercel',
        description: 'Production-ready admin panel with auth, billing, and analytics.',
        gradient: 'linear-gradient(135deg, #2D2D2D 0%, #5A5A5A 100%)',
      },
      {
        title: 'E-commerce Storefront',
        author: 'by Shopify',
        description: 'Headless commerce with Next.js and the Shopify API.',
        gradient: 'linear-gradient(135deg, #E07A5F 0%, #F4A261 100%)',
      },
      {
        title: 'AI Writing Assistant',
        author: 'by OpenAI',
        description: 'Real-time streaming chat with the Vercel AI SDK.',
        gradient: 'linear-gradient(135deg, #5E81AC 0%, #88A4C8 100%)',
      },
      {
        title: 'Docs Site Generator',
        author: 'by Nextra',
        description: 'Beautiful documentation powered by MDX and Next.js.',
        gradient: 'linear-gradient(135deg, #81B29A 0%, #A8D5BA 100%)',
      },
      {
        title: 'Portfolio Template',
        author: 'by Creative Dev',
        description: 'Minimal, fast portfolio with ISR and image optimization.',
        gradient: 'linear-gradient(135deg, #B8A9C9 0%, #D4C8E0 100%)',
      },
    ],
    relatedIds: ['supabase', 'strapi'],
  },

  strapi: {
    id: 'strapi',
    title: 'Strapi',
    tagline: 'Headless CMS that gives developers freedom',
    description:
      'Self-hosted, customizable, GraphQL-ready. Content teams get autonomy while developers keep full control.',
    longDescription: [
      'Strapi is the leading open-source headless CMS. It gives developers the freedom to use their favorite tools and frameworks while helping content teams manage and distribute content anywhere.',
      'With a fully customizable admin panel, auto-generated REST and GraphQL APIs, and a powerful plugin system, Strapi is the go-to choice for content-heavy applications.',
    ],
    whyRecommend:
      'For content-driven projects, Strapi strikes the right balance between developer control and editor ease-of-use. The self-hosted option means no vendor lock-in, and the GraphQL API pairs beautifully with Next.js or Nuxt.',
    iconColor: '#8E75FF',
    domain: 'backend',
    tags: ['Content', 'Backend', 'API'],
    overallScore: 79,
    grade: 'B+',
    securityEase: {
      score: 85,
      evidence: [
        'Visual content-type builder reduces boilerplate',
        'Role-based access control (RBAC) built in',
        'Self-hosted means data stays in your infra',
      ],
    },
    innovation: {
      score: 78,
      evidence: [
        'Headless CMS space is mature; Strapi leads open-source',
        'Recent move to TypeScript improves DX',
        'Plugin system is flexible but not revolutionary',
      ],
    },
    communityVitality: {
      score: 80,
      evidence: [
        '60K+ GitHub stars with steady growth',
        'Discord community and forum are moderately active',
        'Enterprise support tier available for larger teams',
      ],
    },
    ecosystem: {
      score: 72,
      evidence: [
        'GraphQL and REST APIs auto-generated',
        'Integrates with Next.js, Nuxt, Gatsby',
        'Plugin marketplace has 50+ plugins',
      ],
    },
    business: {
      score: 70,
      evidence: [
        'Cloud-hosted tier for teams without DevOps',
        'Used by content-heavy startups and agencies',
        'Revenue model is clear but niche',
      ],
    },
    aiNative: {
      score: 88,
      evidence: [
        'AI-powered content generation plugin available',
        'Can integrate with OpenAI for auto-summaries',
        'Not AI-native by design but adapts well',
      ],
    },
    githubStars: '62.8K',
    githubForks: '7.5K',
    latestRelease: 'v5.0.0-rc.12',
    license: 'MIT',
    language: 'JavaScript',
    lastUpdated: '3 days ago',
    teamSize: '50+',
    funding: '$45M',
    installCommand: 'npx create-strapi-app@latest my-project',
    githubUrl: 'https://github.com/strapi/strapi',
    showcase: [
      {
        title: 'Blog Platform',
        author: 'by Strapi Team',
        description: 'Full-featured blog with SEO, scheduling, and multi-language.',
        gradient: 'linear-gradient(135deg, #8E75FF 0%, #B5A3FF 100%)',
      },
      {
        title: 'Agency Portfolio',
        author: 'by Creative Studio',
        description: 'Dynamic case studies with rich media and category filtering.',
        gradient: 'linear-gradient(135deg, #E07A5F 0%, #F4A261 100%)',
      },
      {
        title: 'E-commerce Catalog',
        author: 'by CommerceJS',
        description: 'Product management with variants, pricing, and inventory.',
        gradient: 'linear-gradient(135deg, #81B29A 0%, #A8D5BA 100%)',
      },
      {
        title: 'Newsroom CMS',
        author: 'by MediaStack',
        description: 'Editorial workflow with approval chains and publishing.',
        gradient: 'linear-gradient(135deg, #5E81AC 0%, #88A4C8 100%)',
      },
      {
        title: 'Documentation Hub',
        author: 'by DevRel Pro',
        description: 'Versioned docs with search and feedback built in.',
        gradient: 'linear-gradient(135deg, #E9C46A 0%, #F4E285 100%)',
      },
    ],
    relatedIds: ['nextjs', 'supabase'],
  },
}

export function getProjectById(id: string): ProjectDetailData | undefined {
  return projectDetails[id]
}
