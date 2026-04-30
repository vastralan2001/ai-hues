import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { ChevronDown, Shield, Lightbulb, Users, Puzzle, Briefcase, BrainCircuit } from 'lucide-react'
import type { ProjectDetailData } from '@/data/projectDetails'
import { DIMENSION_META, getDimensionQuestion } from '@/data/projectDetails'

interface DimensionBarsProps {
  project: ProjectDetailData
}

const ICONS = [
  Shield,
  Users,
  Lightbulb,
  Puzzle,
  Briefcase,
  BrainCircuit,
]

function AnimatedScore({ target, color, delay }: { target: number; color: string; delay: number }) {
  const [display, setDisplay] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-40px' })

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const duration = 1200
    const startTime = performance.now() + delay

    const tick = (now: number) => {
      const elapsed = now - startTime
      if (elapsed < 0) {
        requestAnimationFrame(tick)
        return
      }
      const progress = Math.min(elapsed / duration, 1)
      const ease = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(start + (target - start) * ease))
      if (progress < 1) {
        requestAnimationFrame(tick)
      }
    }
    requestAnimationFrame(tick)
  }, [isInView, target, delay])

  return (
    <span ref={ref} className="font-mono font-semibold text-[16px]" style={{ color }}>
      {display}
    </span>
  )
}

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
      question: getDimensionQuestion(i),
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
                  <AnimatedScore target={dim.score} color={dim.color} delay={dim.index * 100} />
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
                  transition={{
                    duration: 0.8,
                    delay: dim.index * 0.1,
                    ease: [0.19, 1, 0.22, 1] as [number, number, number, number],
                  }}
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
