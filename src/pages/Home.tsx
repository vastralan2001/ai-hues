import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion'
import {
  Sparkles,
  ArrowRight,
  Globe,
  Brain,
  Smartphone,
  BarChart3,
  Wrench,
  Users,
  ChevronDown,
  Database,
  Code2,
  Layers,
  Search,
  CheckCircle,
} from 'lucide-react'
import MiniRadar from '@/components/MiniRadar'

/* ------------------------------------------------------------------ */
/*  Animated counter                                                  */
/* ------------------------------------------------------------------ */
function AnimatedCounter({ target, suffix = '', duration = 1.5 }: { target: number; suffix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const count = useMotionValue(0)
  const rounded = useTransform(count, (v) => Math.round(v))
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!isInView) return
    const controls = animate(count, target, {
      duration,
      ease: [0.19, 1, 0.22, 1] as [number, number, number, number],
    })
    const unsub = rounded.on('change', (v) => setDisplay(v))
    return () => {
      controls.stop()
      unsub()
    }
  }, [isInView, target, count, rounded, duration])

  return (
    <span ref={ref} className="font-mono font-semibold text-[36px] md:text-[48px] text-white tabular-nums">
      {display.toLocaleString()}{suffix}
    </span>
  )
}

/* ------------------------------------------------------------------ */
/*  Domain tags config                                                */
/* ------------------------------------------------------------------ */
const domainTags = [
  { label: 'Web Apps', icon: Globe, color: '#E07A5F', slug: 'web-apps' },
  { label: 'AI & ML', icon: Brain, color: '#5E81AC', slug: 'ai-ml' },
  { label: 'Mobile', icon: Smartphone, color: '#E9C46A', slug: 'mobile' },
  { label: 'Data & Viz', icon: BarChart3, color: '#81B29A', slug: 'data-viz' },
  { label: 'Dev Tools', icon: Wrench, color: '#B8A9C9', slug: 'dev-tools' },
  { label: 'Community', icon: Users, color: '#C8553D', slug: 'community' },
]

/* ------------------------------------------------------------------ */
/*  Featured projects config                                          */
/* ------------------------------------------------------------------ */
const featuredProjects = [
  {
    id: 'supabase',
    title: 'Supabase',
    description: 'Open-source Firebase alternative. Real-time database, auth, storage — everything you need to ship fast.',
    icon: Database,
    iconColor: '#3ECF8E',
    tags: ['Web Apps', 'Backend', 'Database'],
    scores: [92, 88, 85, 90, 78, 82],
    score: '87',
    grade: 'A',
    badgeBg: '#F5EAC7',
    badgeText: '#C9A227',
  },
  {
    id: 'nextjs',
    title: 'Next.js',
    description: 'React framework for production. Server components, static generation, and the ecosystem that powers modern web apps.',
    icon: Code2,
    iconColor: '#2D2D2D',
    tags: ['Web Apps', 'Frontend', 'React'],
    scores: [95, 94, 88, 96, 82, 90],
    score: '91',
    grade: 'A+',
    badgeBg: '#F5EAC7',
    badgeText: '#C9A227',
  },
  {
    id: 'strapi',
    title: 'Strapi',
    description: 'Headless CMS that gives developers freedom and content teams autonomy. Self-hosted, customizable, GraphQL-ready.',
    icon: Layers,
    iconColor: '#8E75FF',
    tags: ['Content', 'Backend', 'API'],
    scores: [85, 80, 78, 72, 70, 88],
    score: '79',
    grade: 'B+',
    badgeBg: '#D4E8DD',
    badgeText: '#6A9E84',
  },
]

/* ------------------------------------------------------------------ */
/*  How It Works steps                                                */
/* ------------------------------------------------------------------ */
const howItWorksSteps = [
  {
    num: '01',
    title: 'Describe Your Idea',
    body: "Type what you want to build in plain English. 'A booking app for yoga studios' is perfect.",
    icon: Sparkles,
    color: '#E07A5F',
  },
  {
    num: '02',
    title: 'See What Fits',
    body: 'We analyze your idea against 1000+ open-source projects and surface the best matches with full scoring.',
    icon: Search,
    color: '#81B29A',
  },
  {
    num: '03',
    title: 'Start Building',
    body: "Every project includes setup guides, real-world showcases, and community health data so you know it's the right choice.",
    icon: CheckCircle,
    color: '#5E81AC',
  },
]

