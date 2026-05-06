import { useState } from 'react'
import { motion } from 'framer-motion'
import { ThumbsUp } from 'lucide-react'
import { useUsedProjects } from '@/hooks/useUsedProjects'

interface UsedButtonProps {
  projectId: string
}

export default function UsedButton({ projectId }: UsedButtonProps) {
  const { isUsed, toggleUsed, getProjectCount } = useUsedProjects()
  const used = isUsed(projectId)
  const count = getProjectCount(projectId)
  const [animating, setAnimating] = useState(false)

  const handleClick = () => {
    setAnimating(true)
    toggleUsed(projectId)
    setTimeout(() => setAnimating(false), 200)
  }

  return (
    <motion.button
      onClick={handleClick}
      whileTap={{ scale: 0.95 }}
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 border transition-all duration-200 font-heading font-medium text-[14px] ${
        used
          ? 'bg-[#81B29A] text-white border-[#81B29A] hover:bg-[#6A9E84]'
          : 'bg-white text-charcoal border-pale-gray hover:bg-soft-cream'
      }`}
      title={used ? 'You marked this as used' : 'Mark as used'}
    >
      <motion.span
        animate={animating ? { scale: [1, 1.3, 1] } : {}}
        transition={{ duration: 0.2 }}
      >
        <ThumbsUp className="w-4 h-4" />
      </motion.span>
      {used ? 'Used ✓' : 'I Use This'}
      <span className={`text-[12px] ${used ? 'text-white/80' : 'text-light-gray'}`}>
        {count.toLocaleString()}
      </span>
    </motion.button>
  )
}
