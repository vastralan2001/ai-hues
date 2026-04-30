import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { DIMENSION_META } from '@/data/projectDetails'

interface HexRadarProps {
  scores: number[]
  size?: number
  animated?: boolean
}

export default function HexRadar({ scores, size = 320, animated = true }: HexRadarProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const center = size / 2
  const radius = size * 0.38
  const labelRadius = size * 0.46
  const angleStep = (Math.PI * 2) / 6

  const points = useMemo(() => {
    return scores.map((score, i) => {
      const angle = i * angleStep - Math.PI / 2
      const r = (score / 100) * radius
      return [center + Math.cos(angle) * r, center + Math.sin(angle) * r]
    })
  }, [scores, center, radius, angleStep])

  const axisPoints = useMemo(() => {
    return Array.from({ length: 6 }, (_, i) => {
      const angle = i * angleStep - Math.PI / 2
      return [center + Math.cos(angle) * radius, center + Math.sin(angle) * radius]
    })
  }, [center, radius, angleStep])

  const labelPositions = useMemo(() => {
    return Array.from({ length: 6 }, (_, i) => {
      const angle = i * angleStep - Math.PI / 2
      return [center + Math.cos(angle) * labelRadius, center + Math.sin(angle) * labelRadius]
    })
  }, [center, labelRadius, angleStep])

  const polygonPoints = points.map((p) => p.join(',')).join(' ')

  const radarContent = (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="overflow-visible">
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
            strokeWidth={0.8}
            strokeDasharray={idx === 2 ? 'none' : '4 4'}
          />
        )
      })}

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

      {/* Data polygon */}
      <motion.polygon
        points={polygonPoints}
        fill="rgba(94,129,172,0.10)"
        stroke="#5E81AC"
        strokeWidth={2}
        strokeLinejoin="round"
        initial={animated ? { opacity: 0, scale: 0.5 } : false}
        animate={animated ? { opacity: 1, scale: 1 } : false}
        transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] as [number, number, number, number] }}
        style={{ transformOrigin: `${center}px ${center}px` }}
      />

      {/* Vertex dots + hover targets */}
      {points.map((p, i) => {
        const meta = DIMENSION_META[i]
        const isHovered = hoveredIndex === i
        return (
          <g key={`vertex-${i}`}>
            <circle
              cx={p[0]}
              cy={p[1]}
              r={isHovered ? 8 : 5}
              fill={meta.color}
              stroke="white"
              strokeWidth={2}
              style={{ transition: 'all 0.2s ease', cursor: 'pointer' }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            />
            {/* Invisible larger hit area */}
            <circle
              cx={p[0]}
              cy={p[1]}
              r={18}
              fill="transparent"
              style={{ cursor: 'pointer' }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
            />
          </g>
        )
      })}

      {/* Labels */}
      {labelPositions.map((p, i) => {
        const meta = DIMENSION_META[i]
        const isHovered = hoveredIndex === i
        const angle = i * angleStep - Math.PI / 2
        let textAnchor: 'start' | 'middle' | 'end' = 'middle'
        let dx = 0
        let dy = 0

        if (Math.abs(angle + Math.PI / 2) < 0.1) {
          textAnchor = 'middle'
          dy = -8
        } else if (Math.abs(angle - Math.PI / 2) < 0.1) {
          textAnchor = 'middle'
          dy = 14
        } else if (angle > -Math.PI / 2 && angle < Math.PI / 2) {
          textAnchor = 'start'
          dx = 8
        } else {
          textAnchor = 'end'
          dx = -8
        }

        return (
          <g key={`label-${i}`}>
            <text
              x={p[0] + dx}
              y={p[1] + dy}
              textAnchor={textAnchor}
              className="font-heading font-semibold"
              style={{
                fontSize: isHovered ? 13 : 11,
                fill: isHovered ? meta.color : '#4A4A4A',
                transition: 'all 0.2s ease',
                pointerEvents: 'none',
              }}
            >
              {meta.short}
            </text>
            <text
              x={p[0] + dx}
              y={p[1] + dy + (dy > 0 ? 14 : -6)}
              textAnchor={textAnchor}
              className="font-mono font-medium"
              style={{
                fontSize: 10,
                fill: isHovered ? meta.color : '#8A8A8A',
                opacity: isHovered ? 1 : 0.7,
                transition: 'all 0.2s ease',
                pointerEvents: 'none',
              }}
            >
              {scores[i]}%
            </text>
          </g>
        )
      })}

      {/* Center label */}
      <text
        x={center}
        y={center}
        textAnchor="middle"
        dominantBaseline="middle"
        className="font-heading font-bold"
        style={{ fontSize: 14, fill: '#2D2D2D', opacity: 0.15, pointerEvents: 'none' }}
      >
        HUES
      </text>
    </svg>
  )

  return (
    <div className="relative inline-block">
      {radarContent}
      {/* Tooltip */}
      {hoveredIndex !== null && (
        <div
          className="absolute z-50 bg-charcoal text-white rounded-xl px-4 py-3 shadow-lg pointer-events-none"
          style={{
            left: `${(labelPositions[hoveredIndex][0] / size) * 100}%`,
            top: `${(labelPositions[hoveredIndex][1] / size) * 100}%`,
            transform: 'translate(-50%, -120%)',
            minWidth: 160,
          }}
        >
          <p className="font-heading font-semibold text-[13px]" style={{ color: DIMENSION_META[hoveredIndex].color }}>
            {DIMENSION_META[hoveredIndex].label}
          </p>
          <p className="font-mono text-[12px] text-white/80 mt-1">
            Score: {scores[hoveredIndex]} / 100
          </p>
          <p className="text-[11px] text-white/50 mt-0.5">
            Weight: {DIMENSION_META[hoveredIndex].weight}%
          </p>
        </div>
      )}
    </div>
  )
}
