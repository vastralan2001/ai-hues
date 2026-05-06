import { useState } from 'react'
import { motion } from 'framer-motion'
import { MessageCircle, ThumbsUp, Heart, Clock, AlertCircle } from 'lucide-react'

const MOCK_COMMENTS = [
  {
    id: 1,
    author: 'Marco Delgado',
    avatar: 'M',
    avatarColor: '#E07A5F',
    date: '3 days ago',
    content: 'Used this for my indie SaaS and it saved me weeks of setup time. The starter template alone is worth it. Highly recommended for non-technical founders who want to move fast.',
    likes: 24,
    replies: 3,
    liked: true,
  },
  {
    id: 2,
    author: 'Jen Liang',
    avatar: 'J',
    avatarColor: '#81B29A',
    date: '1 week ago',
    content: 'First time using this ecosystem and I was amazed how well everything worked together. The docs could be a bit friendlier for beginners though.',
    likes: 18,
    replies: 1,
    liked: false,
  },
  {
    id: 3,
    author: 'Priya Sharma',
    avatar: 'P',
    avatarColor: '#B8A9C9',
    date: '2 weeks ago',
    content: 'Built a DevBlog clone in a weekend using this. The community Discord was super helpful when I got stuck on configuration. Shoutout to the maintainers!',
    likes: 42,
    replies: 5,
    liked: true,
  },
  {
    id: 4,
    author: 'Alex Rivera',
    avatar: 'A',
    avatarColor: '#E9C46A',
    date: '3 weeks ago',
    content: 'Security concerns here. Found a CVE from last year that was patched but not well communicated. Would appreciate a SECURITY.md in the repo.',
    likes: 12,
    replies: 2,
    liked: false,
  },
  {
    id: 5,
    author: 'Sarah Kim',
    avatar: 'S',
    avatarColor: '#C8553D',
    date: '1 month ago',
    content: 'This is the backbone of my PetPals app. Zero to MVP in 3 weeks. The AI_Hues score helped me convince my co-founder that this was the right choice.',
    likes: 67,
    replies: 8,
    liked: true,
  },
]

function CommentCard({ comment, index }: { comment: typeof MOCK_COMMENTS[0]; index: number }) {
  const [liked, setLiked] = useState(comment.liked)
  const [likeCount, setLikeCount] = useState(comment.likes)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="flex gap-4 p-4 rounded-xl bg-white/60 hover:bg-white transition-colors"
    >
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm shrink-0"
        style={{ backgroundColor: comment.avatarColor }}
      >
        {comment.avatar}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="font-semibold text-[#2D2D2D] text-sm">{comment.author}</span>
          <span className="text-[#9B9B9B] text-xs flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {comment.date}
          </span>
        </div>
        <p className="text-[#5D5D5D] text-sm leading-relaxed mb-3">{comment.content}</p>
        <div className="flex items-center gap-4">
          <button
            onClick={() => {
              setLiked(!liked)
              setLikeCount(likeCount + (liked ? -1 : 1))
            }}
            className={`flex items-center gap-1.5 text-xs transition-colors ${
              liked ? 'text-[#E07A5F]' : 'text-[#9B9B9B] hover:text-[#E07A5F]'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${liked ? 'fill-current' : ''}`} />
            {likeCount}
          </button>
          <span className="flex items-center gap-1.5 text-xs text-[#9B9B9B]">
            <MessageCircle className="w-3.5 h-3.5" />
            {comment.replies} replies
          </span>
        </div>
      </div>
    </motion.div>
  )
}

export default function MockDiscussion() {
  const [showAll, setShowAll] = useState(false)
  const displayed = showAll ? MOCK_COMMENTS : MOCK_COMMENTS.slice(0, 3)

  return (
    <div className="mt-12 pt-8 border-t border-[#E5E5E5]">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-xl font-semibold text-[#2D2D2D]">Community Discussion</h3>
        <span className="text-xs text-[#9B9B9B] bg-[#F3F4F6] px-2 py-1 rounded-full">
          {MOCK_COMMENTS.length} comments
        </span>
      </div>
      <p className="text-sm text-[#5D5D5D] mb-6">
        Share your experience, ask questions, or suggest improvements.
      </p>

      {/* Config Alert */}
      <div className="flex items-start gap-3 p-4 mb-6 rounded-xl bg-[#FFF8E1] border border-[#FFE082]">
        <AlertCircle className="w-5 h-5 text-[#E9C46A] shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-medium text-[#7A5C1A] mb-1">Giscus 尚未配置</p>
          <p className="text-xs text-[#9B8B5A] leading-relaxed">
            当前展示的是 AI 生成的模拟评论，用于预览效果。要启用真实评论功能，请在 GitHub 仓库启用
            Discussions 并访问 giscus.app 获取 repoId 和 categoryId。
            <a href="https://giscus.app/" target="_blank" rel="noopener noreferrer" className="underline hover:text-[#7A5C1A] ml-1">
              去配置 →
            </a>
          </p>
        </div>
      </div>

      {/* Comment Input */}
      <div className="flex gap-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-[#E5E5E5] flex items-center justify-center text-[#9B9B9B] font-semibold text-sm shrink-0">Y</div>
        <div className="flex-1 relative">
          <textarea
            placeholder="Add to the discussion..."
            className="w-full px-4 py-3 rounded-xl border border-[#E5E5E5] bg-white text-sm text-[#2D2D2D] placeholder-[#9B9B9B] resize-none focus:outline-none focus:border-[#E07A5F] focus:ring-2 focus:ring-[#E07A5F]/10 transition-all"
            rows={2}
            disabled
          />
          <div className="absolute bottom-2 right-2 text-[10px] text-[#9B9B9B]">⚠️ 登录后可用</div>
        </div>
      </div>

      {/* Comment List */}
      <div className="space-y-2">
        {displayed.map((comment, index) => (
          <CommentCard key={comment.id} comment={comment} index={index} />
        ))}
      </div>

      {!showAll && MOCK_COMMENTS.length > 3 && (
        <button
          onClick={() => setShowAll(true)}
          className="w-full mt-4 py-2.5 text-sm text-[#5D5D5D] hover:text-[#2D2D2D] border border-[#E5E5E5] rounded-xl hover:bg-white transition-colors"
        >
          Show {MOCK_COMMENTS.length - 3} more comments
        </button>
      )}

      {/* Summary */}
      <div className="flex items-center gap-4 mt-6 pt-4 border-t border-[#E5E5E5]">
        <span className="text-xs text-[#9B9B9B]">
          <ThumbsUp className="w-3.5 h-3.5 inline mr-1" />
          {MOCK_COMMENTS.reduce((s, c) => s + c.likes, 0)} reactions
        </span>
        <span className="text-xs text-[#9B9B9B]">
          <MessageCircle className="w-3.5 h-3.5 inline mr-1" />
          {MOCK_COMMENTS.reduce((s, c) => s + c.replies, 0)} replies
        </span>
      </div>
    </div>
  )
}
