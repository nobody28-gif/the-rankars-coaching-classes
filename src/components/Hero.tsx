import { motion } from 'framer-motion'
import {
  ArrowRight,
  BookOpen,
  CalendarClock,
  CheckCircle2,
  ClipboardCheck,
  MessageCircle,
  PhoneCall,
  Sparkles,
} from 'lucide-react'
import { COACHING_CONFIG, buildWhatsAppUrl } from '../config/coachingConfig'
import { trackCallClick, trackWhatsAppClick } from '../utils/trackEvent'
import type { PageId } from '../utils/navigation'

const TRUST_BADGES = [
  { icon: CalendarClock, label: '4 Days / Week' },
  { icon: CheckCircle2, label: 'Flexible Timing' },
  { icon: ClipboardCheck, label: 'Regular Tests' },
]

interface HeroProps {
  onNavigate: (page: PageId) => void
  onOpenCallback: () => void
  hasRequestedDemo: boolean
}

export default function Hero({
  onNavigate,
  onOpenCallback,
  hasRequestedDemo,
}: HeroProps) {
  const demoWhatsAppHref = buildWhatsAppUrl(
    `Hello ${COACHING_CONFIG.name}, I would like to book a Free Demo Class for my child. Please share available batch timings.`
  )

  return (
    <section
      id="top"
      className="relative bg-gradient-to-br from-[#1E3A8A] via-[#1E3A8A] to-[#2563EB] text-white overflow-hidden"
    >
      {/* Subtle Decorative Glow & Architectural Grid */}
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(#ffffff 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#F59E0B]/20 blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-sky-300/20 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Prominent Tagline Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F59E0B] text-slate-950 text-xs sm:text-sm font-bold tracking-wide shadow-sm">
              <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{COACHING_CONFIG.tagline}</span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold leading-[1.12] tracking-tight text-white">
              Personal Attention &amp; Concept Clarity for Classes 1st to 10th.
            </h1>

            <p className="text-base sm:text-lg text-sky-100 leading-relaxed max-w-2xl">
              Dedicated coaching for{' '}
              <span className="font-semibold text-white">
                CBSE, ICSE, ISC &amp; WB Board
              </span>{' '}
              students. We combine daily progress tracking, student-friendly
              explanations, and extra effort for weak students so every learner
              grows with confidence.
            </p>

            {/* Dual CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <a
                href={demoWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('hero_demo_cta')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#F59E0B] text-slate-950 text-sm font-bold hover:bg-amber-400 transition-colors shadow-md"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Book a Free Demo Class</span>
              </a>

              <button
                type="button"
                onClick={() => onNavigate('courses')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/12 backdrop-blur-sm border border-white/25 text-white text-sm font-semibold hover:bg-white/20 transition-colors cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
                <span>View Courses</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Trust Badge Strip */}
            <div className="pt-4 border-t border-white/15 flex flex-wrap items-center gap-3 sm:gap-6">
              {TRUST_BADGES.map((item) => {
                const Icon = item.icon
                return (
                  <div
                    key={item.label}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-sky-100"
                  >
                    <Icon
                      className="w-4 h-4 text-[#F59E0B] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </div>
                )
              })}
            </div>
          </motion.div>

          {/* Right Quick Info Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative"
          >
            <div
              className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-[#F59E0B]/40 via-sky-300/20 to-white/10 blur-sm pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative bg-white text-slate-900 rounded-2xl p-6 sm:p-8 shadow-2xl border border-blue-100 space-y-5">
              <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#2563EB] font-bold">
                    Admissions Open • 2026–27
                  </p>
                  <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#1E3A8A] mt-0.5">
                    Classes 1st – 10th
                  </h2>
                  <p className="text-[11px] text-slate-500 font-medium mt-0.5">
                    Naskarhatt Madhyampara, Kolkata
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold shrink-0">
                  Free Demo
                </span>
              </div>

              <div className="space-y-3 text-sm text-slate-700">
                <div className="p-3.5 rounded-xl bg-[#F0F9FF] border border-blue-100">
                  <p className="font-bold text-[#1E3A8A]">
                    Classes 1st to 7th — All Subjects
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Complete foundation &amp; daily schoolwork support
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-[#F0F9FF] border border-blue-100">
                  <p className="font-bold text-[#1E3A8A]">
                    Classes 8th to 10th — Science &amp; Maths
                  </p>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Board-focused prep, numericals &amp; weekly exams
                  </p>
                </div>
              </div>

              {/* Quick Stats Strip */}
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 text-center">
                <div className="p-2 rounded-lg bg-slate-50">
                  <p className="font-display text-base font-extrabold text-[#1E3A8A]">
                    4 Boards
                  </p>
                  <p className="text-[10px] text-slate-500 font-semibold">
                    CBSE/ICSE/ISC/WB
                  </p>
                </div>
                <div className="p-2 rounded-lg bg-slate-50">
                  <p className="font-display text-base font-extrabold text-[#1E3A8A]">
                    160+
                  </p>
                  <p className="text-[10px] text-slate-500 font-semibold">
                    Demo Q&amp;A PDFs
                  </p>
                </div>
                <div className="p-2 rounded-lg bg-slate-50">
                  <p className="font-display text-base font-extrabold text-[#1E3A8A]">
                    4 Days
                  </p>
                  <p className="text-[10px] text-slate-500 font-semibold">
                    Weekly Classes
                  </p>
                </div>
              </div>

              <div className="pt-1 flex flex-col sm:flex-row gap-2.5">
                <a
                  href={COACHING_CONFIG.telHref}
                  onClick={() => trackCallClick('hero_call_cta')}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#1E3A8A] text-white text-xs sm:text-sm font-bold hover:bg-[#2563EB] transition-colors"
                >
                  <PhoneCall className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
                  <span>Call {COACHING_CONFIG.phoneDisplay}</span>
                </a>
                <button
                  type="button"
                  onClick={onOpenCallback}
                  className="flex-1 inline-flex items-center justify-center py-3 px-4 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs sm:text-sm font-bold hover:bg-amber-100 transition-colors cursor-pointer"
                >
                  {hasRequestedDemo ? 'Message Sent ✓' : 'Quick Callback →'}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

