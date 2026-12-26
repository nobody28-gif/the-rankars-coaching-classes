import { useState } from 'react'
import { GraduationCap, Menu, Phone, X } from 'lucide-react'
import { COACHING_CONFIG } from '../config/coachingConfig'

const NAV_LINKS = [
  { label: 'Courses', href: '#courses' },
  { label: 'Features', href: '#features' },
  { label: 'Results', href: '#results' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-blue-900/10 shadow-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-3">
        {/* Brand */}
        <a
          href="#top"
          className="flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-lg"
        >
          <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-[#1E3A8A] text-[#F59E0B] flex items-center justify-center shrink-0 shadow-xs">
            <GraduationCap className="w-5 h-5" aria-hidden="true" />
          </span>
          <div className="leading-tight min-w-0">
            <span className="block font-display text-sm sm:text-base font-bold text-[#1E3A8A] truncate">
              {COACHING_CONFIG.name}
            </span>
            <span className="block text-[10px] uppercase tracking-[0.12em] text-amber-600 font-semibold">
              {COACHING_CONFIG.tagline}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-slate-700 hover:text-[#1E3A8A] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Primary CTA + Mobile Menu */}
        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2.5 rounded-xl bg-[#1E3A8A] text-white text-xs sm:text-sm font-semibold hover:bg-[#2563EB] transition-colors whitespace-nowrap shadow-xs"
          >
            <Phone className="w-3.5 h-3.5 text-[#F59E0B]" aria-hidden="true" />
            <span>Call / Book Demo</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden p-2 rounded-lg text-[#1E3A8A] hover:bg-blue-50 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="md:hidden border-t border-blue-900/10 bg-white px-4 py-3 space-y-1"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 px-3 rounded-lg text-sm font-semibold text-slate-700 hover:bg-[#F0F9FF] hover:text-[#1E3A8A] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}

