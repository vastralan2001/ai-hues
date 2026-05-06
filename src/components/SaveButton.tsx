import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { useSaved } from '@/hooks/useSaved'

interface SaveButtonProps {
  projectId: string
  size?: 'sm' | 'md'
}

export default function SaveButton({ projectId, size = 'md' }: SaveButtonProps) {
  const { isSaved, toggleSaved } = useSaved()
  const saved = isSaved(projectId)
  const [animating, setAnimating] = useState(false)

  const handleClick = (e?: React.MouseEvent) => {
    e?.stopPropagation()
    setAnimating(true)
    toggleSaved(projectId)
    setTimeout(() => setAnimating(false), 250)
  }

  const iconSize = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5'
  const buttonSize = size === 'sm'
    ? 'w-8 h-8 rounded-lg'
    : 'inline-flex items-center gap-2 rounded-full px-4 py-2'

  return (
    <motion.button
      onClick={handleClick}
      whileTap={{ scale: 0.9 }}
      animate={animating ? { scale: [1, 1.25, 1] } : {}}
      transition={{ duration: 0.25 }}
      className={`transition-all duration-200 ${
        size === 'sm'
          ? `flex items-center justify-center ${saved ? 'text-[#E07A5F]' : 'text-light-gray hover:text-[#E07A5F]'}`
          : `${saved ? 'bg-[#E07A5F]/10 text-[#E07A5F] border-[#E07A5F]/30' : 'bg-white text-charcoal border-pale-gray hover:bg-soft-cream'} border font-heading font-medium text-[14px]`
      } ${buttonSize}`}
      title={saved ? 'Remove from saved' : 'Save for later'}
      aria-label={saved ? 'Saved' : 'Save'}
    >
      <Heart
        className={`${iconSize} transition-all duration-200 ${saved ? 'fill-[#E07A5F]' : 'fill-transparent'}`}
      />
      {size === 'md' && (saved ? 'Saved' : 'Save')}
    </motion.button>
  )
}
