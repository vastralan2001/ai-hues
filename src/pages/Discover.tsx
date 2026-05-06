import { useState, useMemo, useCallback, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  GraduationCap,
  Users,
  CheckCircle,
  TrendingUp,
  Shield,
  Puzzle,
  Star,
  GitFork,
  ArrowRight,
  ChevronDown,
  X,
  Layers,
  SlidersHorizontal,
  RotateCcw,
  ThumbsUp,
} from 'lucide-react'
import MiniRadar from '@/components/MiniRadar'
import SaveButton from '@/components/SaveButton'
import { useUsedProjects } from '@/hooks/useUsedProjects'
import {
  projects,
  HUE_COLORS,
  HUE_LABELS,
  USE_CASE_OPTIONS,
  TECH_STACK_OPTIONS,
  QUALITY_FILTERS,
  calculateSpectrumScore,
  filterByHue,
  filterByUseCase,
  filterByTechStack,
  filterByQuality,
} from '@/data/projects'
import type { Project } from '@/data/projects'
import { cn } from '@/lib/utils'

/* ── icon mapping for quality pills ── */
const QUALITY_ICON_MAP: Record<string, React.ReactNode> = {
  'graduation-cap': <GraduationCap className="w-4 h-4" />,
  'users': <Users className="w-4 h-4" />,
  'check-circle': <CheckCircle className="w-4 h-4" />,
  'trending-up': <TrendingUp className="w-4 h-4" />,
  'shield': <Shield className="w-4 h-4" />,
  'puzzle': <Puzzle className="w-4 h-4" />,
}

/* ── SVG helpers for Hue Ring ── */
function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
}

function donutSegmentPath(
  cx: number,
  cy: number,
  innerR: number,
  outerR: number,
  startDeg: number,
  endDeg: number
) {
  const sOut = polarToCartesian(cx, cy, outerR, startDeg)
  const eOut = polarToCartesian(cx, cy, outerR, endDeg)
  const sIn = polarToCartesian(cx, cy, innerR, startDeg)
  const eIn = polarToCartesian(cx, cy, innerR, endDeg)
  const largeArc = endDeg - startDeg <= 180 ? 0 : 1
  return [
    'M', sOut.x, sOut.y,
    'A', outerR, outerR, 0, largeArc, 1, eOut.x, eOut.y,
    'L', eIn.x, eIn.y,
    'A', innerR, innerR, 0, largeArc, 0, sIn.x, sIn.y,
    'Z',
  ].join(' ')
}

/* ── segment definitions (clockwise from top, with 2° visual gap) ── */
const HUE_SEGMENTS = [
  { hue: 'frontend' as const, start: 241, end: 299, mid: 270 },
  { hue: 'aiml' as const, start: 301, end: 359, mid: 330 },
  { hue: 'mobile' as const, start: 1, end: 59, mid: 30 },
  { hue: 'data' as const, start: 61, end: 119, mid: 90 },
  { hue: 'devops' as const, start: 121, end: 179, mid: 150 },
  { hue: 'backend' as const, start: 181, end: 239, mid: 210 },
]

function scoreArrayFromProject(p: Project): number[] {
  return [
    p.scores.securityEase,
    p.scores.innovation,
    p.scores.communityVitality,
    p.scores.blendability,
    p.scores.business,
    p.scores.aiNative,
  ]
}

const DIMENSION_LABELS: Record<string, string> = {
  securityEase: 'Security & Ease',
  innovation: 'Innovation',
  communityVitality: 'Community',
  blendability: 'Blendability',
  business: 'Business',
  aiNative: 'AI Native',
}

function formatNumber(n: number): string {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M'
  if (n >= 1000) return (n / 1000).toFixed(n >= 10000 ? 0 : 1) + 'K'
  return String(n)
}

/* ── sort options ── */
const SORT_OPTIONS = [
  { key: 'relevance', label: 'Relevance' },
  { key: 'stars', label: 'Stars (High→Low)' },
  { key: 'newest', label: 'Newest' },
  { key: 'alphabetical', label: 'Alphabetical' },
] as const

type SortKey = typeof SORT_OPTIONS[number]['key']

