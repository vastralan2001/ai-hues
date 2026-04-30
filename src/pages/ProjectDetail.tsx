import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft,
  Star,
  GitFork,
  Tag,
  Calendar,
  FileText,
  ExternalLink,
  TrendingUp,
} from 'lucide-react'
import HexRadar from '@/components/HexRadar'
import DimensionBars from '@/components/DimensionBars'
import MiniRadar from '@/components/MiniRadar'
import { projectDetails, getProjectScoresArray, DIMENSION_META } from '@/data/projectDetails'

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
            We couldn't find a project with that ID in our database.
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
      : `${strongestLabels.slice(0, -1).join(', ')} and ${strongestLabels[strongestLabels.length - 1]}`

  const gradeColors: Record<string, string> = {
    'A+': '#6A9E84',
    A: '#6A9E84',
    'A-': '#6A9E84',
    'B+': '#C9A227',
    B: '#C9A227',
    'B-': '#C9A227',
    'C+': '#E07A5F',
    C: '#E07A5F',
    'C-': '#E07A5F',
    D: '#C8553D',
    F: '#C8553D',
  }

  const gradeBarColor = gradeColors[project.grade] || '#8A8A8A'

  return (
    <div className="min-h-[100dvh] bg-warm-off-white">
      {/* Top bar */}
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 pt-6">
        <button
          onClick={() => navigate('/discover')}
          className="inline-flex items-center gap-2 text-body text-muted-charcoal hover:text-charcoal transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Discover
        </button>
      </div>

      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] as [number, number, number, number] }}
        >
          <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: `${project.iconColor}15` }}
            >
              <div
                className="w-8 h-8 rounded-lg"
                style={{ backgroundColor: project.iconColor }}
              />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-1">
                <h1 className="text-display-md text-charcoal">{project.title}</h1>
                <span
                  className="px-2.5 py-1 rounded-lg font-mono font-semibold text-[13px]"
                  style={{ backgroundColor: `${gradeBarColor}15`, color: gradeBarColor }}
                >
                  {project.grade}
                </span>
              </div>
              <p className="text-body-lg text-muted-charcoal">{project.tagline}</p>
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
            </div>
            <div className="shrink-0 hidden sm:block">
              <MiniRadar scores={scores} size={72} />
            </div>
          </div>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.19, 1, 0.22, 1] as [number, number, number, number] }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8"
        >
          <div className="bg-white border border-pale-gray rounded-xl px-4 py-3">
            <div className="flex items-center gap-2 text-light-gray mb-1">
              <Star className="w-3.5 h-3.5" />
              <span className="text-caption uppercase tracking-wider">Stars</span>
            </div>
            <p className="font-mono font-semibold text-[18px] text-charcoal">{project.githubStars}</p>
          </div>
          <div className="bg-white border border-pale-gray rounded-xl px-4 py-3">
            <div className="flex items-center gap-2 text-light-gray mb-1">
              <GitFork className="w-3.5 h-3.5" />
              <span className="text-caption uppercase tracking-wider">Forks</span>
            </div>
            <p className="font-mono font-semibold text-[18px] text-charcoal">{project.githubForks}</p>
          </div>
          <div className="bg-white border border-pale-gray rounded-xl px-4 py-3">
            <div className="flex items-center gap-2 text-light-gray mb-1">
              <Calendar className="w-3.5 h-3.5" />
              <span className="text-caption uppercase tracking-wider">Latest</span>
            </div>
            <p className="font-mono font-semibold text-[18px] text-charcoal">{project.latestRelease}</p>
          </div>
          <div className="bg-white border border-pale-gray rounded-xl px-4 py-3">
            <div className="flex items-center gap-2 text-light-gray mb-1">
              <FileText className="w-3.5 h-3.5" />
              <span className="text-caption uppercase tracking-wider">License</span>
            </div>
            <p className="font-mono font-semibold text-[18px] text-charcoal">{project.license}</p>
          </div>
        </motion.div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          {/* Left: Radar + description */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.19, 1, 0.22, 1] as [number, number, number, number] }}
            className="space-y-6"
          >
            <div className="bg-white border border-pale-gray rounded-2xl p-6 flex flex-col items-center">
              <HexRadar scores={scores} size={300} animated />
              <p className="text-body-sm text-muted-charcoal text-center mt-4 max-w-xs">
                This project scores strongest on{' '}
                <span className="font-semibold text-charcoal">{strongestText}</span>.
              </p>
            </div>

            <div className="bg-white border border-pale-gray rounded-2xl p-6">
              <h2 className="text-h3 text-charcoal mb-3">About</h2>
              <p className="text-body text-muted-charcoal">{project.description}</p>
            </div>

            {/* Grade distribution mini-bars */}
            <div className="bg-white border border-pale-gray rounded-2xl p-6">
              <h2 className="text-h3 text-charcoal mb-4">Score Distribution</h2>
              <div className="space-y-3">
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
                          transition={{ duration: 0.7, delay: i * 0.06 }}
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
          </motion.div>

          {/* Right: Dimension breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35, ease: [0.19, 1, 0.22, 1] as [number, number, number, number] }}
          >
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-warm-coral" />
              <h2 className="text-h3 text-charcoal">Dimension Breakdown</h2>
            </div>
            <DimensionBars project={project} />
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-12 text-center pb-12"
        >
          <a
            href={`https://github.com/${project.id === 'supabase' ? 'supabase/supabase' : project.id === 'nextjs' ? 'vercel/next.js' : 'strapi/strapi'}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-charcoal text-white font-heading font-medium text-[15px] px-8 py-3 rounded-xl transition-all hover:bg-muted-charcoal"
          >
            <ExternalLink className="w-4 h-4" />
            View on GitHub
          </a>
        </motion.div>
      </div>
    </div>
  )
}
