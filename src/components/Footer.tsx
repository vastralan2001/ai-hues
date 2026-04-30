import { Link } from 'react-router-dom'
import { Github, Twitter, MessageCircle } from 'lucide-react'

const footerLinks = {
  Product: [
    { label: 'Discover', path: '/discover' },
    { label: 'Showcase', path: '/showcase' },
    { label: 'Articles', path: '/articles' },
    { label: 'Blend', path: '/blend' },
  ],
  Resources: [
    { label: 'Documentation', path: '#' },
    { label: 'API', path: '#' },
    { label: 'Changelog', path: '#' },
    { label: 'Roadmap', path: '#' },
  ],
  Community: [
    { label: 'Discord', path: '#' },
    { label: 'Twitter', path: '#' },
    { label: 'GitHub', path: '#' },
    { label: 'Newsletter', path: '#' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-charcoal text-[#B0B0B0]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center gap-0 no-underline mb-4">
              <span className="font-heading font-semibold text-[20px] text-white">AI</span>
              <span className="font-heading font-semibold text-[20px] text-warm-coral">_Hues</span>
            </Link>
            <p className="text-body-sm text-[#B0B0B0] max-w-[320px] leading-relaxed">
              Beyond Stars, Into Hues, Where Repos Blend. An intelligent open-source project discovery platform for builders everywhere.
            </p>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-heading font-medium text-[14px] text-white mb-4">{title}</h4>
              <ul className="flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-body-sm text-[#B0B0B0] hover:text-white transition-colors duration-200 no-underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-[#4A4A4A] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-caption text-[#8A8A8A]">
            &copy; {new Date().getFullYear()} AI_Hues. Made with care for builders everywhere.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-[#8A8A8A] hover:text-white transition-colors duration-200" aria-label="GitHub">
              <Github className="w-5 h-5" />
            </a>
            <a href="#" className="text-[#8A8A8A] hover:text-white transition-colors duration-200" aria-label="Twitter">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="#" className="text-[#8A8A8A] hover:text-white transition-colors duration-200" aria-label="Discord">
              <MessageCircle className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
