import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { DIMENSION_META, getDimensionQuestion, getDimensionWeight } from '@/data/projectDetails'

interface HexRadarProps {
  scores: number[]
  size?: number
  animated?: boolean
  domainColor?: string
  centerScore?: number
}

export default function HexRadar({
  scores,
  size = 280,
  animated = true,
  domainColor = '#5E81AC',
  centerScore,
}: HexRadarProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const center = 150
  const maxRadius = 110
  const labelRadius = 132
  const angleStep = (Math.PI * 2) / 6

  const points = useMemo(() => {
    return scores.map((score, i) => {
      const angle = i * angleStep - Math.PI / 2
      const r = (score / 100) * maxRadius
      return [center + Math.cos(angle) * r, center + Math.sin(angle) * r]
    })
  }, [scores, center, maxRadius, angleStep])

  const axisPoints = useMemo(() => {
    return Array.from({ length: 6 }, (_, i) => {
      const angle = i * angleStep - Math.PI / 2
      return [center + Math.cos(angle) * maxRadius, center + Math.sin(angle) * maxRadius]
    })
  }, [center, maxRadius, angleStep])

  const labelPositions = useMemo(() => {
    return Array.from({ length: 6 }, (_, i) => {
      const angle = i * angleStep - Math.PI / 2
      return [center + Math.cos(angle) * labelRadius, center + Math.sin(angle) * labelRadius]
    })
  }, [center, labelRadius, angleStep])

  const polygonPoints = points.map((p) => p.join(',')).join(' ')

  // Build fill color from domain color at 15% opacity
  const fillRgba = useMemo(() => {
    const hex = domainColor.replace('#', '')
    const r = parseInt(hex.substring(0, 2), 16)
    const g = parseInt(hex.substring(2, 4), 16)
    const b = parseInt(hex.substring(4, 6), 16)
    return `rgba(${r},${g},${b},0.15)`
  }, [domainColor])

  const radarContent = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 300 300"
      className="overflow-visible"
    >
      {/* Concentric guide circles at 50% and 100% */}
      {[0.5, 1].map((scale, idx) => {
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
            strokeDasharray={idx === 0 ? '3 3' : 'none'}
            opacity={0.6}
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
        fill={fillRgba}
        stroke={domainColor}
        strokeWidth={2}
        strokeLinejoin="round"
        initial={animated ? { opacity: 0, scale: 0 } : false}
        animate={animated ? { opacity: 1, scale: 1 } : false}
        transition={{
          duration: 0.9,
          ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number],
        }}
        style={{ transformOrigin: `${center}px ${center}px` }}
      />

      {/* Vertex dots + hover targets */}
      {points.map((p, i) => {
        const meta = DIMENSION_META[i]
        const isHovered = hoveredIndex === i
        return (
          <g key={`vertex-${i}`}>
            <motion.circle
              cx={p[0]}
              cy={p[1]}
              r={isHovered ? 8 : 5}
              fill={meta.color}
              stroke="white"
              strokeWidth={2}
              initial={animated ? { scale: 0 } : false}
              animate={animated ? { scale: 1 } : false}
              transition={{
                duration: 0.5,
                delay: 0.4 + i * 0.06,
                ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number],
              }}
              style={{ cursor: 'pointer' }}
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
          // top
          textAnchor = 'middle'
          dy = -10
        } else if (Math.abs(angle - Math.PI / 2) < 0.1) {
          // bottom
          textAnchor = 'middle'
          dy = 18
        } else if (angle > -Math.PI / 2 && angle < Math.PI / 2) {
          // right side
          textAnchor = 'start'
          dx = 10
        } else {
          // left side
          textAnchor = 'end'
          dx = -10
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

      {/* Center: large Spectrum Score number */}
      {centerScore !== undefined && (
        <g>
          <text
            x={center}
            y={center - 4}
            textAnchor="middle"
            dominantBaseline="middle"
            className="font-heading font-bold"
            style={{ fontSize: 22, fill: '#2D2D2D', pointerEvents: 'none' }}
          >
            {centerScore}
          </text>
          <text
            x={center}
            y={center + 12}
            textAnchor="middle"
            dominantBaseline="middle"
            className="font-body font-medium"
            style={{ fontSize: 9, fill: '#8A8A8A', pointerEvents: 'none', letterSpacing: '0.08em' }}
          >
            SPECTRUM
          </text>
        </g>
      )}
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
            left: `${(labelPositions[hoveredIndex][0] / 300) * 100}%`,
            top: `${(labelPositions[hoveredIndex][1] / 300) * 100}%`,
            transform: 'translate(-50%, -120%)',
            minWidth: 180,
          }}
        >
          <p className="font-heading font-semibold text-[13px]" style={{ color: DIMENSION_META[hoveredIndex].color }}>
            {DIMENSION_META[hoveredIndex].label}
          </p>
          <p className="font-mono text-[12px] text-white/80 mt-1">
            Score: {scores[hoveredIndex]} / 100
          </p>
          <p className="text-[11px] text-white/50 mt-0.5">
            Weight: {getDimensionWeight(hoveredIndex)}%
          </p>
          <p className="text-[11px] text-white/60 mt-1.5 pt-1.5 border-t border-white/10 leading-relaxed">
            {getDimensionQuestion(hoveredIndex)}
          </p>
        </div>
      )}
    </div>
  )
}