/* ------------------------------------------------------------------ */
/*  Stats config                                                      */
/* ------------------------------------------------------------------ */
const stats = [
  { number: 1200, suffix: '+', label: 'Projects Scored' },
  { number: 6, suffix: '', label: 'Quality Dimensions' },
  { number: 40, suffix: 'K+', label: 'Founders Helped' },
  { number: 100, suffix: '%', label: 'Open Source' },
]

/* ------------------------------------------------------------------ */
/*  Quick tag suggestions                                             */
/* ------------------------------------------------------------------ */
const quickTags = [
  'AI chatbot for my shop',
  'Personal finance tracker',
  'Portfolio website',
  'Blog with newsletters',
  'Discord bot',
]

/* ------------------------------------------------------------------ */
/*  Hero Section                                                      */
/* ------------------------------------------------------------------ */
function HeroSection() {
  const navigate = useNavigate()
  const [idea, setIdea] = useState('')
  const [shake, setShake] = useState(false)

  const handleSubmit = () => {
    if (!idea.trim()) {
      setShake(true)
      setTimeout(() => setShake(false), 300)
      return
    }
    navigate(`/discover?q=${encodeURIComponent(idea.trim())}`)
  }

  return (
    <section
      className="relative min-h-[100dvh] min-h-[700px] flex items-center px-4 pt-[72px]"
      style={{ backgroundColor: '#FAF9F7' }}
    >
      <div className="max-w-[1280px] mx-auto w-full py-12 md:py-20">
        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-12">
          {/* Left Column */}
          <div className="w-full md:w-[55%]">
            {/* Label */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
              className="uppercase tracking-[0.1em] text-[12px] font-medium mb-4"
              style={{ color: '#9B9B9B' }}
            >
              For the builders who are just getting started
            </motion.p>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.19, 1, 0.22, 1] as [number, number, number, number] }}
              className="text-[36px] sm:text-[42px] md:text-[48px] lg:text-[52px] font-bold leading-[1.15] mb-5"
            >
              <span style={{ color: '#2D2D2D' }}>Turn Your Ideas</span>
              <br />
              <span style={{ color: '#2D2D2D' }}>Into </span>
              <span
                className="inline"
                style={{
                  background: 'linear-gradient(90deg, #E07A5F, #81B29A, #B8A9C9, #E9C46A)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Open-Source Reality
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
              className="text-[16px] leading-relaxed mb-8"
              style={{ color: '#6B6B6B', maxWidth: 480 }}
            >
              Type your idea in plain English. We'll find the perfect open-source projects to bring it to life — even if you've never written a line of code.
            </motion.p>

            {/* Input Row */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.6, ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number] }}
              className={`mb-5 ${shake ? 'animate-shake' : ''}`}
            >
              <div
                className="flex items-center gap-3 bg-white border border-[#E5E5E5] rounded-full px-4 py-2.5 shadow-sm"
              >
                <Sparkles className="w-4 h-4 shrink-0" style={{ color: '#E07A5F' }} />
                <input
                  type="text"
                  value={idea}
                  onChange={(e) => setIdea(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      handleSubmit()
                    }
                  }}
                  placeholder="I want to build a..."
                  className="flex-1 bg-transparent outline-none text-[15px] text-[#2D2D2D] placeholder:italic placeholder:text-[#999]"
                />
                <button
                  onClick={handleSubmit}
                  className="inline-flex items-center gap-1.5 shrink-0 text-white text-sm font-medium px-4 py-2 rounded-full transition-all duration-200 hover:opacity-90 active:scale-95"
                  style={{ backgroundColor: '#E07A5F' }}
                >
                  Find Projects
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>

            {/* Quick Tags */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
              className="flex flex-wrap gap-2"
            >
              {quickTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => navigate(`/discover?q=${encodeURIComponent(tag)}`)}
                  className="px-3 py-1.5 text-sm rounded-full border border-[#E5E5E5] bg-white transition-colors duration-200 hover:bg-[#F5F5F5]"
                  style={{ color: '#666' }}
                >
                  {tag}
                </button>
              ))}
            </motion.div>
          </div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.19, 1, 0.22, 1] as [number, number, number, number] }}
            className="w-full md:w-[45%]"
          >
            <div className="rounded-2xl overflow-hidden shadow-md">
              <img
                src="/hero-builder.jpg"
                alt="Builder at work"
                className="w-full h-auto md:h-[420px] lg:h-[480px] object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <ChevronDown className="w-6 h-6 text-charcoal animate-scroll-bounce opacity-40" />
      </motion.div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Quick Domains Section                                             */
