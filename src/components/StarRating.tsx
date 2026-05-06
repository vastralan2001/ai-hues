import { useState } from 'react'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { useRatings } from '@/hooks/useRatings'

interface StarRatingProps {
  projectId: string
}

export default function StarRating({ projectId }: StarRatingProps) {
  const { getRating, setRating, getAverage, ratings } = useRatings()
  const currentRating = getRating(projectId)
  const [hoverRating, setHoverRating] = useState(0)
  const [animatingStar, setAnimatingStar] = useState<number | null>(null)

  const average = getAverage(projectId)
  const totalRatingsCount = Object.keys(ratings).length

  const handleClick = (value: number) => {
    setRating(projectId, value)
    setAnimatingStar(value)
    setTimeout(() => setAnimatingStar(null), 300)
  }

  const displayRating = hoverRating || currentRating

  return (
    <div className="mt-10 pt-8 border-t border-pale-gray">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
        <div>
          <h3 className="text-h3 text-charcoal mb-1">Rate This Project</h3>
          <p className="text-body-sm text-muted-charcoal">
            Your rating helps others discover great tools.
          </p>
        </div>
        <div className="text-right">
          {currentRating > 0 && (
            <p className="text-body-sm text-muted-charcoal">
              Your rating: <span className="font-semibold text-charcoal">{currentRating} star{currentRating !== 1 ? 's' : ''}</span>
            </p>
          )}
          <p className="text-caption text-light-gray">
            Average: {average.toFixed(1)} ({totalRatingsCount} rating{totalRatingsCount !== 1 ? 's' : ''})
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => {
          const isFilled = star <= displayRating
          const isAnimating = animatingStar === star

          return (
            <motion.button
              key={star}
              onClick={() => handleClick(star)}
              onMouseEnter={() => setHoverRating(star)}
              onMouseLeave={() => setHoverRating(0)}
              whileTap={{ scale: 0.9 }}
              animate={isAnimating ? { scale: [1, 1.4, 1] } : {}}
              transition={{ duration: 0.25 }}
              className="p-1 transition-colors duration-150"
              aria-label={`Rate ${star} star${star !== 1 ? 's' : ''}`}
            >
              <Star
                className={`w-8 h-8 transition-colors duration-150 ${
                  isFilled
                    ? 'fill-[#E9C46A] text-[#E9C46A]'
                    : 'fill-transparent text-pale-gray hover:text-[#E9C46A]/60'
                }`}
              />
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
