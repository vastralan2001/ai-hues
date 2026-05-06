import { useState, useEffect, useCallback, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Sparkles,
  ArrowRight,
  Loader2,
  Check,
  Copy,
  Download,
  RefreshCw,
  Wrench,
  FileCode2,
  X,
  ChevronRight,
  Terminal,
  Database,
  Layout,
  Server,
  Cloud,
} from 'lucide-react'
import { projects, calculateSpectrumScore, HUE_COLORS, HUE_LABELS, type Project } from '@/data/projects'
import MiniRadar from '@/components/MiniRadar'
import { getProjectArchetype } from '@/data/projectArchetypes'

/* ─── Types ─── */
type Step = 1 | 2 | 3 | 4

interface BlendPreset {
  title: string
  projects: string[]
  reasons: string[]
  dockerCompose: string
  packageJson: string
}

/* ─── Easing constants ─── */
const easeOutExpo: [number, number, number, number] = [0.19, 1, 0.22, 1]
const easeBounce: [number, number, number, number] = [0.34, 1.56, 0.64, 1]

/* ─── Presets ─── */
const BLEND_PRESETS: Record<string, BlendPreset> = {
  'coffee|cafe|mood|recommend|drink': {
    title: 'Mood-Based Coffee Discovery App',
    projects: ['react-native', 'supabase', 'fastapi', 'postgresql'],
    reasons: [
      'React Native: Cross-platform mobile UI with smooth animations for mood selection',
      'Supabase: Real-time database + auth + storage for user profiles and cafe data',
      'FastAPI: Lightweight Python backend for ML-based recommendation engine',
      'PostgreSQL: Geospatial queries for finding nearby coffee shops',
    ],
    dockerCompose: `version: '3.8'
services:
  app:
    build: ./mobile
    ports:
      - "3000:3000"
  api:
    build: ./backend
    ports:
      - "8000:8000"
    depends_on:
      - db
  db:
    image: postgres:15
    environment:
      POSTGRES_DB: coffee_db
      POSTGRES_USER: coffee
      POSTGRES_PASSWORD: secret`,
    packageJson: `{
  "name": "coffee-discovery-app",
  "version": "1.0.0",
  "dependencies": {
    "react-native": "^0.73",
    "@supabase/supabase-js": "^2.39",
    "react-native-maps": "^1.8",
    "@react-navigation/native": "^6.1"
  }
}`,
  },
  'blog|newsletter|content|writer|article': {
    title: 'Personal Blog with Newsletter Subscriptions',
    projects: ['astro', 'supabase', 'tailwindcss', 'docker'],
    reasons: [
      'Astro: Zero-JS by default for blazing-fast content sites with partial hydration',
      'Supabase: Auth + database for subscriber management and newsletter delivery',
      'Tailwind CSS: Utility-first styling for rapid custom design iteration',
      'Docker: Consistent deployment environment for edge hosting',
    ],
    dockerCompose: `version: '3.8'
services:
  web:
    build: .
    ports:
      - "4321:4321"
    environment:
      - SUPABASE_URL=\${SUPABASE_URL}
      - SUPABASE_KEY=\${SUPABASE_KEY}
  db:
    image: postgres:15
    environment:
      POSTGRES_DB: blog_db`,
    packageJson: `{
  "name": "blog-newsletter",
  "version": "1.0.0",
  "dependencies": {
    "astro": "^4.0",
    "@astrojs/tailwind": "^5.0",
    "@supabase/supabase-js": "^2.39",
    "@astrojs/mdx": "^2.0"
  }
}`,
  },
  'marketplace|shop|craft|handmade|sell|store': {
    title: 'Local Marketplace for Handmade Crafts',
    projects: ['nextjs', 'postgresql', 'prisma', 'docker'],
    reasons: [
      'Next.js: Full-stack React with server components for SEO-rich product pages',
      'PostgreSQL: ACID-compliant transactions for orders, inventory, and payments',
      'Prisma: Type-safe ORM with migrations and intuitive data modeling',
      'Docker: Containerized deployment for easy scaling as the marketplace grows',
    ],
    dockerCompose: `version: '3.8'
services:
  web:
    build: .
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URL=postgresql://postgres:secret@db:5432/marketplace
  db:
    image: postgres:15
    environment:
      POSTGRES_DB: marketplace
      POSTGRES_PASSWORD: secret`,
    packageJson: `{
  "name": "craft-marketplace",
  "version": "1.0.0",
  "dependencies": {
    "next": "^14.0",
    "react": "^18.2",
    "react-dom": "^18.2",
    "@prisma/client": "^5.7",
    "prisma": "^5.7",
    "tailwindcss": "^3.4"
  }
}`,
  },
  'chatbot|support|customer|ai assistant|helpdesk': {
    title: 'AI Chatbot for Customer Support',
    projects: ['nextjs', 'langchain', 'redis', 'docker'],
    reasons: [
      'Next.js: Streaming UI for real-time chat interface with great DX',
      'LangChain: Orchestrate LLM chains, RAG pipelines, and tool calling',
      'Redis: Ultra-fast session store and conversation cache with pub/sub',
      'Docker: Portable deployment across cloud providers for high availability',
    ],
    dockerCompose: `version: '3.8'
services:
  web:
    build: .
    ports:
      - "3000:3000"
    environment:
      - OPENAI_API_KEY=\${OPENAI_API_KEY}
      - REDIS_URL=redis://cache:6379
  cache:
    image: redis:7-alpine
    ports:
      - "6379:6379"`,
    packageJson: `{
  "name": "ai-support-bot",
  "version": "1.0.0",
  "dependencies": {
    "next": "^14.0",
    "langchain": "^0.1",
    "@langchain/openai": "^0.0",
    "ioredis": "^5.3",
    "react": "^18.2"
  }
}`,
  },
  'finance|tracker|freelance|budget|money|invoice': {
    title: 'Finance Tracker for Freelancers',
    projects: ['vue', 'express', 'mongodb', 'docker'],
    reasons: [
      'Vue.js: Lightweight, approachable frontend with excellent form handling',
      'Express: Minimal Node.js backend perfect for REST API around financial data',
      'MongoDB: Flexible schema for evolving transaction and invoice structures',
      'Docker: Simple containerization for solo developers managing deployments',
    ],
    dockerCompose: `version: '3.8'
services:
  web:
    build: ./client
    ports:
      - "5173:5173"
  api:
    build: ./server
    ports:
      - "5000:5000"
    environment:
      - MONGO_URL=mongodb://db:27017/finance
  db:
    image: mongo:7
    ports:
      - "27017:27017"`,
    packageJson: `{
  "name": "freelance-finance",
  "version": "1.0.0",
  "dependencies": {
    "vue": "^3.4",
    "express": "^4.18",
    "mongoose": "^8.0",
    "pinia": "^2.1",
    "vue-router": "^4.2"
  }
}`,
  },
  'portfolio|photographer|gallery|photo|creative|design': {
    title: 'Portfolio Website for Photographers',
    projects: ['astro', 'tailwindcss', 'framer-motion', 'docker'],
    reasons: [
      'Astro: Content-focused static site with optimal image loading and performance',
      'Tailwind CSS: Rapid, consistent styling that complements visual portfolios',
      'Framer Motion: Smooth, declarative animations for gallery interactions',
      'Docker: Reliable deployment for static sites on any hosting platform',
    ],
    dockerCompose: `version: '3.8'
services:
  web:
    build: .
    ports:
      - "4321:4321"
  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
    volumes:
      - ./dist:/usr/share/nginx/html`,
    packageJson: `{
  "name": "photo-portfolio",
  "version": "1.0.0",
  "dependencies": {
    "astro": "^4.0",
    "@astrojs/tailwind": "^5.0",
    "framer-motion": "^11.0",
    "@astrojs/image": "^0.18"
  }
}`,
  },
  'saas|dashboard|analytics|data|metrics': {
    title: 'SaaS Analytics Dashboard',
    projects: ['react', 'fastapi', 'postgresql', 'docker'],
    reasons: [
      'React: Component-rich ecosystem perfect for complex dashboard UIs',
      'FastAPI: High-performance Python backend for data aggregation APIs',
      'PostgreSQL: Robust relational database for time-series analytics data',
      'Docker: Standardized environment for consistent data pipeline execution',
    ],
    dockerCompose: `version: '3.8'
services:
  web:
    build: ./client
    ports:
      - "3000:3000"
  api:
    build: ./server
    ports:
      - "8000:8000"
    environment:
      - DATABASE_URL=postgresql://postgres:secret@db:5432/analytics
  db:
    image: postgres:15
    environment:
      POSTGRES_DB: analytics`,
    packageJson: `{
  "name": "analytics-dashboard",
  "version": "1.0.0",
  "dependencies": {
    "react": "^18.2",
    "react-dom": "^18.2",
    "recharts": "^2.10",
    "@tanstack/react-query": "^5.13",
    "tailwindcss": "^3.4"
  }
}`,
  },
}

