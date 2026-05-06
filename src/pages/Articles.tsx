import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Clock, Mail } from 'lucide-react'

const categories = ['All', 'Frontend', 'Backend', 'DevOps', 'AI/ML', 'Database', 'Mobile']

const featuredArticle = {
  id: 0,
  title: 'How to Choose a Backend Without Reading a Single Line of Code',
  category: 'Backend',
  readTime: 12,
  excerpt:
    'Picking the right backend can feel overwhelming when you are not a developer. This guide breaks down the essential questions to ask — like how many users you expect, whether you need real-time updates, and what your budget looks like — then matches those needs to the right open-source tools.',
  authorName: 'Jamie Chen',
  authorRole: 'Founder Educator',
  image: '/article-guide-1.jpg',
}

const articles = [
  {
    id: 1,
    title: 'React: The UI Library That Changed Everything',
    category: 'Frontend',
    readTime: 8,
    excerpt:
      'React introduced the concept of component-based architecture to the masses. Learn why it remains the most popular choice for building modern web interfaces and how its ecosystem keeps growing.',
    authorName: 'Maya Patel',
    authorRole: 'Frontend Lead',
    image: '/article-guide-2.jpg',
  },
  {
    id: 2,
    title: 'Why We Love Next.js for Production Apps',
    category: 'Frontend',
    readTime: 10,
    excerpt:
      'Next.js combines the best of React with server-side rendering, static site generation, and API routes. This guide explains when to use each feature and why it is our go-to recommendation.',
    authorName: 'David Park',
    authorRole: 'Full-Stack Developer',
    image: '/article-guide-3.jpg',
  },
  {
    id: 3,
    title: 'Docker 101: Containerize Your First App',
    category: 'DevOps',
    readTime: 7,
    excerpt:
      'Containers sound intimidating but are surprisingly simple once you understand the basics. Walk through creating your first Dockerfile, building an image, and running a container locally.',
    authorName: 'Sarah Nguyen',
    authorRole: 'DevOps Engineer',
    image: '/showcase-builder-1.jpg',
  },
  {
    id: 4,
    title: 'Getting Started with LangChain',
    category: 'AI/ML',
    readTime: 9,
    excerpt:
      'LangChain makes it easy to build applications powered by large language models. This primer covers chains, agents, and memory — the three concepts every builder should know.',
    authorName: 'Aiden Brooks',
    authorRole: 'AI Researcher',
    image: '/showcase-builder-2.jpg',
  },
  {
    id: 5,
    title: 'PostgreSQL vs. MongoDB: The Non-Technical Guide',
    category: 'Database',
    readTime: 6,
    excerpt:
      'Relational or document? Structured or flexible? We break down the trade-offs between PostgreSQL and MongoDB without using a single line of database jargon.',
    authorName: 'Emma Torres',
    authorRole: 'Data Architect',
    image: '/showcase-builder-3.jpg',
  },
  {
    id: 6,
    title: 'Building Mobile Apps with React Native',
    category: 'Mobile',
    readTime: 11,
    excerpt:
      'Write once, run everywhere. React Native lets you build iOS and Android apps using JavaScript. This guide covers setup, navigation, and publishing your first app to the stores.',
    authorName: 'Lucas Kim',
    authorRole: 'Mobile Developer',
    image: '/showcase-project-1.jpg',
  },
  {
    id: 7,
    title: 'CI/CD for Indie Builders: A Practical Pipeline',
    category: 'DevOps',
    readTime: 8,
    excerpt:
      'Continuous integration and deployment do not have to be enterprise-grade complexity. Set up a simple CI/CD pipeline using GitHub Actions that tests and deploys your project automatically.',
    authorName: 'Nina Foster',
    authorRole: 'Platform Engineer',
    image: '/showcase-project-2.jpg',
  },
  {
    id: 8,
    title: 'Understanding REST vs. GraphQL APIs',
    category: 'Backend',
    readTime: 7,
    excerpt:
      'Both REST and GraphQL help your frontend talk to your backend, but they approach the problem very differently. Learn which fits your project based on data shape and team size.',
    authorName: 'Omar Hassan',
    authorRole: 'API Designer',
    image: '/showcase-project-3.jpg',
  },
  {
    id: 9,
    title: 'Machine Learning for Web Developers',
    category: 'AI/ML',
    readTime: 13,
    excerpt:
      'You do not need a PhD to add ML features to your web app. From recommendation engines to image recognition, discover how to integrate pre-trained models into your stack.',
    authorName: 'Rachel Lee',
    authorRole: 'ML Engineer',
    image: '/article-guide-1.jpg',
  },
]

const easeOutExpo: [number, number, number, number] = [0.19, 1, 0.22, 1]
const easeSmooth: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94]
const easeBounce: [number, number, number, number] = [0.34, 1.56, 0.64, 1]

