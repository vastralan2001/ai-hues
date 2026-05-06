import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { Heart, ArrowRight, Trash2, Compass } from 'lucide-react'
import { useSaved } from '@/hooks/useSaved'
import { projectDetails, getProjectScoresArray, DOMAIN_COLORS, DOMAIN_LABELS } from '@/data/projectDetails'
import { HUE_COLORS, HUE_LABELS } from '@/data/projects'
import MiniRadar from '@/components/MiniRadar'

/* ── domain tabs ── */
const DOMAINS = ['All', 'Frontend', 'Backend', 'DevOps', 'AI/ML', 'Data', 'Mobile'] as const

type DomainTab = typeof DOMAINS[number]

const DOMAIN_TAB_MAP: Record<string, string> = {
  Frontend: 'frontend',
  Backend: 'backend',
  DevOps: 'devops',
  'AI/ML': 'aiml',
  Data: 'data',
  Mobile: 'mobile',
}

/* ================================================================== */
export default function Saved() {
  const { saved, toggleSaved } = useSaved()
  const navigate = useNavigate()
  const [activeDomain, setActiveDomain] = useState<DomainTab>('All')

  const savedProjects = useMemo(() => {
    return saved
      .map((id) => projectDetails[id])
      .filter(Boolean)
  }, [saved])

  const filteredProjects = useMemo(() => {
    if (activeDomain === 'All') return savedProjects
    const domainKey = DOMAIN_TAB_MAP[activeDomain]
    return savedProjects.filter((p) => p.domain === domainKey)
  }, [savedProjects, activeDomain])

  const handleRemove = (id: string, e: React.MouseEvent) => {
    e.stopPropagation()
    e.preventDefault()
    toggleSaved(id)
  }

  return (
    <div className="min-h-[100dvh] bg-warm-off-white">
      {/* ── Page Header ── */}
      <section className="pt-[96px] pb-8 border-b border-pale-gray">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] as [number, number, number, number] }}
          >
            <div className="flex items-center gap-2 text-body-sm text-light-gray mb-4">
              <Link to="/" className="text-warm-coral hover:underline underline-offset-4">
                Home
              </Link>
              <span>/</span>
              <span>Saved</span>
            </div>
            <h1 className="font-heading font-bold text-display-lg text-charcoal mb-2">
              Saved Projects
            </h1>
            <p className="text-body-lg text-muted-charcoal max-w-[540px]">
              Your personal shortlist. Projects you want to revisit, compare, or adopt.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* ── Domain Tabs ── */}
        {savedProjects.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex flex-wrap gap-2 mb-8"
          >
            {DOMAINS.map((domain) => {
              const isActive = activeDomain === domain
              const count =
                domain === 'All'
                  ? savedProjects.length
                  : savedProjects.filter((p) => p.domain === DOMAIN_TAB_MAP[domain]).length
              return (
                <button
                  key={domain}
                  onClick={() => setActiveDomain(domain)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-medium transition-all duration-200 border ${
                    isActive
                      ? 'bg-warm-coral text-white border-warm-coral'
                      : 'bg-white text-muted-charcoal border-pale-gray hover:border-warm-coral hover:text-warm-coral'
                  }`}
                >
                  {domain}
                  <span
                    className={`text-[11px] font-mono px-1.5 py-0.5 rounded-full ${
                      isActive ? 'bg-white/20 text-white' : 'bg-pale-gray text-light-gray'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </motion.div>
        )}

        {/* ── Empty State ── */}
        {savedProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center justify-center py-24"
          >
            <div className="w-20 h-20 rounded-full bg-pale-gray/50 flex items-center justify-center mb-6">
              <Heart className="w-10 h-10 text-pale-gray" />
            </div>
            <h3 className="font-heading font-medium text-h3 text-muted-charcoal mb-2">
              No projects saved yet
            </h3>
            <p className="text-body text-light-gray mb-8 text-center max-w-[400px]">
              Browse the Discover page and tap the heart icon to save projects you&apos;re interested in.
            </p>
            <button
              onClick={() => navigate('/discover')}
              className="inline-flex items-center gap-2 bg-warm-coral text-white font-heading font-medium text-[14px] px-6 py-3 rounded-xl transition-all duration-200 hover:bg-coral-hover hover:-translate-y-[1px] hover:shadow-[0_4px_16px_rgba(224,122,95,0.25)]"
            >
              <Compass className="w-4 h-4" />
              Browse Discover
            </button>
          </motion.div>
        )}

        {/* ── Filtered Empty ── */}
        {savedProjects.length > 0 && filteredProjects.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16">
            <p className="text-body text-muted-charcoal mb-4">
              No saved projects in this domain.
            </p>
            <button
              onClick={() => setActiveDomain('All')}
              className="text-warm-coral font-medium hover:underline"
            >
              Show all saved projects
            </button>
          </div>
        )}

        {/* ── Project Grid ── */}
        {filteredProjects.length > 0 && (
          <motion.div
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredProjects.map((project, i) => (
              <SavedProjectCard
                key={project.id}
                project={project}
                index={i}
                onRemove={(e) => handleRemove(project.id, e)}
              />
            ))}
          </motion.div>
        )}
      </div>
    </div>
  )
}

/* ================================================================== */
/* Saved Project Card */
function SavedProjectCard({
  project,
  index,
  onRemove,
}: {
  project: typeof projectDetails[string]
  index: number
  onRemove: (e: React.MouseEvent) => void
}) {
  const scores = getProjectScoresArray(project)
  const domainColor = DOMAIN_COLORS[project.domain] || '#8A8A8A'
  const domainLabel = DOMAIN_LABELS[project.domain] || project.domain
  const hueColor = HUE_COLORS[project.domain as keyof typeof HUE_COLORS] || domainColor

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
      className="group bg-white border border-pale-gray rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-[3px] transition-all duration-300"
    >
      {/* Top color bar */}
      <div className="h-1.5 w-full" style={{ backgroundColor: hueColor }} />

      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1.5">
              <span
                className="inline-block px-2 py-0.5 rounded-md text-[11px] font-semibold uppercase tracking-wider"
                style={{ backgroundColor: `${domainColor}18`, color: domainColor }}
              >
                {domainLabel}
              </span>
            </div>
            <h4 className="font-heading font-medium text-h4 text-charcoal truncate">
              {project.title}
            </h4>
            <p className="text-body-sm text-muted-charcoal line-clamp-1 mt-0.5">
              {project.tagline}
            </p>
          </div>

          <div className="flex flex-col items-center gap-1 shrink-0">
            <MiniRadar scores={scores} size={56} animated={false} />
            <span className="font-mono text-[10px] text-light-gray">Spectrum</span>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="inline-block px-2 py-0.5 bg-soft-cream text-muted-charcoal border border-pale-gray rounded-md text-[11px] font-medium"
            >
              {tag}
            </span>
          ))}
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
            <span
              className="inline-flex items-center px-2 py-0.5 rounded-md font-mono font-semibold text-[14px]"
              style={{
                backgroundColor: `${domainColor}18`,
                color: domainColor,
              }}
            >
              {project.overallScore}
            </span>
            <motion.button
              onClick={onRemove}
              whileTap={{ scale: 0.85 }}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-light-gray hover:text-error hover:bg-error/10 transition-colors"
              title="Remove from saved"
              aria-label="Remove from saved"
            >
              <Trash2 className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
