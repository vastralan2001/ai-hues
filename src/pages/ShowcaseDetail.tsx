import { useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Users,
  DollarSign,
  Zap,
  Wrench,
} from 'lucide-react'

/* ------------------------------------------------------------------ */
/*  Story data                                                          */
/* ------------------------------------------------------------------ */

const featuredStory = {
  id: 0,
  projectName: 'PetPals',
  tagline: 'A Community for Pet Owners',
  builderName: 'Sarah K.',
  builderRole: 'Non-technical founder, Austin TX',
  quote:
    'I had zero coding experience but knew exactly what I wanted to build. AI_Hues pointed me to Supabase and Next.js, and I had my MVP in 3 weeks.',
  tools: ['Next.js', 'Supabase', 'Tailwind CSS', 'Vercel'],
  metrics: [
    { label: 'Active Users', value: '10K' },
    { label: 'Hosting Cost', value: '$0' },
    { label: 'Time to MVP', value: '3 weeks' },
  ],
  image: '/showcase-project-1.jpg',
  category: 'SaaS',
}

const stories = [
  {
    id: 1,
    projectName: 'Notion Clone',
    builderName: 'Marco Delgado',
    builderRole: 'Designer turned indie hacker',
    description:
      'Built a lightweight collaborative workspace using Astro for static pages and real-time sync via Supabase. Launched on Product Hunt and hit 2K users in the first week.',
    tools: ['Astro', 'Supabase', 'Tailwind CSS'],
    category: 'SaaS',
    image: '/showcase-project-2.jpg',
  },
  {
    id: 2,
    projectName: 'ShopLocal',
    builderName: 'Jen Liang',
    builderRole: 'Former teacher, now shop owner',
    description:
      'Created a local marketplace connecting small businesses with nearby customers. Used Next.js for SEO and Stripe for payments — no backend team needed.',
    tools: ['Next.js', 'Stripe', 'Vercel'],
    category: 'E-Commerce',
    image: '/showcase-project-3.jpg',
  },
  {
    id: 3,
    projectName: 'FitTrack',
    builderName: 'Alex Rivera',
    builderRole: 'Product manager, fitness enthusiast',
    description:
      'A mobile-first fitness tracking app that lets users log workouts and share progress with friends. Built with React Native and Firebase for real-time data.',
    tools: ['React Native', 'Firebase', 'Expo'],
    category: 'Mobile',
    image: '/showcase-builder-1.jpg',
  },
  {
    id: 4,
    projectName: 'DevBlog',
    builderName: 'Priya Sharma',
    builderRole: 'Technical consultant',
    description:
      'A developer-focused blogging platform with markdown support, syntax highlighting, and newsletter subscriptions. Deployed on Cloudflare Pages for edge performance.',
    tools: ['11ty', 'Cloudflare', 'Directus'],
    category: 'DevTools',
    image: '/showcase-builder-2.jpg',
  },
  {
    id: 5,
    projectName: 'TaskMaster',
    builderName: 'Tom Whitfield',
    builderRole: 'Writer & productivity coach',
    description:
      'A task management tool with AI-powered prioritization. Uses LangChain to analyze task descriptions and suggest deadlines based on complexity and dependencies.',
    tools: ['LangChain', 'Next.js', 'Prisma'],
    category: 'AI',
    image: '/showcase-builder-3.jpg',
  },
  {
    id: 6,
    projectName: 'PetPals',
    builderName: 'Sarah Kim',
    builderRole: 'Non-technical founder',
    description:
      'A social platform for pet owners to share photos, find local vets, and organize playdates. Built entirely with open-source tools over a single weekend.',
    tools: ['Next.js', 'Supabase', 'Vercel'],
    category: 'SaaS',
    image: '/showcase-project-1.jpg',
  },
  {
    id: 7,
    projectName: 'FinanceFlow',
    builderName: 'Lisa Martinez',
    builderRole: 'Artist & financial planner',
    description:
      'A personal finance dashboard with beautiful visualizations and automated bank imports. Helps creatives track income from multiple freelance sources.',
    tools: ['Payload CMS', 'PostgreSQL', 'Next.js'],
    category: 'SaaS',
    image: '/showcase-project-2.jpg',
  },
  {
    id: 8,
    projectName: 'DesignSync',
    builderName: 'James Okonkwo',
    builderRole: 'UX designer, remote team lead',
    description:
      'A design handoff tool that converts Figma files into React components automatically. Integrates with GitHub for seamless developer handoff.',
    tools: ['React', 'GitHub API', 'Docker'],
    category: 'DevTools',
    image: '/showcase-project-3.jpg',
  },
]

