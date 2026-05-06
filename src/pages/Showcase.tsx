import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Filter } from 'lucide-react'

const categories = ['All', 'SaaS', 'E-Commerce', 'Mobile', 'AI', 'DevTools']

const featuredStory = {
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
    image: '/showcase-project-2.jpg',
    category: 'SaaS',
  },
  {
    id: 2,
    projectName: 'ShopLocal',
    builderName: 'Jen Liang',
    builderRole: 'Former teacher, now shop owner',
    description:
      'Created a local marketplace connecting small businesses with nearby customers. Used Next.js for SEO and Stripe for payments — no backend team needed.',
    tools: ['Next.js', 'Stripe', 'Vercel'],
    image: '/showcase-project-3.jpg',
    category: 'E-Commerce',
  },
  {
    id: 3,
    projectName: 'FitTrack',
    builderName: 'Alex Rivera',
    builderRole: 'Product manager, fitness enthusiast',
    description:
      'A mobile-first fitness tracking app that lets users log workouts and share progress with friends. Built with React Native and Firebase for real-time data.',
    tools: ['React Native', 'Firebase', 'Expo'],
    image: '/showcase-builder-1.jpg',
    category: 'Mobile',
  },
  {
    id: 4,
    projectName: 'DevBlog',
    builderName: 'Priya Sharma',
    builderRole: 'Technical consultant',
    description:
      'A developer-focused blogging platform with markdown support, syntax highlighting, and newsletter subscriptions. Deployed on Cloudflare Pages for edge performance.',
    tools: ['11ty', 'Cloudflare', 'Directus'],
    image: '/showcase-builder-2.jpg',
    category: 'DevTools',
  },
  {
    id: 5,
    projectName: 'TaskMaster',
    builderName: 'Tom Whitfield',
    builderRole: 'Writer & productivity coach',
    description:
      'A task management tool with AI-powered prioritization. Uses LangChain to analyze task descriptions and suggest deadlines based on complexity and dependencies.',
    tools: ['LangChain', 'Next.js', 'Prisma'],
    image: '/showcase-builder-3.jpg',
    category: 'AI',
  },
  {
    id: 6,
    projectName: 'PetPals',
    builderName: 'Sarah Kim',
    builderRole: 'Non-technical founder',
    description:
      'A social platform for pet owners to share photos, find local vets, and organize playdates. Built entirely with open-source tools over a single weekend.',
    tools: ['Next.js', 'Supabase', 'Vercel'],
    image: '/showcase-project-1.jpg',
    category: 'SaaS',
  },
  {
    id: 7,
    projectName: 'FinanceFlow',
    builderName: 'Lisa Martinez',
    builderRole: 'Artist & financial planner',
    description:
      'A personal finance dashboard with beautiful visualizations and automated bank imports. Helps creatives track income from multiple freelance sources.',
    tools: ['Payload CMS', 'PostgreSQL', 'Next.js'],
    image: '/showcase-project-2.jpg',
    category: 'SaaS',
  },
  {
    id: 8,
    projectName: 'DesignSync',
    builderName: 'James Okonkwo',
    builderRole: 'UX designer, remote team lead',
    description:
      'A design handoff tool that converts Figma files into React components automatically. Integrates with GitHub for seamless developer handoff.',
    tools: ['React', 'GitHub API', 'Docker'],
    image: '/showcase-project-3.jpg',
    category: 'DevTools',
  },
]

const easeOutExpo: [number, number, number, number] = [0.19, 1, 0.22, 1]
const easeSmooth: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94]
const easeBounce: [number, number, number, number] = [0.34, 1.56, 0.64, 1]

