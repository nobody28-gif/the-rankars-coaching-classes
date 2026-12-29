import { useState } from 'react'
import { GraduationCap, Menu, Phone, Sparkles, X } from 'lucide-react'
import { COACHING_CONFIG } from '../config/coachingConfig'
import type { PageId } from '../utils/navigation'

const NAV_LINKS: { label: string; page: PageId }[] = [
  { label: 'Home', page: 'home' },
  { label: 'Courses', page: 'courses' },
  { label: 'Mock Papers', page: 'mock-papers' },
  { label: 'Student Login', page: 'student-portal' },
  { label: 'Features', page: 'features' },
  { label: 'Results', page: 'results' },
  { label: 'FAQ', page: 'resources' },
  { label: 'Contact', page: 'contact' },
]

interface NavbarProps {
  activePage: PageId
  onNavigate: (page: PageId) => void
  onOpenCallback: () => void
  hasRequestedDemo: boolean
}

export default function Navbar({
  activePage,
  onNavigate,
  onOpenCallback,
  hasRequestedDemo,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleNavClick = (page: PageId) => {
    onNavigate(page)
    setMobileOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-blue-900/10 shadow-xs">
      {/* Top Admissions Ribbon */}
      <div className="bg-[#1E3A8A] text-sky-100 text-[11px] sm:text-xs py-1.5 px-4 border-b border-blue-800/60">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          <p className="flex items-center gap-1.5 truncate font-medium">
            <Sparkles className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" aria-hidden="true" />
            <span className="truncate">
              Admissions Open • CBSE, ICSE, ISC &amp; WB • Free Demo Classes Available
            </span>
          </p>
          <a
            href={COACHING_CONFIG.telHref}
            className="hidden sm:inline-flex items-center gap-1 text-[#F59E0B] font-bold hover:text-amber-300 transition-colors shrink-0"
          >
            <Phone className="w-3 h-3" aria-hidden="true" />
            <span>{COACHING_CONFIG.phoneFull}</span>
          </a>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-3">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-lg group text-left cursor-pointer"
        >
          <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#1E3A8A] to-[#2563EB] text-[#F59E0B] flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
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
        </button>

        {/* Desktop & Tablet Nav */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-3.5 lg:gap-5">
          {NAV_LINKS.map((link) => {
            const isActive = activePage === link.page
            return (
              <button
                key={link.page}
                type="button"
                onClick={() => handleNavClick(link.page)}
                className={`relative py-1 text-xs xl:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'text-[#1E3A8A]'
                    : 'text-slate-600 hover:text-[#1E3A8A]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-[2.5px] rounded-full bg-[#F59E0B]" />
                )}
              </button>
            )
          })}
        </nav>

        {/* Primary CTA + Mobile Menu */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCallback}
            className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2.5 rounded-xl bg-[#1E3A8A] text-white text-xs sm:text-sm font-semibold hover:bg-[#2563EB] transition-all whitespace-nowrap shadow-sm hover:shadow-md cursor-pointer"
          >
            <Phone className="w-3.5 h-3.5 text-[#F59E0B]" aria-hidden="true" />
            <span>
              {hasRequestedDemo ? 'Message Sent ✓' : 'Call / Book Demo'}
            </span>
          </button>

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
          {NAV_LINKS.map((link) => {
            const isActive = activePage === link.page
            return (
              <button
                key={link.page}
                type="button"
                onClick={() => handleNavClick(link.page)}
                className={`w-full text-left block py-2.5 px-3 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#1E3A8A] text-white'
                    : 'text-slate-700 hover:bg-[#F0F9FF] hover:text-[#1E3A8A]'
                }`}
              >
                {link.label}
              </button>
            )
          })}
        </nav>
      )}
    </header>
  )
}
