import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion, useInView, useMotionValue, useTransform, animate } from 'framer-motion'
import {
  ArrowLeft,
  Star,
  GitFork,
  Tag,
  ExternalLink,
  TrendingUp,
  Copy,
  Check,
  BookOpen,
  GitBranch,
  Scale,
  Clock,
  Users,
  DollarSign,
  Code2,
  BrainCircuit,
  ChevronRight,
  Plus,
} from 'lucide-react'
import HexRadar from '@/components/HexRadar'
import DimensionBars from '@/components/DimensionBars'
import MiniRadar from '@/components/MiniRadar'
import UsedButton from '@/components/UsedButton'
import SaveButton from '@/components/SaveButton'
import StarRating from '@/components/StarRating'
import GiscusComments from '@/components/GiscusComments'
import {
  projectDetails,
  getProjectScoresArray,
  DIMENSION_META,
  DOMAIN_COLORS,
  DOMAIN_LABELS,
  type ProjectDetailData,
} from '@/data/projectDetails'
import { getProjectArchetypeWithConfidence } from '@/data/projectArchetypes'

/* ------------------------------------------------------------------ */
/*  Archetype Badge — project personality tag                         */
/* ------------------------------------------------------------------ */
function ArchetypeBadge({ project }: { project: ProjectDetailData }) {
  // Convert project dimension scores to the format expected by archetype system
  const dimensionScores = {
    securityEase: project.securityEase.score,
    innovation: project.innovation.score,
    communityVitality: project.communityVitality.score,
    blendability: project.blendability.score,
    business: project.business.score,
    aiNative: project.aiNative.score,
  }
  const { archetype } = getProjectArchetypeWithConfidence(dimensionScores)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: 0.3 }}
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border cursor-default"
      style={{
        backgroundColor: archetype.bgColor,
        borderColor: archetype.borderColor,
        color: archetype.textColor,
      }}
      title={archetype.description}
    >
      <span className="text-base">{archetype.emoji}</span>
      <div className="flex items-center gap-1.5">
        <span className="font-heading font-semibold text-[13px] tracking-wide">
          {archetype.labelEn} · {archetype.label}
        </span>
        <span
          className="text-[10px] font-mono px-1 py-0.5 rounded"
          style={{ backgroundColor: archetype.color + '20', color: archetype.color }}
        >
          {archetype.rarityLabel}
        </span>
      </div>
    </motion.div>
  )
}

/* ------------------------------------------------------------------ */
/*  Animated counter                                                  */
/* ------------------------------------------------------------------ */
function AnimatedCounter({ target, duration = 1.5 }: { target: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })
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
    <span ref={ref} className="font-mono font-semibold text-[48px] md:text-[56px] text-charcoal tabular-nums">
      {display}
    </span>
  )
}

/* ------------------------------------------------------------------ */
/*  Grade badge colors                                                */
/* ------------------------------------------------------------------ */
const gradeColors: Record<string, string> = {
  'A+': '#6A9E84',
  'A': '#6A9E84',
  'A-': '#6A9E84',
  'B+': '#C9A227',
  'B': '#C9A227',
  'B-': '#C9A227',
  'C+': '#E07A5F',
  'C': '#E07A5F',
  'C-': '#E07A5F',
  'D': '#C8553D',
  'F': '#C8553D',
}

