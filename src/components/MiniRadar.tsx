import { motion } from 'framer-motion'

const DIMENSION_COLORS = [
  '#5E81AC', // Security & Ease
  '#81B29A', // Community Vitality
  '#E07A5F', // Innovation
  '#B8A9C9', // Blendability
  '#E9C46A', // Business Potential
  '#C8553D', // AI Native
]

interface MiniRadarProps {
  scores: number[]
  size?: number
  animated?: boolean
}

export default function MiniRadar({ scores, size = 80, animated = false }: MiniRadarProps) {
  const center = size / 2
  const radius = size * 0.38
  const angleStep = (Math.PI * 2) / 6

  const points = scores.map((score, i) => {
    const angle = i * angleStep - Math.PI / 2
    const r = (score / 100) * radius
    return [center + Math.cos(angle) * r, center + Math.sin(angle) * r]
  })

  const axisPoints = Array.from({ length: 6 }, (_, i) => {
    const angle = i * angleStep - Math.PI / 2
    return [center + Math.cos(angle) * radius, center + Math.sin(angle) * radius]
  })

  const polygonPoints = points.map((p) => p.join(',')).join(' ')

  const radarContent = (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {/* Axis lines */}
      {axisPoints.map((p, i) => (
        <line
          key={`axis-${i}`}
          x1={center}
          y1={center}
          x2={p[0]}
          y2={p[1]}
          stroke="#E8E6E1"
          strokeWidth={1}
        />
      ))}
      {/* Grid rings */}
      {[0.33, 0.66, 1].map((scale, idx) => {
        const ringPoints = axisPoints.map((p) => [
          center + (p[0] - center) * scale,
          center + (p[1] - center) * scale,
        ])
        const d = ringPoints.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0]} ${p[1]}`).join(' ') + ' Z'
        return (
          <path
            key={`ring-${idx}`}
            d={d}
            fill="none"
            stroke="#E8E6E1"
            strokeWidth={0.5}
          />
        )
      })}
      {/* Data fill */}
      <polygon
        points={polygonPoints}
        fill="rgba(224,122,95,0.12)"
        stroke="#E07A5F"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      {/* Vertex dots */}
      {points.map((p, i) => (
        <circle
          key={`dot-${i}`}
          cx={p[0]}
          cy={p[1]}
          r={3}
          fill={DIMENSION_COLORS[i]}
        />
      ))}
    </svg>
  )

  if (animated) {
    return (
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number] }}
      >
        {radarContent}
      </motion.div>
    )
  }

  return radarContent
}