/* ─── Fallback generic stack ─── */
const FALLBACK_STACK: BlendPreset = {
  title: 'Full-Stack Web Application',
  projects: ['react', 'express', 'postgresql', 'docker'],
  reasons: [
    'React: Battle-tested frontend library with massive ecosystem and community support',
    'Express: Minimal, flexible Node.js backend framework with extensive middleware',
    'PostgreSQL: Reliable, feature-rich relational database for structured application data',
    'Docker: Industry-standard containerization for consistent development and deployment',
  ],
  dockerCompose: `version: '3.8'
services:
  web:
    build: ./client
    ports:
      - "3000:3000"
  api:
    build: ./server
    ports:
      - "5000:5000"
    environment:
      - DATABASE_URL=postgresql://postgres:secret@db:5432/app
  db:
    image: postgres:15
    environment:
      POSTGRES_DB: app
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: secret`,
  packageJson: `{
  "name": "fullstack-app",
  "version": "1.0.0",
  "dependencies": {
    "react": "^18.2",
    "react-dom": "^18.2",
    "express": "^4.18",
    "pg": "^8.11",
    "tailwindcss": "^3.4"
  }
}`,
}

/* ─── Quick ideas ─── */
const QUICK_IDEAS = [
  { icon: '☕', text: 'Coffee discovery app with mood-based recommendations', keywords: 'coffee|cafe|mood|recommend|drink' },
  { icon: '📝', text: 'Personal blog with newsletter subscriptions', keywords: 'blog|newsletter|content|writer|article' },
  { icon: '🛒', text: 'Local marketplace for handmade crafts', keywords: 'marketplace|shop|craft|handmade|sell|store' },
  { icon: '🤖', text: 'AI chatbot for customer support', keywords: 'chatbot|support|customer|ai assistant|helpdesk' },
  { icon: '📊', text: 'Finance tracker for freelancers', keywords: 'finance|tracker|freelance|budget|money|invoice' },
  { icon: '🎨', text: 'Portfolio website for photographers', keywords: 'portfolio|photographer|gallery|photo|creative|design' },
]