export default function Showcase() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [statsVisible, setStatsVisible] = useState(false)
  const navigate = useNavigate()

  const filteredStories =
    activeCategory === 'All'
      ? stories
      : stories.filter((s) => s.category === activeCategory)

  useEffect(() => {
    const timer = setTimeout(() => setStatsVisible(true), 600)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="bg-warm-off-white">
      {/* Page Header */}
      <section className="pt-[120px] md:pt-[144px] pb-12 md:pb-16 border-b border-pale-gray">
        <div className="max-w-[800px] mx-auto px-4 sm:px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: easeOutExpo }}
            className="text-display-lg text-charcoal"
          >
            Builder Stories
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15, ease: easeOutExpo }}
            className="text-body-lg text-muted-charcoal max-w-[600px] mx-auto mt-5"
          >
            Real projects built with open-source tools. Get inspired.
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: statsVisible ? 1 : 0 }}
            transition={{ duration: 0.6 }}
            className="text-mono text-light-gray mt-6"
          >
            147 stories · 89 builders · 40+ countries
          </motion.p>
        </div>
      </section>

      {/* Featured Story */}
      <section className="py-16 md:py-24 bg-soft-cream">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: easeOutExpo }}
            className="flex flex-col lg:flex-row gap-10 lg:gap-14 items-center"
          >
            {/* Image */}
            <div className="w-full lg:w-[55%] overflow-hidden rounded-[20px]">
              <motion.img
                src={featuredStory.image}
                alt={featuredStory.projectName}
                className="w-full h-[300px] md:h-[400px] object-cover"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
              />
            </div>

            {/* Content */}
            <div className="w-full lg:w-[45%] flex flex-col gap-5">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-label text-warm-coral uppercase"
              >
                Featured Story
              </motion.span>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-h1 text-charcoal"
              >
                {featuredStory.projectName} — {featuredStory.tagline}
              </motion.h2>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex items-center gap-3"
              >
                <div className="w-12 h-12 rounded-full bg-warm-coral/20 flex items-center justify-center text-warm-coral font-heading font-semibold text-[16px]">
                  {featuredStory.builderName.charAt(0)}
                </div>
                <div>
                  <p className="text-body text-charcoal font-medium">
                    {featuredStory.builderName}
                  </p>
                  <p className="text-body-sm text-light-gray">
                    {featuredStory.builderRole}
                  </p>
                </div>
              </motion.div>

              <motion.blockquote
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="border-l-[3px] border-warm-coral pl-5 py-1 italic text-body-lg text-muted-charcoal"
              >
                "{featuredStory.quote}"
              </motion.blockquote>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="flex flex-wrap gap-2"
              >
                {featuredStory.tools.map((tool) => (
                  <span
                    key={tool}
                    className="px-4 py-2 rounded-full bg-warm-off-white border border-pale-gray text-body-sm text-muted-charcoal font-medium"
                  >
                    {tool}
                  </span>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="flex gap-8 pt-2"
              >
                {featuredStory.metrics.map((m) => (
                  <div key={m.label}>
                    <p className="text-mono text-[24px] font-semibold text-charcoal">
                      {m.value}
                    </p>
                    <p className="text-caption text-light-gray mt-1">
                      {m.label}
                    </p>
                  </div>
                ))}
              </motion.div>

              <motion.button
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.7 }}
                whileHover={{ y: -1, boxShadow: '0 4px 16px rgba(224,122,95,0.25)' }}
                whileTap={{ y: 0 }}
                onClick={() => navigate('/showcase/0')}
                className="mt-2 inline-flex items-center gap-2 self-start bg-warm-coral text-white font-heading font-medium text-[16px] px-7 py-3.5 rounded-xl transition-colors duration-200 hover:bg-coral-hover"
              >
                Read the full story
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Story Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-10 flex-wrap"
          >
            <span className="text-caption text-light-gray flex items-center gap-1.5 mr-1">
              <Filter className="w-3.5 h-3.5" />
              Filter by:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-body-sm font-medium transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-warm-coral text-white border border-warm-coral'
                    : 'bg-soft-cream text-muted-charcoal border border-pale-gray hover:border-warm-coral hover:text-warm-coral'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>

          {/* Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredStories.map((story, index) => (
                <motion.div
                  key={story.id}
                  layout
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20, scale: 0.95 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                    ease: easeSmooth,
                  }}
                  className="group bg-white rounded-[20px] overflow-hidden shadow-showcase hover:shadow-showcase-hover transition-all duration-300 hover:-translate-y-[2px]"
                >
                  {/* Image */}
                  <div className="overflow-hidden aspect-[16/10]">
                    <img
                      src={story.image}
                      alt={story.projectName}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col gap-3">
                    {/* Builder row */}
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-warm-coral/15 flex items-center justify-center text-warm-coral font-heading font-semibold text-[12px]">
                        {story.builderName.charAt(0)}
                      </div>
                      <div>
                        <p className="text-body-sm text-charcoal font-medium leading-tight">
                          {story.builderName}
                        </p>
                        <p className="text-caption text-light-gray leading-tight">
                          {story.builderRole}
                        </p>
                      </div>
                    </div>

                    <h3 className="text-h4 text-charcoal mt-1">
                      {story.projectName}
                    </h3>

                    <p className="text-body-sm text-muted-charcoal line-clamp-2">
                      {story.description}
                    </p>

                    {/* Stack pills */}
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {story.tools.map((tool) => (
                        <span
                          key={tool}
                          className="px-2.5 py-1 rounded-md bg-soft-cream border border-pale-gray text-caption text-muted-charcoal"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={() => navigate(`/showcase/${story.id}`)}
                      className="mt-2 inline-flex items-center gap-1 text-body-sm text-warm-coral font-medium hover:text-coral-hover transition-colors duration-200 self-start"
                    >
                      Read story
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Submit CTA */}
      <section className="py-16 md:py-24 bg-charcoal">
        <div className="max-w-[700px] mx-auto px-4 sm:px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: easeOutExpo }}
            className="text-display-md text-white"
          >
            Built Something Cool?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="text-body-lg text-[#B0B0B0] mt-4 max-w-[500px] mx-auto"
          >
            We love featuring real projects from real builders. Share your story and inspire the next founder.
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
            Submit Your Story
            <ArrowRight className="w-4 h-4" />
          </motion.button>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-caption text-light-gray mt-4"
          >
            Takes 2 minutes · No technical review required
          </motion.p>
        </div>
      </section>
    </div>
  )
}