export default function Articles() {
  const navigate = useNavigate()
  const [activeCategory, setActiveCategory] = useState('All')
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const filteredArticles =
    activeCategory === 'All'
      ? articles
      : articles.filter((a) => a.category === activeCategory)

  const handleSubscribe = () => {
    if (email.trim()) {
      setSubscribed(true)
      setEmail('')
      setTimeout(() => setSubscribed(false), 4000)
    }
  }

  return (
    <div className="bg-warm-off-white">
      {/* Page Header */}
      <section className="pt-[120px] md:pt-[144px] pb-10 md:pb-16 border-b border-pale-gray">
        <div className="max-w-[800px] mx-auto px-4 sm:px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: easeOutExpo }}
            className="text-display-lg text-charcoal"
          >
            Project Guides
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15, ease: easeOutExpo }}
            className="text-body-lg text-muted-charcoal max-w-[560px] mx-auto mt-5"
          >
            Plain-English introductions to the best open-source tools.
          </motion.p>
        </div>
      </section>

      {/* Categories */}
      <section className="py-6 bg-soft-cream">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="flex items-center justify-center gap-2 flex-wrap"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-body-sm font-medium transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-charcoal text-white border border-charcoal'
                    : 'bg-warm-off-white text-muted-charcoal border border-pale-gray hover:border-warm-coral hover:text-warm-coral'
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="pt-12 md:pt-16 pb-8">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: easeOutExpo }}
            className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center"
          >
            {/* Image */}
            <div className="w-full lg:w-1/2 overflow-hidden rounded-[20px]">
              <motion.img
                src={featuredArticle.image}
                alt={featuredArticle.title}
                className="w-full h-[280px] md:h-[360px] object-cover"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.4 }}
              />
            </div>

            {/* Content */}
            <div className="w-full lg:w-1/2 flex flex-col gap-4">
              <span className="text-label text-warm-coral uppercase">
                Featured
              </span>

              <h2 className="text-h1 text-charcoal">
                {featuredArticle.title}
              </h2>

              <p className="text-caption text-light-gray flex items-center gap-2">
                <Clock className="w-3.5 h-3.5" />
                {featuredArticle.readTime} min read · {featuredArticle.category}
              </p>

              <p className="text-body text-muted-charcoal">
                {featuredArticle.excerpt}
              </p>

              <div className="flex items-center gap-3 pt-1">
                <div className="w-9 h-9 rounded-full bg-sage-400/20 flex items-center justify-center text-sage-accent font-heading font-semibold text-[14px]">
                  {featuredArticle.authorName.charAt(0)}
                </div>
                <div>
                  <p className="text-body-sm text-charcoal font-medium">
                    {featuredArticle.authorName}
                  </p>
                  <p className="text-caption text-light-gray">
                    {featuredArticle.authorRole}
                  </p>
                </div>
              </div>

              <button
                onClick={() => navigate(`/article/${featuredArticle.id}`)}
                className="mt-2 inline-flex items-center gap-2 self-start bg-warm-coral text-white font-heading font-medium text-[16px] px-7 py-3.5 rounded-xl transition-all duration-200 hover:bg-coral-hover hover:-translate-y-[1px] hover:shadow-[0_4px_16px_rgba(224,122,95,0.25)] active:translate-y-0"
              >
                Read Article
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Article Grid */}
      <section className="pt-8 pb-16 md:pb-24">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredArticles.map((article, index) => (
                <motion.article
                  key={article.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20, scale: 0.95 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                    ease: easeSmooth,
                  }}
                  onClick={() => navigate(`/article/${article.id}`)}
                  className="group bg-white rounded-[16px] overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-250 hover:-translate-y-[3px] cursor-pointer"
                >
                  {/* Image with category badge */}
                  <div className="relative overflow-hidden aspect-[16/10]">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-charcoal/80 text-white text-caption font-medium backdrop-blur-sm">
                      {article.category}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-5 flex flex-col gap-3">
                    <p className="text-caption text-light-gray flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      {article.readTime} min read
                    </p>

                    <h3 className="text-h4 text-charcoal leading-snug">
                      {article.title}
                    </h3>

                    <p className="text-body-sm text-muted-charcoal line-clamp-2">
                      {article.excerpt}
                    </p>

                    <div className="flex items-center gap-2.5 pt-1">
                      <div className="w-7 h-7 rounded-full bg-sage-400/20 flex items-center justify-center text-sage-accent font-heading font-semibold text-[11px]">
                        {article.authorName.charAt(0)}
                      </div>
                      <span className="text-body-sm text-muted-charcoal">
                        {article.authorName}
                      </span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 md:py-24 bg-soft-cream">
        <div className="max-w-[600px] mx-auto px-4 sm:px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: easeOutExpo }}
            className="text-h2 text-charcoal"
          >
            Get the Latest Guides
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-body text-muted-charcoal mt-3"
          >
            New articles weekly. No spam. Unsubscribe anytime.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: 0.2, ease: easeBounce }}
            className="mt-6 flex flex-col sm:flex-row gap-3"
          >
            <div className="relative flex-1">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-light-gray" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSubscribe()}
                placeholder="your@email.com"
                className="w-full pl-11 pr-4 py-3.5 bg-white border-2 border-pale-gray rounded-xl text-body text-charcoal placeholder:text-light-gray outline-none transition-all duration-200 focus:border-warm-coral focus:shadow-[0_0_0_4px_rgba(224,122,95,0.12)]"
              />
            </div>
            <button
              onClick={handleSubscribe}
              className="inline-flex items-center justify-center gap-2 bg-warm-coral text-white font-heading font-medium text-[15px] px-6 py-3.5 rounded-xl transition-all duration-200 hover:bg-coral-hover hover:-translate-y-[1px] hover:shadow-[0_4px_16px_rgba(224,122,95,0.25)] active:translate-y-0 shrink-0"
            >
              Subscribe
            </button>
          </motion.div>

          <AnimatePresence>
            {subscribed && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="text-body-sm text-sage-accent mt-3 font-medium"
              >
                Welcome to the Library!
              </motion.p>
            )}
          </AnimatePresence>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-caption text-light-gray mt-4 flex items-center justify-center gap-2"
          >
            {/* Avatar stack */}
            <span className="flex -space-x-2 mr-1">
              {[0, 1, 2, 3].map((i) => (
                <span
                  key={i}
                  className="w-6 h-6 rounded-full bg-white border-2 border-soft-cream flex items-center justify-center text-[8px] text-light-gray font-heading"
                >
                  {String.fromCharCode(65 + i)}
                </span>
              ))}
            </span>
            Join 8,400+ founders who read our guides
          </motion.p>
        </div>
      </section>
    </div>
  )
}