/* ── animations ── */
const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
  },
  exit: {
    transition: { staggerChildren: 0.04, staggerDirection: -1 },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] } },
  exit: { opacity: 0, y: 20, transition: { duration: 0.2 } },
}

/* ================================================================== */
export default function Discover() {
  /* ── filter state ── */
  const [activeHue, setActiveHue] = useState<Project['hue'] | null>(null)
  const [activeQualities, setActiveQualities] = useState<string[]>([])
  const [activeUseCases, setActiveUseCases] = useState<string[]>([])
  const [activeTechStacks, setActiveTechStacks] = useState<string[]>([])
  const [sortBy, setSortBy] = useState<SortKey>('relevance')
  const [visibleCount, setVisibleCount] = useState(9)
  const [hoveredHue, setHoveredHue] = useState<Project['hue'] | null>(null)
  const [showSortDropdown, setShowSortDropdown] = useState(false)

  const sortRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setShowSortDropdown(false)
      }
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  /* ── filtered + sorted projects ── */
  const filteredProjects = useMemo(() => {
    let result = [...projects]
    result = filterByHue(result, activeHue)
    result = filterByUseCase(result, activeUseCases)
    result = filterByTechStack(result, activeTechStacks)
    result = filterByQuality(result, activeQualities)

    switch (sortBy) {
      case 'relevance':
        result.sort((a, b) => calculateSpectrumScore(b.scores) - calculateSpectrumScore(a.scores))
        break
      case 'stars':
        result.sort((a, b) => b.stars - a.stars)
        break
      case 'newest':
        result.sort((a, b) => new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime())
        break
      case 'alphabetical':
        result.sort((a, b) => a.name.localeCompare(b.name))
        break
    }
    return result
  }, [activeHue, activeQualities, activeUseCases, activeTechStacks, sortBy])

  const visibleProjects = filteredProjects.slice(0, visibleCount)
  const hasMore = visibleProjects.length < filteredProjects.length

  /* ── hue counts ── */
  const hueCounts = useMemo(() => {
    const counts: Record<string, number> = {}
    for (const seg of HUE_SEGMENTS) {
      counts[seg.hue] = projects.filter((p) => p.hue === seg.hue).length
    }
    return counts
  }, [])

  const totalProjects = filteredProjects.length

  /* ── toggle helpers ── */
  const toggleQuality = useCallback((key: string) => {
    setActiveQualities((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    )
    setVisibleCount(9)
  }, [])

  const toggleUseCase = useCallback((uc: string) => {
    setActiveUseCases((prev) =>
      prev.includes(uc) ? prev.filter((k) => k !== uc) : [...prev, uc]
    )
    setVisibleCount(9)
  }, [])

  const toggleTechStack = useCallback((ts: string) => {
    setActiveTechStacks((prev) =>
      prev.includes(ts) ? prev.filter((k) => k !== ts) : [...prev, ts]
    )
    setVisibleCount(9)
  }, [])

  const selectHue = useCallback((hue: Project['hue']) => {
    setActiveHue((prev) => (prev === hue ? null : hue))
    setVisibleCount(9)
  }, [])

  const clearAllFilters = useCallback(() => {
    setActiveHue(null)
    setActiveQualities([])
    setActiveUseCases([])
    setActiveTechStacks([])
    setVisibleCount(9)
  }, [])

  const activeFilterCount =
    (activeHue ? 1 : 0) +
    activeQualities.length +
    activeUseCases.length +
    activeTechStacks.length

  /* ── render helpers ── */
  const sortLabel = SORT_OPTIONS.find((s) => s.key === sortBy)?.label ?? 'Relevance'

  return (
    <div className="min-h-[100dvh] bg-warm-off-white">
      {/* ── Page Header ── */}
      <section className="pt-[96px] pb-8 border-b border-pale-gray">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="mb-4"
          >
            <div className="flex items-center gap-2 text-body-sm text-light-gray">
              <Link to="/" className="text-warm-coral hover:underline underline-offset-4">
                Home
              </Link>
              <span>/</span>
              <span>Discover</span>
            </div>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] as [number, number, number, number] }}
            className="font-heading font-bold text-display-lg text-charcoal mb-4"
          >
            Discover Your Stack
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: [0.19, 1, 0.22, 1] as [number, number, number, number] }}
            className="text-body-lg text-muted-charcoal max-w-[640px]"
          >
            Browse {projects.length.toLocaleString()}+ open-source projects scored across 6 dimensions.
            Filter by what you need, find what fits your stack.
          </motion.p>
        </div>
      </section>

      {/* ── Hue Ring Section ── */}
      <section className="bg-soft-cream py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-label text-light-gray text-center mb-8 tracking-widest uppercase">
            Pick a domain to explore
          </p>
          <div className="flex justify-center">
            <div className="relative" style={{ width: 320, height: 320 }}>
              <svg width={320} height={320} viewBox="0 0 320 320">
                {/* Outer reference ring */}
                <circle
                  cx={160}
                  cy={160}
                  r={140}
                  fill="none"
                  stroke="#E8E6E1"
                  strokeWidth={1}
                />
                {/* Segments */}
                {HUE_SEGMENTS.map((seg) => {
                  const color = HUE_COLORS[seg.hue]
                  const isActive = activeHue === seg.hue
                  const isHovered = hoveredHue === seg.hue
                  const dimmed = hoveredHue && hoveredHue !== seg.hue
                  const count = hueCounts[seg.hue] ?? 0

                  return (
                    <g key={seg.hue}>
                      <motion.path
                        d={donutSegmentPath(160, 160, 92, 140, seg.start, seg.end)}
                        fill={color}
                        stroke="none"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{
                          opacity: dimmed ? 0.3 : 1,
                          scale: isActive || isHovered ? 1.05 : 1,
                        }}
                        transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
                        style={{
                          transformOrigin: '160px 160px',
                          cursor: 'pointer',
                          filter: isActive || isHovered ? `drop-shadow(0 0 12px ${color}66)` : 'none',
                        }}
                        onMouseEnter={() => setHoveredHue(seg.hue)}
                        onMouseLeave={() => setHoveredHue(null)}
                        onClick={() => selectHue(seg.hue)}
                      />
                      {/* Label on segment */}
                      <text
                        x={polarToCartesian(160, 160, 116, seg.mid).x}
                        y={polarToCartesian(160, 160, 116, seg.mid).y}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fill="#FFFFFF"
                        fontSize={12}
                        fontWeight={600}
                        fontFamily="Inter, sans-serif"
                        style={{ pointerEvents: 'none', textShadow: '0 1px 3px rgba(0,0,0,0.3)' }}
                      >
                        {HUE_LABELS[seg.hue]}
                      </text>
                      {/* Count on segment */}
                      <text
                        x={polarToCartesian(160, 160, 116, seg.mid).x}
                        y={polarToCartesian(160, 160, 116, seg.mid).y + 14}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        fill="#FFFFFF"
                        fontSize={10}
                        fontWeight={500}
                        fontFamily="Inter, sans-serif"
                        opacity={0.9}
                        style={{ pointerEvents: 'none', textShadow: '0 1px 3px rgba(0,0,0,0.3)' }}
                      >
                        {count} projects
                      </text>
                      {/* Active indicator dot */}
                      {(isActive || isHovered) && (
                        <circle
                          cx={polarToCartesian(160, 160, 146, seg.mid).x}
                          cy={polarToCartesian(160, 160, 146, seg.mid).y}
                          r={4}
                          fill={color}
                          style={{ pointerEvents: 'none' }}
                        />
                      )}
                    </g>
                  )
                })}
                {/* Center circle */}
                <circle cx={160} cy={160} r={82} fill="#FAF9F7" />
                <circle cx={160} cy={160} r={82} fill="none" stroke="#E8E6E1" strokeWidth={1} />
                {/* Center hub icon */}
                <g transform="translate(160, 160)" style={{ pointerEvents: 'none' }}>
                  <foreignObject x={-16} y={-32} width={32} height={32}>
                    <div className="flex items-center justify-center text-charcoal">
                      <Layers className="w-6 h-6" />
                    </div>
                  </foreignObject>
                </g>
                {/* Center text */}
                <text
                  x={160}
                  y={175}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="#2D2D2D"
                  fontSize={18}
                  fontWeight={700}
                  fontFamily="Space Grotesk, sans-serif"
                  style={{ pointerEvents: 'none' }}
                >
                  {totalProjects.toLocaleString()} projects
                </text>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* ── Active Filters Bar ── */}
      <section className="sticky top-[72px] z-40 bg-white border border-pale-gray rounded-2xl shadow-[0_2px_12px_rgba(0,0,0,0.06)] mx-4 sm:mx-6 lg:mx-auto max-w-[1200px] mt-6 mb-6 px-4 sm:px-6 py-4">
        <div className="flex flex-col gap-3">
          {/* Quality Pills Row */}
          <div className="flex flex-wrap items-center gap-2">
            {QUALITY_FILTERS.map((qf) => {
              const active = activeQualities.includes(qf.key)
              return (
                <button
                  key={qf.key}
                  onClick={() => toggleQuality(qf.key)}
                  className={cn(
                    'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] font-medium transition-all duration-200 border',
                    active
                      ? 'bg-warm-coral text-white border-warm-coral'
                      : 'bg-soft-cream text-muted-charcoal border-pale-gray hover:border-warm-coral hover:text-warm-coral'
                  )}
                >
                  {QUALITY_ICON_MAP[qf.icon]}
                  {qf.label}
                </button>
              )
            })}
          </div>

          {/* Active filter badges */}
          {activeFilterCount > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {activeHue && (
                <span
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[13px] font-medium text-white"
                  style={{ backgroundColor: HUE_COLORS[activeHue] }}
                >
                  {HUE_LABELS[activeHue]}
                  <button onClick={() => setActiveHue(null)} className="hover:opacity-70">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              )}
              {activeUseCases.map((uc) => (
                <span
                  key={uc}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[13px] font-medium bg-coral-light text-warm-coral border border-warm-coral/20"
                >
                  {uc}
                  <button onClick={() => toggleUseCase(uc)} className="hover:opacity-70">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
              {activeTechStacks.map((ts) => (
                <span
                  key={ts}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[13px] font-medium bg-sage-400/15 text-sage-accent border border-sage-400/20"
                >
                  {ts}
                  <button onClick={() => toggleTechStack(ts)} className="hover:opacity-70">
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
              <button
                onClick={clearAllFilters}
                className="inline-flex items-center gap-1 text-[13px] font-medium text-light-gray hover:text-error transition-colors ml-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Clear all
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ── Dual-Track Filters ── */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <div className="flex flex-col gap-3">
          {/* Use Case Row */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-caption font-semibold text-muted-charcoal uppercase mr-1">Use Case:</span>
            {USE_CASE_OPTIONS.map((uc) => {
              const active = activeUseCases.includes(uc)
              return (
                <button
                  key={uc}
                  onClick={() => toggleUseCase(uc)}
                  className={cn(
                    'px-3 py-1.5 rounded-lg text-[13px] font-medium transition-all duration-200 border',
                    active
                      ? 'bg-warm-coral text-white border-warm-coral'
                      : 'bg-soft-cream text-muted-charcoal border-pale-gray hover:border-warm-coral hover:text-warm-coral'
                  )}
                >
                  {uc}
                </button>
              )
            })}
          </div>
          {/* Tech Stack Row */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-caption font-semibold text-muted-charcoal uppercase mr-1">Tech Stack:</span>
            {TECH_STACK_OPTIONS.map((ts) => {
              const active = activeTechStacks.includes(ts)
              return (
                <button
                  key={ts}
                  onClick={() => toggleTechStack(ts)}
                  className={cn(
                    'px-3 py-1.5 rounded-lg text-[13px] font-medium transition-all duration-200 border',
                    active
                      ? 'bg-sage-accent text-white border-sage-accent'
                      : 'bg-soft-cream text-muted-charcoal border-pale-gray hover:border-sage-accent hover:text-sage-accent'
                  )}
                >
                  {ts}
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Sort & Results Bar ── */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-body-sm text-muted-charcoal">
            Showing{' '}
            <span className="font-mono font-medium text-charcoal">
              {visibleProjects.length}
            </span>{' '}
            of{' '}
            <span className="font-mono font-medium text-charcoal">
              {totalProjects}
            </span>{' '}
            projects
          </p>
          <div className="flex items-center gap-3">
            <div className="relative" ref={sortRef}>
              <button
                onClick={() => setShowSortDropdown(!showSortDropdown)}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-pale-gray rounded-xl text-body-sm text-charcoal hover:border-warm-coral transition-colors"
              >
                <SlidersHorizontal className="w-4 h-4 text-light-gray" />
                {sortLabel}
                <ChevronDown className={cn('w-4 h-4 text-light-gray transition-transform', showSortDropdown && 'rotate-180')} />
              </button>
              <AnimatePresence>
                {showSortDropdown && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 top-full mt-2 bg-white border border-pale-gray rounded-xl shadow-card-hover overflow-hidden min-w-[200px] z-50"
                  >
                    {SORT_OPTIONS.map((opt) => (
                      <button
                        key={opt.key}
                        onClick={() => {
                          setSortBy(opt.key)
                          setShowSortDropdown(false)
                        }}
                        className={cn(
                          'w-full text-left px-4 py-2.5 text-body-sm transition-colors hover:bg-soft-cream',
                          sortBy === opt.key ? 'text-warm-coral font-medium' : 'text-muted-charcoal'
                        )}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* ── Project Grid ── */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <AnimatePresence mode="wait">
          {visibleProjects.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-24"
            >
              <div className="w-[120px] h-[120px] mb-6">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <polygon
                    points="50,10 90,30 90,70 50,90 10,70 10,30"
                    fill="none"
                    stroke="#E8E6E1"
                    strokeWidth={2}
                  />
                  <circle cx={50} cy={50} r={4} fill="#E8E6E1" />
                </svg>
              </div>
              <h3 className="font-heading font-medium text-h3 text-muted-charcoal mb-2">
                No projects match these filters
              </h3>
              <p className="text-body text-light-gray mb-6 text-center max-w-[400px]">
                Try removing some filters or exploring a different domain.
              </p>
              <button
                onClick={clearAllFilters}
                className="inline-flex items-center gap-2 bg-warm-coral text-white font-heading font-medium text-[14px] px-5 py-2.5 rounded-xl transition-all duration-200 hover:bg-coral-hover hover:-translate-y-[1px] hover:shadow-[0_4px_16px_rgba(224,122,95,0.25)]"
              >
                Clear all filters
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="grid"
              variants={containerVariants}
              initial="hidden"
              animate="show"
              exit="exit"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {visibleProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* ── Load More ── */}
      {hasMore && (
        <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pb-16 flex justify-center">
          <button
            onClick={() => setVisibleCount((c) => c + 9)}
            className="inline-flex items-center gap-2 bg-white text-charcoal font-heading font-medium text-[15px] px-8 py-3 rounded-xl border-2 border-charcoal transition-all duration-200 hover:bg-charcoal hover:text-white active:bg-[#1A1A1A]"
          >
            Load more projects
            <ChevronDown className="w-4 h-4" />
          </button>
        </section>
      )}
    </div>
  )
}

/* ================================================================== */
/* Project Card */
function ProjectCard({ project }: { project: Project }) {
  const color = HUE_COLORS[project.hue]
  const scores = scoreArrayFromProject(project)
  const spectrumScore = calculateSpectrumScore(project.scores)
  const [isHovered, setIsHovered] = useState(false)
  const { isUsed, getProjectCount } = useUsedProjects()
  const used = isUsed(project.id)
  const usedCount = getProjectCount(project.id)

  const topDim = Object.entries(project.scores).reduce((a, b) =>
    project.scores[a[0] as keyof typeof project.scores] > project.scores[b[0] as keyof typeof project.scores] ? a : b
  )
  const topDimName = topDim[0]
  const topDimScore = project.scores[topDimName as keyof typeof project.scores]
  const topDimColor =
    topDimName === 'securityEase'
      ? '#5E81AC'
      : topDimName === 'innovation'
      ? '#E07A5F'
      : topDimName === 'communityVitality'
      ? '#81B29A'
      : topDimName === 'blendability'
      ? '#B8A9C9'
      : topDimName === 'business'
      ? '#E9C46A'
      : '#C8553D'

  return (
    <motion.div
      variants={cardVariants}
      layout
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group bg-white border border-pale-gray rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-[3px] transition-all duration-300"
    >
      {/* Top color bar */}
      <div className="h-1.5 w-full" style={{ backgroundColor: color }} />

      <div className="p-6">
        {/* Header Row */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1 min-w-0">
            {/* Domain label + stars + forks */}
            <div className="flex items-center gap-3 mb-2">
              <span
                className="inline-block px-2 py-0.5 rounded-md text-[11px] font-semibold uppercase tracking-wider"
                style={{ backgroundColor: color + '18', color }}
              >
                {HUE_LABELS[project.hue]}
              </span>
              <span className="inline-flex items-center gap-1 text-[12px] text-light-gray">
                <Star className="w-3.5 h-3.5" />
                {formatNumber(project.stars)}
              </span>
              <span className="inline-flex items-center gap-1 text-[12px] text-light-gray">
                <GitFork className="w-3.5 h-3.5" />
                {formatNumber(project.forks)}
              </span>
            </div>
            {/* Project name */}
            <h4 className="font-heading font-medium text-h4 text-charcoal truncate">
              {project.name}
            </h4>
          </div>
          {/* Mini Radar + Save */}
          <div className="flex-shrink-0 flex flex-col items-center gap-1">
            <motion.div
              animate={isHovered ? { scale: 1.08 } : { scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <MiniRadar scores={scores} size={72} animated={false} />
            </motion.div>
            <SaveButton projectId={project.id} size="sm" />
          </div>
        </div>

        {/* Description */}
        <p className="text-body-sm text-muted-charcoal line-clamp-2 mb-3 leading-relaxed">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {project.useCases.slice(0, 2).map((uc) => (
            <span
              key={uc}
              className="inline-block px-2 py-0.5 bg-soft-cream text-muted-charcoal border border-pale-gray rounded-md text-[11px] font-medium"
            >
              {uc}
            </span>
          ))}
          {project.techStack.slice(0, 2).map((ts) => (
            <span
              key={ts}
              className="inline-block px-2 py-0.5 bg-sage-400/10 text-sage-accent border border-sage-400/15 rounded-md text-[11px] font-medium"
            >
              {ts}
            </span>
          ))}
        </div>

        {/* Language badge */}
        <div className="flex items-center gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-[#F5F3EF] text-[#4A4A4A] rounded-md text-[11px] font-mono font-medium">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
            {project.language}
          </span>
          <span className="text-[11px] text-light-gray">{project.license}</span>
        </div>

        {/* Top Dimension mini bar */}
        <div className="flex items-center gap-2 mb-4">
          <span className="text-[11px] font-medium text-muted-charcoal w-[90px] truncate">
            {DIMENSION_LABELS[topDimName] || topDimName}
          </span>
          <div className="flex-1 h-1.5 bg-pale-gray rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${topDimScore}%` }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
              className="h-full rounded-full"
              style={{ backgroundColor: topDimColor }}
            />
          </div>
          <span className="font-mono font-medium text-[12px] text-charcoal w-6 text-right">
            {topDimScore}
          </span>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-pale-gray">
          <Link
            to={`/project/${project.id}`}
            className="inline-flex items-center gap-1 text-body-sm font-medium text-warm-coral hover:text-coral-hover transition-colors group/link"
          >
            View Details
            <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
          </Link>
          <div className="flex items-center gap-2">
            {used && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#81B29A]/15 text-[#81B29A] text-[11px] font-medium">
                <ThumbsUp className="w-3 h-3" />
                {usedCount.toLocaleString()} builders
              </span>
            )}
            <span
              className="inline-flex items-center px-2 py-0.5 rounded-md font-mono font-semibold text-[14px]"
              style={{
                backgroundColor: topDimColor + '18',
                color: topDimColor,
              }}
            >
              {spectrumScore}
            </span>
            <span className="text-[10px] text-light-gray font-mono">
              {spectrumScore >= 90 ? 'A' : spectrumScore >= 80 ? 'B' : spectrumScore >= 70 ? 'C' : 'D'}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
