import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, Shield, Lightbulb, Users, Puzzle, TrendingUp, BrainCircuit } from 'lucide-react'
import type { ProjectDetailData } from '@/data/projectDetails'
import { DIMENSION_META } from '@/data/projectDetails'

interface DimensionBarsProps {
  project: ProjectDetailData
}

const QUESTIONS: Record<string, string> = {
  securityEase: 'How safe and easy is it to use?',
  innovation: 'How innovative and unique is this project?',
  communityVitality: 'Is the community active and helpful?',
  ecosystem: 'Does it integrate well with other tools?',
  business: 'Can this drive real business value?',
  aiNative: 'How deeply integrated with AI capabilities?',
}

const ICONS = [
  Shield,
  Users,
  Lightbulb,
  Puzzle,
  TrendingUp,
  BrainCircuit,
]

export default function DimensionBars({ project }: DimensionBarsProps) {
  const [expanded, setExpanded] = useState<string | null>(null)

  const dimensions = DIMENSION_META.map((meta, i) => {
    const key = meta.key as keyof ProjectDetailData
    const data = project[key] as { score: number; evidence: string[] }
    return {
      ...meta,
      index: i,
      score: data.score,
      evidence: data.evidence,
      question: QUESTIONS[meta.key],
      Icon: ICONS[i],
    }
  })

  return (
    <div className="space-y-3">
      {dimensions.map((dim) => {
        const isOpen = expanded === dim.key
        return (
          <div
            key={dim.key}
            className="bg-white border border-pale-gray rounded-xl overflow-hidden transition-shadow duration-200 hover:shadow-sm"
          >
            {/* Header row */}
            <button
              onClick={() => setExpanded(isOpen ? null : dim.key)}
              className="w-full flex items-center gap-3 px-4 py-3 text-left"
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                style={{ backgroundColor: `${dim.color}15` }}
              >
                <dim.Icon className="w-4 h-4" style={{ color: dim.color }} />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-heading font-semibold text-[14px] text-charcoal truncate">
                    {dim.label}
                  </span>
                  <span
                    className="px-1.5 py-0.5 rounded-md font-mono text-[11px] font-medium shrink-0"
                    style={{ backgroundColor: `${dim.color}15`, color: dim.color }}
                  >
                    {dim.weight}%
                  </span>
                </div>
                <p className="text-caption text-light-gray mt-0.5">{dim.question}</p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="text-right">
                  <span className="font-mono font-semibold text-[16px]" style={{ color: dim.color }}>
                    {dim.score}
                  </span>
                </div>
                <motion.div
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="w-4 h-4 text-light-gray" />
                </motion.div>
              </div>
            </button>

            {/* Progress bar */}
            <div className="px-4 pb-2">
              <div className="h-1.5 rounded-full bg-pale-gray overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: dim.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${dim.score}%` }}
                  transition={{ duration: 0.8, delay: dim.index * 0.08, ease: [0.19, 1, 0.22, 1] as [number, number, number, number] }}
                />
              </div>
            </div>

            {/* Expanded evidence */}
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.19, 1, 0.22, 1] as [number, number, number, number] }}
                  className="overflow-hidden"
                >
                  <div className="px-4 pb-4 pt-1 space-y-2">
                    <p className="text-label text-light-gray uppercase tracking-wider">Evidence</p>
                    {dim.evidence.map((quote, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 text-body-sm text-muted-charcoal"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                          style={{ backgroundColor: dim.color }}
                        />
                        {quote}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