/* ------------------------------------------------------------------ */
function QuickDomainsSection() {
  const navigate = useNavigate()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="py-16 md:py-24 bg-warm-off-white">
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6">
        <p className="text-label text-light-gray text-center mb-6">Or explore by domain</p>
        <div className="flex flex-wrap justify-center gap-3">
          {domainTags.map((tag, i) => {
            const Icon = tag.icon
            return (
              <motion.button
                key={tag.slug}
                initial={{ opacity: 0, y: 15 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.4,
                  delay: i * 0.08,
                  ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
                }}
                onClick={() => navigate(`/discover?domain=${tag.slug}`)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-soft-cream border border-pale-gray font-body font-medium text-[14px] text-muted-charcoal transition-all duration-200 hover:bg-warm-off-white hover:border-warm-coral hover:text-warm-coral"
              >
                <Icon className="w-4 h-4" style={{ color: tag.color }} />
                {tag.label}
              </motion.button>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Featured Projects Section                                         */
/* ------------------------------------------------------------------ */
function FeaturedProjectsSection() {
  const navigate = useNavigate()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="py-16 md:py-24 bg-soft-cream">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] as [number, number, number, number] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
        >
          <div>
            <h2 className="text-display-md text-charcoal">Projects That Shine</h2>
            <p className="text-body-lg text-muted-charcoal mt-2">
              Hand-picked open-source tools scored across 6 dimensions
            </p>
          </div>
          <button
            onClick={() => navigate('/discover')}
            className="font-body font-medium text-[15px] text-warm-coral hover:underline underline-offset-4 no-underline shrink-0"
          >
            View all &rarr;
          </button>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project, i) => {
            const Icon = project.icon
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.7,
                  delay: i * 0.15,
                  ease: [0.19, 1, 0.22, 1] as [number, number, number, number],
                }}
                whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(0,0,0,0.1)' }}
                onClick={() => navigate(`/project/${project.id}`)}
                className="bg-white border border-pale-gray rounded-2xl p-6 cursor-pointer transition-all duration-300 shadow-card hover:shadow-card-hover"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${project.iconColor}15` }}
                    >
                      <Icon className="w-5 h-5" style={{ color: project.iconColor }} />
                    </div>
                    <div>
                      <h3 className="text-h4 text-charcoal">{project.title}</h3>
                    </div>
                  </div>
                  <MiniRadar scores={project.scores} size={64} />
                </div>

                <p className="text-body-sm text-muted-charcoal mb-4 line-clamp-2">
                  {project.description}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 bg-soft-cream border border-pale-gray rounded-md text-[12px] font-body font-medium text-muted-charcoal"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span
                    className="px-2.5 py-1 rounded-lg font-mono font-medium text-[13px]"
                    style={{ backgroundColor: project.badgeBg, color: project.badgeText }}
                  >
                    {project.score}
                  </span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  How It Works Section                                              */
/* ------------------------------------------------------------------ */
function HowItWorksSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="py-16 md:py-24 bg-warm-off-white">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] as [number, number, number, number] }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-display-md text-charcoal">From Idea to Stack in 3 Steps</h2>
          <p className="text-body-lg text-muted-charcoal mt-4 max-w-[640px] mx-auto">
            No technical jargon. No endless GitHub searches. Just your idea, matched with the right tools.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting line (desktop only) */}
          <div className="hidden md:block absolute top-[80px] left-[20%] right-[20%] h-[1.5px] border-t border-dashed border-pale-gray" />

          {howItWorksSteps.map((step, i) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.7,
                  delay: i * 0.2,
                  ease: [0.19, 1, 0.22, 1] as [number, number, number, number],
                }}
                className="bg-white border border-pale-gray rounded-[20px] p-8 md:p-10 text-center relative z-10"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={isInView ? { scale: 1 } : {}}
                  transition={{
                    duration: 0.4,
                    delay: i * 0.2 + 0.2,
                    ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number],
                  }}
                  className="w-10 h-10 rounded-full border-[1.5px] border-warm-coral flex items-center justify-center mx-auto mb-5"
                  style={{ borderColor: step.color }}
                >
                  <span className="font-mono font-medium text-[14px]" style={{ color: step.color }}>
                    {step.num}
                  </span>
                </motion.div>

                <div className="mb-4 flex justify-center">
                  <Icon className="w-10 h-10" style={{ color: step.color }} />
                </div>

                <h3 className="text-h3 text-charcoal mb-3">{step.title}</h3>
                <p className="text-body text-muted-charcoal">{step.body}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Stats Banner                                                      */
/* ------------------------------------------------------------------ */
function StatsBanner() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="py-12 md:py-14 bg-charcoal">
      <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className={`text-center ${
                i < stats.length - 1 ? 'md:border-r md:border-[#4A4A4A]' : ''
              }`}
            >
              <AnimatedCounter target={stat.number} suffix={stat.suffix} />
              <motion.p
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 1.0 + i * 0.1, duration: 0.4 }}
                className="font-body font-normal text-[14px] text-[#B0B0B0] uppercase tracking-[0.04em] mt-2"
              >
                {stat.label}
              </motion.p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  CTA Section                                                       */
/* ------------------------------------------------------------------ */
function CTASection() {
  const navigate = useNavigate()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="py-16 md:py-24 bg-warm-off-white">
      <div className="max-w-[700px] mx-auto px-4 sm:px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] as [number, number, number, number] }}
          className="text-display-md text-charcoal"
        >
          Ready to Find Your Hue?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.19, 1, 0.22, 1] as [number, number, number, number] }}
          className="text-body-lg text-muted-charcoal mt-4"
        >
          Join thousands of non-technical founders who discovered their perfect open-source stack with AI_Hues.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{
            duration: 0.5,
            delay: 0.2,
            ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number],
          }}
          className="mt-8"
        >
          <button
            onClick={() => navigate('/discover')}
            className="inline-flex items-center gap-2 bg-warm-coral text-white font-heading font-medium text-[16px] px-10 py-4 rounded-xl transition-all duration-200 hover:bg-coral-hover hover:-translate-y-[1px] hover:shadow-cta-glow active:translate-y-0"
          >
            Start Exploring
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <button
            onClick={() => navigate('/showcase')}
            className="mt-4 font-body font-medium text-[15px] text-warm-coral hover:underline underline-offset-4 no-underline"
          >
            Or browse the showcase &rarr;
          </button>
        </motion.div>

        {/* Social Proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="mt-12"
        >
          <p className="text-caption text-light-gray mb-4">Trusted by builders at</p>
          <div className="flex items-center justify-center gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="w-8 h-8 rounded-md bg-pale-gray opacity-50"
                style={{
                  maskImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='currentColor'%3E%3Crect x='2' y='2' width='20' height='20' rx='4'/%3E%3C/svg%3E")`,
                  WebkitMaskImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='currentColor'%3E%3Crect x='2' y='2' width='20' height='20' rx='4'/%3E%3C/svg%3E")`,
                  maskSize: 'contain',
                  WebkitMaskSize: 'contain',
                  maskRepeat: 'no-repeat',
                  WebkitMaskRepeat: 'no-repeat',
                  maskPosition: 'center',
                  WebkitMaskPosition: 'center',
                  backgroundColor: '#8A8A8A',
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Home Page Export                                                  */
/* ------------------------------------------------------------------ */
export default function Home() {
  return (
    <div>
      <HeroSection />
      <QuickDomainsSection />
      <FeaturedProjectsSection />
      <HowItWorksSection />
      <StatsBanner />
      <CTASection />
    </div>
  )
}