/* ─── Analysis steps ─── */
const ANALYSIS_STEPS = [
  { icon: '🔍', label: 'Understanding your idea…', sub: 'Parsing natural language input' },
  { icon: '🎯', label: 'Identifying core requirements…', sub: 'Matching use cases to project patterns' },
  { icon: '⚡', label: 'Evaluating project compatibility…', sub: 'Checking cross-project synergy scores' },
  { icon: '📦', label: 'Generating starter configuration…', sub: 'Composing docker-compose & package.json' },
]

/* ─── Helpers ─── */
function findProjectById(id: string): Project | undefined {
  return projects.find((p) => p.id === id)
}

function matchPreset(input: string): BlendPreset {
  const lower = input.toLowerCase()
  for (const [pattern, preset] of Object.entries(BLEND_PRESETS)) {
    const regex = new RegExp(pattern.split('|').join('|'))
    if (regex.test(lower)) return preset
  }
  return FALLBACK_STACK
}

function getScoresArray(project: Project): number[] {
  return [
    project.scores.securityEase,
    project.scores.communityVitality,
    project.scores.innovation,
    project.scores.blendability,
    project.scores.business,
    project.scores.aiNative,
  ]
}

/* ─── Animated Circle Background ─── */
function AnimatedCircle({
  color,
  size,
  initialX,
  initialY,
  delay,
}: {
  color: string
  size: number
  initialX: number
  initialY: number
  delay: number
}) {
  return (
    <motion.div
      className={`absolute rounded-full ${color} opacity-40 blur-2xl`}
      style={{
        width: size,
        height: size,
        left: `${initialX}%`,
        top: `${initialY}%`,
      }}
      animate={{
        x: [0, 30, -20, 15, 0],
        y: [0, -25, 20, -15, 0],
        scale: [1, 1.15, 0.95, 1.05, 1],
        opacity: [0.35, 0.5, 0.3, 0.45, 0.35],
      }}
      transition={{
        duration: 8,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  )
}

/* ─── Floating Project Card (visual candy) ─── */
function FloatingCard({ project, delay }: { project: Project; delay: number }) {
  return (
    <motion.div
      className="absolute pointer-events-none opacity-20"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{
        opacity: [0.15, 0.25, 0.15],
        y: [0, -20, 0],
        x: [0, 10, -10, 0],
        rotate: [0, 3, -3, 0],
      }}
      transition={{
        duration: 6,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      style={{
        left: `${10 + (delay * 15) % 75}%`,
        top: `${15 + (delay * 20) % 60}%`,
      }}
    >
      <div className="bg-white rounded-xl border border-pale-gray p-3 shadow-sm w-[140px]">
        <div className="flex items-center gap-2">
          <div
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: HUE_COLORS[project.hue] }}
          />
          <span className="text-caption font-medium text-charcoal">{project.name}</span>
        </div>
        <div className="text-mono-sm text-light-gray mt-1">{calculateSpectrumScore(project.scores)} pts</div>
      </div>
    </motion.div>
  )
}

/* ─── Analysis Step Item ─── */
function AnalysisStepItem({
  step,
  index,
  activeIndex,
}: {
  step: (typeof ANALYSIS_STEPS)[0]
  index: number
  activeIndex: number
}) {
  const isActive = index === activeIndex
  const isDone = index < activeIndex
  const isPending = index > activeIndex

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: isPending ? 0.3 : 1, x: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1, ease: easeOutExpo }}
      className="flex items-center gap-4"
    >
      <div className="relative">
        <motion.div
          className={`w-10 h-10 rounded-full flex items-center justify-center text-lg border-2 transition-colors duration-300 ${
            isDone
              ? 'bg-sage-accent border-sage-accent text-white'
              : isActive
                ? 'bg-warm-coral border-warm-coral text-white'
                : 'bg-white border-pale-gray text-light-gray'
          }`}
          animate={isActive ? { scale: [1, 1.1, 1] } : {}}
          transition={{ duration: 1, repeat: isActive ? Infinity : 0 }}
        >
          {isDone ? <Check className="w-5 h-5" /> : <span className="text-sm">{step.icon}</span>}
        </motion.div>
        {index < ANALYSIS_STEPS.length - 1 && (
          <div className="absolute left-1/2 top-10 w-[2px] h-6 -translate-x-1/2 bg-pale-gray">
            <motion.div
              className="w-full bg-warm-coral"
              initial={{ height: '0%' }}
              animate={{ height: isDone ? '100%' : '0%' }}
              transition={{ duration: 0.5 }}
            />
          </div>
        )}
      </div>
      <div className="flex-1 pb-6">
        <div className="flex items-center gap-2">
          <span
            className={`text-body font-medium ${
              isDone ? 'text-sage-accent' : isActive ? 'text-charcoal' : 'text-light-gray'
            }`}
          >
            {step.label}
          </span>
          {isActive && <Loader2 className="w-4 h-4 text-warm-coral animate-spin" />}
        </div>
        <p className="text-body-sm text-light-gray mt-0.5">{step.sub}</p>
        {isActive && (
          <motion.div
            className="h-1 bg-pale-gray rounded-full mt-2 overflow-hidden"
            initial={{ width: '60%' }}
          >
            <motion.div
              className="h-full bg-warm-coral rounded-full"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 1.5, ease: 'linear' }}
            />
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