/* ------------------------------------------------------------------ */
/*  Install command copy                                              */
/* ------------------------------------------------------------------ */
function InstallCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(command)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="bg-charcoal rounded-xl p-4 flex items-center gap-3 overflow-hidden">
      <code className="font-mono text-[13px] text-white/90 flex-1 truncate">{command}</code>
      <button
        onClick={handleCopy}
        className="shrink-0 w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
        aria-label="Copy install command"
      >
        {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4 text-white/70" />}
      </button>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Showcase card                                                     */
/* ------------------------------------------------------------------ */
function ShowcaseCard({ item }: { item: ProjectDetailData['showcase'][0] }) {
  return (
    <div className="bg-white border border-pale-gray rounded-xl overflow-hidden transition-all duration-200 hover:shadow-showcase-hover hover:-translate-y-1 cursor-pointer">
      <div
        className="h-32 w-full"
        style={{ background: item.gradient }}
      />
      <div className="p-4">
        <h4 className="font-heading font-semibold text-[15px] text-charcoal">{item.title}</h4>
        <p className="text-caption text-light-gray mt-0.5">{item.author}</p>
        <p className="text-body-sm text-muted-charcoal mt-2 line-clamp-2">{item.description}</p>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Related project card                                              */
/* ------------------------------------------------------------------ */
function RelatedCard({ project }: { project: ProjectDetailData }) {
  const scores = getProjectScoresArray(project)
  const domainColor = DOMAIN_COLORS[project.domain] || '#8A8A8A'

  return (
    <Link
      to={`/project/${project.id}`}
      className="bg-white border border-pale-gray rounded-xl p-4 flex items-center gap-4 transition-all duration-200 hover:shadow-card-hover hover:-translate-y-0.5"
    >
      <div className="shrink-0">
        <MiniRadar scores={scores} size={56} />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-heading font-semibold text-[15px] text-charcoal truncate">{project.title}</h4>
        <p className="text-caption text-light-gray mt-0.5 truncate">{project.tagline}</p>
      </div>
      <div className="shrink-0 text-right">
        <span className="font-mono font-semibold text-[18px]" style={{ color: domainColor }}>
          {project.overallScore}
        </span>
        <p className="text-caption text-light-gray">Spectrum</p>
      </div>
    </Link>
  )
}

/* ------------------------------------------------------------------ */
/*  Main page                                                         */
/* ------------------------------------------------------------------ */
export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const project = id ? projectDetails[id] : undefined

  if (!project) {
    return (
      <div className="min-h-[100dvh] flex items-center justify-center bg-warm-off-white px-4">
        <div className="text-center max-w-md">
          <h1 className="text-display-md text-charcoal mb-4">Project Not Found</h1>
          <p className="text-body text-muted-charcoal mb-8">
            We couldn&apos;t find a project with that ID in our database.
          </p>
          <button
            onClick={() => navigate('/discover')}
            className="inline-flex items-center gap-2 bg-warm-coral text-white font-heading font-medium text-[15px] px-6 py-3 rounded-xl transition-all hover:bg-coral-hover"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Discover
          </button>
        </div>
      </div>
    )
  }

  const scores = getProjectScoresArray(project)
  const maxScore = Math.max(...scores)
  const strongestIndices = scores
    .map((s, i) => ({ score: s, index: i }))
    .filter((item) => item.score === maxScore)
    .map((item) => item.index)

  const strongestLabels = strongestIndices.map((i) => DIMENSION_META[i].label)
  const strongestText =
    strongestLabels.length === 1
      ? strongestLabels[0]
      : strongestLabels.length === 2
        ? `${strongestLabels[0]} and ${strongestLabels[1]}`
        : `${strongestLabels.slice(0, -1).join(', ')}, and ${strongestLabels[strongestLabels.length - 1]}`

  const gradeColor = gradeColors[project.grade] || '#8A8A8A'
  const domainColor = DOMAIN_COLORS[project.domain] || '#8A8A8A'
  const domainLabel = DOMAIN_LABELS[project.domain] || project.domain

  // Related projects
  const relatedProjects = project.relatedIds
    .map((rid) => projectDetails[rid])
    .filter(Boolean)
    .slice(0, 3)

  return (
    <div className="min-h-[100dvh] bg-warm-off-white">
      {/* Breadcrumb */}
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 pt-6">
        <nav className="flex items-center gap-2 text-body-sm text-light-gray">
          <button
            onClick={() => navigate('/discover')}
            className="hover:text-charcoal transition-colors"
          >
            All Projects
          </button>
          <ChevronRight className="w-3 h-3" />
          <span className="text-muted-charcoal">{domainLabel}</span>
          <ChevronRight className="w-3 h-3" />
          <span className="text-charcoal font-medium">{project.title}</span>
        </nav>
      </div>

      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] as [number, number, number, number] }}
        >
          <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6">
            {/* Icon */}
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: `${project.iconColor}15` }}
            >
              <div
                className="w-10 h-10 rounded-xl"
                style={{ backgroundColor: project.iconColor }}
              />
            </div>

            <div className="flex-1">
              {/* Domain badge + stats row */}
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span
                  className="px-2 py-0.5 rounded-md font-heading font-medium text-[12px]"
                  style={{ backgroundColor: `${domainColor}15`, color: domainColor }}
                >
                  {domainLabel}
                </span>
                <span className="inline-flex items-center gap-1 text-caption text-light-gray">
                  <Star className="w-3 h-3" />
                  {project.githubStars}
                </span>
                <span className="inline-flex items-center gap-1 text-caption text-light-gray">
                  <GitFork className="w-3 h-3" />
                  {project.githubForks}
                </span>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-caption text-warm-coral hover:text-coral-hover transition-colors"
                >
                  <GitBranch className="w-3 h-3" />
                  GitHub
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-3 mb-1">
                <h1 className="text-display-md text-charcoal">{project.title}</h1>
                <span
                  className="px-2.5 py-1 rounded-lg font-mono font-semibold text-[13px]"
                  style={{ backgroundColor: `${gradeColor}15`, color: gradeColor }}
                >
                  {project.grade}
                </span>
              </div>
              <p className="text-body-lg text-muted-charcoal">{project.tagline}</p>

              {/* Archetype Badge */}
              <div className="mt-2 mb-1">
                <ArchetypeBadge project={project} />
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-3">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 px-2.5 py-1 bg-soft-cream border border-pale-gray rounded-md text-[12px] font-body font-medium text-muted-charcoal"
                  >
                    <Tag className="w-3 h-3" />
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap gap-3 mt-5">
                <button className="inline-flex items-center gap-2 bg-warm-coral text-white font-heading font-medium text-[14px] px-5 py-2.5 rounded-xl transition-all hover:bg-coral-hover">
                  <BookOpen className="w-4 h-4" />
                  Read Intro
                </button>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-charcoal text-white font-heading font-medium text-[14px] px-5 py-2.5 rounded-xl transition-all hover:bg-muted-charcoal"
                >
                  <ExternalLink className="w-4 h-4" />
                  View on GitHub
                </a>
                <button className="inline-flex items-center gap-2 bg-white border border-pale-gray text-charcoal font-heading font-medium text-[14px] px-5 py-2.5 rounded-xl transition-all hover:bg-soft-cream">
                  <Plus className="w-4 h-4" />
                  Add to Compare
                </button>
                <UsedButton projectId={id || ''} />
                <SaveButton projectId={id || ''} />
              </div>
            </div>

            {/* Mini radar */}
            <div className="shrink-0 hidden sm:flex flex-col items-center gap-1">
              <MiniRadar scores={scores} size={72} />
              <span className="font-mono text-[11px] text-light-gray">Spectrum</span>
            </div>
          </div>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.19, 1, 0.22, 1] as [number, number, number, number] }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 mt-8"
        >
          <div className="bg-white border border-pale-gray rounded-xl px-4 py-3">
            <div className="flex items-center gap-2 text-light-gray mb-1">
              <Star className="w-3.5 h-3.5" />
              <span className="text-caption uppercase tracking-wider">Stars</span>
            </div>
            <p className="font-mono font-semibold text-[16px] text-charcoal">{project.githubStars}</p>
          </div>
          <div className="bg-white border border-pale-gray rounded-xl px-4 py-3">
            <div className="flex items-center gap-2 text-light-gray mb-1">
              <Code2 className="w-3.5 h-3.5" />
              <span className="text-caption uppercase tracking-wider">Language</span>
            </div>
            <p className="font-mono font-semibold text-[16px] text-charcoal">{project.language}</p>
          </div>
          <div className="bg-white border border-pale-gray rounded-xl px-4 py-3">
            <div className="flex items-center gap-2 text-light-gray mb-1">
              <Scale className="w-3.5 h-3.5" />
              <span className="text-caption uppercase tracking-wider">License</span>
            </div>
            <p className="font-mono font-semibold text-[16px] text-charcoal">{project.license}</p>
          </div>
          <div className="bg-white border border-pale-gray rounded-xl px-4 py-3">
            <div className="flex items-center gap-2 text-light-gray mb-1">
              <Clock className="w-3.5 h-3.5" />
              <span className="text-caption uppercase tracking-wider">Updated</span>
            </div>
            <p className="font-mono font-semibold text-[16px] text-charcoal">{project.lastUpdated}</p>
          </div>
          <div className="bg-white border border-pale-gray rounded-xl px-4 py-3">
            <div className="flex items-center gap-2 text-light-gray mb-1">
              <Users className="w-3.5 h-3.5" />
              <span className="text-caption uppercase tracking-wider">Team</span>
            </div>
            <p className="font-mono font-semibold text-[16px] text-charcoal">{project.teamSize}</p>
          </div>
          <div className="bg-white border border-pale-gray rounded-xl px-4 py-3">
            <div className="flex items-center gap-2 text-light-gray mb-1">
              <DollarSign className="w-3.5 h-3.5" />
              <span className="text-caption uppercase tracking-wider">Funding</span>
            </div>
            <p className="font-mono font-semibold text-[16px] text-charcoal">{project.funding}</p>
          </div>
        </motion.div>

        {/* Description Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.19, 1, 0.22, 1] as [number, number, number, number] }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8"
        >
          <div className="lg:col-span-2 bg-white border border-pale-gray rounded-2xl p-6">
            <h2 className="text-h3 text-charcoal mb-4">About</h2>
            {project.longDescription.map((paragraph, i) => (
              <p key={i} className="text-body text-muted-charcoal mb-4 last:mb-0">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="bg-white border border-pale-gray rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-3">
              <BrainCircuit className="w-5 h-5 text-warm-coral" />
              <h2 className="text-h3 text-charcoal">Why We Recommend This</h2>
            </div>
            <p className="text-body text-muted-charcoal leading-relaxed">{project.whyRecommend}</p>
          </div>
        </motion.div>

        {/* Quality at a Glance */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: [0.19, 1, 0.22, 1] as [number, number, number, number] }}
          className="mt-10"
        >
          <div className="text-center mb-8">
            <h2 className="text-h2 text-charcoal">Six Dimensions, One Picture</h2>
            <p className="text-body text-light-gray mt-1">Numbers refresh weekly</p>
          </div>

          {/* Two-column: Radar + Score summary */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left: HexRadar */}
            <div className="bg-white border border-pale-gray rounded-2xl p-6 flex flex-col items-center">
              <HexRadar
                scores={scores}
                size={300}
                animated
                domainColor={domainColor}
                centerScore={project.overallScore}
              />
              <p className="text-body-sm text-muted-charcoal text-center mt-4 max-w-xs">
                This project scores strongest on{' '}
                <span className="font-semibold text-charcoal">{strongestText}</span>.
              </p>
            </div>

            {/* Right: Score summary */}
            <div className="bg-white border border-pale-gray rounded-2xl p-6 flex flex-col justify-center">
              <div className="flex items-end gap-3 mb-2">
                <AnimatedCounter target={project.overallScore} />
                <span
                  className="px-2.5 py-1 rounded-lg font-mono font-semibold text-[14px] mb-3"
                  style={{ backgroundColor: `${gradeColor}15`, color: gradeColor }}
                >
                  {project.grade}
                </span>
              </div>
              <p className="text-body text-muted-charcoal mb-6">
                Spectrum Score — a weighted blend of all six dimensions.
              </p>

              {/* Grade distribution mini-bar */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-caption text-light-gray mb-2">
                  <span>Score Distribution</span>
                </div>
                <div className="h-3 rounded-full bg-pale-gray overflow-hidden flex">
                  <motion.div
                    className="h-full"
                    style={{ backgroundColor: '#6A9E84' }}
                    initial={{ width: 0 }}
                    animate={{ width: '30%' }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                  />
                  <motion.div
                    className="h-full"
                    style={{ backgroundColor: '#C9A227' }}
                    initial={{ width: 0 }}
                    animate={{ width: '25%' }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                  />
                  <motion.div
                    className="h-full"
                    style={{ backgroundColor: '#E07A5F' }}
                    initial={{ width: 0 }}
                    animate={{ width: '25%' }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                  />
                  <motion.div
                    className="h-full"
                    style={{ backgroundColor: '#C8553D' }}
                    initial={{ width: 0 }}
                    animate={{ width: '20%' }}
                    transition={{ duration: 0.8, delay: 0.7 }}
                  />
                </div>
                <div className="flex justify-between mt-2">
                  <span className="text-caption text-[10px] text-[#6A9E84]">A (90+)</span>
                  <span className="text-caption text-[10px] text-[#C9A227]">B+ (85-89)</span>
                  <span className="text-caption text-[10px] text-[#E07A5F]">B (80-84)</span>
                  <span className="text-caption text-[10px] text-[#C8553D]">&lt;80</span>
                </div>
              </div>

              {/* Per-dimension mini bars */}
              <div className="space-y-2 mt-2">
                {DIMENSION_META.map((dim, i) => {
                  const key = dim.key as keyof typeof project
                  const score = (project[key] as { score: number }).score
                  return (
                    <div key={dim.key} className="flex items-center gap-3">
                      <span className="text-caption text-light-gray w-20 text-right shrink-0">
                        {dim.short}
                      </span>
                      <div className="flex-1 h-2 rounded-full bg-pale-gray overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ backgroundColor: dim.color }}
                          initial={{ width: 0 }}
                          animate={{ width: `${score}%` }}
                          transition={{ duration: 0.7, delay: 0.4 + i * 0.06 }}
                        />
                      </div>
                      <span className="font-mono text-mono-sm w-10 shrink-0" style={{ color: dim.color }}>
                        {score}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Dimension Bars */}
          <div className="mt-8">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-warm-coral" />
              <h2 className="text-h3 text-charcoal">Dimension Breakdown</h2>
            </div>
            <DimensionBars project={project} />
          </div>
        </motion.section>

        {/* Star Rating */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
        >
          <StarRating projectId={id || ''} />
        </motion.div>

        {/* Showcase Section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] as [number, number, number, number] }}
          className="mt-12"
        >
          <h2 className="text-h2 text-charcoal mb-6">
            Built With {project.title}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {project.showcase.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <ShowcaseCard item={item} />
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Related Projects */}
        {relatedProjects.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] as [number, number, number, number] }}
            className="mt-12"
          >
            <h2 className="text-h2 text-charcoal mb-6">Related Projects</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {relatedProjects.map((rp, i) => (
                <motion.div
                  key={rp.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                >
                  <RelatedCard project={rp} />
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Install Command */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          className="mt-12"
        >
          <h2 className="text-h2 text-charcoal mb-4">Get Started</h2>
          <InstallCommand command={project.installCommand} />
        </motion.section>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 text-center pb-12"
        >
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-charcoal text-white font-heading font-medium text-[15px] px-8 py-3 rounded-xl transition-all hover:bg-muted-charcoal"
          >
            <ExternalLink className="w-4 h-4" />
            View on GitHub
          </a>
        </motion.div>

        {/* Giscus Comments */}
        <GiscusComments />
      </div>
    </div>
  )
}