const allStories = [featuredStory, ...stories]

/* ------------------------------------------------------------------ */
/*  Metric icon mapping                                                   */
/* ------------------------------------------------------------------ */

function MetricIcon({ label }: { label: string }) {
  if (label.toLowerCase().includes('user'))
    return <Users className="w-5 h-5" />
  if (label.toLowerCase().includes('cost') || label.toLowerCase().includes('hosting'))
    return <DollarSign className="w-5 h-5" />
  if (label.toLowerCase().includes('time'))
    return <Clock className="w-5 h-5" />
  return <Zap className="w-5 h-5" />
}

/* ------------------------------------------------------------------ */
/*  Tool descriptions                                                    */
/* ------------------------------------------------------------------ */

const toolDescriptions: Record<string, string> = {
  'Next.js': 'Chosen for its server-side rendering, API routes, and excellent developer experience. Perfect for SEO-friendly pages and rapid development.',
  'Supabase': 'An open-source Firebase alternative that provides authentication, real-time database, and storage — all with PostgreSQL under the hood.',
  'Tailwind CSS': 'A utility-first CSS framework that made it easy to build a beautiful, responsive UI without writing custom stylesheets.',
  'Vercel': 'Zero-config deployment platform with automatic previews, edge network, and seamless Next.js integration.',
  'Astro': 'A static site generator that ships zero JavaScript by default, resulting in blazing-fast page loads.',
  'Stripe': 'The industry standard for payment processing. Easy integration, secure checkout, and comprehensive developer docs.',
  'React Native': 'Build native mobile apps using React. One codebase for both iOS and Android, with truly native performance.',
  'Firebase': 'Google\'s backend-as-a-service offering real-time database, authentication, and hosting out of the box.',
  'Expo': 'A framework and platform for universal React applications that streamlines development and deployment.',
  '11ty': 'A simpler static site generator that transforms templates into fast, modern websites with minimal configuration.',
  'Cloudflare': 'Edge computing platform that delivers content from 300+ data centers worldwide for sub-millisecond latency.',
  'Directus': 'An open-source data platform that turns any SQL database into an API and provides a beautiful admin interface.',
  'LangChain': 'A framework for building applications powered by large language models, enabling intelligent task automation.',
  'Prisma': 'Next-generation ORM for Node.js and TypeScript with type-safe database queries and automatic migrations.',
  'Payload CMS': 'A headless CMS built on Node.js with a beautiful admin UI, powerful content modeling, and GraphQL support.',
  'PostgreSQL': 'The world\'s most advanced open-source relational database, known for reliability and feature robustness.',
  'React': 'The most popular JavaScript library for building user interfaces, with a massive ecosystem and community.',
  'GitHub API': 'Enables seamless integration with the world\'s largest code hosting platform for automated workflows.',
  'Docker': 'Containerization platform that ensures consistent environments across development, staging, and production.',
}

/* ------------------------------------------------------------------ */
/*  Full story contents                                                  */
/* ------------------------------------------------------------------ */

