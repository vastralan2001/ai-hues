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
  blendability: DimensionScore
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
  { key: 'ecosystem', label: 'Blendability', short: 'Blendability', weight: 15, color: '#B8A9C9' },
  { key: 'business', label: 'Business Potential', short: 'Business', weight: 15, color: '#E9C46A' },
  { key: 'aiNative', label: 'AI Native', short: 'AI Native', weight: 15, color: '#C8553D' },
] as const

export const DIMENSION_QUESTIONS: Record<string, string> = {
  securityEase: 'How secure and easy is it to use?',
  innovation: 'How innovative and unique is this project?',
  communityVitality: 'Is the community active and growing?',
  blendability: 'Does it integrate well with other tools?',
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
    project.blendability.score,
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
    blendability: {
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
        'Massive blendability: 5000+ tutorials and courses',
        'Vercel team and community are highly responsive',
      ],
    },
    blendability: {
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
    blendability: {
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

  // === Additional 28 projects ===


  react: {
    id: 'react',
    title: 'React',
    tagline: 'The library for web and native user interfaces',
    description: 'Build user interfaces out of individual pieces called components. Created by Meta, React powers the web\'s most interactive experiences.',
    longDescription: [
      'React is a JavaScript library for building user interfaces. Developed and maintained by Meta, it introduced the world to component-based architecture and the virtual DOM, fundamentally changing how developers think about UI development.',
      'With React, you build encapsulated components that manage their own state, then compose them to make complex UIs. The declarative model makes your code more predictable and easier to debug, while the massive ecosystem means there\'s a solution for nearly every use case.',
    ],
    whyRecommend: 'React is the most battle-tested frontend library in existence. If you\'re building any kind of interactive web app, React gives you unmatched ecosystem depth, hiring availability, and long-term stability. It pairs beautifully with Next.js for full-stack apps.',
    iconColor: '#61DAFB',
    domain: 'frontend',
    tags: ['UI Library', 'Frontend', 'Components'],
    overallScore: 92,
    grade: 'A+',
    securityEase: {
      score: 90,
      evidence: [
        'Mature codebase with 10+ years of security patches',
        'Strict mode catches common mistakes early',
        'Massive testing ecosystem with Jest, Testing Library',
      ],
    },
    innovation: {
      score: 85,
      evidence: [
        'Invented the virtual DOM paradigm adopted by all frameworks',
        'React Server Components push boundaries of server-client boundaries',
        'Concurrent features enable next-gen UX patterns',
      ],
    },
    communityVitality: {
      score: 96,
      evidence: [
        '228K+ GitHub stars, largest frontend ecosystem',
        'Millions of developers and countless learning resources',
        'Active core team at Meta with regular releases',
      ],
    },
    blendability: {
      score: 98,
      evidence: [
        'Largest npm blendability: 500K+ related packages',
        'Works with Next.js, Vite, Remix, Gatsby, and more',
        'Native mobile via React Native extends reach massively',
      ],
    },
    business: {
      score: 88,
      evidence: [
        'Backed by Meta with long-term commitment',
        'Easiest frontend framework to hire for globally',
        'Powers Netflix, Airbnb, Instagram, and thousands more',
      ],
    },
    aiNative: {
      score: 78,
      evidence: [
        'React is the default target for AI coding assistants',
        'Vercel AI SDK and similar tools integrate seamlessly',
        'Not AI-native by design but ecosystem adapts rapidly',
      ],
    },
    githubStars: '228K',
    githubForks: '47K',
    latestRelease: 'v18.3.1',
    license: 'MIT',
    language: 'JavaScript',
    lastUpdated: '3 weeks ago',
    teamSize: '100+ (Meta)',
    funding: 'Meta-backed',
    installCommand: 'npm install react react-dom',
    githubUrl: 'https://github.com/facebook/react',
    showcase: [
      {
        title: 'Facebook Web App',
        author: 'by Meta',
        description: 'The original React app serving billions of users daily.',
        gradient: 'linear-gradient(135deg, #61DAFB 0%, #282C34 100%)',
      },
      {
        title: 'Netflix Streaming UI',
        author: 'by Netflix',
        description: 'High-performance TV interface with smooth transitions.',
        gradient: 'linear-gradient(135deg, #E50914 0%, #B20710 100%)',
      },
      {
        title: 'Airbnb Marketplace',
        author: 'by Airbnb',
        description: 'Search, booking, and host management at global scale.',
        gradient: 'linear-gradient(135deg, #FF5A5F 0%, #FC642D 100%)',
      },
      {
        title: 'Notion Web Client',
        author: 'by Notion',
        description: 'Real-time collaborative document editor with block-based UI.',
        gradient: 'linear-gradient(135deg, #000000 0%, #2F2F2F 100%)',
      },
    ],
    relatedIds: ['nextjs', 'vite', 'zustand'],
  },
  vue: {
    id: 'vue',
    title: 'Vue.js',
    tagline: 'The progressive JavaScript framework',
    description: 'An approachable, performant and versatile framework for building web user interfaces. Vue grows with you — from a simple script tag to a full-featured SPA.',
    longDescription: [
      'Vue.js is a progressive framework for building user interfaces. Unlike other monolithic frameworks, Vue is designed from the ground up to be incrementally adoptable. The core library focuses on the view layer only, making it easy to pick up and integrate with other libraries.',
      'Vue is also perfectly capable of powering sophisticated Single-Page Applications when used in combination with modern tooling and supporting libraries. Its gentle learning curve and excellent documentation make it a favorite among indie developers and enterprise teams alike.',
    ],
    whyRecommend: 'Vue offers the most balanced learning curve of any major framework. You can drop it into an existing page with a single script tag or build a complex SPA with Vue Router and Pinia. The documentation is legendary, and the community is incredibly welcoming to newcomers.',
    iconColor: '#4FC08D',
    domain: 'frontend',
    tags: ['Framework', 'Frontend', 'Progressive'],
    overallScore: 89,
    grade: 'A',
    securityEase: {
      score: 93,
      evidence: [
        'Excellent documentation lowers barrier to entry significantly',
        'Single-file components keep logic organized and testable',
        'Gentle learning curve reduces bug-prone copy-paste code',
      ],
    },
    innovation: {
      score: 80,
      evidence: [
        'Composition API inspired React Hooks with cleaner semantics',
        'Reactivity system is fine-grained and performant',
        'Vite was created by the Vue team and revolutionized tooling',
      ],
    },
    communityVitality: {
      score: 88,
      evidence: [
        '208K+ GitHub stars with passionate global community',
        'Evan You leads full-time with transparent roadmap',
        'Very active ecosystem with Nuxt, Vuetify, and Quasar',
      ],
    },
    blendability: {
      score: 85,
      evidence: [
        'Official routers, state management, and devtools maintained by core team',
        'Nuxt provides full-stack framework on par with Next.js',
        'Large collection of high-quality UI component libraries',
      ],
    },
    business: {
      score: 78,
      evidence: [
        'Strong adoption in Asia-Pacific enterprise market',
        'Laravel integration gives it a massive PHP audience',
        'Lower hiring costs compared to React specialists in some markets',
      ],
    },
    aiNative: {
      score: 72,
      evidence: [
        'Well-supported by AI coding assistants and Copilot',
        'Composition API patterns work well with AI-generated code',
        'Growing ecosystem of Vue-specific AI integration libraries',
      ],
    },
    githubStars: '208K',
    githubForks: '35K',
    latestRelease: 'v3.4.31',
    license: 'MIT',
    language: 'TypeScript',
    lastUpdated: '1 week ago',
    teamSize: '30+',
    funding: 'OpenCollective + Sponsors',
    installCommand: 'npm install vue',
    githubUrl: 'https://github.com/vuejs/core',
    showcase: [
      {
        title: 'Alibaba E-commerce',
        author: 'by Alibaba',
        description: 'Massive-scale marketplace frontend serving millions of buyers.',
        gradient: 'linear-gradient(135deg, #FF6A00 0%, #FF8E33 100%)',
      },
      {
        title: 'Xiaomi Store',
        author: 'by Xiaomi',
        description: 'Global product storefront with dynamic content and localization.',
        gradient: 'linear-gradient(135deg, #FF6900 0%, #FF8F33 100%)',
      },
      {
        title: 'GitLab Interface',
        author: 'by GitLab',
        description: 'Developer platform UI with real-time collaboration features.',
        gradient: 'linear-gradient(135deg, #FC6D26 0%, #E24329 100%)',
      },
      {
        title: 'Nuxt Documentation',
        author: 'by Nuxt Team',
        description: 'Beautiful docs site showcasing Vue 3 and Nuxt capabilities.',
        gradient: 'linear-gradient(135deg, #00DC82 0%, #00B368 100%)',
      },
    ],
    relatedIds: ['nuxt', 'vite', 'tailwindcss'],
  },
  tailwindcss: {
    id: 'tailwindcss',
    title: 'Tailwind CSS',
    tagline: 'Rapidly build modern websites without leaving your HTML',
    description: 'A utility-first CSS framework that lets you build custom designs directly in your markup. No more wrestling with CSS files — just compose styles with simple utility classes.',
    longDescription: [
      'Tailwind CSS is a utility-first CSS framework packed with classes like flex, pt-4, text-center and rotate-90 that can be composed to build any design, directly in your markup. It replaces the traditional approach of writing custom CSS with a system of pre-built utility classes.',
      'The framework includes responsive variants, dark mode support, and a powerful JIT (Just-In-Time) compiler that generates only the CSS you actually use. Combined with tools like Tailwind UI, it dramatically speeds up the development process while maintaining design consistency.',
    ],
    whyRecommend: 'Tailwind changed how we think about styling web apps. Instead of jumping between HTML and CSS files, you style elements right where they are. The result is faster development, more consistent designs, and smaller CSS bundles. It pairs perfectly with React, Vue, or any framework.',
    iconColor: '#38BDF8',
    domain: 'frontend',
    tags: ['CSS', 'Styling', 'Utility-First'],
    overallScore: 90,
    grade: 'A+',
    securityEase: {
      score: 95,
      evidence: [
        'Zero runtime — pure build-time CSS generation',
        'IntelliSense extension autocompletes every utility class',
        'No CSS-in-JS runtime overhead or hydration issues',
      ],
    },
    innovation: {
      score: 88,
      evidence: [
        'Utility-first approach challenged decades of CSS best practices',
        'JIT compiler generates styles on-demand in milliseconds',
        'Plugin API enables custom design systems at scale',
      ],
    },
    communityVitality: {
      score: 92,
      evidence: [
        '96K+ GitHub stars, most popular CSS framework by a wide margin',
        'Millions of weekly npm downloads and growing',
        'Active core team with frequent releases and blog posts',
      ],
    },
    blendability: {
      score: 94,
      evidence: [
        'Tailwind UI provides 500+ professionally designed components',
        'shadcn/ui, Headless UI, and DaisyUI extend the ecosystem',
        'Works with every major framework without configuration',
      ],
    },
    business: {
      score: 85,
      evidence: [
        'Tailwind UI and Catalyst are strong commercial products',
        'Used by Shopify, Stripe, GitHub, and major tech companies',
        'Dramatically reduces time-to-market for styled interfaces',
      ],
    },
    aiNative: {
      score: 75,
      evidence: [
        'AI coding assistants excel at generating Tailwind classes',
        'Utility classes are predictable and LLM-friendly',
        'No special AI integration but works seamlessly with AI tools',
      ],
    },
    githubStars: '96K',
    githubForks: '4.8K',
    latestRelease: 'v3.4.7',
    license: 'MIT',
    language: 'CSS',
    lastUpdated: '2 weeks ago',
    teamSize: '10+',
    funding: 'Tailwind Labs (self-funded)',
    installCommand: 'npm install -D tailwindcss',
    githubUrl: 'https://github.com/tailwindlabs/tailwindcss',
    showcase: [
      {
        title: 'Stripe Dashboard',
        author: 'by Stripe',
        description: 'Beautiful, responsive payment management interface.',
        gradient: 'linear-gradient(135deg, #635BFF 0%, #8B85FF 100%)',
      },
      {
        title: 'Shopify Admin',
        author: 'by Shopify',
        description: 'Merchant dashboard handling millions of daily transactions.',
        gradient: 'linear-gradient(135deg, #95BF47 0%, #5E8E3E 100%)',
      },
      {
        title: 'Tailwind UI Components',
        author: 'by Tailwind Labs',
        description: '500+ professionally designed, copy-paste ready components.',
        gradient: 'linear-gradient(135deg, #38BDF8 0%, #0EA5E9 100%)',
      },
      {
        title: 'Vercel Dashboard',
        author: 'by Vercel',
        description: 'Developer platform UI with real-time deployment previews.',
        gradient: 'linear-gradient(135deg, #2D2D2D 0%, #5A5A5A 100%)',
      },
    ],
    relatedIds: ['shadcn-ui', 'nextjs', 'vue'],
  },
  'shadcn-ui': {
    id: 'shadcn-ui',
    title: 'shadcn/ui',
    tagline: 'Beautifully designed components you can copy and paste',
    description: 'Not a component library — a collection of reusable components you can copy into your apps. Full control over styling, behavior, and accessibility.',
    longDescription: [
      'shadcn/ui is a revolutionary approach to UI components. Instead of installing a dependency, you copy individual components directly into your codebase using a CLI. This gives you full ownership — you can customize every aspect without fighting against a library\'s constraints.',
      'Built on top of Radix UI primitives and styled with Tailwind CSS, each component is accessible, composable, and beautiful out of the box. The theming system lets you switch between different visual styles instantly, making it the fastest way to build polished interfaces.',
    ],
    whyRecommend: 'shadcn/ui solves the biggest pain point of component libraries: the trade-off between speed and customization. Because components live in your codebase, you can tweak anything without waiting for upstream changes. It\'s become the default choice for modern React projects.',
    iconColor: '#F8FAFC',
    domain: 'frontend',
    tags: ['Components', 'UI Kit', 'Copy-Paste'],
    overallScore: 88,
    grade: 'A',
    securityEase: {
      score: 92,
      evidence: [
        'Components live in your code — no hidden dependency surprises',
        'Built on battle-tested Radix UI accessibility primitives',
        'TypeScript-first with full prop type inference',
      ],
    },
    innovation: {
      score: 90,
      evidence: [
        'Copy-paste component model is genuinely unique in the ecosystem',
        'CLI tool scaffolds components with dependencies automatically',
        'Theming system with CSS variables enables instant visual changes',
      ],
    },
    communityVitality: {
      score: 86,
      evidence: [
        '72K+ GitHub stars in just over a year — explosive growth',
        'Widely adopted by startups and open-source projects',
        'Active community creating blocks, charts, and registry add-ons',
      ],
    },
    blendability: {
      score: 82,
      evidence: [
        'Integrates with Next.js, Vite, Remix, and Astro',
        'Registry system allows community to publish custom blocks',
        'Aceternity UI and Magic UI extend with animation components',
      ],
    },
    business: {
      score: 76,
      evidence: [
        'Free and open-source with no paid tier restrictions',
        'Dramatically speeds up MVP development timelines',
        'Reduces need for dedicated UI designers on small teams',
      ],
    },
    aiNative: {
      score: 82,
      evidence: [
        'AI coding assistants generate shadcn/ui code exceptionally well',
        'Copy-paste model means AI can produce complete, customizable components',
        'CLI-based installation works perfectly with AI agent workflows',
      ],
    },
    githubStars: '72K',
    githubForks: '4.2K',
    latestRelease: 'v2.1.0',
    license: 'MIT',
    language: 'TypeScript',
    lastUpdated: '5 days ago',
    teamSize: '5+',
    funding: 'Sponsored by Vercel',
    installCommand: 'npx shadcn-ui@latest init',
    githubUrl: 'https://github.com/shadcn-ui/ui',
    showcase: [
      {
        title: 'SaaS Dashboard',
        author: 'by shadcn',
        description: 'Admin panel with tables, forms, charts, and navigation.',
        gradient: 'linear-gradient(135deg, #F8FAFC 0%, #CBD5E1 100%)',
      },
      {
        title: 'Authentication Pages',
        author: 'by shadcn',
        description: 'Login, signup, and password reset with validation.',
        gradient: 'linear-gradient(135deg, #E2E8F0 0%, #94A3B8 100%)',
      },
      {
        title: 'E-commerce Checkout',
        author: 'by Community',
        description: 'Shopping cart with payment forms and order summary.',
        gradient: 'linear-gradient(135deg, #1E293B 0%, #334155 100%)',
      },
      {
        title: 'Settings Panel',
        author: 'by shadcn',
        description: 'User preferences with tabs, switches, and forms.',
        gradient: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
      },
    ],
    relatedIds: ['tailwindcss', 'nextjs', 'zustand'],
  },
  express: {
    id: 'express',
    title: 'Express.js',
    tagline: 'Fast, unopinionated, minimalist web framework for Node.js',
    description: 'The de facto standard for building web servers in JavaScript. Simple, flexible, and backed by a decade of community knowledge.',
    longDescription: [
      'Express is a minimal and flexible Node.js web application framework that provides a robust set of features for web and mobile applications. It has been the backbone of Node.js web development since 2010, powering countless APIs and server-rendered applications.',
      'With a myriad of HTTP utility methods and middleware at your disposal, creating a robust API is quick and easy. Express provides a thin layer of fundamental web application features, without obscuring the familiar Node.js features you know and love.',
    ],
    whyRecommend: 'Express is the most proven backend framework in the JavaScript ecosystem. If you need to spin up a REST API quickly and want maximum flexibility with minimal constraints, Express is still the go-to choice. The learning curve is gentle, and you\'ll find answers to any question.',
    iconColor: '#404040',
    domain: 'backend',
    tags: ['Web Framework', 'API', 'Node.js'],
    overallScore: 82,
    grade: 'A',
    securityEase: {
      score: 88,
      evidence: [
        'Mature, stable API that hasn\'t changed significantly in years',
        'Massive documentation and Stack Overflow knowledge base',
        'Helmet middleware provides security headers out of the box',
      ],
    },
    innovation: {
      score: 55,
      evidence: [
        'Minimalist philosophy — not trying to be innovative',
        'Middleware pattern is well-established, not novel',
        'Recent v5 release adds async/await support (finally)',
      ],
    },
    communityVitality: {
      score: 85,
      evidence: [
        '66K+ GitHub stars with massive install base',
        'Millions of weekly downloads on npm',
        'Large but slowly declining as developers move to modern alternatives',
      ],
    },
    blendability: {
      score: 92,
      evidence: [
        'Largest middleware ecosystem of any Node.js framework',
        'Compatible with every Node.js hosting platform',
        'Works with Passport, Mongoose, Sequelize, and hundreds more',
      ],
    },
    business: {
      score: 80,
      evidence: [
        'Lowest barrier to entry for Node.js backend development',
        'Massive hiring pool of experienced Express developers',
        'Perfect for MVPs, prototypes, and microservices',
      ],
    },
    aiNative: {
      score: 55,
      evidence: [
        'No built-in AI features but works with OpenAI SDK',
        'Middleware can integrate AI-powered request processing',
        'AI coding assistants generate Express boilerplate reliably',
      ],
    },
    githubStars: '66K',
    githubForks: '17K',
    latestRelease: 'v5.0.0',
    license: 'MIT',
    language: 'JavaScript',
    lastUpdated: '3 weeks ago',
    teamSize: '20+',
    funding: 'OpenJS Foundation',
    installCommand: 'npm install express',
    githubUrl: 'https://github.com/expressjs/express',
    showcase: [
      {
        title: 'REST API Server',
        author: 'by Express Team',
        description: 'Standard API template with routing and middleware setup.',
        gradient: 'linear-gradient(135deg, #404040 0%, #666666 100%)',
      },
      {
        title: 'Authentication Service',
        author: 'by Community',
        description: 'JWT-based auth with login, register, and protected routes.',
        gradient: 'linear-gradient(135deg, #B8A9C9 0%, #D4C8E0 100%)',
      },
      {
        title: 'Real-time Chat Backend',
        author: 'by Socket.io',
        description: 'Express server with Socket.io for WebSocket communication.',
        gradient: 'linear-gradient(135deg, #81B29A 0%, #A8D5BA 100%)',
      },
      {
        title: 'File Upload Service',
        author: 'by Community',
        description: 'Multipart upload handling with Cloudinary integration.',
        gradient: 'linear-gradient(135deg, #E9C46A 0%, #F4E285 100%)',
      },
    ],
    relatedIds: ['nextjs', 'mongodb', 'trpc'],
  },
  fastapi: {
    id: 'fastapi',
    title: 'FastAPI',
    tagline: 'The modern, fast web framework for building APIs with Python',
    description: 'Build APIs at the speed of thought. Automatic docs, type validation, and async support — all built on Python type hints.',
    longDescription: [
      'FastAPI is a modern, high-performance web framework for building APIs with Python based on standard Python type hints. It\'s designed to be easy to use while delivering incredible performance — on par with Node.js and Go frameworks.',
      'The key innovation is automatic validation and documentation. When you define type hints for your route parameters, FastAPI automatically validates incoming requests and generates interactive OpenAPI documentation. The async/await support means you can handle thousands of concurrent connections.',
    ],
    whyRecommend: 'FastAPI is the best way to build Python APIs in 2024. If you\'re already using Python for data science or ML, FastAPI lets you expose your models as production-ready APIs with almost zero boilerplate. The automatic OpenAPI docs alone will save you hours of work.',
    iconColor: '#009688',
    domain: 'backend',
    tags: ['Python', 'API', 'Async'],
    overallScore: 87,
    grade: 'A',
    securityEase: {
      score: 90,
      evidence: [
        'Automatic request validation via Python type hints',
        'Built-in OAuth2 and JWT authentication utilities',
        'Interactive API docs generated automatically at /docs',
      ],
    },
    innovation: {
      score: 85,
      evidence: [
        'Python type hints for automatic API validation is brilliant',
        'Native async/await support at a time when Django lagged',
        'Dependency injection system is elegant and Pythonic',
      ],
    },
    communityVitality: {
      score: 88,
      evidence: [
        '82K+ GitHub stars, fastest-growing Python web framework',
        'Sebastian Ramirez is a responsive and visionary maintainer',
        'Huge community creating tutorials, courses, and extensions',
      ],
    },
    blendability: {
      score: 78,
      evidence: [
        'Works with SQLAlchemy, Tortoise ORM, and Beanie',
        'Deploys easily to Docker, AWS, GCP, and Vercel',
        'Growing but smaller than Django or Express ecosystems',
      ],
    },
    business: {
      score: 82,
      evidence: [
        'Perfect for AI/ML model serving and data pipelines',
        'Used by Microsoft, Netflix, and Uber in production',
        'Python talent pool is massive and affordable',
      ],
    },
    aiNative: {
      score: 88,
      evidence: [
        'Native Python makes it ideal for ML model deployment',
        'Seamless integration with LangChain, OpenAI, and PyTorch',
        'Most AI startups use FastAPI for their backend services',
      ],
    },
    githubStars: '82K',
    githubForks: '7.1K',
    latestRelease: 'v0.112.0',
    license: 'MIT',
    language: 'Python',
    lastUpdated: '1 week ago',
    teamSize: '20+',
    funding: 'Open-source + Sponsors',
    installCommand: 'pip install fastapi uvicorn',
    githubUrl: 'https://github.com/tiangolo/fastapi',
    showcase: [
      {
        title: 'ML Model API',
        author: 'by Data Science Team',
        description: 'Serve PyTorch/TensorFlow models with automatic batching.',
        gradient: 'linear-gradient(135deg, #009688 0%, #26A69A 100%)',
      },
      {
        title: 'CRUD API Generator',
        author: 'by Full Stack Dev',
        description: 'Auto-generated REST endpoints from SQLAlchemy models.',
        gradient: 'linear-gradient(135deg, #E07A5F 0%, #F4A261 100%)',
      },
      {
        title: 'Authentication Service',
        author: 'by Security Team',
        description: 'OAuth2 flows with JWT tokens and role-based access.',
        gradient: 'linear-gradient(135deg, #5E81AC 0%, #88A4C8 100%)',
      },
      {
        title: 'Webhook Receiver',
        author: 'by DevOps',
        description: 'Async webhook handler with queue-based processing.',
        gradient: 'linear-gradient(135deg, #81B29A 0%, #A8D5BA 100%)',
      },
    ],
    relatedIds: ['django', 'langchain', 'openai-sdk'],
  },
  django: {
    id: 'django',
    title: 'Django',
    tagline: 'The web framework for perfectionists with deadlines',
    description: 'Batteries-included Python framework that handles auth, admin, ORM, and more out of the box. Ship faster by focusing on what makes your app unique.',
    longDescription: [
      'Django is a high-level Python web framework that encourages rapid development and clean, pragmatic design. Built by experienced developers, it handles much of the hassle of web development, so you can focus on writing your app without needing to reinvent the wheel.',
      'It includes built-in support for authentication, an admin interface, an ORM, form handling, and security protections against common attacks. Django\'s \'batteries-included\' philosophy means you can build a complete web application without reaching for dozens of third-party packages.',
    ],
    whyRecommend: 'Django is the original full-stack Python framework, and it\'s still the best choice when you want everything included from day one. The built-in admin interface alone saves days of development time. If you\'re building a content-heavy app or need user management, Django has you covered.',
    iconColor: '#092E20',
    domain: 'backend',
    tags: ['Python', 'Full-Stack', 'Batteries-Included'],
    overallScore: 86,
    grade: 'A',
    securityEase: {
      score: 92,
      evidence: [
        'Built-in protection against SQL injection, XSS, CSRF, and clickjacking',
        'Auto-generated admin panel with role-based access',
        'Mature ORM with migrations and query optimization',
      ],
    },
    innovation: {
      score: 65,
      evidence: [
        'Batteries-included approach was innovative in 2005, now standard',
        'Recent async improvements bring it closer to FastAPI',
        'Stable rather than cutting-edge — that\'s the point',
      ],
    },
    communityVitality: {
      score: 86,
      evidence: [
        '83K+ GitHub stars with a large, stable community',
        'Django Software Foundation ensures long-term sustainability',
        'Thousands of third-party packages and extensive documentation',
      ],
    },
    blendability: {
      score: 90,
      evidence: [
        'Django REST Framework is the gold standard for Python APIs',
        'Celery integration for background task processing',
        'Huge ecosystem of packages for payments, search, and caching',
      ],
    },
    business: {
      score: 80,
      evidence: [
        'Django Software Foundation provides governance and stability',
        'Used by Instagram, Pinterest, and Mozilla at massive scale',
        'Large pool of Python/Django developers available worldwide',
      ],
    },
    aiNative: {
      score: 65,
      evidence: [
        'Can serve ML models but not as seamlessly as FastAPI',
        'Django REST Framework works with AI-generated serializers',
        'Integrates with OpenAI SDK via standard HTTP calls',
      ],
    },
    githubStars: '83K',
    githubForks: '31K',
    latestRelease: 'v5.0.7',
    license: 'BSD-3-Clause',
    language: 'Python',
    lastUpdated: '2 weeks ago',
    teamSize: '50+',
    funding: 'Django Software Foundation',
    installCommand: 'pip install django',
    githubUrl: 'https://github.com/django/django',
    showcase: [
      {
        title: 'Instagram Backend',
        author: 'by Meta',
        description: 'Scaled Django to handle billions of photos and users.',
        gradient: 'linear-gradient(135deg, #E1306C 0%, #C13584 100%)',
      },
      {
        title: 'Content Management System',
        author: 'by Django Team',
        description: 'Built-in admin with rich text, media, and user management.',
        gradient: 'linear-gradient(135deg, #092E20 0%, #1A5C3F 100%)',
      },
      {
        title: 'E-commerce Platform',
        author: 'by Saleor',
        description: 'GraphQL-first commerce with Django and React storefront.',
        gradient: 'linear-gradient(135deg, #E07A5F 0%, #F4A261 100%)',
      },
      {
        title: 'Learning Management System',
        author: 'by EdTech',
        description: 'Course creation, student enrollment, and progress tracking.',
        gradient: 'linear-gradient(135deg, #B8A9C9 0%, #D4C8E0 100%)',
      },
    ],
    relatedIds: ['fastapi', 'postgresql', 'redis'],
  },
  postgresql: {
    id: 'postgresql',
    title: 'PostgreSQL',
    tagline: 'The world\'s most advanced open-source relational database',
    description: 'Rock-solid, feature-rich, and battle-tested at every scale. From startups to Fortune 500, PostgreSQL is the default choice for serious data storage.',
    longDescription: [
      'PostgreSQL is a powerful, open-source object-relational database system with over 35 years of active development. It has earned a strong reputation for reliability, feature robustness, and performance, making it the go-to database for applications that need to scale.',
      'With support for advanced data types, full ACID compliance, complex queries, and extensions like PostGIS (geospatial) and pgvector (AI embeddings), PostgreSQL handles everything from simple web apps to mission-critical enterprise systems.',
    ],
    whyRecommend: 'If your app needs to store data reliably, PostgreSQL is the safest choice on the planet. It\'s been around forever, handles every workload you can imagine, and with extensions like pgvector, it\'s even ready for AI applications. Every major cloud provider offers managed PostgreSQL.',
    iconColor: '#336791',
    domain: 'data',
    tags: ['Database', 'SQL', 'Relational'],
    overallScore: 93,
    grade: 'A+',
    securityEase: {
      score: 94,
      evidence: [
        'ACID compliance ensures data integrity under all conditions',
        'Row-level security and granular permission system',
        '35+ years of production use with proven reliability',
      ],
    },
    innovation: {
      score: 75,
      evidence: [
        'JSONB support bridges SQL and NoSQL worlds',
        'Logical replication enables flexible scaling strategies',
        'Extensions like pgvector keep it relevant for AI workloads',
      ],
    },
    communityVitality: {
      score: 92,
      evidence: [
        'PostgreSQL Global Development Group is highly active',
        'Major releases annually with clear roadmap',
        'Vibrant ecosystem of tools, hosted services, and extensions',
      ],
    },
    blendability: {
      score: 95,
      evidence: [
        'Works with every ORM and query builder in existence',
        'AWS RDS, Google Cloud SQL, and Azure all offer managed Postgres',
        'pgvector, PostGIS, TimescaleDB extend capabilities dramatically',
      ],
    },
    business: {
      score: 85,
      evidence: [
        'No licensing costs for commercial use',
        'Massive hiring pool of experienced DBAs and developers',
        'Powers major applications from Instagram to Spotify',
      ],
    },
    aiNative: {
      score: 85,
      evidence: [
        'pgvector extension enables efficient vector search for AI',
        'Can store and query embeddings alongside relational data',
        'Supabase and others make AI-ready Postgres trivial to set up',
      ],
    },
    githubStars: '15.5K',
    githubForks: '4.5K',
    latestRelease: 'v16.3',
    license: 'PostgreSQL License',
    language: 'C',
    lastUpdated: '2 months ago',
    teamSize: '600+ (global contributors)',
    funding: 'PostgreSQL Global Development Group',
    installCommand: 'brew install postgresql@16',
    githubUrl: 'https://github.com/postgres/postgres',
    showcase: [
      {
        title: 'Instagram Data Store',
        author: 'by Meta',
        description: 'Handles billions of photos, comments, and relationships.',
        gradient: 'linear-gradient(135deg, #336791 0%, #4A82B5 100%)',
      },
      {
        title: 'AI Vector Database',
        author: 'by pgvector',
        description: 'Store and search millions of embeddings for RAG applications.',
        gradient: 'linear-gradient(135deg, #5E81AC 0%, #88A4C8 100%)',
      },
      {
        title: 'Geospatial Platform',
        author: 'by PostGIS',
        description: 'Location-based services with spatial queries and mapping.',
        gradient: 'linear-gradient(135deg, #81B29A 0%, #A8D5BA 100%)',
      },
      {
        title: 'Financial Ledger System',
        author: 'by Fintech',
        description: 'ACID-compliant transaction processing at enterprise scale.',
        gradient: 'linear-gradient(135deg, #E9C46A 0%, #F4E285 100%)',
      },
    ],
    relatedIds: ['supabase', 'prisma', 'redis'],
  },
  mongodb: {
    id: 'mongodb',
    title: 'MongoDB',
    tagline: 'The developer data platform for modern applications',
    description: 'Document-oriented database that maps naturally to objects in your code. Flexible schemas, horizontal scaling, and a query language that feels like JavaScript.',
    longDescription: [
      'MongoDB is a source-available, document-oriented database designed for ease of application development and scaling. Its flexible document model means you can store data however your application needs it — without wrestling with rigid table schemas.',
      'The MongoDB Query Language (MQL) is rich and expressive, supporting everything from simple CRUD to complex aggregations. With Atlas, MongoDB\'s managed cloud service, you get global clusters, automated backups, and built-in search and analytics.',
    ],
    whyRecommend: 'MongoDB shines when your data model is fluid or deeply nested. If you\'re building with JavaScript/TypeScript, working with JSON-like documents feels natural. Atlas makes getting started effortless, and the free tier is generous enough for most MVPs.',
    iconColor: '#47A248',
    domain: 'data',
    tags: ['Database', 'NoSQL', 'Document'],
    overallScore: 83,
    grade: 'A',
    securityEase: {
      score: 82,
      evidence: [
        'Document model eliminates ORM complexity for JS developers',
        'Atlas managed service handles security patching automatically',
        'Schema validation available when you need structure',
      ],
    },
    innovation: {
      score: 75,
      evidence: [
        'Document database model was pioneering in 2009',
        'Atlas Search and Vector Search add modern capabilities',
        'Time-series collections compete with specialized databases',
      ],
    },
    communityVitality: {
      score: 80,
      evidence: [
        '27K+ GitHub stars with strong enterprise backing',
        'MongoDB University offers free, high-quality courses',
        'Active community forums and local user groups worldwide',
      ],
    },
    blendability: {
      score: 85,
      evidence: [
        'Native drivers for every major language',
        'Mongoose ORM is beloved by Node.js developers',
        'Atlas integrates with AWS, GCP, and Azure marketplaces',
      ],
    },
    business: {
      score: 82,
      evidence: [
        'MongoDB Inc. (MDB) is a publicly traded company',
        'Atlas revenue growing rapidly with strong enterprise adoption',
        'Freemium model converts developers to paid customers',
      ],
    },
    aiNative: {
      score: 78,
      evidence: [
        'Atlas Vector Search enables RAG applications',
        'Native integration with LangChain and OpenAI',
        'Document model is ideal for storing unstructured AI outputs',
      ],
    },
    githubStars: '27K',
    githubForks: '2.5K',
    latestRelease: 'v7.0.12',
    license: 'SSPL',
    language: 'C++',
    lastUpdated: '3 weeks ago',
    teamSize: '3,000+',
    funding: 'Public (NASDAQ: MDB)',
    installCommand: 'npm install mongodb',
    githubUrl: 'https://github.com/mongodb/mongo',
    showcase: [
      {
        title: 'E-commerce Catalog',
        author: 'by Retail Giant',
        description: 'Product catalog with flexible schema for variants and categories.',
        gradient: 'linear-gradient(135deg, #47A248 0%, #6BBF6B 100%)',
      },
      {
        title: 'Content Management',
        author: 'by CMS Platform',
        description: 'Document-based CMS with rich media and versioning.',
        gradient: 'linear-gradient(135deg, #E07A5F 0%, #F4A261 100%)',
      },
      {
        title: 'IoT Data Pipeline',
        author: 'by IoT Startup',
        description: 'Time-series storage for millions of sensor data points.',
        gradient: 'linear-gradient(135deg, #81B29A 0%, #A8D5BA 100%)',
      },
      {
        title: 'Real-time Analytics',
        author: 'by Data Team',
        description: 'Aggregation pipeline for live dashboards and reporting.',
        gradient: 'linear-gradient(135deg, #5E81AC 0%, #88A4C8 100%)',
      },
    ],
    relatedIds: ['express', 'mongoose', 'redis'],
  },
  docker: {
    id: 'docker',
    title: 'Docker',
    tagline: 'Build, ship, and run applications anywhere',
    description: 'The containerization platform that changed how software is deployed. Package your app with its dependencies and run it consistently across environments.',
    longDescription: [
      'Docker is an open platform for developing, shipping, and running applications in containers. Containers are lightweight, standalone, executable packages that include everything needed to run an application — code, runtime, system tools, libraries, and settings.',
      'By containerizing your application, you eliminate the \'it works on my machine\' problem. Docker ensures your app runs the same way in development, staging, and production, making deployments predictable and reliable.',
    ],
    whyRecommend: 'Docker is the foundation of modern deployment. If you\'re building anything that needs to run on a server, learning Docker pays dividends immediately. It pairs beautifully with Kubernetes for orchestration, and every cloud provider supports it natively.',
    iconColor: '#2496ED',
    domain: 'devops',
    tags: ['Containers', 'DevOps', 'Deployment'],
    overallScore: 92,
    grade: 'A+',
    securityEase: {
      score: 88,
      evidence: [
        'Consistent environments eliminate deployment surprises',
        'Docker Hub provides verified, scanned base images',
        'Docker Compose simplifies multi-service local development',
      ],
    },
    innovation: {
      score: 80,
      evidence: [
        'Popularized containerization for mainstream development',
        'Docker Desktop revolutionized local development workflows',
        'BuildKit dramatically speeds up image builds',
      ],
    },
    communityVitality: {
      score: 94,
      evidence: [
        '189K+ GitHub stars, most popular DevOps tool',
        'Docker Hub hosts millions of public images',
        'Massive ecosystem of tools built around containers',
      ],
    },
    blendability: {
      score: 96,
      evidence: [
        'Every cloud provider offers native container hosting',
        'Kubernetes, Docker Swarm, and Nomad all support Docker',
        'Integrates with CI/CD pipelines (GitHub Actions, GitLab CI)',
      ],
    },
    business: {
      score: 85,
      evidence: [
        'Docker Inc. offers paid tiers for teams and enterprises',
        'Universal adoption means no vendor lock-in concerns',
        'Reduces infrastructure costs through efficient resource usage',
      ],
    },
    aiNative: {
      score: 60,
      evidence: [
        'Standard way to deploy AI models and inference servers',
        'Docker containers for Jupyter, PyTorch, and TensorFlow',
        'No built-in AI features but essential AI infrastructure',
      ],
    },
    githubStars: '189K',
    githubForks: '34K',
    latestRelease: 'v27.1.1',
    license: 'Apache-2.0',
    language: 'Go',
    lastUpdated: '1 week ago',
    teamSize: '500+',
    funding: 'Docker Inc.',
    installCommand: 'docker pull ubuntu',
    githubUrl: 'https://github.com/moby/moby',
    showcase: [
      {
        title: 'Microservices Platform',
        author: 'by Cloud Native Co',
        description: 'Container orchestration with service discovery and load balancing.',
        gradient: 'linear-gradient(135deg, #2496ED 0%, #4DAFF0 100%)',
      },
      {
        title: 'Local Dev Environment',
        author: 'by DevOps Team',
        description: 'One-command setup for databases, caches, and services.',
        gradient: 'linear-gradient(135deg, #81B29A 0%, #A8D5BA 100%)',
      },
      {
        title: 'CI/CD Pipeline',
        author: 'by GitHub Actions',
        description: 'Build, test, and deploy containers on every commit.',
        gradient: 'linear-gradient(135deg, #E07A5F 0%, #F4A261 100%)',
      },
      {
        title: 'AI Model Serving',
        author: 'by ML Engineer',
        description: 'Containerized inference API with GPU support.',
        gradient: 'linear-gradient(135deg, #B8A9C9 0%, #D4C8E0 100%)',
      },
    ],
    relatedIds: ['kubernetes', 'vite', 'bun'],
  },
  kubernetes: {
    id: 'kubernetes',
    title: 'Kubernetes',
    tagline: 'Production-grade container orchestration',
    description: 'Automate the deployment, scaling, and management of containerized applications. The industry standard for running apps at scale.',
    longDescription: [
      'Kubernetes is an open-source system for automating deployment, scaling, and management of containerized applications. Originally designed by Google and now maintained by the Cloud Native Computing Foundation, it has become the de facto standard for container orchestration.',
      'Kubernetes groups containers into logical units called pods, manages their lifecycle, handles service discovery, and automatically scales them based on demand. It abstracts away the underlying infrastructure, letting you focus on your applications rather than servers.',
    ],
    whyRecommend: 'If you\'re running containers in production at any meaningful scale, Kubernetes is the gold standard. The learning curve is steep, but managed services like EKS, GKE, and AKS handle much of the complexity. The ecosystem of tools around K8s is unmatched.',
    iconColor: '#326CE5',
    domain: 'devops',
    tags: ['Orchestration', 'Containers', 'Cloud Native'],
    overallScore: 88,
    grade: 'A',
    securityEase: {
      score: 75,
      evidence: [
        'Steep learning curve — not for beginners',
        'RBAC, network policies, and pod security standards available',
        'Managed services (EKS, GKE) reduce operational burden',
      ],
    },
    innovation: {
      score: 80,
      evidence: [
        'Popularized declarative infrastructure management',
        'Custom Resource Definitions (CRDs) enable infinite extensibility',
        'Service mesh integration pushes distributed systems forward',
      ],
    },
    communityVitality: {
      score: 90,
      evidence: [
        '114K+ GitHub stars, largest cloud-native project',
        'Cloud Native Computing Foundation ensures governance',
        'KubeCon is one of the largest developer conferences globally',
      ],
    },
    blendability: {
      score: 96,
      evidence: [
        'Helm, ArgoCD, Istio, Prometheus — the CNCF ecosystem is vast',
        'Works on every cloud provider and on-premise',
        'Thousands of operators for databases, messaging, and more',
      ],
    },
    business: {
      score: 82,
      evidence: [
        'CNCF governance ensures vendor-neutral development',
        'Reduces vendor lock-in by running on any infrastructure',
        'Enterprise support available from major cloud providers',
      ],
    },
    aiNative: {
      score: 65,
      evidence: [
        'Standard orchestrator for ML training and inference workloads',
        'Kubeflow brings ML pipelines to Kubernetes',
        'GPU scheduling enables AI model training at scale',
      ],
    },
    githubStars: '114K',
    githubForks: '39K',
    latestRelease: 'v1.30.2',
    license: 'Apache-2.0',
    language: 'Go',
    lastUpdated: '2 weeks ago',
    teamSize: '3,000+ (global contributors)',
    funding: 'CNCF (Linux Foundation)',
    installCommand: 'kubectl apply -f deployment.yaml',
    githubUrl: 'https://github.com/kubernetes/kubernetes',
    showcase: [
      {
        title: 'Microservices Mesh',
        author: 'by Platform Team',
        description: 'Service discovery, load balancing, and auto-scaling at scale.',
        gradient: 'linear-gradient(135deg, #326CE5 0%, #5B8DEF 100%)',
      },
      {
        title: 'CI/CD GitOps Pipeline',
        author: 'by ArgoCD',
        description: 'Declarative continuous deployment synced from Git.',
        gradient: 'linear-gradient(135deg, #E07A5F 0%, #F4A261 100%)',
      },
      {
        title: 'GPU ML Training Cluster',
        author: 'by AI Platform',
        description: 'Distributed model training with automatic resource scheduling.',
        gradient: 'linear-gradient(135deg, #81B29A 0%, #A8D5BA 100%)',
      },
      {
        title: 'Multi-cloud Platform',
        author: 'by Enterprise',
        description: 'Run workloads across AWS, GCP, and on-premise seamlessly.',
        gradient: 'linear-gradient(135deg, #B8A9C9 0%, #D4C8E0 100%)',
      },
    ],
    relatedIds: ['docker', 'vite', 'express'],
  },
  tensorflow: {
    id: 'tensorflow',
    title: 'TensorFlow',
    tagline: 'An end-to-end platform for machine learning',
    description: 'The most comprehensive ML platform in the world. From research to production, TensorFlow handles training, deployment, and everything in between.',
    longDescription: [
      'TensorFlow is an end-to-end open-source platform for machine learning. It has a comprehensive, flexible ecosystem of tools, libraries, and community resources that lets researchers push the state-of-the-art in ML and developers easily build and deploy ML-powered applications.',
      'From training deep neural networks on GPUs to deploying lightweight models on mobile and edge devices with TensorFlow Lite, the platform covers the entire ML lifecycle. TensorFlow Extended (TFX) provides production-ready components for data validation, transformation, and monitoring.',
    ],
    whyRecommend: 'If you\'re serious about machine learning at scale, TensorFlow is the most complete platform available. The ecosystem is enormous — from pre-trained models to production deployment tools. Google\'s backing means it\'s not going anywhere, and the community has shared millions of models.',
    iconColor: '#FF6F00',
    domain: 'aiml',
    tags: ['ML Platform', 'Deep Learning', 'AI'],
    overallScore: 88,
    grade: 'A',
    securityEase: {
      score: 78,
      evidence: [
        'Comprehensive docs but steep learning curve for beginners',
        'Keras API provides a more approachable entry point',
        'TensorBoard visualization helps debug and understand models',
      ],
    },
    innovation: {
      score: 82,
      evidence: [
        'Pioneered the modern deep learning framework paradigm',
        'TensorFlow Lite enables on-device ML at the edge',
        'XLA compiler optimizes models for specialized hardware',
      ],
    },
    communityVitality: {
      score: 90,
      evidence: [
        '185K+ GitHub stars, largest ML project on GitHub',
        'TensorFlow Hub hosts thousands of pre-trained models',
        'Active Google team with quarterly releases',
      ],
    },
    blendability: {
      score: 94,
      evidence: [
        'TensorFlow Lite for mobile, TensorFlow.js for browsers',
        'Keras, JAX, and TFX form a complete ML pipeline',
        'Google Cloud Vertex AI provides managed TensorFlow',
      ],
    },
    business: {
      score: 85,
      evidence: [
        'Google\'s long-term commitment provides stability',
        'Enterprise TFX pipelines power major tech companies',
        'Massive talent pool and training resources',
      ],
    },
    aiNative: {
      score: 95,
      evidence: [
        'Purpose-built for AI/ML from the ground up',
        'Native support for GPUs, TPUs, and specialized AI chips',
        'Model Garden provides production-ready model implementations',
      ],
    },
    githubStars: '185K',
    githubForks: '74K',
    latestRelease: 'v2.17.0',
    license: 'Apache-2.0',
    language: 'Python',
    lastUpdated: '2 weeks ago',
    teamSize: '500+ (Google)',
    funding: 'Google-backed',
    installCommand: 'pip install tensorflow',
    githubUrl: 'https://github.com/tensorflow/tensorflow',
    showcase: [
      {
        title: 'Image Recognition API',
        author: 'by Vision Team',
        description: 'Classify objects in images using pre-trained CNN models.',
        gradient: 'linear-gradient(135deg, #FF6F00 0%, #FF8F33 100%)',
      },
      {
        title: 'Recommendation Engine',
        author: 'by ML Platform',
        description: 'Collaborative filtering for personalized content suggestions.',
        gradient: 'linear-gradient(135deg, #E07A5F 0%, #F4A261 100%)',
      },
      {
        title: 'Mobile Object Detection',
        author: 'by TensorFlow Lite',
        description: 'Real-time object detection running on smartphones.',
        gradient: 'linear-gradient(135deg, #81B29A 0%, #A8D5BA 100%)',
      },
      {
        title: 'NLP Text Classification',
        author: 'by AI Research',
        description: 'Sentiment analysis and entity extraction with BERT.',
        gradient: 'linear-gradient(135deg, #5E81AC 0%, #88A4C8 100%)',
      },
    ],
    relatedIds: ['pytorch', 'langchain', 'openai-sdk'],
  },
  pytorch: {
    id: 'pytorch',
    title: 'PyTorch',
    tagline: 'Machine learning framework for research and production',
    description: 'The researcher\'s favorite deep learning framework. Dynamic computation, intuitive APIs, and the default choice for cutting-edge AI research.',
    longDescription: [
      'PyTorch is an open-source machine learning framework that accelerates the path from research prototyping to production deployment. Developed by Meta AI, it has become the go-to framework for researchers and is increasingly adopted in production environments.',
      'PyTorch\'s defining feature is its dynamic computation graph (define-by-run), which makes debugging intuitive and enables complex model architectures that would be difficult in static graph frameworks. The eager execution model feels like writing regular Python code.',
    ],
    whyRecommend: 'PyTorch is what most AI researchers use, and for good reason — it feels like writing Python, not like configuring a framework. If you\'re building or fine-tuning AI models, PyTorch gives you the most flexibility with the least friction. It\'s become production-ready too.',
    iconColor: '#EE4C2C',
    domain: 'aiml',
    tags: ['Deep Learning', 'Research', 'AI'],
    overallScore: 90,
    grade: 'A+',
    securityEase: {
      score: 82,
      evidence: [
        'Pythonic API feels natural to Python developers',
        'Excellent debugging with standard Python tools',
        'TorchScript enables production deployment without Python',
      ],
    },
    innovation: {
      score: 88,
      evidence: [
        'Dynamic computation graphs enable flexible model design',
        'torch.compile adds cutting-edge performance optimization',
        'Hugging Face integration democratizes model sharing',
      ],
    },
    communityVitality: {
      score: 92,
      evidence: [
        '92K+ GitHub stars, dominant in AI research',
        'PyTorch Conference is a major annual ML event',
        'Meta continues heavy investment in development',
      ],
    },
    blendability: {
      score: 90,
      evidence: [
        'Hugging Face Transformers is built on PyTorch',
        'Lightning, FastAI, and Catalyst simplify common patterns',
        'TorchServe and ONNX export for production deployment',
      ],
    },
    business: {
      score: 80,
      evidence: [
        'Meta\'s backing provides stability and resources',
        'Growing enterprise adoption for production ML',
        'Large talent pool of PyTorch-skilled ML engineers',
      ],
    },
    aiNative: {
      score: 96,
      evidence: [
        'The framework behind most modern AI breakthroughs',
        'Native support for transformers, diffusion models, and LLMs',
        'TorchTune enables efficient LLM fine-tuning workflows',
      ],
    },
    githubStars: '92K',
    githubForks: '25K',
    latestRelease: 'v2.4.0',
    license: 'BSD-3-Clause',
    language: 'Python',
    lastUpdated: '1 week ago',
    teamSize: '200+ (Meta AI)',
    funding: 'Meta-backed',
    installCommand: 'pip install torch torchvision',
    githubUrl: 'https://github.com/pytorch/pytorch',
    showcase: [
      {
        title: 'LLM Fine-tuning Pipeline',
        author: 'by Hugging Face',
        description: 'Fine-tune large language models on custom datasets with LoRA.',
        gradient: 'linear-gradient(135deg, #EE4C2C 0%, #F07050 100%)',
      },
      {
        title: 'Computer Vision Model',
        author: 'by Research Lab',
        description: 'Train ResNet and Vision Transformer for image classification.',
        gradient: 'linear-gradient(135deg, #E9C46A 0%, #F4E285 100%)',
      },
      {
        title: 'Generative AI Art',
        author: 'by Stability AI',
        description: 'Stable Diffusion image generation with custom fine-tuning.',
        gradient: 'linear-gradient(135deg, #B8A9C9 0%, #D4C8E0 100%)',
      },
      {
        title: 'Reinforcement Learning',
        author: 'by OpenAI',
        description: 'Train agents with PPO and DQN for game-playing and robotics.',
        gradient: 'linear-gradient(135deg, #81B29A 0%, #A8D5BA 100%)',
      },
    ],
    relatedIds: ['tensorflow', 'langchain', 'fastapi'],
  },
  langchain: {
    id: 'langchain',
    title: 'LangChain',
    tagline: 'Build context-aware reasoning applications with LLMs',
    description: 'The most popular framework for building applications with large language models. Chains, agents, and retrieval — everything you need for AI apps.',
    longDescription: [
      'LangChain is a framework for developing applications powered by language models. It provides a modular architecture for connecting LLMs to external data sources, tools, and APIs, enabling you to build sophisticated AI applications like chatbots, agents, and retrieval-augmented generation (RAG) systems.',
      'The framework is organized into components like chains (sequences of calls), agents (LLMs that decide which actions to take), and retrievers (systems that fetch relevant context). LangChain supports all major LLM providers including OpenAI, Anthropic, and open-source models.',
    ],
    whyRecommend: 'LangChain is the fastest way to go from a simple LLM API call to a full-featured AI application. If you want to build a chatbot that can search your documents, call APIs, or make decisions, LangChain gives you the building blocks. The community and ecosystem are incredibly active.',
    iconColor: '#1C3C3C',
    domain: 'aiml',
    tags: ['LLM', 'AI Framework', 'RAG'],
    overallScore: 85,
    grade: 'A',
    securityEase: {
      score: 80,
      evidence: [
        'High-level abstractions hide complex orchestration logic',
        'LCEL (LangChain Expression Language) enables flexible pipelines',
        'Steep learning curve due to rapidly evolving API surface',
      ],
    },
    innovation: {
      score: 88,
      evidence: [
        'Pioneered the LLM application framework category',
        'Agent frameworks enable autonomous AI decision-making',
        'LangGraph adds stateful multi-actor workflows',
      ],
    },
    communityVitality: {
      score: 90,
      evidence: [
        '96K+ GitHub stars, fastest-growing AI framework',
        'LangChain Academy provides free structured courses',
        'Hundreds of community integrations added monthly',
      ],
    },
    blendability: {
      score: 92,
      evidence: [
        'LangServe deploys chains as REST APIs',
        'Integrations with 100+ LLM providers and vector stores',
        'LangSmith provides observability and debugging for LLM apps',
      ],
    },
    business: {
      score: 80,
      evidence: [
        'LangChain Inc. raised significant VC funding',
        'LangSmith cloud service provides recurring revenue',
        'Used by enterprises building production AI applications',
      ],
    },
    aiNative: {
      score: 98,
      evidence: [
        'Built specifically for LLM-powered applications',
        'Native support for RAG, agents, and tool calling',
        'Every major LLM provider has a LangChain integration',
      ],
    },
    githubStars: '96K',
    githubForks: '15K',
    latestRelease: 'v0.2.12',
    license: 'MIT',
    language: 'Python',
    lastUpdated: '3 days ago',
    teamSize: '100+',
    funding: '$35M (Benchmark)',
    installCommand: 'pip install langchain',
    githubUrl: 'https://github.com/langchain-ai/langchain',
    showcase: [
      {
        title: 'Document Q&A Chatbot',
        author: 'by RAG Developer',
        description: 'Upload documents and ask questions with source citations.',
        gradient: 'linear-gradient(135deg, #1C3C3C 0%, #3A6B6B 100%)',
      },
      {
        title: 'AI Agent with Tools',
        author: 'by AI Engineer',
        description: 'Agent that searches the web, runs code, and answers questions.',
        gradient: 'linear-gradient(135deg, #E07A5F 0%, #F4A261 100%)',
      },
      {
        title: 'SQL Query Generator',
        author: 'by Data Team',
        description: 'Natural language to SQL with validation and execution.',
        gradient: 'linear-gradient(135deg, #5E81AC 0%, #88A4C8 100%)',
      },
      {
        title: 'Multi-modal Pipeline',
        author: 'by Vision AI',
        description: 'Process images, text, and audio in a single LLM workflow.',
        gradient: 'linear-gradient(135deg, #B8A9C9 0%, #D4C8E0 100%)',
      },
    ],
    relatedIds: ['openai-sdk', 'pytorch', 'fastapi'],
  },
  flutter: {
    id: 'flutter',
    title: 'Flutter',
    tagline: 'Build apps for any screen from a single codebase',
    description: 'Google\'s UI toolkit for building beautiful, natively compiled applications for mobile, web, and desktop from a single Dart codebase.',
    longDescription: [
      'Flutter is Google\'s open-source UI software development kit used to develop cross-platform applications for Android, iOS, Linux, macOS, Windows, and the web from a single codebase. Instead of using web views or native components, Flutter draws every pixel with its high-performance rendering engine.',
      'The widget-based architecture makes it easy to build beautiful, responsive interfaces. With hot reload, you can see changes instantly as you code. Flutter\'s layered architecture gives you full control over every pixel while providing high-level, customizable widgets for rapid development.',
    ],
    whyRecommend: 'Flutter is the best choice if you want one codebase for mobile, web, and desktop. The performance is near-native because it renders its own pixels, and the widget system makes building beautiful UIs a joy. Google\'s backing and the growing package ecosystem make it a safe long-term bet.',
    iconColor: '#02569B',
    domain: 'mobile',
    tags: ['Cross-Platform', 'Mobile', 'UI Toolkit'],
    overallScore: 88,
    grade: 'A',
    securityEase: {
      score: 85,
      evidence: [
        'Hot reload provides instant feedback during development',
        'Comprehensive widget catalog with consistent behavior',
        'Dart is easy to learn for JavaScript/TypeScript developers',
      ],
    },
    innovation: {
      score: 85,
      evidence: [
        'Own rendering engine enables pixel-perfect cross-platform UI',
        'Impeller rendering engine replaces Skia for better performance',
        'Single codebase for 6 platforms is genuinely transformative',
      ],
    },
    communityVitality: {
      score: 88,
      evidence: [
        '166K+ GitHub stars, largest cross-platform mobile framework',
        'Google I/O features Flutter prominently every year',
        'Pub.dev has 30K+ packages and growing rapidly',
      ],
    },
    blendability: {
      score: 82,
      evidence: [
        'Firebase integration provides backend services out of the box',
        'FlutterFlow enables no-code Flutter app development',
        'Good but smaller than native iOS/Android ecosystems',
      ],
    },
    business: {
      score: 82,
      evidence: [
        'Google\'s backing ensures long-term investment',
        'Reduces mobile development costs by 40-60% vs native',
        'Used by Alibaba, BMW, Google Pay, and many major brands',
      ],
    },
    aiNative: {
      score: 72,
      evidence: [
        'Firebase ML and Google ML Kit integrations available',
        'Can embed TFLite models for on-device inference',
        'Growing ecosystem of AI/ML Dart packages',
      ],
    },
    githubStars: '166K',
    githubForks: '27K',
    latestRelease: 'v3.24.0',
    license: 'BSD-3-Clause',
    language: 'Dart',
    lastUpdated: '2 weeks ago',
    teamSize: '300+ (Google)',
    funding: 'Google-backed',
    installCommand: 'flutter create my_app',
    githubUrl: 'https://github.com/flutter/flutter',
    showcase: [
      {
        title: 'Google Pay App',
        author: 'by Google',
        description: 'Secure payment app running on Android and iOS globally.',
        gradient: 'linear-gradient(135deg, #02569B 0%, #347DC5 100%)',
      },
      {
        title: 'Alibaba Shopping App',
        author: 'by Alibaba',
        description: 'E-commerce super-app handling millions of transactions daily.',
        gradient: 'linear-gradient(135deg, #FF6A00 0%, #FF8E33 100%)',
      },
      {
        title: 'Reflectly Journal',
        author: 'by Reflectly',
        description: 'Beautiful mental health journal with rich animations.',
        gradient: 'linear-gradient(135deg, #B8A9C9 0%, #D4C8E0 100%)',
      },
      {
        title: 'BMW Connected App',
        author: 'by BMW',
        description: 'In-car control and remote features for BMW vehicles.',
        gradient: 'linear-gradient(135deg, #0066B1 0%, #4A90D9 100%)',
      },
    ],
    relatedIds: ['react-native', 'supabase', 'redis'],
  },
  'react-native': {
    id: 'react-native',
    title: 'React Native',
    tagline: 'Learn once, write anywhere — native apps with React',
    description: 'Build truly native mobile apps using React. Share code between iOS and Android while delivering platform-native performance and feel.',
    longDescription: [
      'React Native is an open-source UI software development framework created by Meta. It enables developers to use React along with native platform capabilities to build applications for Android, iOS, and more. Unlike hybrid apps, React Native compiles to native platform components.',
      'With React Native, you can write most of your application in JavaScript while still delivering a truly native user experience. Code reuse between platforms can reach 90% for business logic, and the new architecture with Fabric and TurboModules brings even better performance.',
    ],
    whyRecommend: 'If your team already knows React, React Native is the natural choice for mobile development. You can share components and business logic with your web app, and the native performance means users won\'t notice it\'s not Swift or Kotlin. The ecosystem of libraries is massive.',
    iconColor: '#61DAFB',
    domain: 'mobile',
    tags: ['Mobile', 'React', 'Cross-Platform'],
    overallScore: 86,
    grade: 'A',
    securityEase: {
      score: 82,
      evidence: [
        'React developers can be productive in days, not months',
        'Expo provides zero-config development and over-the-air updates',
        'Metro bundler and debugging tools are mature and reliable',
      ],
    },
    innovation: {
      score: 78,
      evidence: [
        'New Architecture (Fabric + TurboModules) brings significant improvements',
        'Hermes JavaScript engine optimizes startup and memory usage',
        'Code push enables updates without app store approval',
      ],
    },
    communityVitality: {
      score: 85,
      evidence: [
        '120K+ GitHub stars with a massive, experienced community',
        'React Native EU and App.js Conf are major annual events',
        'Strong Meta commitment with dedicated core team',
      ],
    },
    blendability: {
      score: 90,
      evidence: [
        'Expo ecosystem provides push notifications, auth, and payments',
        'Native modules can bridge any iOS/Android library',
        'React Navigation and hundreds of community libraries',
      ],
    },
    business: {
      score: 82,
      evidence: [
        'Meta\'s long-term backing provides stability',
        'Large pool of React-skilled developers available',
        'Used by Shopify, Discord, Walmart, and Microsoft Teams',
      ],
    },
    aiNative: {
      score: 70,
      evidence: [
        'React Native AI libraries emerging for on-device inference',
        'Can integrate with cloud AI APIs via standard HTTP',
        'TensorFlow Lite bindings available for ML features',
      ],
    },
    githubStars: '120K',
    githubForks: '24K',
    latestRelease: 'v0.74.3',
    license: 'MIT',
    language: 'JavaScript',
    lastUpdated: '1 week ago',
    teamSize: '100+ (Meta)',
    funding: 'Meta-backed',
    installCommand: 'npx react-native init MyApp',
    githubUrl: 'https://github.com/facebook/react-native',
    showcase: [
      {
        title: 'Shopify Mobile',
        author: 'by Shopify',
        description: 'Merchant app for managing stores, products, and orders.',
        gradient: 'linear-gradient(135deg, #95BF47 0%, #5E8E3E 100%)',
      },
      {
        title: 'Discord Mobile',
        author: 'by Discord',
        description: 'Chat, voice, and community app with real-time messaging.',
        gradient: 'linear-gradient(135deg, #5865F2 0%, #7B84F5 100%)',
      },
      {
        title: 'Instagram App',
        author: 'by Meta',
        description: 'Photo sharing and social features used by billions daily.',
        gradient: 'linear-gradient(135deg, #E1306C 0%, #C13584 100%)',
      },
      {
        title: 'Microsoft Teams',
        author: 'by Microsoft',
        description: 'Enterprise communication with video, chat, and file sharing.',
        gradient: 'linear-gradient(135deg, #6264A7 0%, #8B8DD4 100%)',
      },
    ],
    relatedIds: ['react', 'flutter', 'supabase'],
  },
  prisma: {
    id: 'prisma',
    title: 'Prisma',
    tagline: 'Next-generation ORM for Node.js and TypeScript',
    description: 'Type-safe database access made simple. Auto-generated queries, migrations, and a visual data browser — all from your schema definition.',
    longDescription: [
      'Prisma is a next-generation ORM for Node.js and TypeScript that provides a type-safe database client, declarative data modeling, and automated database migrations. It replaces traditional ORMs with a modern, declarative approach that catches database errors at compile time.',
      'The Prisma schema is where you define your data model in an intuitive DSL. From this single source of truth, Prisma generates a fully type-safe database client, handles schema migrations, and provides Prisma Studio — a visual database management tool.',
    ],
    whyRecommend: 'Prisma eliminates an entire category of bugs: database queries that fail at runtime. Because everything is type-safe, your IDE autocomplete works perfectly for database operations. If you\'re using TypeScript with a database, Prisma is almost always worth it.',
    iconColor: '#2D3748',
    domain: 'database',
    tags: ['ORM', 'TypeScript', 'Database'],
    overallScore: 84,
    grade: 'A',
    securityEase: {
      score: 92,
      evidence: [
        'Type-safe queries catch errors at compile time, not runtime',
        'Prisma Studio provides a visual database management interface',
        'Auto-generated migrations reduce manual SQL error risk',
      ],
    },
    innovation: {
      score: 82,
      evidence: [
        'Schema-first approach is a fresh take on ORM design',
        'Prisma Accelerate adds connection pooling and global caching',
        'Query engine is written in Rust for maximum performance',
      ],
    },
    communityVitality: {
      score: 82,
      evidence: [
        '42K+ GitHub stars with strong growth trajectory',
        'Very active Discord community with helpful maintainers',
        'Regular releases and transparent public roadmap',
      ],
    },
    blendability: {
      score: 80,
      evidence: [
        'Works with PostgreSQL, MySQL, SQLite, SQL Server, MongoDB',
        'Native integrations with Next.js, NestJS, and Express',
        'Prisma Client extensions enable custom query behavior',
      ],
    },
    business: {
      score: 75,
      evidence: [
        'Prisma Data Platform offers commercial cloud services',
        'Clear freemium model with generous developer tier',
        'Growing enterprise adoption for type-safe data layers',
      ],
    },
    aiNative: {
      score: 72,
      evidence: [
        'Works well with AI-generated Prisma schemas',
        'Can store vector embeddings alongside relational data',
        'AI coding assistants generate Prisma queries reliably',
      ],
    },
    githubStars: '42K',
    githubForks: '1.7K',
    latestRelease: 'v5.18.0',
    license: 'Apache-2.0',
    language: 'TypeScript',
    lastUpdated: '1 week ago',
    teamSize: '50+',
    funding: '$40M',
    installCommand: 'npm install prisma @prisma/client',
    githubUrl: 'https://github.com/prisma/prisma',
    showcase: [
      {
        title: 'Type-safe API Layer',
        author: 'by Backend Dev',
        description: 'Full-stack Next.js app with Prisma and tRPC integration.',
        gradient: 'linear-gradient(135deg, #2D3748 0%, #4A5568 100%)',
      },
      {
        title: 'Multi-tenant SaaS',
        author: 'by Platform Team',
        description: 'Schema-per-tenant architecture with Prisma middleware.',
        gradient: 'linear-gradient(135deg, #E07A5F 0%, #F4A261 100%)',
      },
      {
        title: 'Real-time Dashboard',
        author: 'by Data Engineer',
        description: 'Live data streaming with Prisma and WebSocket subscriptions.',
        gradient: 'linear-gradient(135deg, #5E81AC 0%, #88A4C8 100%)',
      },
      {
        title: 'E-commerce Backend',
        author: 'by Commerce Team',
        description: 'Product catalog, orders, and inventory with typed queries.',
        gradient: 'linear-gradient(135deg, #81B29A 0%, #A8D5BA 100%)',
      },
    ],
    relatedIds: ['nextjs', 'trpc', 'postgresql'],
  },
  redis: {
    id: 'redis',
    title: 'Redis',
    tagline: 'The open-source, in-memory data store',
    description: 'Lightning-fast key-value store used for caching, real-time analytics, sessions, and messaging. The Swiss Army knife of application infrastructure.',
    longDescription: [
      'Redis is an open-source, in-memory data structure store used as a database, cache, message broker, and streaming engine. It supports data structures such as strings, hashes, lists, sets, sorted sets, bitmaps, hyperloglogs, and geospatial indexes.',
      'Because Redis stores data in memory, it delivers sub-millisecond response times. It\'s the go-to solution for caching, session management, real-time leaderboards, rate limiting, and pub/sub messaging in modern applications.',
    ],
    whyRecommend: 'Redis is the secret weapon for making apps fast. Use it for caching database queries, managing user sessions, or real-time features like leaderboards and notifications. It\'s incredibly reliable, and Redis Stack adds search, JSON, and time-series capabilities.',
    iconColor: '#DC382D',
    domain: 'data',
    tags: ['Cache', 'In-Memory', 'Key-Value'],
    overallScore: 88,
    grade: 'A',
    securityEase: {
      score: 90,
      evidence: [
        'Simple key-value API is intuitive for any developer',
        'Redis Insight provides a visual GUI for data exploration',
        'Extensive documentation and battle-tested in production',
      ],
    },
    innovation: {
      score: 75,
      evidence: [
        'Redis Stack adds JSON, search, time-series, and graph',
        'Redis Streams enables event sourcing and message queues',
        'In-memory approach was pioneering, now widely adopted',
      ],
    },
    communityVitality: {
      score: 85,
      evidence: [
        '26K+ GitHub stars with massive production adoption',
        'Redis Ltd. provides commercial support and cloud hosting',
        'Active open-source community with frequent releases',
      ],
    },
    blendability: {
      score: 92,
      evidence: [
        'Client libraries for every programming language',
        'Redis Cloud and AWS ElastiCache provide managed hosting',
        'Integrates with every web framework and ORM',
      ],
    },
    business: {
      score: 78,
      evidence: [
        'Redis Ltd. offers enterprise features and support',
        'Critical infrastructure component used by virtually every major app',
        'Open-source core with valuable commercial add-ons',
      ],
    },
    aiNative: {
      score: 68,
      evidence: [
        'Redis Vector Library enables similarity search for RAG',
        'Can cache LLM responses to reduce API costs',
        'Redis as a semantic cache is an emerging AI pattern',
      ],
    },
    githubStars: '26K',
    githubForks: '11K',
    latestRelease: 'v7.4.0',
    license: 'BSD-3-Clause',
    language: 'C',
    lastUpdated: '3 weeks ago',
    teamSize: '200+',
    funding: 'Redis Ltd.',
    installCommand: 'docker run redis',
    githubUrl: 'https://github.com/redis/redis',
    showcase: [
      {
        title: 'Session Store',
        author: 'by Web Dev',
        description: 'Distributed session management for millions of concurrent users.',
        gradient: 'linear-gradient(135deg, #DC382D 0%, #E85D55 100%)',
      },
      {
        title: 'Real-time Leaderboard',
        author: 'by Game Studio',
        description: 'Sorted sets power live gaming leaderboards with sub-ms latency.',
        gradient: 'linear-gradient(135deg, #E9C46A 0%, #F4E285 100%)',
      },
      {
        title: 'Chat Message Queue',
        author: 'by Messaging App',
        description: 'Pub/sub messaging for real-time chat notifications.',
        gradient: 'linear-gradient(135deg, #81B29A 0%, #A8D5BA 100%)',
      },
      {
        title: 'API Response Cache',
        author: 'by Backend Team',
        description: 'Cache expensive database queries with TTL eviction.',
        gradient: 'linear-gradient(135deg, #5E81AC 0%, #88A4C8 100%)',
      },
    ],
    relatedIds: ['postgresql', 'express', 'django'],
  },
  nuxt: {
    id: 'nuxt',
    title: 'Nuxt',
    tagline: 'The intuitive Vue framework for web development',
    description: 'Build server-rendered Vue applications with zero configuration. File-based routing, auto-imports, and a powerful module ecosystem make development a breeze.',
    longDescription: [
      'Nuxt is an open-source framework under the MIT license that makes web development intuitive and powerful. It builds on top of Vue.js to provide a complete full-stack development experience, with server-side rendering, static site generation, and client-side rendering all supported out of the box.',
      'The framework follows a convention-over-configuration philosophy with features like file-based routing, auto-imported components, and automatic code splitting. Nuxt 3 was a complete rewrite with a smaller, faster engine powered by Nitro, and native TypeScript support throughout.',
    ],
    whyRecommend: 'Nuxt is the easiest way to build production-ready Vue applications. The file-based routing, server API routes, and auto-imports mean you spend less time on configuration and more time building features. The Nitro engine is incredibly fast, and deployment to any platform is effortless.',
    iconColor: '#00DC82',
    domain: 'frontend',
    tags: ['Vue', 'Framework', 'SSR'],
    overallScore: 85,
    grade: 'A',
    securityEase: {
      score: 90,
      evidence: [
        'Zero-config TypeScript and auto-imports reduce boilerplate',
        'Server API routes with built-in validation helpers',
        'Nuxt DevTools provides visual debugging in the browser',
      ],
    },
    innovation: {
      score: 82,
      evidence: [
        'Nitro engine enables hybrid rendering on edge workers',
        'Server components bring React-style patterns to Vue',
        ' islands architecture for partial hydration',
      ],
    },
    communityVitality: {
      score: 80,
      evidence: [
        '55K+ GitHub stars with passionate Vue community',
        'Nuxt Nation conference attracts thousands annually',
        'Active core team led by Pooya Parsa',
      ],
    },
    blendability: {
      score: 82,
      evidence: [
        '200+ Nuxt modules for CMS, auth, SEO, and analytics',
        'Content module enables MDX-based documentation sites',
        'Deploys to Vercel, Netlify, Cloudflare, and anywhere else',
      ],
    },
    business: {
      score: 72,
      evidence: [
        'NuxtLabs offers commercial consulting and support',
        'Strong adoption in Vue-centric enterprise teams',
        'Module ecosystem provides clear extension points',
      ],
    },
    aiNative: {
      score: 70,
      evidence: [
        'Nuxt AI module adds chat interfaces and assistants',
        'Server API routes work perfectly with AI SDKs',
        'Vue ecosystem is well-supported by AI coding tools',
      ],
    },
    githubStars: '55K',
    githubForks: '5.4K',
    latestRelease: 'v3.12.4',
    license: 'MIT',
    language: 'TypeScript',
    lastUpdated: '1 week ago',
    teamSize: '30+',
    funding: 'NuxtLabs + OpenCollective',
    installCommand: 'npx nuxi@latest init my-app',
    githubUrl: 'https://github.com/nuxt/nuxt',
    showcase: [
      {
        title: 'Documentation Site',
        author: 'by Nuxt Team',
        description: 'Nuxt.com itself — beautiful docs with full-text search.',
        gradient: 'linear-gradient(135deg, #00DC82 0%, #33E59B 100%)',
      },
      {
        title: 'E-commerce Storefront',
        author: 'by Vue Storefront',
        description: 'Headless commerce with server-side rendering for SEO.',
        gradient: 'linear-gradient(135deg, #E07A5F 0%, #F4A261 100%)',
      },
      {
        title: 'SaaS Dashboard',
        author: 'by SaaS Founder',
        description: 'Admin panel with server API routes and Pinia state management.',
        gradient: 'linear-gradient(135deg, #B8A9C9 0%, #D4C8E0 100%)',
      },
      {
        title: 'Portfolio & Blog',
        author: 'by Creative Dev',
        description: 'Content-driven site with the Nuxt Content module.',
        gradient: 'linear-gradient(135deg, #5E81AC 0%, #88A4C8 100%)',
      },
    ],
    relatedIds: ['vue', 'vite', 'tailwindcss'],
  },
  astro: {
    id: 'astro',
    title: 'Astro',
    tagline: 'The web framework for content-driven websites',
    description: 'Build fast, content-focused websites with zero JavaScript by default. Bring your own framework — React, Vue, Svelte, or plain HTML.',
    longDescription: [
      'Astro is an all-in-one web framework designed for building fast, content-focused websites. Its key innovation is Islands Architecture — a technique that sends zero JavaScript by default and hydrates only interactive components on the page.',
      'Astro works with your favorite UI components from React, Vue, Svelte, and more. You can build entire sites in your preferred framework or mix and match components from different frameworks on the same page. The result is dramatically faster websites with better Core Web Vitals.',
    ],
    whyRecommend: 'Astro is the best choice for content-heavy sites like blogs, marketing pages, and documentation. The zero-JS-by-default approach means your pages load incredibly fast, which helps with SEO and user experience. The Islands Architecture is genuinely innovative.',
    iconColor: '#FF5D01',
    domain: 'frontend',
    tags: ['Static Site', 'Content', 'Multi-Framework'],
    overallScore: 86,
    grade: 'A',
    securityEase: {
      score: 92,
      evidence: [
        'Zero JavaScript by default eliminates entire attack surface',
        'Content Collections provide type-safe Markdown/MDX',
        'Excellent documentation and gentle learning curve',
      ],
    },
    innovation: {
      score: 90,
      evidence: [
        'Islands Architecture is a genuine paradigm shift',
        'Content Collections bring type safety to Markdown',
        'View Transitions API integration enables smooth page changes',
      ],
    },
    communityVitality: {
      score: 82,
      evidence: [
        '48K+ GitHub stars, rapidly growing community',
        'Astro Studio provides cloud hosting for Astro sites',
        'Very active Discord with frequent community events',
      ],
    },
    blendability: {
      score: 78,
      evidence: [
        '200+ integrations for React, Vue, Svelte, Tailwind, and more',
        'Official adapters for Vercel, Netlify, Cloudflare, and Node',
        'Smaller ecosystem than Next.js but growing fast',
      ],
    },
    business: {
      score: 70,
      evidence: [
        'Astro Studio provides commercial hosting revenue',
        'Perfect for marketing sites, docs, and content businesses',
        'Not suited for app-like experiences — clear use case focus',
      ],
    },
    aiNative: {
      score: 65,
      evidence: [
        'Astro Starlight docs theme works well with AI documentation',
        'Can integrate AI chat widgets as hydrated islands',
        'Not AI-specific but content-focused sites benefit from AI writing',
      ],
    },
    githubStars: '48K',
    githubForks: '2.6K',
    latestRelease: 'v4.14.0',
    license: 'MIT',
    language: 'JavaScript',
    lastUpdated: '5 days ago',
    teamSize: '20+',
    funding: '$7M (Matrix Partners)',
    installCommand: 'npm create astro@latest',
    githubUrl: 'https://github.com/withastro/astro',
    showcase: [
      {
        title: 'Documentation Site',
        author: 'by Astro Starlight',
        description: 'Beautiful, fast docs with search and i18n built in.',
        gradient: 'linear-gradient(135deg, #FF5D01 0%, #FF8533 100%)',
      },
      {
        title: 'Marketing Website',
        author: 'by Agency',
        description: 'High-conversion landing page with perfect Lighthouse scores.',
        gradient: 'linear-gradient(135deg, #E07A5F 0%, #F4A261 100%)',
      },
      {
        title: 'Developer Blog',
        author: 'by Tech Writer',
        description: 'Content-focused blog with MDX and syntax highlighting.',
        gradient: 'linear-gradient(135deg, #B8A9C9 0%, #D4C8E0 100%)',
      },
      {
        title: 'E-commerce Landing',
        author: 'by DTC Brand',
        description: 'Product showcase with interactive components where needed.',
        gradient: 'linear-gradient(135deg, #81B29A 0%, #A8D5BA 100%)',
      },
    ],
    relatedIds: ['tailwindcss', 'nuxt', 'nextjs'],
  },
  sveltekit: {
    id: 'sveltekit',
    title: 'SvelteKit',
    tagline: 'The fastest way to build Svelte apps',
    description: 'The official Svelte application framework. Server-side rendering, routing, and code-splitting with Svelte\'s legendary developer experience.',
    longDescription: [
      'SvelteKit is the official framework for building web applications with Svelte. It handles the boilerplate of server-side rendering, routing, and code-splitting so you can focus on building your application. Svelte itself is a radical approach to UI frameworks — it compiles components to vanilla JavaScript at build time.',
      'With SvelteKit, you get file-based routing, server-side rendering, form actions, and API endpoints all in one cohesive package. The framework is designed to work everywhere — it can deploy to serverless platforms, traditional servers, or even generate static sites.',
    ],
    whyRecommend: 'SvelteKit offers the most streamlined developer experience of any framework. Because Svelte compiles away the framework itself, your apps are smaller and faster. If you value simplicity and performance over ecosystem size, SvelteKit is a joy to work with.',
    iconColor: '#FF3E00',
    domain: 'frontend',
    tags: ['Svelte', 'Framework', 'Full-Stack'],
    overallScore: 82,
    grade: 'A',
    securityEase: {
      score: 88,
      evidence: [
        'Svelte\'s minimal API surface reduces cognitive load',
        'Form actions handle CSRF protection automatically',
        'Built-in XSS protection through automatic escaping',
      ],
    },
    innovation: {
      score: 88,
      evidence: [
        'Svelte compiles to vanilla JS — no virtual DOM overhead',
        'Runes in Svelte 5 bring fine-grained reactivity',
        'File-based routing with layouts and parameterized routes',
      ],
    },
    communityVitality: {
      score: 75,
      evidence: [
        '22K+ GitHub stars with tight-knit, enthusiastic community',
        'Rich Harris leads development with clear vision',
        'Smaller community than React/Vue but highly engaged',
      ],
    },
    blendability: {
      score: 68,
      evidence: [
        'Svelte ecosystem is smaller than React or Vue',
        'Integrates with Vite for tooling, works with most npm packages',
        'Official packages for auth, CMS, and deployment adapters',
      ],
    },
    business: {
      score: 65,
      evidence: [
        'Vercel sponsors Rich Harris and core development',
        'Growing adoption but smaller hiring pool than React/Vue',
        'Excellent for projects where performance is critical',
      ],
    },
    aiNative: {
      score: 60,
      evidence: [
        'AI coding assistants support Svelte well',
        'Can integrate AI SDKs via standard API routes',
        'Smaller ecosystem of AI-specific Svelte libraries',
      ],
    },
    githubStars: '22K',
    githubForks: '1.8K',
    latestRelease: 'v2.5.20',
    license: 'MIT',
    language: 'JavaScript',
    lastUpdated: '6 days ago',
    teamSize: '20+',
    funding: 'Vercel-backed',
    installCommand: 'npm create svelte@latest my-app',
    githubUrl: 'https://github.com/sveltejs/kit',
    showcase: [
      {
        title: 'Real-time Dashboard',
        author: 'by Svelte Dev',
        description: 'Live data visualization with Svelte\'s reactive updates.',
        gradient: 'linear-gradient(135deg, #FF3E00 0%, #FF6B33 100%)',
      },
      {
        title: 'E-commerce Store',
        author: 'by Commerce Team',
        description: 'Fast storefront with server rendering and client-side cart.',
        gradient: 'linear-gradient(135deg, #E07A5F 0%, #F4A261 100%)',
      },
      {
        title: 'Social Feed',
        author: 'by App Developer',
        description: 'Infinite scroll feed with form actions and optimistic UI.',
        gradient: 'linear-gradient(135deg, #81B29A 0%, #A8D5BA 100%)',
      },
      {
        title: 'Interactive Map',
        author: 'by Geo Developer',
        description: 'Mapbox integration with reactive markers and popups.',
        gradient: 'linear-gradient(135deg, #5E81AC 0%, #88A4C8 100%)',
      },
    ],
    relatedIds: ['vite', 'tailwindcss', 'astro'],
  },
  bun: {
    id: 'bun',
    title: 'Bun',
    tagline: 'The fast JavaScript runtime, bundler, and package manager',
    description: 'An all-in-one JavaScript toolkit that runs 4x faster than Node.js. Bundling, testing, and package management — reimagined from the ground up.',
    longDescription: [
      'Bun is an all-in-one JavaScript runtime, bundler, test runner, and package manager designed for speed. Built with Zig and powered by JavaScriptCore, Bun processes JavaScript and TypeScript significantly faster than existing tools, making your entire development workflow more efficient.',
      'Bun is designed as a drop-in replacement for Node.js — it natively implements hundreds of Node.js and Web APIs, including fs, path, Buffer, and more. The goal is to let you run your existing Node.js apps while enjoying dramatically improved performance.',
    ],
    whyRecommend: 'Bun is genuinely faster than Node.js for most tasks. If you\'re tired of waiting for npm install or slow build times, Bun is worth trying. It\'s not just a runtime — the built-in bundler and test runner mean you need fewer tools in your toolchain.',
    iconColor: '#FBF0DF',
    domain: 'devops',
    tags: ['Runtime', 'JavaScript', 'Bundler'],
    overallScore: 82,
    grade: 'A',
    securityEase: {
      score: 78,
      evidence: [
        'Drop-in replacement for Node.js — minimal migration effort',
        'Built-in bundler and test runner reduce tool count',
        'Some Node.js APIs not yet fully compatible',
      ],
    },
    innovation: {
      score: 90,
      evidence: [
        'JavaScriptCore + Zig achieves remarkable performance gains',
        'All-in-one toolkit replaces npm, webpack, and jest',
        'Native TypeScript and JSX support without configuration',
      ],
    },
    communityVitality: {
      score: 80,
      evidence: [
        '75K+ GitHub stars, incredible growth since 2022 launch',
        'Jarred Sumner and Oven team are highly responsive',
        'Strong hype cycle — sustained growth will be the test',
      ],
    },
    blendability: {
      score: 65,
      evidence: [
        'Works with most npm packages via compatibility layer',
        'Bun-native APIs like Bun.serve are fast but ecosystem-specific',
        'Smaller ecosystem than Node.js but growing rapidly',
      ],
    },
    business: {
      score: 70,
      evidence: [
        'Oven (Bun\'s parent company) raised significant VC funding',
        'Bun Pro and commercial support are planned revenue streams',
        'Performance gains translate to real infrastructure cost savings',
      ],
    },
    aiNative: {
      score: 62,
      evidence: [
        'Speed improvements benefit AI tooling and build pipelines',
        'Native TypeScript support works well with AI-generated code',
        'Not AI-specific but performance matters for AI workflows',
      ],
    },
    githubStars: '75K',
    githubForks: '2.8K',
    latestRelease: 'v1.1.24',
    license: 'MIT',
    language: 'Zig',
    lastUpdated: '4 days ago',
    teamSize: '15+',
    funding: '$7M (Oven)',
    installCommand: 'curl -fsSL https://bun.sh/install | bash',
    githubUrl: 'https://github.com/oven-sh/bun',
    showcase: [
      {
        title: 'High-Performance API Server',
        author: 'by Backend Dev',
        description: 'HTTP server handling 100K+ requests per second.',
        gradient: 'linear-gradient(135deg, #FBF0DF 0%, #F5E1C0 100%)',
      },
      {
        title: 'Monorepo Build System',
        author: 'by Platform Team',
        description: 'Workspace-aware builds with Bun\'s built-in bundler.',
        gradient: 'linear-gradient(135deg, #E07A5F 0%, #F4A261 100%)',
      },
      {
        title: 'Testing Suite',
        author: 'by QA Engineer',
        description: 'Built-in test runner with watch mode and snapshot testing.',
        gradient: 'linear-gradient(135deg, #81B29A 0%, #A8D5BA 100%)',
      },
      {
        title: 'Package Manager',
        author: 'by DevOps',
        description: 'npm-compatible package management with lockfile support.',
        gradient: 'linear-gradient(135deg, #B8A9C9 0%, #D4C8E0 100%)',
      },
    ],
    relatedIds: ['vite', 'express', 'docker'],
  },
  vite: {
    id: 'vite',
    title: 'Vite',
    tagline: 'Next-generation frontend tooling',
    description: 'Lightning-fast dev server and optimized builds. No more waiting for your bundler — instant Hot Module Replacement and rapid production bundles.',
    longDescription: [
      'Vite is a next-generation frontend build tool that dramatically improves the frontend development experience. It consists of a dev server with lightning-fast Hot Module Replacement (HMR) and a build command that bundles your code with Rollup for highly optimized static assets.',
      'The key innovation is using native ES modules in development instead of bundling. This means the dev server starts instantly regardless of your project size, and HMR updates are near-instantaneous. For production, Vite pre-bundles dependencies and tree-shakes your code for optimal performance.',
    ],
    whyRecommend: 'Vite made bundler pain a thing of the past. Your dev server starts in milliseconds, and changes appear instantly. It\'s the default tooling for Vue, Svelte, and many React projects. If you\'re still using webpack or Create React App, switching to Vite is one of the easiest productivity wins.',
    iconColor: '#646CFF',
    domain: 'devops',
    tags: ['Build Tool', 'Bundler', 'Dev Server'],
    overallScore: 91,
    grade: 'A+',
    securityEase: {
      score: 92,
      evidence: [
        'Zero-config for React, Vue, Svelte, and more',
        'Dev server starts in milliseconds regardless of project size',
        'Plugin API is intuitive and well-documented',
      ],
    },
    innovation: {
      score: 88,
      evidence: [
        'Native ESM in development eliminated bundler wait times',
        'Plugin system is the cleanest in the build tool space',
        'VitePress and Vitest extend the ecosystem brilliantly',
      ],
    },
    communityVitality: {
      score: 92,
      evidence: [
        '70K+ GitHub stars, most popular build tool in modern frontend',
        'Evan You leads with a clear, consistent vision',
        'Used by Nuxt, SvelteKit, Astro, and many more frameworks',
      ],
    },
    blendability: {
      score: 90,
      evidence: [
        'Official plugins for TypeScript, PWA, SSR, and visualizer',
        'Vitest provides the best-in-class testing experience',
        'Vite ecosystem is growing faster than any other build tool',
      ],
    },
    business: {
      score: 78,
      evidence: [
        'Open-source with no commercial entity — pure community',
        'Developer productivity gains are immediate and measurable',
        'Used by frameworks that have their own funding models',
      ],
    },
    aiNative: {
      score: 72,
      evidence: [
        'Lightning-fast HMR makes AI-assisted development smoother',
        'Vitest integrates well with AI-generated tests',
        'Plugin ecosystem enables AI-focused build integrations',
      ],
    },
    githubStars: '70K',
    githubForks: '6.5K',
    latestRelease: 'v5.4.0',
    license: 'MIT',
    language: 'JavaScript',
    lastUpdated: '1 week ago',
    teamSize: '30+',
    funding: 'OpenCollective + Sponsors',
    installCommand: 'npm create vite@latest',
    githubUrl: 'https://github.com/vitejs/vite',
    showcase: [
      {
        title: 'React SPA',
        author: 'by Frontend Dev',
        description: 'Lightning-fast development with instant HMR.',
        gradient: 'linear-gradient(135deg, #646CFF 0%, #8B92FF 100%)',
      },
      {
        title: 'Vue 3 Dashboard',
        author: 'by Full Stack Dev',
        description: 'Production build with tree-shaking and code splitting.',
        gradient: 'linear-gradient(135deg, #81B29A 0%, #A8D5BA 100%)',
      },
      {
        title: 'Library Build',
        author: 'by OSS Maintainer',
        description: 'Bundle a component library with types and tree-shaking.',
        gradient: 'linear-gradient(135deg, #E07A5F 0%, #F4A261 100%)',
      },
      {
        title: 'Documentation Site',
        author: 'by Tech Writer',
        description: 'VitePress-powered docs with markdown and Vue components.',
        gradient: 'linear-gradient(135deg, #B8A9C9 0%, #D4C8E0 100%)',
      },
    ],
    relatedIds: ['vue', 'nuxt', 'sveltekit'],
  },
  zustand: {
    id: 'zustand',
    title: 'Zustand',
    tagline: 'A small, fast, and scalable state management solution',
    description: 'The simplest way to manage state in React. No reducers, no providers, no boilerplate — just a hook that gives you global state with minimal setup.',
    longDescription: [
      'Zustand is a small, unopinionated, fast, and scalable state management solution for React. Built by the creators of React Three Fiber, it takes a hooks-based approach that feels completely natural in modern React applications. The entire library is just a few kilobytes.',
      'Unlike Redux or Context API, Zustand requires no providers, no reducers, and no action types. You create a store with a simple function, and you get a hook to access it anywhere in your component tree. It supports middleware for persistence, devtools, immer, and async actions.',
    ],
    whyRecommend: 'Zustand is state management without the ceremony. If you\'ve been frustrated by Redux boilerplate or Context performance issues, Zustand is the answer. It\'s tiny, fast, and the API is so simple you\'ll wonder why you ever used anything else.',
    iconColor: '#8B5CF6',
    domain: 'frontend',
    tags: ['State Management', 'React', 'Lightweight'],
    overallScore: 84,
    grade: 'A',
    securityEase: {
      score: 92,
      evidence: [
        'No providers needed — import and use anywhere',
        'Minimal API surface (create, set, get, subscribe)',
        'TypeScript support is first-class with full inference',
      ],
    },
    innovation: {
      score: 78,
      evidence: [
        'Subscription-based reactivity avoids React Context pitfalls',
        'Middleware system (immer, persist, devtools) is elegant',
        'Multi-store pattern enables clean code organization',
      ],
    },
    communityVitality: {
      score: 82,
      evidence: [
        '54K+ GitHub stars, most popular React state library after Redux',
        'Maintained by Poimandres (react-spring, React Three Fiber)',
        'Widely adopted in production across many React projects',
      ],
    },
    blendability: {
      score: 76,
      evidence: [
        'Works with React, Vue, and vanilla JS',
        'Middleware for persistence, devtools, and immer',
        'Smaller ecosystem than Redux but covers common needs',
      ],
    },
    business: {
      score: 68,
      evidence: [
        'Free and open-source with no commercial restrictions',
        'Developer productivity gains from reduced boilerplate',
        'Used by startups and enterprises alike',
      ],
    },
    aiNative: {
      score: 68,
      evidence: [
        'Works seamlessly with AI SDK state patterns',
        'Lightweight enough for AI agent state machines',
        'Simple API means AI assistants generate correct code reliably',
      ],
    },
    githubStars: '54K',
    githubForks: '1.7K',
    latestRelease: 'v4.5.4',
    license: 'MIT',
    language: 'TypeScript',
    lastUpdated: '3 weeks ago',
    teamSize: '10+',
    funding: 'Poimandres Collective',
    installCommand: 'npm install zustand',
    githubUrl: 'https://github.com/pmndrs/zustand',
    showcase: [
      {
        title: 'Shopping Cart Store',
        author: 'by E-commerce Dev',
        description: 'Cart state with add, remove, and persistence to localStorage.',
        gradient: 'linear-gradient(135deg, #8B5CF6 0%, #A78BFA 100%)',
      },
      {
        title: 'Theme Manager',
        author: 'by UI Engineer',
        description: 'Dark/light mode toggle with system preference detection.',
        gradient: 'linear-gradient(135deg, #E07A5F 0%, #F4A261 100%)',
      },
      {
        title: 'Auth State',
        author: 'by Full Stack Dev',
        description: 'User session, login state, and permission management.',
        gradient: 'linear-gradient(135deg, #5E81AC 0%, #88A4C8 100%)',
      },
      {
        title: 'Multi-step Form',
        author: 'by Frontend Dev',
        description: 'Wizard form with cross-step validation and state persistence.',
        gradient: 'linear-gradient(135deg, #81B29A 0%, #A8D5BA 100%)',
      },
    ],
    relatedIds: ['react', 'nextjs', 'shadcn-ui'],
  },
  trpc: {
    id: 'trpc',
    title: 'tRPC',
    tagline: 'End-to-end typesafe APIs made easy',
    description: 'Move fast and break nothing. tRPC gives you type-safe API calls between your client and server without any code generation or schema files.',
    longDescription: [
      'tRPC is a framework for building end-to-end typesafe APIs without code generation or runtime bloat. It uses TypeScript\'s powerful inference to give you full-stack type safety — when you change a server procedure, your client code breaks at compile time, not runtime.',
      'With tRPC, you write your API as TypeScript functions on the server and call them directly from your client. The types flow automatically from server to client through the type system, eliminating the need for GraphQL schemas, OpenAPI specs, or manual type definitions.',
    ],
    whyRecommend: 'tRPC eliminates an entire class of API bugs by making your client and server share types. If you\'re using TypeScript on both sides, it\'s a no-brainer. The developer experience is magical — autocomplete works for every endpoint, and refactoring is completely safe.',
    iconColor: '#398CCB',
    domain: 'backend',
    tags: ['TypeScript', 'API', 'Type-Safe'],
    overallScore: 83,
    grade: 'A',
    securityEase: {
      score: 88,
      evidence: [
        'No code generation step — types flow naturally',
        'Familiar router/procedure pattern feels like Express',
        'Integrates seamlessly with React Query for caching',
      ],
    },
    innovation: {
      score: 85,
      evidence: [
        'End-to-end type safety without code generation is genuinely novel',
        'Subscriptions over WebSocket with typed payloads',
        'tRPC\'s approach inspired similar tools across the ecosystem',
      ],
    },
    communityVitality: {
      score: 78,
      evidence: [
        '35K+ GitHub stars with enthusiastic TypeScript community',
        'Alex Johansson (creator) and T3 stack community are active',
        'Widely adopted in the TypeScript full-stack community',
      ],
    },
    blendability: {
      score: 75,
      evidence: [
        'Works with Next.js, Express, Fastify, and Fetch API',
        'React Query integration provides caching and deduplication',
        'Smaller ecosystem than GraphQL but growing steadily',
      ],
    },
    business: {
      score: 70,
      evidence: [
        'Free and open-source with no paid tier',
        'Part of the T3 stack popular in startup development',
        'Reduces API integration bugs and development time',
      ],
    },
    aiNative: {
      score: 72,
      evidence: [
        'Type-safe AI API endpoints reduce integration errors',
        'Works well with Vercel AI SDK streaming patterns',
        'AI coding assistants generate tRPC routers accurately',
      ],
    },
    githubStars: '35K',
    githubForks: '1.2K',
    latestRelease: 'v11.0.0',
    license: 'MIT',
    language: 'TypeScript',
    lastUpdated: '2 weeks ago',
    teamSize: '15+',
    funding: 'T3 Open Source',
    installCommand: 'npm install @trpc/server @trpc/client',
    githubUrl: 'https://github.com/trpc/trpc',
    showcase: [
      {
        title: 'Full-stack Todo App',
        author: 'by T3 Stack',
        description: 'Type-safe CRUD with Prisma, tRPC, and Next.js.',
        gradient: 'linear-gradient(135deg, #398CCB 0%, #5BA3D9 100%)',
      },
      {
        title: 'Real-time Chat',
        author: 'by Full Stack Dev',
        description: 'WebSocket subscriptions with typed message events.',
        gradient: 'linear-gradient(135deg, #81B29A 0%, #A8D5BA 100%)',
      },
      {
        title: 'Admin Dashboard API',
        author: 'by Backend Dev',
        description: 'Role-based procedures with middleware and Zod validation.',
        gradient: 'linear-gradient(135deg, #E07A5F 0%, #F4A261 100%)',
      },
      {
        title: 'E-commerce Backend',
        author: 'by Commerce Team',
        description: 'Product, cart, and order APIs with full type safety.',
        gradient: 'linear-gradient(135deg, #B8A9C9 0%, #D4C8E0 100%)',
      },
    ],
    relatedIds: ['nextjs', 'prisma', 'zustand'],
  },
  threejs: {
    id: 'threejs',
    title: 'Three.js',
    tagline: 'JavaScript 3D library for the web',
    description: 'Create stunning 3D experiences right in the browser. Games, visualizations, virtual tours — all running on WebGL with a developer-friendly API.',
    longDescription: [
      'Three.js is a cross-browser JavaScript library and API used to create and display animated 3D computer graphics in a web browser using WebGL. It abstracts away the complexity of raw WebGL while still giving you full control over scenes, cameras, lighting, and materials.',
      'From simple product viewers to immersive virtual worlds, Three.js makes 3D on the web accessible to any JavaScript developer. The library handles the heavy lifting of WebGL while providing a clean, intuitive API for creating scenes, loading models, and adding interactivity.',
    ],
    whyRecommend: 'Three.js is the gateway to 3D on the web. If you want to add interactive product viewers, data visualizations, or immersive experiences to your site, Three.js is the most mature and well-documented option. The React Three Fiber wrapper makes it even more accessible for React developers.',
    iconColor: '#000000',
    domain: 'frontend',
    tags: ['3D', 'WebGL', 'Graphics'],
    overallScore: 86,
    grade: 'A',
    securityEase: {
      score: 80,
      evidence: [
        'High-level API abstracts complex WebGL boilerplate',
        'Extensive examples and documentation for every feature',
        'React Three Fiber brings declarative 3D to React developers',
      ],
    },
    innovation: {
      score: 82,
      evidence: [
        'Made WebGL accessible to millions of web developers',
        'WebGPU renderer prepares for the next generation of graphics',
        'Declarative 3D with React Three Fiber is genuinely innovative',
      ],
    },
    communityVitality: {
      score: 88,
      evidence: [
        '105K+ GitHub stars, dominant 3D web library',
        'r/threejs and Discord communities are very active',
        'Regular releases with WebGPU and performance improvements',
      ],
    },
    blendability: {
      score: 85,
      evidence: [
        'Drei provides 120+ useful helpers for React Three Fiber',
        'Blender, Maya, and 3ds Max exporters available',
        'Post-processing, physics, and animation libraries',
      ],
    },
    business: {
      score: 72,
      evidence: [
        'No commercial entity — pure open-source project',
        '3D product viewers drive measurable e-commerce conversions',
        'Used by major brands for interactive marketing experiences',
      ],
    },
    aiNative: {
      score: 70,
      evidence: [
        '3D data visualization for AI model outputs',
        'WebXR enables AI-powered immersive experiences',
        'Three.js renders AI-generated 3D assets and scenes',
      ],
    },
    githubStars: '105K',
    githubForks: '35K',
    latestRelease: 'r168',
    license: 'MIT',
    language: 'JavaScript',
    lastUpdated: '2 weeks ago',
    teamSize: '50+ (contributors)',
    funding: 'OpenCollective + Sponsors',
    installCommand: 'npm install three',
    githubUrl: 'https://github.com/mrdoob/three.js',
    showcase: [
      {
        title: '3D Product Configurator',
        author: 'by E-commerce Studio',
        description: 'Interactive product viewer with material and color options.',
        gradient: 'linear-gradient(135deg, #000000 0%, #333333 100%)',
      },
      {
        title: 'Data Visualization Globe',
        author: 'by Data Artist',
        description: 'Real-time global data rendered on an interactive 3D sphere.',
        gradient: 'linear-gradient(135deg, #5E81AC 0%, #88A4C8 100%)',
      },
      {
        title: 'Virtual Art Gallery',
        author: 'by Museum',
        description: 'Walkable 3D gallery space with artwork and annotations.',
        gradient: 'linear-gradient(135deg, #B8A9C9 0%, #D4C8E0 100%)',
      },
      {
        title: 'Immersive Landing Page',
        author: 'by Creative Agency',
        description: 'Scroll-driven 3D experience with particle effects.',
        gradient: 'linear-gradient(135deg, #E9C46A 0%, #F4E285 100%)',
      },
    ],
    relatedIds: ['react', 'vite', 'framer-motion'],
  },
  'framer-motion': {
    id: 'framer-motion',
    title: 'Framer Motion',
    tagline: 'A production-ready motion library for React',
    description: 'Effortless animations that make your app feel premium. Declarative API, gestures, layout animations, and scroll-driven effects — all in React.',
    longDescription: [
      'Framer Motion is a simple yet powerful motion library for React. It provides a declarative API that makes it easy to create complex animations, gestures, and scroll-driven effects. Whether you\'re adding a subtle hover effect or building a full page transition system, Framer Motion handles the complexity.',
      'The library shines with features like layout animations (elements that smoothly animate when their position changes), shared layout animations, scroll-linked animations, and gesture support. The motion component wraps any element and adds animation superpowers with a clean, props-based API.',
    ],
    whyRecommend: 'Framer Motion is the easiest way to add polished animations to React apps. The API is incredibly intuitive — if you know React, you know Framer Motion. Good animations make apps feel more responsive and premium, and this library makes that achievable without being a CSS animation expert.',
    iconColor: '#0055FF',
    domain: 'frontend',
    tags: ['Animation', 'React', 'Gestures'],
    overallScore: 82,
    grade: 'A',
    securityEase: {
      score: 88,
      evidence: [
        'Declarative API — if you know React, you know Framer Motion',
        'Excellent documentation with interactive examples',
        'TypeScript support with full prop type inference',
      ],
    },
    innovation: {
      score: 85,
      evidence: [
        'Layout animations are a genuinely unique and magical feature',
        'Shared element transitions between pages',
        'Scroll-driven animations with useScroll hook',
      ],
    },
    communityVitality: {
      score: 78,
      evidence: [
        '24K+ GitHub stars with strong React community adoption',
        'Framer (the company) actively maintains and promotes it',
        'Widely used in portfolio sites and product demos',
      ],
    },
    blendability: {
      score: 76,
      evidence: [
        'Works with any React project (Next.js, Vite, Remix)',
        'Framer provides templates and components built with it',
        'Smaller ecosystem than main frameworks but well-integrated',
      ],
    },
    business: {
      score: 70,
      evidence: [
        'Framer (company) uses it to power their design tool',
        'Premium feel from animations improves user engagement',
        'Free MIT license with no commercial restrictions',
      ],
    },
    aiNative: {
      score: 60,
      evidence: [
        'Great for animating AI-generated content transitions',
        'AI coding assistants generate Framer Motion code well',
        'Not AI-specific but enhances AI-powered UI experiences',
      ],
    },
    githubStars: '24K',
    githubForks: '800',
    latestRelease: 'v11.3.0',
    license: 'MIT',
    language: 'TypeScript',
    lastUpdated: '1 week ago',
    teamSize: '10+',
    funding: 'Framer',
    installCommand: 'npm install framer-motion',
    githubUrl: 'https://github.com/framer/motion',
    showcase: [
      {
        title: 'Page Transitions',
        author: 'by UI Designer',
        description: 'Smooth route transitions with AnimatePresence.',
        gradient: 'linear-gradient(135deg, #0055FF 0%, #3377FF 100%)',
      },
      {
        title: 'Gesture Carousel',
        author: 'by Frontend Dev',
        description: 'Draggable image carousel with spring physics.',
        gradient: 'linear-gradient(135deg, #E07A5F 0%, #F4A261 100%)',
      },
      {
        title: 'Scroll Parallax',
        author: 'by Creative Dev',
        description: 'Scroll-driven animations with useScroll and useTransform.',
        gradient: 'linear-gradient(135deg, #81B29A 0%, #A8D5BA 100%)',
      },
      {
        title: 'Layout Animation Grid',
        author: 'by Interaction Designer',
        description: 'Masonry grid with smooth reordering animations.',
        gradient: 'linear-gradient(135deg, #B8A9C9 0%, #D4C8E0 100%)',
      },
    ],
    relatedIds: ['react', 'shadcn-ui', 'threejs'],
  },
  'openai-sdk': {
    id: 'openai-sdk',
    title: 'OpenAI SDK',
    tagline: 'The official SDK for OpenAI\'s API',
    description: 'The simplest way to integrate GPT-4, DALL-E, and Whisper into your application. Type-safe, well-documented, and maintained by OpenAI themselves.',
    longDescription: [
      'The OpenAI SDK provides convenient access to the OpenAI REST API from any TypeScript or Python application. It includes type definitions for all request parameters and response fields, streaming support for real-time responses, and helpers for common patterns like chat completions and function calling.',
      'The SDK handles authentication, request retries, error handling, and streaming automatically. Whether you\'re building a chatbot, generating images with DALL-E, or transcribing audio with Whisper, the SDK provides a clean, idiomatic interface to OpenAI\'s powerful models.',
    ],
    whyRecommend: 'If you\'re building anything with OpenAI\'s API, this SDK saves you hours of boilerplate. The TypeScript support means you get full autocomplete for every parameter, and the streaming helpers make building chat UIs trivial. It\'s the official SDK, so it\'s always up to date with the latest API features.',
    iconColor: '#10A37F',
    domain: 'aiml',
    tags: ['AI', 'OpenAI', 'SDK'],
    overallScore: 80,
    grade: 'A',
    securityEase: {
      score: 88,
      evidence: [
        'Official SDK maintained by OpenAI — always up to date',
        'Full TypeScript types for all API parameters and responses',
        'Built-in retry logic, error handling, and request timeouts',
      ],
    },
    innovation: {
      score: 75,
      evidence: [
        'Structured outputs with JSON schema validation',
        'Streaming helpers for real-time chat UIs',
        'Function calling enables tool-augmented AI applications',
      ],
    },
    communityVitality: {
      score: 78,
      evidence: [
        '14K+ GitHub stars with rapid release cadence',
        'Official OpenAI support and maintenance',
        'Most-used AI SDK by a significant margin',
      ],
    },
    blendability: {
      score: 85,
      evidence: [
        'Works with Next.js, Express, Python Flask/Django, and more',
        'LangChain and LlamaIndex build on top of it',
        'Community wrappers for React, Vue, and Svelte streaming',
      ],
    },
    business: {
      score: 82,
      evidence: [
        'OpenAI\'s API revenue depends on excellent SDK experience',
        'Enables entire categories of AI-powered products',
        'Usage-based pricing aligns with business growth',
      ],
    },
    aiNative: {
      score: 98,
      evidence: [
        'The primary interface to the most capable LLMs available',
        'Native support for GPT-4, GPT-4o, DALL-E, and Whisper',
        'Function calling and structured outputs are AI-native patterns',
      ],
    },
    githubStars: '14K',
    githubForks: '1.5K',
    latestRelease: 'v4.55.0',
    license: 'Apache-2.0',
    language: 'TypeScript',
    lastUpdated: '3 days ago',
    teamSize: '20+',
    funding: 'OpenAI',
    installCommand: 'npm install openai',
    githubUrl: 'https://github.com/openai/openai-node',
    showcase: [
      {
        title: 'AI Chatbot',
        author: 'by AI Developer',
        description: 'Streaming chat interface with conversation history.',
        gradient: 'linear-gradient(135deg, #10A37F 0%, #3DBA9F 100%)',
      },
      {
        title: 'Image Generator',
        author: 'by Creative Dev',
        description: 'DALL-E integration with prompt engineering and gallery.',
        gradient: 'linear-gradient(135deg, #E9C46A 0%, #F4E285 100%)',
      },
      {
        title: 'Code Review Assistant',
        author: 'by DevOps',
        description: 'Automated PR review with GPT-4 function calling.',
        gradient: 'linear-gradient(135deg, #5E81AC 0%, #88A4C8 100%)',
      },
      {
        title: 'Voice Transcription',
        author: 'by Audio Engineer',
        description: 'Whisper-powered speech-to-text with real-time streaming.',
        gradient: 'linear-gradient(135deg, #81B29A 0%, #A8D5BA 100%)',
      },
    ],
    relatedIds: ['langchain', 'pytorch', 'supabase'],
  },
}

export function getProjectById(id: string): ProjectDetailData | undefined {
  return projectDetails[id]
}