/* ─── Stack Project Card ─── */
function StackProjectCard({
  project,
  reason,
  index,
  isMain,
}: {
  project: Project
  reason: string
  index: number
  isMain: boolean
}) {
  const archetype = getProjectArchetype(project.scores)
  const hueColor = HUE_COLORS[project.hue]

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay: index * 0.15, ease: easeBounce }}
      className={`relative bg-white rounded-2xl border border-pale-gray shadow-[0_4px_20px_rgba(0,0,0,0.06)] overflow-hidden ${
        isMain ? 'ring-2 ring-warm-coral/20' : ''
      }`}
    >
      {/* Hue color bar */}
      <div className="h-1.5 w-full" style={{ backgroundColor: hueColor }} />

      <div className="p-5">
        <div className="flex items-start gap-4">
          {/* Mini Radar */}
          <MiniRadar scores={getScoresArray(project)} size={isMain ? 88 : 72} animated />

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className={`font-heading font-semibold text-charcoal ${isMain ? 'text-h3' : 'text-h4'}`}>
                {project.name}
              </h3>
              {/* Archetype badge */}
              <span
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-caption font-medium"
                style={{
                  backgroundColor: archetype.bgColor,
                  color: archetype.textColor,
                  border: `1px solid ${archetype.borderColor}`,
                }}
              >
                {archetype.emoji} {archetype.labelEn}
              </span>
            </div>

            <p className="text-body-sm text-muted-charcoal mt-1 leading-relaxed">{project.description}</p>

            {/* Why chosen */}
            <div className="mt-3 bg-coral-light/50 rounded-lg px-3 py-2">
              <div className="flex items-start gap-2">
                <Sparkles className="w-3.5 h-3.5 text-warm-coral mt-0.5 shrink-0" />
                <p className="text-body-sm text-charcoal">{reason}</p>
              </div>
            </div>

            {/* Meta tags */}
            <div className="flex items-center gap-2 mt-3 flex-wrap">
              <span
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-caption font-medium"
                style={{ backgroundColor: hueColor + '15', color: hueColor }}
              >
                {HUE_LABELS[project.hue]}
              </span>
              <span className="text-caption text-light-gray">
                {project.language} · {calculateSpectrumScore(project.scores)} pts
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

/* ─── Syntax Highlighted Code Block ─── */
function ConfigBlock({ code, language }: { code: string; language: string }) {
  const lines = code.split('\n')

  return (
    <div className="bg-[#1E1E2E] rounded-xl overflow-hidden border border-[#2D2D44]">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#16161F] border-b border-[#2D2D44]">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
          <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
          <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
          <span className="text-caption text-light-gray ml-2">{language}</span>
        </div>
      </div>

      {/* Code */}
      <div className="p-4 overflow-x-auto">
        <pre className="text-mono text-[13px] leading-[1.7] font-mono">
          {lines.map((line, i) => (
            <div key={i} className="flex">
              <span className="text-[#4A4A5A] select-none w-8 text-right pr-3 shrink-0">{i + 1}</span>
              <span dangerouslySetInnerHTML={{ __html: highlightLine(line) }} />
            </div>
          ))}
        </pre>
      </div>
    </div>
  )
}

