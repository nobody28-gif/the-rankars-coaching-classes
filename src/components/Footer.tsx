import { GraduationCap, Phone } from 'lucide-react'
import { COACHING_CONFIG } from '../config/coachingConfig'

export default function Footer() {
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
                <a href="#courses" className="hover:text-white transition-colors">
                  Courses &amp; Programs
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-white transition-colors">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#results" className="hover:text-white transition-colors">
                  Student Results
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Book Free Demo
                </a>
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
              className="inline-flex items-center gap-2 font-bold text-white hover:text-[#F59E0B] transition-colors"
            >
              <Phone className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
              <span>{COACHING_CONFIG.phoneFull}</span>
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-sky-200">
          <p>
            © {new Date().getFullYear()} {COACHING_CONFIG.name}. All rights
            reserved.
          </p>
          <a href="#top" className="hover:text-white transition-colors">
            Back to Top ↑
          </a>
        </div>
      </div>
    </footer>
  )
}