const storyContents: Record<number, string> = {
  0: `<p>When Sarah first had the idea for PetPals, she was walking her golden retriever through a park in Austin, watching dozens of pet owners interact with each other. She noticed how people naturally gravitated toward conversations about their pets — sharing tips about local vets, recommending groomers, and setting up informal playdates. It struck her that there should be an app for this kind of community.</p>

<p>The only problem? Sarah had never written a line of code in her life. She had spent ten years in marketing and knew how to build a brand, design user experiences, and grow a community. But turning her vision into a working product felt like an insurmountable barrier. She had spoken to three development agencies, all of whom quoted timelines of 4-6 months and budgets starting at $80,000.</p>

<p>That is when she discovered AI_Hues. She described her idea — a social platform where pet owners could create profiles for their pets, share photos, find local veterinary services, and organize meetups. The AI recommended Next.js for the frontend (because of its excellent image optimization and SEO capabilities), Supabase for the backend (providing authentication, database, and storage in one), and Vercel for effortless deployment.</p>

<p>Sarah followed the guided tutorials step by step. The AI helped her scaffold the project, set up authentication, and design the database schema. When she got stuck on the image upload feature, the community suggested using Supabase Storage with automatic resizing. Within three weeks, she had a working MVP with user profiles, photo feeds, and a vet directory.</p>

<p>She launched PetPals on a Monday morning. By Friday, she had 500 users — all organic growth from local pet owner Facebook groups. Within three months, the platform hit 10,000 active users. The best part? Her hosting bill stayed at exactly $0 thanks to Vercel\'s generous free tier and Supabase\'s startup credits. Sarah\'s story has become one of our most inspiring examples of what is possible when the right tools meet a determined founder.</p>`,

  1: `<p>Marco had been designing digital products for over a decade when he started feeling the itch to build something of his own. As a senior product designer at a tech company, he was intimately familiar with tools like Notion, but always felt there was room for a lighter, faster alternative focused on small teams. He wanted something that loaded instantly, worked offline, and synced seamlessly across devices.</p>

<p>His technical skills were limited to HTML and CSS — enough to prototype interfaces, but not enough to build a production application with real-time collaboration. He had heard about the JAMstack ecosystem and was curious whether modern tools could bridge the gap between his design skills and a shipped product.</p>

<p>Marco turned to AI_Hues to find the right stack for his vision. The AI recommended Astro as the foundation — a static site generator that ships zero JavaScript by default, which meant pages would load incredibly fast. For real-time collaboration, Supabase provided the perfect backend with its PostgreSQL database and automatic real-time subscriptions. Tailwind CSS completed the stack, letting Marco translate his design vision into a polished UI with utility classes he could learn quickly.</p>

<p>The build process took six weeks of evenings and weekends. Marco leveraged his design expertise to create a beautiful, minimal interface that users immediately loved. He integrated the TipTap editor for rich text, used Supabase\'s row-level security for data protection, and implemented optimistic UI updates for a snappy user experience.</p>

<p>Launch day on Product Hunt was nerve-wracking, but the response exceeded all expectations. The project hit #2 Product of the Day and gained 2,000 users in the first week alone. Small teams and freelancers particularly loved the simplicity compared to heavier alternatives. Today, Marco\'s Notion alternative serves over 15,000 users and generates $3,000/month in premium subscriptions — a dream come true for a designer turned indie hacker.</p>`,

  2: `<p>Jen Liang spent twelve years teaching middle school English before deciding to make a change. When the pandemic hit, she noticed how many local small businesses in her neighborhood were struggling to reach customers online. She had an idea: create a simple marketplace where locals could discover nearby shops, restaurants, and services — all in one place.</p>

<p>The challenge was that Jen had no technical background and a very limited budget. She had saved $5,000 to start her new venture, but that would not go far if she needed to hire developers. She started learning JavaScript on her own, spending early mornings and late nights working through online courses. After three months, she felt ready to build something real.</p>

<p>Jen used AI_Hues to plan her stack. The AI recommended Next.js for its built-in SEO capabilities — critical for a marketplace that needed to rank in local search results. Stripe was the obvious choice for payment processing, with its robust APIs and comprehensive documentation. Vercel handled deployment with zero configuration, letting Jen focus on building features rather than managing infrastructure.</p>

<p>Building ShopLocal took about two months of dedicated work. Jen implemented vendor profiles, product listings, a search function with location filtering, and a checkout flow powered by Stripe Connect. The most rewarding part was watching local business owners light up when they saw their products listed online for the first time.</p>

<p>She launched with 25 local businesses in her neighborhood. Within six months, ShopLocal had grown to 200 vendors and was processing $40,000 in monthly transactions. Jen had gone from teacher to tech entrepreneur, proving that with the right tools and enough determination, anyone can build a successful online business.</p>`,

  3: `<p>Alex Rivera was a product manager by day and a fitness enthusiast by night. He had tried every workout tracking app on the market, but none of them quite fit his needs. He wanted something simple enough for casual gym-goers but powerful enough for serious athletes — something that let you log workouts quickly, track progress over time, and share achievements with friends.</p>

<p>With a background in product management, Alex knew exactly what features he wanted and how the user experience should flow. He had basic programming knowledge from his computer science minor in college, but had never built a mobile app. The mobile development landscape felt overwhelming — should he learn Swift for iOS and Kotlin for Android, or was there a better way?</p>

<p>AI_Hues helped Alex navigate the cross-platform development world. The AI recommended React Native, which let him build for both iOS and Android using the JavaScript he already knew. Firebase provided the backend infrastructure — real-time database for workout data, authentication for user accounts, and cloud functions for server-side logic. Expo streamlined the entire development process with its managed workflow and over-the-air updates.</p>

<p>Building FitTrack took about ten weeks of focused development. Alex started with the core workout logger, then added progress charts using React Native charting libraries, social features for following friends and sharing workouts, and a leaderboard to encourage friendly competition. The Firebase real-time sync meant users could start a workout on their phone and finish it on their tablet seamlessly.</p>

<p>The app launched on both app stores simultaneously and gained 5,000 downloads in the first month. Fitness communities on Reddit and Discord embraced the social features, creating a viral loop where users invited friends to compete on leaderboards. Today, FitTrack has 35,000 active users and Alex is working on premium features to monetize his growing user base.</p>`,

  4: `<p>Priya Sharma had been a technical consultant for fifteen years, helping enterprises navigate their technology choices. Throughout her career, she had maintained a personal blog to share her insights, but was never satisfied with the available platforms. WordPress felt bloated, Medium took ownership of her content, and static site generators lacked dynamic features. She dreamed of a developer-focused blogging platform that combined the best of all worlds.</p>

<p>Her vision for DevBlog was specific: markdown support with live preview, syntax highlighting for code blocks, newsletter subscription management, and fast page loads. As an experienced technologist, Priya could have built this with any number of tools, but she wanted to demonstrate that a lean, modern stack could deliver professional results.</p>

<p>She used AI_Hues to validate her architecture choices. The AI recommended 11ty (Eleventy) for static site generation — simple, flexible, and incredibly fast. Cloudflare Pages provided edge deployment from 300+ locations, ensuring sub-second load times globally. Directus served as the headless CMS, giving Priya a beautiful admin interface for content management while outputting clean APIs for the static build process.</p>

<p>The build took four weeks of weekend work. Priya created a custom 11ty theme optimized for technical content, integrated Prism.js for syntax highlighting, built a newsletter subscription system using Cloudflare Workers and a mailing list API, and implemented an RSS feed generator. The result was a blazing-fast blog platform that scored 100/100 on all Lighthouse metrics.</p>

<p>DevBlog launched as an open-source project on GitHub and quickly gained traction in the developer community. Within two months, it had 2,000 stars and was being used by hundreds of developers for their personal blogs. Priya\'s project proved that sometimes the best tools are the simplest ones — and that great developer experience is a feature, not an afterthought.</p>`,

  5: `<p>Tom Whitfield had built his career helping people be more productive. As a writer and productivity coach, he had worked with thousands of clients who struggled with task management. The common problem he observed was not that people did not have enough tools — it was that their tools were not smart enough to help them prioritize. He envisioned a task manager that could analyze your tasks and suggest which ones to tackle first.</p>

<p>The emergence of large language models opened up possibilities that did not exist before. Tom wondered: could AI analyze task descriptions, understand dependencies and urgency, and recommend an optimal order of execution? He had some coding experience from building simple websites, but implementing AI features felt like uncharted territory.</p>

<p>AI_Hues guided Tom toward LangChain — a framework that makes it easy to build applications with large language models. Next.js provided the full-stack foundation with API routes for AI processing and server-side rendering for a fast UI. Prisma served as the type-safe ORM for database operations, making it easy to query and update task data without writing raw SQL.</p>

<p>Building TaskMaster was a journey of discovery. Tom started with a basic task CRUD application, then integrated LangChain to analyze task descriptions. He built a scoring algorithm that considered factors like deadline proximity, task complexity, dependency chains, and user energy levels. The AI would suggest daily priorities and even estimate how long each task would take based on historical data.</p>

<p>Productivity influencers on YouTube and Twitter discovered TaskMaster and fell in love with the AI prioritization feature. The app gained 8,000 users in the first month, with many users reporting significant improvements in their daily output. Tom is now expanding the platform with team collaboration features, turning his coaching expertise into a scalable product.</p>`,

  6: `<p>Sarah Kim had an idea that came from a very personal place. After adopting a rescue puppy, she found herself overwhelmed by the advice scattered across dozens of Facebook groups, Reddit communities, and outdated forums. She wanted one place where pet owners could connect, share photos, find trusted vets, and organize playdates — a platform built specifically for the pet owner community.</p>

<p>What made Sarah\'s story remarkable was that she had absolutely no technical background. She had worked in human resources for eight years and her entire coding experience consisted of a single HTML course she took in college. But she was determined not to let that stop her. She started learning JavaScript on weekends, using free online resources and following along with tutorial videos.</p>

<p>After three months of self-study, Sarah felt ready to build her MVP. She used AI_Hues to find the right tools for her skill level. The AI recommended Next.js for its excellent documentation and large community, Supabase for its all-in-one backend that eliminated the need to configure multiple services, and Vercel for its one-click deployments. The AI even helped her scaffold the initial project structure.</p>

<p>Sarah built PetPals over a single long weekend, fueled by coffee and determination. She implemented user authentication, pet profiles with photo uploads, a vet directory with ratings and reviews, and a playdate organizer. When she got stuck, the AI_Hues community pointed her toward helpful resources and code examples. By Monday morning, she had a working product.</p>

<p>She shared PetPals in a local pet owner Facebook group and the response was immediate. Within 48 hours, she had 500 signups. Within a month, the platform had 5,000 active users. Pet owners loved having a dedicated space that was not diluted by other social media noise. Sarah\'s story has inspired hundreds of other non-technical founders to take the leap and build their own products.</p>`,

  7: `<p>Lisa Martinez lived a double life. By day, she was a financial planner helping creatives organize their finances. By night, she was a mixed-media artist selling her work online. This unique perspective gave her a deep understanding of the financial challenges that artists, musicians, writers, and designers face — irregular income, multiple revenue streams, and tax complexity that traditional finance apps simply do not handle well.</p>

<p>She envisioned a personal finance dashboard that was as beautiful as it was functional. Something that understood the creative lifestyle — tracking income from Etsy sales, Patreon subscriptions, freelance gigs, and gallery shows all in one place. Most finance tools assumed a steady paycheck; Lisa wanted to build something for the rest of us.</p>

<p>Lisa had taught herself to code during the pandemic and was comfortable with JavaScript and React. She used AI_Hues to architect her finance stack. The AI recommended Payload CMS for its powerful content modeling capabilities — perfect for representing complex financial data structures. PostgreSQL provided the reliable, transactional database needed for financial records. Next.js handled the frontend with its excellent data fetching and React-based development model.</p>

<p>Building FinanceFlow took about eight weeks. Lisa created beautiful D3.js visualizations for income breakdowns and spending trends, built automatic bank import functionality using Plaid integration, and implemented tax estimation features tailored for freelancers. The design was stunning — warm colors, organic shapes, and a user experience that felt more like a creative tool than a finance app.</p>

<p>She launched FinanceFlow in creative communities on Discord and Instagram. The response was overwhelming — creatives who had never found a finance tool that "got" them finally had a solution. Within four months, FinanceFlow had 6,000 users and Lisa was featured in several design and finance publications. She had turned her dual expertise into a product that served an underserved community.</p>`,

  8: `<p>James Okonkwo led a distributed UX design team at a growing tech company. His biggest frustration was the handoff process between designers and developers. His team would spend weeks perfecting Figma files, only for developers to interpret the designs differently, implement inconsistent spacing, and miss subtle interaction details. The feedback loop was slow, painful, and expensive.</p>

<p>He dreamed of a tool that could bridge this gap — something that automatically converted Figma designs into production-ready React components. No more manual translation, no more pixel-pushing, no more "it looks different on the website" conversations. If designers could see their work instantly transformed into code, the entire workflow would change.</p>

<p>James was a designer first, but had learned enough React to be dangerous. He used AI_Hues to explore the technical feasibility of his idea. The AI recommended React for the component library, the Figma API for design extraction, and the GitHub API for seamless code integration. Docker tied everything together, ensuring the conversion service ran consistently across environments.</p>

<p>The technical challenge was significant. James spent three months building the Figma-to-React conversion engine, handling everything from layout structures to typography scales, color tokens, and responsive breakpoints. He built a plugin that designers could run directly in Figma, and a web app where developers could review, customize, and export the generated components to their GitHub repositories.</p>

<p>DesignSync launched as a beta and was immediately adopted by three companies in James\'s network. Word spread quickly in design communities — here was a tool that actually understood both design and code. Within six months, 200 design teams were using DesignSync, saving an estimated 10+ hours per week on handoff tasks. James had turned his biggest professional frustration into a thriving product.</p>`,
}

