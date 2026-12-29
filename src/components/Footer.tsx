import { useState, useEffect } from 'react'
import { GraduationCap, Phone, ShieldCheck, X } from 'lucide-react'
import { COACHING_CONFIG } from '../config/coachingConfig'
import { trackCallClick } from '../utils/trackEvent'
import type { PageId } from '../utils/navigation'

interface FooterProps {
  onNavigate: (page: PageId) => void
}

export default function Footer({ onNavigate }: FooterProps) {
  const [privacyOpen, setPrivacyOpen] = useState(false)

  useEffect(() => {
    if (!privacyOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPrivacyOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [privacyOpen])

  return (
    <footer className="bg-[#1E3A8A] text-sky-100 border-t border-blue-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Brand & Tagline */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5 text-white">
              <span className="w-9 h-9 rounded-xl bg-white/10 text-[#F59E0B] flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-lg font-bold leading-tight">
                  {COACHING_CONFIG.name}
                </p>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#F59E0B] font-semibold">
                  {COACHING_CONFIG.tagline}
                </p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-sky-200 max-w-sm leading-relaxed">
              Coaching for Classes 1st–7th (All Subjects) &amp; Classes
              8th–10th (Science &amp; Maths). {COACHING_CONFIG.scheduleSummary}.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="text-xs uppercase tracking-[0.14em] text-[#F59E0B] font-bold">
              Quick Links
            </p>
            <ul className="space-y-1.5 text-xs sm:text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('courses')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Courses &amp; Programs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('mock-papers')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Demo Mock Papers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('features')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Why Choose Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('results')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Student Results
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('resources')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Resources &amp; FAQ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('student-portal')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Student Login Portal
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Book Free Demo
                </button>
              </li>
            </ul>
          </div>

          {/* Boards & Phone */}
          <div className="md:col-span-4 space-y-3 text-xs sm:text-sm">
            <p className="text-xs uppercase tracking-[0.14em] text-[#F59E0B] font-bold">
              Boards &amp; Contact
            </p>
            <p className="text-white font-semibold">
              Boards Covered: {COACHING_CONFIG.boards.join(' • ')}
            </p>
            <p>{COACHING_CONFIG.locationArea}</p>
            <a
              href={COACHING_CONFIG.telHref}
              onClick={() => trackCallClick('footer_phone')}
              className="inline-flex items-center gap-2 font-bold text-white hover:text-[#F59E0B] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
              <span>{COACHING_CONFIG.phoneFull}</span>
            </a>
            <p>
              <a
                href={`mailto:${COACHING_CONFIG.email}`}
                className="text-sky-200 hover:text-white transition-colors underline underline-offset-2"
              >
                {COACHING_CONFIG.email}
              </a>
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-sky-200">
          <p>
            © {new Date().getFullYear()} {COACHING_CONFIG.name}. All rights
            reserved.
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="hover:text-white transition-colors underline underline-offset-4 cursor-pointer"
            >
              Privacy Notice
            </button>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Back to Top ↑
            </button>
          </div>
        </div>
      </div>

      {/* Privacy Notice Modal */}
      {privacyOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-notice-title"
        >
          <div
            onClick={() => setPrivacyOpen(false)}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-[2px]"
          />
          <div className="relative z-10 w-full max-w-md bg-white text-slate-900 rounded-2xl shadow-2xl border border-blue-900/12 p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-xl bg-[#F0F9FF] text-[#1E3A8A] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                </span>
                <h2
                  id="privacy-notice-title"
                  className="font-display text-lg font-bold text-[#1E3A8A]"
                >
                  Privacy Notice
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label="Close privacy notice"
                className="p-1.5 rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="text-xs sm:text-sm text-slate-600 space-y-2.5 leading-relaxed">
              <p>
                <strong>{COACHING_CONFIG.name}</strong> respects your family&apos;s
                privacy. Any inquiry details you enter (Student Name, Class,
                Board, Phone Number, and Preferred Timing) are formatted on your
                device and sent directly to us via WhatsApp or phone call.
              </p>
              <p>
                We do <strong>not</strong> store your form submissions in any
                external database or share your contact details with third-party
                servers.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setPrivacyOpen(false)}
              className="w-full py-2.5 rounded-xl bg-[#1E3A8A] text-white text-xs sm:text-sm font-bold hover:bg-[#2563EB] transition-colors cursor-pointer"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </footer>
  )
}
