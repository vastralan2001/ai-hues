export interface DimensionScore {
  score: number
  evidence: string[]
}

export interface ProjectDetailData {
  id: string
  title: string
  tagline: string
  description: string
  iconColor: string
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
}

export const projectDetails: Record<string, ProjectDetailData> = {
  supabase: {
    id: 'supabase',
    title: 'Supabase',
    tagline: 'Open-source Firebase alternative',
    description:
      'Real-time database, auth, storage — everything you need to ship fast. Built on PostgreSQL with auto-generated APIs.',
    iconColor: '#3ECF8E',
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
  },

  nextjs: {
    id: 'nextjs',
    title: 'Next.js',
    tagline: 'React framework for production',
    description:
      'Server components, static generation, and the ecosystem that powers modern web apps. The default choice for React deployments.',
    iconColor: '#2D2D2D',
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
  },

  strapi: {
    id: 'strapi',
    title: 'Strapi',
    tagline: 'Headless CMS that gives developers freedom',
    description:
      'Self-hosted, customizable, GraphQL-ready. Content teams get autonomy while developers keep full control.',
    iconColor: '#8E75FF',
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
  },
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

export const DIMENSION_META = [
  { key: 'securityEase', label: 'Security & Ease', short: 'Security', weight: 20, color: '#5E81AC' },
  { key: 'innovation', label: 'Innovation', short: 'Innovation', weight: 15, color: '#E07A5F' },
  { key: 'communityVitality', label: 'Community Vitality', short: 'Community', weight: 20, color: '#81B29A' },
  { key: 'ecosystem', label: 'Ecosystem', short: 'Ecosystem', weight: 15, color: '#B8A9C9' },
  { key: 'business', label: 'Business Potential', short: 'Business', weight: 15, color: '#E9C46A' },
  { key: 'aiNative', label: 'AI Native', short: 'AI Native', weight: 15, color: '#C8553D' },
] as const
