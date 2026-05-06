import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Sparkles, Heart } from 'lucide-react'
import { useSaved } from '@/hooks/useSaved'

const navLinks = [
  { label: 'Discover', path: '/discover' },
  { label: 'Showcase', path: '/showcase' },
  { label: 'Articles', path: '/articles' },
  { label: 'Blend', path: '/blend', soon: true },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const { saved } = useSaved()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-[rgba(250,249,247,0.9)] backdrop-blur-[12px] border-b border-pale-gray'
          : 'bg-transparent'
      }`}
      style={{ height: 72 }}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-0 no-underline">
          <span className="font-heading font-semibold text-[20px] text-charcoal">
            AI_H
          </span>
          <span
            className="inline-block rounded-full mx-[1px]"
            style={{
              width: 8,
              height: 8,
              backgroundColor: '#E07A5F',
            }}
          />
          <span className="font-heading font-semibold text-[20px] text-charcoal">
            ues
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`relative font-body font-medium text-[15px] transition-colors duration-200 no-underline ${
                  isActive
                    ? 'text-warm-coral'
                    : 'text-muted-charcoal hover:text-warm-coral'
                }`}
              >
                <span className="inline-flex items-center gap-1">
                  {link.label}
                  {link.soon && (
                    <sup
                      className="px-1 rounded font-medium"
                      style={{
                        fontSize: 9,
                        backgroundColor: '#F2CC8F',
                        color: '#8B6914',
                      }}
                    >
                      Soon
                    </sup>
                  )}
                </span>
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-0 right-0 -bottom-[6px] h-[2px] bg-warm-coral"
                  />
                )}
              </Link>
            )
          })}
          <Link
            to="/saved"
            className={`relative font-body font-medium text-[15px] transition-colors duration-200 no-underline inline-flex items-center gap-1.5 ${
              location.pathname === '/saved'
                ? 'text-warm-coral'
                : 'text-muted-charcoal hover:text-warm-coral'
            }`}
          >
            <Heart className="w-4 h-4" />
            Saved
            {saved.length > 0 && (
              <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-warm-coral text-white text-[10px] font-semibold">
                {saved.length}
              </span>
            )}
            {location.pathname === '/saved' && (
              <motion.span
                layoutId="nav-underline"
                className="absolute left-0 right-0 -bottom-[6px] h-[2px] bg-warm-coral"
              />
            )}
          </Link>
        </nav>

        {/* CTA Button */}
        <div className="hidden md:block">
          <button
            onClick={() => navigate('/discover')}
            className="inline-flex items-center gap-2 bg-warm-coral text-white font-heading font-medium text-[14px] px-5 py-2.5 rounded-xl transition-all duration-200 hover:bg-coral-hover hover:-translate-y-[1px] hover:shadow-[0_4px_16px_rgba(224,122,95,0.25)] active:translate-y-0"
          >
            <Sparkles className="w-4 h-4" />
            I Have an Idea
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden p-2 text-charcoal"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
            className="fixed top-[72px] right-0 bottom-0 w-[280px] bg-warm-off-white border-l border-pale-gray z-50 md:hidden flex flex-col p-6 gap-4"
          >
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`font-body font-medium text-[16px] py-2 no-underline ${
                    isActive ? 'text-warm-coral' : 'text-muted-charcoal'
                  }`}
                >
                  {link.soon ? 'Blend Soon' : link.label}
                </Link>
              )
            })}
            <Link
              to="/saved"
              className={`font-body font-medium text-[16px] py-2 no-underline inline-flex items-center gap-2 ${
                location.pathname === '/saved' ? 'text-warm-coral' : 'text-muted-charcoal'
              }`}
            >
              <Heart className="w-4 h-4" />
              Saved
              {saved.length > 0 && (
                <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-warm-coral text-white text-[10px] font-semibold">
                  {saved.length}
                </span>
              )}
            </Link>
            <button
              onClick={() => navigate('/discover')}
              className="mt-4 inline-flex items-center justify-center gap-2 bg-warm-coral text-white font-heading font-medium text-[14px] px-5 py-3 rounded-xl"
            >
              <Sparkles className="w-4 h-4" />
              I Have an Idea
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