/* ------------------------------------------------------------------ */
/*  Easing curves                                                       */
/* ------------------------------------------------------------------ */

const easeOutExpo: [number, number, number, number] = [0.19, 1, 0.22, 1]
const easeSmooth: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94]
const easeBounce: [number, number, number, number] = [0.34, 1.56, 0.64, 1]

/* ------------------------------------------------------------------ */
/*  Component                                                           */
/* ------------------------------------------------------------------ */

export default function ShowcaseDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const storyId = parseInt(id ?? '0', 10)
  const story = allStories.find((s) => s.id === storyId) ?? featuredStory

  /* Related stories (different ones, excluding current) */
  const relatedStories = useMemo(() => {
    return allStories.filter((s) => s.id !== story.id).slice(0, 3)
  }, [story.id])

  const contentHtml = storyContents[story.id] ?? storyContents[0]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="bg-warm-off-white min-h-screen"
    >
      {/* ========== HERO BANNER ========== */}
      <section className="relative w-full h-[360px] md:h-[480px] lg:h-[520px] overflow-hidden">
        <img
          src={story.image}
          alt={story.projectName}
          className="w-full h-full object-cover"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />

        {/* Top nav bar inside hero */}
        <div className="absolute top-0 left-0 right-0 z-10">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
            <button
              onClick={() => navigate('/showcase')}
              className="inline-flex items-center gap-2 text-white/80 hover:text-white text-body-sm font-medium transition-colors duration-200"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Showcase
            </button>
          </div>
        </div>

        {/* Title overlay */}
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pb-8 md:pb-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: easeOutExpo }}
            >
              {/* Category badge */}
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-full bg-warm-coral text-white text-caption font-medium">
                  {story.category}
                </span>
                <span className="text-caption text-white/70 flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5" />
                  Builder Story
                </span>
              </div>

              <h1 className="text-display-md text-white max-w-[800px]">
                {(story as typeof featuredStory).tagline
                  ? `${(story as typeof featuredStory).projectName} — ${(story as typeof featuredStory).tagline}`
                  : story.projectName}
              </h1>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========== CONTENT AREA ========== */}
      <section className="py-10 md:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
            {/* ---- LEFT COLUMN: Story Content (~65%) ---- */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: easeOutExpo }}
              className="w-full lg:w-[65%]"
            >
              {/* Breadcrumb */}
              <nav className="mb-6">
                <ol className="flex items-center gap-2 text-body-sm">
                  <li>
                    <button
                      onClick={() => navigate('/showcase')}
                      className="text-warm-coral hover:text-coral-hover transition-colors duration-200 font-medium"
                    >
                      Showcase
                    </button>
                  </li>
                  <li className="text-light-gray">/</li>
                  <li className="text-muted-charcoal">{story.category}</li>
                </ol>
              </nav>

              {/* Builder info */}
              <div className="flex items-center gap-4 mb-8 pb-8 border-b border-pale-gray">
                <div className="w-12 h-12 rounded-full bg-warm-coral/20 flex items-center justify-center text-warm-coral font-heading font-semibold text-[16px]">
                  {story.builderName.charAt(0)}
                </div>
                <div>
                  <p className="text-body text-charcoal font-medium">
                    {story.builderName}
                  </p>
                  <p className="text-caption text-light-gray">
                    {story.builderRole}
                  </p>
                </div>
              </div>

              {/* Story Body */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2, ease: easeSmooth }}
                className="article-body text-body text-muted-charcoal space-y-5 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: contentHtml }}
              />
            </motion.div>

            {/* ---- RIGHT COLUMN: Sidebar (~35%) ---- */}
            <aside className="w-full lg:w-[35%] space-y-8">
              {/* Builder Card with Quote */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.25, ease: easeOutExpo }}
                className="bg-white rounded-[16px] p-6 shadow-card"
              >
                <h3 className="text-label text-light-gray mb-4">
                  About the Builder
                </h3>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-14 h-14 rounded-full bg-warm-coral/15 flex items-center justify-center text-warm-coral font-heading font-semibold text-[18px]">
                    {story.builderName.charAt(0)}
                  </div>
                  <div>
                    <p className="text-body text-charcoal font-medium">
                      {story.builderName}
                    </p>
                    <p className="text-caption text-light-gray">
                      {story.builderRole}
                    </p>
                  </div>
                </div>
                {'quote' in story && story.quote && (
                  <blockquote className="border-l-[3px] border-warm-coral pl-4 py-1 italic text-body-sm text-muted-charcoal bg-warm-off-white rounded-r-lg pr-3">
                    &ldquo;{story.quote}&rdquo;
                  </blockquote>
                )}
              </motion.div>

              {/* Metrics Card */}
              {'metrics' in story && story.metrics && (
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.35, ease: easeOutExpo }}
                  className="bg-white rounded-[16px] p-6 shadow-card"
                >
                  <h3 className="text-label text-light-gray mb-4">
                    Key Results
                  </h3>
                  <div className="space-y-4">
                    {story.metrics.map((m, i) => (
                      <motion.div
                        key={m.label}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.4,
                          delay: 0.4 + i * 0.1,
                          ease: easeSmooth,
                        }}
                        className="flex items-center gap-3"
                      >
                        <div className="w-10 h-10 rounded-xl bg-warm-coral/10 flex items-center justify-center text-warm-coral">
                          <MetricIcon label={m.label} />
                        </div>
                        <div>
                          <p className="text-mono text-[20px] font-semibold text-charcoal leading-tight">
                            {m.value}
                          </p>
                          <p className="text-caption text-light-gray">
                            {m.label}
                          </p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Tech Stack */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.45, ease: easeOutExpo }}
                className="bg-white rounded-[16px] p-6 shadow-card"
              >
                <h3 className="text-label text-light-gray mb-4">
                  Tech Stack
                </h3>
                <div className="space-y-4">
                  {story.tools.map((tool, i) => (
                    <motion.div
                      key={tool}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.4,
                        delay: 0.5 + i * 0.08,
                        ease: easeSmooth,
                      }}
                      className="flex items-start gap-3"
                    >
                      <div className="w-8 h-8 rounded-lg bg-soft-cream border border-pale-gray flex items-center justify-center text-warm-coral shrink-0 mt-0.5">
                        <Wrench className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <p className="text-body-sm text-charcoal font-medium">
                          {tool}
                        </p>
                        <p className="text-caption text-light-gray leading-relaxed mt-0.5">
                          {toolDescriptions[tool] ??
                            'A carefully chosen tool that fit the project requirements perfectly.'}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Share */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.55, ease: easeOutExpo }}
                className="bg-white rounded-[16px] p-6 shadow-card"
              >
                <h3 className="text-label text-light-gray mb-4">
                  Share This Story
                </h3>
                <p className="text-body-sm text-muted-charcoal mb-4">
                  Inspire others by sharing this builder story.
                </p>
                <button
                  onClick={() => {
                    if (navigator.share) {
                      navigator.share({
                        title: `${story.projectName} — Builder Story`,
                        text: `Check out how ${story.builderName} built ${story.projectName}!`,
                        url: window.location.href,
                      })
                    } else {
                      navigator.clipboard.writeText(window.location.href)
                    }
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-warm-coral/10 text-warm-coral hover:bg-warm-coral/20 transition-all duration-200 text-body-sm font-medium"
                >
                  <Zap className="w-4 h-4" />
                  Share Story
                </button>
              </motion.div>
            </aside>
          </div>
        </div>
      </section>

      {/* ========== RELATED STORIES ========== */}
      <section className="py-16 md:py-24 bg-soft-cream">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: easeOutExpo }}
            className="mb-10"
          >
            <h2 className="text-h2 text-charcoal">
              More Builder Stories
            </h2>
            <p className="text-body text-muted-charcoal mt-2">
              Get inspired by more projects from the community.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedStories.map((rs, index) => (
              <motion.div
                key={rs.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: easeSmooth,
                }}
                onClick={() => navigate(`/showcase/${rs.id}`)}
                className="group bg-white rounded-[20px] overflow-hidden shadow-showcase hover:shadow-showcase-hover transition-all duration-300 hover:-translate-y-[2px] cursor-pointer"
              >
                <div className="overflow-hidden aspect-[16/10]">
                  <img
                    src={rs.image}
                    alt={rs.projectName}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-warm-coral/10 text-warm-coral text-caption font-medium">
                      {rs.category}
                    </span>
                  </div>
                  <h3 className="text-h4 text-charcoal group-hover:text-warm-coral transition-colors duration-200">
                    {rs.projectName}
                  </h3>
                  <p className="text-body-sm text-muted-charcoal line-clamp-2">
                    {'description' in rs ? rs.description : rs.quote}
                  </p>
                  <div className="flex items-center gap-2 mt-2 pt-2 border-t border-pale-gray">
                    <div className="w-6 h-6 rounded-full bg-warm-coral/15 flex items-center justify-center text-warm-coral font-heading font-semibold text-[10px]">
                      {rs.builderName.charAt(0)}
                    </div>
                    <span className="text-caption text-light-gray">
                      {rs.builderName}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CTA ========== */}
      <section className="py-16 md:py-24 bg-charcoal">
        <div className="max-w-[700px] mx-auto px-4 sm:px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: easeOutExpo }}
            className="text-display-md text-white"
          >
            Build Your Story
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="text-body-lg text-[#B0B0B0] mt-4 max-w-[500px] mx-auto"
          >
            Every project starts with a single step. Tell us your idea and we will
            help you find the perfect open-source stack to bring it to life.
          </motion.p>
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: 0.2, ease: easeBounce }}
            whileHover={{
              y: -1,
              boxShadow: '0 0 20px rgba(224,122,95,0.3)',
            }}
            whileTap={{ y: 0 }}
            onClick={() => navigate('/blend')}
            className="mt-8 inline-flex items-center gap-2 bg-warm-coral text-white font-heading font-medium text-[16px] px-8 py-4 rounded-xl transition-colors duration-200 hover:bg-coral-hover"
          >
            Start Building
            <ArrowRight className="w-4 h-4" />
          </motion.button>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-caption text-light-gray mt-4"
          >
            Free to use · Open-source tools · Community support
          </motion.p>
        </div>
      </section>
    </motion.div>
  )
}