function highlightLine(line: string): string {
  // Simple syntax highlighting with string replacement
  let html = line
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

  // Comments
  html = html.replace(/(# .*$)/, '<span style="color:#6A9955">$1</span>')
  html = html.replace(/(\/\/.*$)/, '<span style="color:#6A9955">$1</span>')

  // Strings
  html = html.replace(/(".*?")/g, '<span style="color:#CE9178">$1</span>')
  html = html.replace(/('.*?')/g, '<span style="color:#CE9178">$1</span>')

  // Numbers
  html = html.replace(/\b(\d+)\b/g, '<span style="color:#B5CEA8">$1</span>')

  // Keywords (YAML)
  html = html.replace(/\b(version|services|build|ports|environment|depends_on|image|volumes)\b/g, '<span style="color:#569CD6">$1</span>')

  // JSON keys
  html = html.replace(/("\w+")(\s*:)/g, '<span style="color:#9CDCFE">$1</span>$2')

  // Booleans
  html = html.replace(/\b(true|false)\b/g, '<span style="color:#569CD6">$1</span>')

  return html
}

/* ─── Inline Toast ─── */
function InlineToast({ message, visible, onClose }: { message: string; visible: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.95 }}
          transition={{ duration: 0.3, ease: easeOutExpo }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
        >
          <div className="flex items-center gap-3 bg-charcoal text-white px-5 py-3 rounded-xl shadow-lg">
            <Check className="w-5 h-5 text-sage-accent shrink-0" />
            <span className="text-body-sm font-medium">{message}</span>
            <button onClick={onClose} className="ml-2 text-light-gray hover:text-white transition-colors">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

/* ─── Main Component ─── */
export default function BlendPreview() {
  const [step, setStep] = useState<Step>(1)
  const [ideaInput, setIdeaInput] = useState('')
  const [analysisIndex, setAnalysisIndex] = useState(0)
  const [matchedPreset, setMatchedPreset] = useState<BlendPreset | null>(null)
  const [activeConfigTab, setActiveConfigTab] = useState<'docker' | 'package'>('docker')
  const [copied, setCopied] = useState(false)
  const [toastMsg, setToastMsg] = useState('')
  const [showToast, setShowToast] = useState(false)

  const showNotification = useCallback((msg: string) => {
    setToastMsg(msg)
    setShowToast(true)
    setTimeout(() => setShowToast(false), 3000)
  }, [])

  const handleAnalyze = useCallback(() => {
    if (!ideaInput.trim()) return
    const preset = matchPreset(ideaInput)
    setMatchedPreset(preset)
    setStep(2)
    setAnalysisIndex(0)
  }, [ideaInput])

  const handleQuickIdea = useCallback((text: string) => {
    setIdeaInput(text)
    // Small delay so user sees the fill before auto-analyze
    setTimeout(() => {
      const preset = matchPreset(text)
      setMatchedPreset(preset)
      setStep(2)
      setAnalysisIndex(0)
    }, 300)
  }, [])

  // Analysis timer
  useEffect(() => {
    if (step !== 2) return

    let current = 0
    const timers: ReturnType<typeof setTimeout>[] = []

    const advance = () => {
      if (current < ANALYSIS_STEPS.length - 1) {
        current += 1
        setAnalysisIndex(current)
        timers.push(setTimeout(advance, 1500))
      } else {
        timers.push(setTimeout(() => setStep(3), 600))
      }
    }

    timers.push(setTimeout(advance, 1500))

    return () => timers.forEach(clearTimeout)
  }, [step])

  // Auto-advance if all steps done
  useEffect(() => {
    if (step === 2 && analysisIndex >= ANALYSIS_STEPS.length - 1) {
      const t = setTimeout(() => setStep(3), 500)
      return () => clearTimeout(t)
    }
  }, [step, analysisIndex])

  const matchedProjects = useMemo(() => {
    if (!matchedPreset) return []
    const found = matchedPreset.projects
      .map((id) => findProjectById(id))
      .filter(Boolean) as Project[]
    // Fallback: if no projects found, use first 4 from projects array
    if (found.length === 0) {
      console.warn('No projects found for preset, using fallback')
      return projects.slice(0, 4)
    }
    return found
  }, [matchedPreset])

  const currentConfig = useMemo(() => {
    if (!matchedPreset) return ''
    return activeConfigTab === 'docker' ? matchedPreset.dockerCompose : matchedPreset.packageJson
  }, [matchedPreset, activeConfigTab])

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(currentConfig)
    setCopied(true)
    showNotification('Copied to clipboard!')
    setTimeout(() => setCopied(false), 2000)
  }, [currentConfig, showNotification])

  const handleDownload = useCallback(() => {
    showNotification('Download feature coming in v4.0!')
  }, [showNotification])

  /* ─── Step 1: Idea Input ─── */
  const Step1 = (
    <motion.div
      key="step1"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="relative min-h-[100dvh] flex flex-col items-center justify-center px-4 sm:px-6 py-[100px]"
    >
      {/* Animated background circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <AnimatedCircle color="bg-coral-500" size={300} initialX={5} initialY={15} delay={0} />
        <AnimatedCircle color="bg-sage-400" size={350} initialX={55} initialY={5} delay={1.5} />
        <AnimatedCircle color="bg-lavender-400" size={260} initialX={70} initialY={45} delay={3} />
        <AnimatedCircle color="bg-amber-300" size={220} initialX={15} initialY={55} delay={4.5} />
        <AnimatedCircle color="bg-rose-600" size={280} initialX={40} initialY={35} delay={6} />
        <AnimatedCircle color="bg-slate-500" size={240} initialX={75} initialY={20} delay={7.5} />
      </div>

      <div className="relative z-10 w-full max-w-[800px] mx-auto text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: easeOutExpo }}
          className="mb-8"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-coral-light border border-warm-coral/20 text-warm-coral text-label font-medium">
            <Sparkles className="w-3.5 h-3.5" />
            AIHues Blend Engine
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: easeOutExpo }}
          className="text-display-xl text-charcoal"
        >
          Describe Your Idea.
          <br />
          <span className="text-warm-coral">We&apos;ll Build the Stack.</span>
        </motion.h1>

        {/* Gradient line */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 100 }}
          transition={{ duration: 0.6, delay: 0.4, ease: easeOutExpo }}
          className="h-[2px] mx-auto mt-6 rounded-full"
          style={{ background: 'linear-gradient(90deg, #E07A5F, #81B29A, #B8A9C9)' }}
        />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-body-lg text-muted-charcoal max-w-[600px] mx-auto mt-6"
        >
          Type your project idea in plain English. AI will analyze, match, and compose the perfect open-source stack.
        </motion.p>

        {/* Input area */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8, ease: easeOutExpo }}
          className="mt-10"
        >
          <div className="relative">
            <textarea
              value={ideaInput}
              onChange={(e) => setIdeaInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                  handleAnalyze()
                }
              }}
              placeholder="e.g. A mobile app that tracks coffee shop visits and recommends new places based on my mood"
              className="w-full min-h-[120px] p-5 bg-white border-2 border-pale-gray rounded-xl text-body text-charcoal placeholder:text-light-gray outline-none transition-all duration-200 focus:border-warm-coral focus:shadow-[0_0_0_4px_rgba(224,122,95,0.12)] resize-none shadow-lg"
            />
            <div className="absolute bottom-3 right-3 text-caption text-light-gray">
              {ideaInput.length > 0 && `${ideaInput.length} chars`}
            </div>
          </div>

          {/* Analyze button */}
          <motion.button
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleAnalyze}
            disabled={!ideaInput.trim()}
            className="mt-5 inline-flex items-center justify-center gap-2.5 bg-warm-coral text-white font-heading font-medium text-[16px] px-8 py-4 rounded-xl transition-all duration-200 hover:bg-coral-hover hover:shadow-[0_4px_20px_rgba(224,122,95,0.3)] disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:shadow-none"
          >
            <Sparkles className="w-5 h-5" />
            Analyze My Idea
            <ArrowRight className="w-5 h-5" />
          </motion.button>

          <p className="text-caption text-light-gray mt-3">
            Press Cmd+Enter to analyze
          </p>
        </motion.div>

        {/* Quick idea pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
          className="mt-10"
        >
          <p className="text-caption text-light-gray mb-3 uppercase tracking-wider">Quick ideas</p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {QUICK_IDEAS.map((idea, i) => (
              <motion.button
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 1.1 + i * 0.08, ease: easeBounce }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleQuickIdea(idea.text)}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-pale-gray rounded-full text-body-sm text-charcoal hover:border-warm-coral hover:text-warm-coral transition-colors duration-200 shadow-sm"
              >
                <span>{idea.icon}</span>
                {idea.text}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  )

  /* ─── Step 2: AI Analysis ─── */
  const Step2 = (
    <motion.div
      key="step2"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="relative min-h-[100dvh] flex flex-col items-center justify-center px-4 sm:px-6 py-[100px]"
    >
      {/* Floating project cards */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {projects.slice(0, 8).map((p, i) => (
          <FloatingCard key={p.id} project={p} delay={i * 0.8} />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-[520px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 mb-4">
            <Loader2 className="w-6 h-6 text-warm-coral animate-spin" />
            <span className="text-h3 text-charcoal">AI is analyzing…</span>
          </div>
          <p className="text-body text-muted-charcoal">Crunching your idea through our project database</p>
        </motion.div>

        <div className="bg-white rounded-2xl border border-pale-gray shadow-[0_4px_20px_rgba(0,0,0,0.06)] p-6 md:p-8">
          {ANALYSIS_STEPS.map((s, i) => (
            <AnalysisStepItem key={i} step={s} index={i} activeIndex={analysisIndex} />
          ))}
        </div>

        {/* Overall progress */}
        <div className="mt-6">
          <div className="flex items-center justify-between text-caption text-light-gray mb-2">
            <span>Overall Progress</span>
            <span>{Math.round(((analysisIndex + 1) / ANALYSIS_STEPS.length) * 100)}%</span>
          </div>
          <div className="h-2 bg-pale-gray rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-warm-coral rounded-full"
              initial={{ width: '0%' }}
              animate={{ width: `${((analysisIndex + 1) / ANALYSIS_STEPS.length) * 100}%` }}
              transition={{ duration: 0.5, ease: easeOutExpo }}
            />
          </div>
        </div>
      </div>
    </motion.div>
  )

  /* ─── Step 3: Recommended Stack ─── */
  const Step3 = (
    <motion.div
      key="step3"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="relative min-h-[100dvh] px-4 sm:px-6 lg:px-8 py-[80px] md:py-[100px]"
    >
      <div className="max-w-[1100px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: easeOutExpo }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-coral-light border border-warm-coral/20 text-warm-coral text-label font-medium mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            AI-Selected Stack
          </div>
          <h2 className="text-display-md text-charcoal">
            {matchedPreset?.title || 'Your Perfect Stack'}
          </h2>
          <p className="text-body-lg text-muted-charcoal mt-2">
            Based on your idea: &ldquo;{ideaInput.slice(0, 80)}{ideaInput.length > 80 ? '…' : ''}&rdquo;
          </p>
        </motion.div>

        {/* Stack visualization */}
        <div className="relative">
          {/* Desktop: grid layout with connections */}
          <div className="hidden md:block relative">
            <div className="grid grid-cols-4 gap-6 relative z-10">
              {matchedProjects.map((project, i) => (
                <div key={project.id} className={i === 0 ? 'col-span-1' : 'col-span-1'}>
                  <StackProjectCard
                    project={project}
                    reason={matchedPreset?.reasons[i] || ''}
                    index={i}
                    isMain={i === 0}
                  />
                </div>
              ))}
            </div>

            {/* Connection labels between cards */}
            <div className="flex items-center justify-center gap-2 mt-4">
              <div className="flex-1 h-[2px] bg-pale-gray rounded-full" />
              <span className="text-caption text-light-gray whitespace-nowrap flex items-center gap-1.5">
                <Layout className="w-3.5 h-3.5 text-warm-coral" />
                Frontend
                <ChevronRight className="w-3 h-3 text-light-gray" />
                <Server className="w-3.5 h-3.5 text-sage-accent" />
                Backend
                <ChevronRight className="w-3 h-3 text-light-gray" />
                <Database className="w-3.5 h-3.5 text-slate-500" />
                Database
                <ChevronRight className="w-3 h-3 text-light-gray" />
                <Cloud className="w-3.5 h-3.5 text-amber-300" />
                Deploy
              </span>
              <div className="flex-1 h-[2px] bg-pale-gray rounded-full" />
            </div>
          </div>

          {/* Mobile: stacked layout */}
          <div className="md:hidden space-y-4 relative z-10">
            {matchedProjects.map((project, i) => (
              <StackProjectCard
                key={project.id}
                project={project}
                reason={matchedPreset?.reasons[i] || ''}
                index={i}
                isMain={i === 0}
              />
            ))}
          </div>
        </div>

        {/* Alternative options */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6, ease: easeOutExpo }}
          className="mt-12"
        >
          <h3 className="text-h4 text-charcoal mb-4 text-center">You might also consider</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-[800px] mx-auto">
            {(() => {
              // Find 2-3 alternative projects not in current stack
              const altCandidates = projects
                .filter((p) => !matchedPreset?.projects.includes(p.id))
                .slice(0, 3)
              return altCandidates.map((project, i) => {
                const archetype = getProjectArchetype(project.scores)
                return (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 0.8 + i * 0.1, ease: easeBounce }}
                    className="bg-white rounded-xl border border-pale-gray p-4 hover:border-warm-coral/30 transition-colors cursor-pointer shadow-sm"
                    onClick={() => {
                      // Swap this project into the stack (simplified)
                      showNotification(`${project.name} swap feature coming soon!`)
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <MiniRadar scores={getScoresArray(project)} size={48} />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-body font-medium text-charcoal">{project.name}</span>
                          <span
                            className="text-caption px-1.5 py-0.5 rounded"
                            style={{
                              backgroundColor: archetype.bgColor,
                              color: archetype.textColor,
                            }}
                          >
                            {archetype.emoji}
                          </span>
                        </div>
                        <p className="text-body-sm text-muted-charcoal truncate">{project.description}</p>
                      </div>
                    </div>
                  </motion.div>
                )
              })
            })()}
          </div>
        </motion.div>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8, ease: easeOutExpo }}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setStep(4)}
            className="inline-flex items-center justify-center gap-2 bg-warm-coral text-white font-heading font-medium text-[15px] px-8 py-4 rounded-xl transition-all duration-200 hover:bg-coral-hover hover:shadow-[0_4px_20px_rgba(224,122,95,0.3)]"
          >
            <Check className="w-5 h-5" />
            Looks Good, Generate Config
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setStep(1)}
            className="inline-flex items-center justify-center gap-2 bg-white text-charcoal font-heading font-medium text-[15px] px-8 py-4 rounded-xl border-2 border-pale-gray transition-all duration-200 hover:border-warm-coral hover:text-warm-coral"
          >
            <RefreshCw className="w-5 h-5" />
            Try Another Stack
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  )

  /* ─── Step 4: Configuration Generator ─── */
  const Step4 = (
    <motion.div
      key="step4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="relative min-h-[100dvh] px-4 sm:px-6 lg:px-8 py-[80px] md:py-[100px]"
    >
      <div className="max-w-[900px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: easeOutExpo }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-coral-light border border-warm-coral/20 text-warm-coral text-label font-medium mb-4">
            <Terminal className="w-3.5 h-3.5" />
            Generated Configuration
          </div>
          <h2 className="text-display-md text-charcoal">Your Starter Kit is Ready</h2>
          <p className="text-body-lg text-muted-charcoal mt-2">
            Pre-configured files for {matchedPreset?.title}
          </p>
        </motion.div>

        {/* Selected projects summary */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-2 mb-8"
        >
          {matchedProjects.map((p, i) => (
            <span
              key={p.id}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-body-sm font-medium bg-white border border-pale-gray"
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: HUE_COLORS[p.hue] }}
              />
              {p.name}
              {i < matchedProjects.length - 1 && (
                <ChevronRight className="w-3 h-3 text-light-gray ml-1" />
              )}
            </span>
          ))}
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="flex items-center justify-center gap-1 mb-6"
        >
          <button
            onClick={() => setActiveConfigTab('docker')}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-body font-medium transition-all duration-200 ${
              activeConfigTab === 'docker'
                ? 'bg-charcoal text-white'
                : 'bg-white text-muted-charcoal border border-pale-gray hover:border-warm-coral'
            }`}
          >
            <FileCode2 className="w-4 h-4" />
            docker-compose.yml
          </button>
          <button
            onClick={() => setActiveConfigTab('package')}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-body font-medium transition-all duration-200 ${
              activeConfigTab === 'package'
                ? 'bg-charcoal text-white'
                : 'bg-white text-muted-charcoal border border-pale-gray hover:border-warm-coral'
            }`}
          >
            <Terminal className="w-4 h-4" />
            package.json
          </button>
        </motion.div>

        {/* Code block */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4, ease: easeOutExpo }}
          className="relative"
        >
          <ConfigBlock
            code={currentConfig}
            language={activeConfigTab === 'docker' ? 'YAML' : 'JSON'}
          />

          {/* Action buttons overlay */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleCopy}
              className="inline-flex items-center gap-2 bg-white text-charcoal font-heading font-medium text-[14px] px-5 py-3 rounded-xl border-2 border-pale-gray transition-all duration-200 hover:border-warm-coral hover:text-warm-coral"
            >
              {copied ? <Check className="w-4 h-4 text-sage-accent" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copied!' : 'Copy to Clipboard'}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleDownload}
              className="inline-flex items-center gap-2 bg-charcoal text-white font-heading font-medium text-[14px] px-5 py-3 rounded-xl transition-all duration-200 hover:bg-muted-charcoal"
            >
              <Download className="w-4 h-4" />
              Download as ZIP
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => setStep(3)}
              className="inline-flex items-center gap-2 bg-white text-charcoal font-heading font-medium text-[14px] px-5 py-3 rounded-xl border-2 border-pale-gray transition-all duration-200 hover:border-warm-coral hover:text-warm-coral"
            >
              <Wrench className="w-4 h-4" />
              Customize Stack
            </motion.button>
          </div>
        </motion.div>

        {/* Back to start */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-10"
        >
          <button
            onClick={() => {
              setStep(1)
              setIdeaInput('')
              setMatchedPreset(null)
              setAnalysisIndex(0)
            }}
            className="text-body text-light-gray hover:text-warm-coral transition-colors"
          >
            Start over with a new idea
          </button>
        </motion.div>
      </div>
    </motion.div>
  )

  return (
    <div className="bg-warm-off-white min-h-[100dvh]">
      <AnimatePresence>
        {step === 1 && Step1}
        {step === 2 && Step2}
        {step === 3 && Step3}
        {step === 4 && Step4}
      </AnimatePresence>

      <InlineToast
        message={toastMsg}
        visible={showToast}
        onClose={() => setShowToast(false)}
      />
    </div>
  )
}
