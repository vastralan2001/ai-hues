import { useState, useEffect, memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  Sparkles,
  Layers,
  Rocket,
  Mail,
  Wand2,
  GitMerge,
  Download,
  Loader2,
  Zap,
  CheckCircle2,
  MessageSquare,
  Shield,
  Palette,
  Search,
  Code2,
} from 'lucide-react'

const easeOutExpo: [number, number, number, number] = [0.19, 1, 0.22, 1]
const easeSmooth: [number, number, number, number] = [0.25, 0.46, 0.45, 0.94]
const easeBounce: [number, number, number, number] = [0.34, 1.56, 0.64, 1]

const AnimatedCircle = memo(function AnimatedCircle({
  color,
  size,
  initialX,
  initialY,
  delay,
}: {
  color: string
  size: number
  initialX: number
  initialY: number
  delay: number
}) {
  return (
    <motion.div
      className={`absolute rounded-full ${color} opacity-40 blur-2xl`}
      style={{
        width: size,
        height: size,
        left: `${initialX}%`,
        top: `${initialY}%`,
      }}
      animate={{
        x: [0, 30, -20, 15, 0],
        y: [0, -25, 20, -15, 0],
        scale: [1, 1.15, 0.95, 1.05, 1],
        opacity: [0.35, 0.5, 0.3, 0.45, 0.35],
      }}
      transition={{
        duration: 8,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  )
})

/* ─── Traveling Dot (demo animation) ─── */
const TravelingDot = memo(function TravelingDot({
  delay,
  color,
}: {
  delay: number
  color: string
}) {
  return (
    <motion.div
      className={`absolute w-2.5 h-2.5 rounded-full ${color} shadow-sm z-10`}
      initial={{ left: '0%', top: '50%', x: -5, y: -5, opacity: 0 }}
      animate={{
        left: ['0%', '33%', '66%', '100%'],
        top: ['50%', '30%', '60%', '50%'],
        opacity: [0, 1, 1, 0],
      }}
      transition={{
        duration: 3.5,
        delay,
        repeat: Infinity,
        ease: easeSmooth,
      }}
    />
  )
})

/* ─── Demo Card Tool Node ─── */
function ToolNode({
  name,
  score,
  color,
  icon,
  delay,
}: {
  name: string
  score: number
  color: string
  icon: React.ReactNode
  delay: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay, ease: easeBounce }}
      className="flex flex-col items-center gap-2"
    >
      <motion.div
        animate={{
          boxShadow: [
            `0 0 0px ${color}33`,
            `0 0 12px ${color}55`,
            `0 0 0px ${color}33`,
          ],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="w-[72px] h-[72px] md:w-[88px] md:h-[88px] rounded-xl bg-white border border-pale-gray flex flex-col items-center justify-center gap-1"
        style={{ borderColor: color + '44' }}
      >
        <span className="text-warm-coral">{icon}</span>
        <span className="text-caption text-charcoal font-medium">{name}</span>
        <span className="text-mono-sm text-light-gray">{score}</span>
      </motion.div>
    </motion.div>
  )
}

export default function BlendPreview() {
  const [email, setEmail] = useState('')
  const [joined, setJoined] = useState(false)
  const [toast, setToast] = useState(false)
  const [dotCount, setDotCount] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setDotCount((c) => c + 1)
    }, 1200)
    return () => clearInterval(interval)
  }, [])

  const handleJoin = () => {
    if (email.trim()) {
      setJoined(true)
      setEmail('')
      setTimeout(() => setJoined(false), 5000)
    }
  }

  return (
    <div className="bg-warm-off-white">
      {/* ─── Hero Teaser ─── */}
      <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/blend-teaser-bg.jpg)' }}
        />
        <div className="absolute inset-0 bg-[rgba(250,249,247,0.92)]" />

        {/* Animated Circles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <AnimatedCircle color="bg-coral-500" size={280} initialX={10} initialY={20} delay={0} />
          <AnimatedCircle color="bg-sage-400" size={320} initialX={60} initialY={10} delay={1.3} />
          <AnimatedCircle color="bg-lavender-400" size={240} initialX={75} initialY={50} delay={2.6} />
          <AnimatedCircle color="bg-amber-300" size={200} initialX={20} initialY={60} delay={4} />
          <AnimatedCircle color="bg-rose-600" size={260} initialX={45} initialY={40} delay={5.3} />
          <AnimatedCircle color="bg-slate-500" size={220} initialX={80} initialY={25} delay={6.6} />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-[900px] mx-auto px-4 sm:px-6 text-center py-[120px] md:py-0">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: easeOutExpo }}
          >
            <motion.span
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-block px-4 py-2 rounded-full bg-popularity-light border border-amber-300 text-warm-gold text-label font-medium"
            >
              Coming Q3 2026
            </motion.span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: easeOutExpo }}
            className="text-display-xl text-charcoal mt-6"
          >
            The Future of Building
          </motion.h1>

          {/* Gradient line */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 80 }}
            transition={{ duration: 0.6, delay: 0.4, ease: easeOutExpo }}
            className="h-[2px] mx-auto mt-5 rounded-full"
            style={{
              background: 'linear-gradient(90deg, #E07A5F, #81B29A, #B8A9C9)',
            }}
          />

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="text-body-lg text-muted-charcoal max-w-[640px] mx-auto mt-6"
          >
            Describe your idea. We&apos;ll compose the perfect open-source stack — complete with starter kit, configuration, and deployment guide.
          </motion.p>

          {/* Decorative circles (visible) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex items-center justify-center gap-3 mt-10"
          >
            <motion.div
              animate={{ scale: [1, 1.1, 1], rotate: [0, 10, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-coral-500/25 border-2 border-coral-500/40"
            />
            <motion.div
              animate={{ scale: [1, 1.15, 1], rotate: [0, -15, 15, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              className="w-14 h-14 md:w-[72px] md:h-[72px] rounded-full bg-sage-400/25 border-2 border-sage-400/40 -mt-4"
            />
            <motion.div
              animate={{ scale: [1, 1.1, 1], rotate: [0, 12, -12, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-lavender-400/25 border-2 border-lavender-400/40"
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="text-caption text-light-gray mt-8"
          >
            Launching Q3 2026. Join the waitlist to get early access.
          </motion.p>
        </div>
      </section>

      {/* ─── Feature Blocks ─── */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: easeOutExpo }}
            className="text-center mb-14"
          >
            <h2 className="text-display-md text-charcoal">
              What Blend Will Do
            </h2>
            <p className="text-body-lg text-muted-charcoal mt-3">
              Three things no other platform offers
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Wand2 className="w-7 h-7 text-coral-500" />,
                title: 'Compose',
                desc: 'AI analyzes your idea and picks the right tools — frontend, backend, database, auth, and hosting — all matched to your needs, skill level, and scale.',
                color: 'coral',
                delay: 0,
              },
              {
                icon: <GitMerge className="w-7 h-7 text-sage-400" />,
                title: 'Blend',
                desc: 'Intelligent compatibility checking ensures everything works together. API mappings, data flow diagrams, and integration points are visualized before you write a single line of code.',
                color: 'sage',
                delay: 0.1,
              },
              {
                icon: <Download className="w-7 h-7 text-slate-500" />,
                title: 'Bootstrap',
                desc: 'Download a ready-to-run starter kit in minutes. Environment variables, Docker configs, database schemas, and a working hello-world app are all included and pre-wired.',
                color: 'slate',
                delay: 0.2,
              },
              {
                icon: <MessageSquare className="w-7 h-7 text-lavender-400" />,
                title: 'Collaborate',
                desc: 'Share your stack with teammates and get feedback in real time. Comment on tool choices, suggest alternatives, and iterate together as a team before committing to the build.',
                color: 'lavender',
                delay: 0.3,
              },
              {
                icon: <Shield className="w-7 h-7 text-rose-600" />,
                title: 'Validate',
                desc: 'Security and compliance checks run automatically on your chosen stack. Know exactly what vulnerabilities exist and how to address them before you ship to production.',
                color: 'rose',
                delay: 0.4,
              },
              {
                icon: <Palette className="w-7 h-7 text-amber-300" />,
                title: 'Customize',
                desc: 'Fine-tune every aspect of your stack. Swap tools, adjust configurations, and preview the impact in real time. Export to JSON, YAML, or Terraform for infrastructure-as-code workflows.',
                color: 'amber',
                delay: 0.5,
              },
            ].map((feature) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.6,
                  delay: feature.delay,
                  ease: easeOutExpo,
                }}
                className="flex flex-col items-center text-center p-8 bg-white rounded-[16px] border border-pale-gray"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: feature.delay + 0.2,
                    ease: easeBounce,
                  }}
                  className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 ${
                    feature.color === 'coral'
                      ? 'bg-coral-light'
                      : feature.color === 'sage'
                        ? 'bg-community-light'
                        : feature.color === 'lavender'
                          ? 'bg-ecosystem-light'
                          : feature.color === 'rose'
                            ? 'bg-innovation-light'
                            : feature.color === 'amber'
                              ? 'bg-business-light'
                              : 'bg-trust-light'
                  }`}
                >
                  {feature.icon}
                </motion.div>
                <h3 className="text-h3 text-charcoal mb-3">
                  {feature.title}
                </h3>
                <p className="text-body text-muted-charcoal">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── How It Works ─── */}
      <section className="py-16 md:py-24 bg-soft-cream">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: easeOutExpo }}
            className="text-center mb-14"
          >
            <h2 className="text-display-md text-charcoal">
              How It Works
            </h2>
            <p className="text-body-lg text-muted-charcoal mt-3">
              From idea to deployed stack in three simple steps
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connecting line (desktop only) */}
            <div className="hidden md:block absolute top-[60px] left-[20%] right-[20%] h-[2px] bg-pale-gray">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.3, ease: easeSmooth }}
                className="h-full bg-warm-coral/30"
              />
            </div>

            {[
              {
                step: '01',
                icon: <MessageSquare className="w-6 h-6 text-warm-coral" />,
                title: 'Describe Your Idea',
                desc: 'Tell Blend what you want to build in plain English. Describe your users, features, and any tools you already have in mind. The more detail, the better the recommendation.',
                delay: 0,
              },
              {
                step: '02',
                icon: <Search className="w-6 h-6 text-sage-accent" />,
                title: 'Review Your Stack',
                desc: 'Blend analyzes thousands of open-source tools and generates a curated stack matched to your exact needs. See compatibility scores, integration guides, and cost estimates at a glance.',
                delay: 0.2,
              },
              {
                step: '03',
                icon: <Code2 className="w-6 h-6 text-slate-500" />,
                title: 'Deploy & Build',
                desc: 'Download a fully configured starter kit with all integrations pre-wired. Run a single command to start development locally, or deploy straight to the cloud with zero additional setup.',
                delay: 0.4,
              },
            ].map((step) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  duration: 0.6,
                  delay: step.delay,
                  ease: easeOutExpo,
                }}
                className="flex flex-col items-center text-center relative z-10"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: step.delay + 0.15,
                    ease: easeBounce,
                  }}
                  className="w-[72px] h-[72px] rounded-full bg-white border-2 border-pale-gray shadow-card flex items-center justify-center mb-5"
                >
                  {step.icon}
                </motion.div>
                <span className="text-mono-sm text-warm-coral font-semibold mb-2">
                  Step {step.step}
                </span>
                <h3 className="text-h3 text-charcoal mb-3">
                  {step.title}
                </h3>
                <p className="text-body text-muted-charcoal max-w-[320px]">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Preview Demo ─── */}
      <section className="py-16 md:py-24">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: easeOutExpo }}
            className="bg-white border border-pale-gray rounded-[24px] p-6 md:p-10 shadow-[0_8px_40px_rgba(0,0,0,0.08)]"
          >
            {/* Demo input */}
            <div className="bg-warm-off-white border-2 border-pale-gray rounded-[16px] px-5 py-4 text-body text-charcoal mb-6">
              <span className="text-light-gray">
                &quot;I want to build a subscription newsletter platform with payment collection and a writer dashboard&quot;
              </span>
            </div>

            {/* AI blending text */}
            <div className="flex items-center justify-center gap-2 mb-8">
              <Loader2 className="w-4 h-4 text-light-gray animate-spin" />
              <span className="text-caption text-light-gray">
                AI is blending your stack
                <motion.span
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  …
                </motion.span>
              </span>
            </div>

            {/* Tool cards + traveling dots */}
            <div className="relative mb-8">
              <div className="flex items-center justify-between gap-2 md:gap-4">
                <ToolNode
                  name="Next.js"
                  score={94}
                  color="#E07A5F"
                  icon={<Zap className="w-5 h-5" />}
                  delay={0}
                />
                <span className="text-caption text-light-gray hidden md:block">+</span>
                <ToolNode
                  name="Stripe"
                  score={91}
                  color="#81B29A"
                  icon={<Layers className="w-5 h-5" />}
                  delay={0.15}
                />
                <span className="text-caption text-light-gray hidden md:block">+</span>
                <ToolNode
                  name="Supabase"
                  score={88}
                  color="#B8A9C9"
                  icon={<Sparkles className="w-5 h-5" />}
                  delay={0.3}
                />
                <span className="text-caption text-light-gray hidden md:block">+</span>
                <ToolNode
                  name="Vercel"
                  score={90}
                  color="#E9C46A"
                  icon={<Rocket className="w-5 h-5" />}
                  delay={0.45}
                />
              </div>

              {/* Traveling dots on a path */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <svg
                  className="absolute inset-0 w-full h-full"
                  viewBox="0 0 800 120"
                  preserveAspectRatio="none"
                >
                  <motion.path
                    d="M 60 60 Q 200 20 230 60 Q 400 100 430 60 Q 600 20 630 60 Q 740 80 740 60"
                    fill="none"
                    stroke="#E8E6E1"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 2, delay: 0.6, ease: easeSmooth }}
                  />
                </svg>
                {Array.from({ length: 3 }).map((_, i) => (
                  <TravelingDot
                    key={`dot-${i}-${dotCount}`}
                    delay={i * 1.2}
                    color={
                      i === 0
                        ? 'bg-coral-500'
                        : i === 1
                          ? 'bg-sage-400'
                          : 'bg-amber-300'
                    }
                  />
                ))}
              </div>
            </div>

            {/* Integration line */}
            <div className="flex items-center gap-2 mb-8 px-2">
              <div className="flex-1 h-[2px] bg-pale-gray rounded-full" />
              <span className="text-caption text-light-gray whitespace-nowrap">
                Auth → DB → Payments → Host
              </span>
              <div className="flex-1 h-[2px] bg-pale-gray rounded-full" />
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button className="flex-1 inline-flex items-center justify-center gap-2 bg-warm-coral text-white font-heading font-medium text-[15px] px-6 py-3.5 rounded-xl opacity-60 cursor-not-allowed">
                <Download className="w-4 h-4" />
                Generate Starter Repo
              </button>
              <button className="flex-1 inline-flex items-center justify-center gap-2 bg-transparent text-muted-charcoal font-heading font-medium text-[15px] px-6 py-3.5 rounded-xl border border-charcoal opacity-40 cursor-not-allowed">
                Save for Later
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── Waitlist CTA ─── */}
      <section className="py-16 md:py-24">
        <div className="max-w-[600px] mx-auto px-4 sm:px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: easeOutExpo }}
            className="text-display-md text-charcoal"
          >
            Be the First to Blend
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-body-lg text-muted-charcoal mt-3"
          >
            Join the waitlist for early access. We&apos;ll send you a note when Blend is ready.
          </motion.p>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, delay: 0.2, ease: easeBounce }}
            className="mt-8 flex flex-col sm:flex-row gap-3"
          >
            <div className="relative flex-1">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-light-gray" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleJoin()}
                placeholder="your@email.com"
                className="w-full pl-11 pr-4 py-3.5 bg-white border-2 border-pale-gray rounded-xl text-body text-charcoal placeholder:text-light-gray outline-none transition-all duration-200 focus:border-warm-coral focus:shadow-[0_0_0_4px_rgba(224,122,95,0.12)]"
              />
            </div>
            <button
              onClick={handleJoin}
              className="inline-flex items-center justify-center gap-2 bg-warm-coral text-white font-heading font-medium text-[15px] px-6 py-3.5 rounded-xl transition-all duration-200 hover:bg-coral-hover hover:-translate-y-[1px] hover:shadow-[0_4px_16px_rgba(224,122,95,0.25)] active:translate-y-0 shrink-0"
            >
              Join Waitlist
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>

          <AnimatePresence>
            {joined && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="text-body-sm text-sage-accent mt-3 font-medium"
              >
                You&apos;re on the list! We&apos;ll be in touch soon.
              </motion.p>
            )}
          </AnimatePresence>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-8 flex flex-col items-center gap-3"
          >
            <p className="text-mono text-light-gray">
              3,247 builders waiting
            </p>
            <span className="flex -space-x-2">
              {[0, 1, 2, 3, 4].map((i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: 0.5 + i * 0.05 }}
                  className="w-6 h-6 rounded-full bg-white border-2 border-pale-gray flex items-center justify-center text-[8px] text-light-gray font-heading"
                >
                  {String.fromCharCode(74 + i)}
                </motion.span>
              ))}
            </span>
            <p className="text-caption text-light-gray">
              No spam. One email when we launch. Maybe a progress update if
              you&apos;re lucky.
            </p>
          </motion.div>

          <AnimatePresence>
            {toast && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="mt-6 inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-sage-accent/10 border border-sage-accent/30"
              >
                <CheckCircle2 className="w-5 h-5 text-sage-accent shrink-0" />
                <span className="text-body-sm text-sage-accent font-medium">
                  You will be notified as soon as Blend is ready!
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ─── Toast Notification ─── */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            transition={{ duration: 0.4, ease: easeOutExpo }}
            className="fixed bottom-6 right-6 z-50"
          >
            <div className="flex items-center gap-3 bg-charcoal text-white px-5 py-3.5 rounded-xl shadow-lg">
              <CheckCircle2 className="w-5 h-5 text-sage-accent shrink-0" />
              <span className="text-body-sm font-medium">
                We will notify you when Blend launches!
              </span>
              <button
                onClick={() => setToast(false)}
                className="ml-2 text-light-gray hover:text-white transition-colors"
              >
                <Zap className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
