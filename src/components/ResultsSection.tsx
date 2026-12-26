import { useRef } from 'react'
import { motion } from 'framer-motion'
import { Award, ChevronLeft, ChevronRight, Quote, User } from 'lucide-react'
import { RESULT_PLACEHOLDERS } from '../config/coachingConfig'

export default function ResultsSection() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  const scrollByCard = (direction: 'prev' | 'next') => {
    const el = scrollContainerRef.current
    if (!el) return
    const offset = direction === 'next' ? 340 : -340
    el.scrollBy({ left: offset, behavior: 'smooth' })
  }

  return (
    <section
      id="results"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.18em] text-[#2563EB] font-bold mb-2">
            Student Results &amp; Parent Reviews
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E3A8A] tracking-tight">
            Student Progress &amp; Parent Feedback
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2">
            Placeholder cards ready for your real student photos, scores, and
            parent reviews—editable in{' '}
            <code className="px-1.5 py-0.5 rounded bg-white border border-blue-900/10 text-[#1E3A8A] font-mono text-xs">
              src/config/coachingConfig.ts
            </code>
            .
          </p>
        </div>

        {/* Carousel Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scrollByCard('prev')}
            aria-label="Scroll to previous review"
            className="p-2.5 rounded-xl bg-white border border-blue-900/15 text-[#1E3A8A] hover:bg-[#1E3A8A] hover:text-white transition-colors cursor-pointer shadow-xs"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard('next')}
            aria-label="Scroll to next review"
            className="p-2.5 rounded-xl bg-white border border-blue-900/15 text-[#1E3A8A] hover:bg-[#1E3A8A] hover:text-white transition-colors cursor-pointer shadow-xs"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Snap Carousel / Grid */}
      <div
        ref={scrollContainerRef}
        className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 sm:mx-0 sm:px-0"
      >
        {RESULT_PLACEHOLDERS.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: idx * 0.06 }}
            className="snap-start shrink-0 w-[85vw] sm:w-[340px] lg:w-[360px] bg-white border border-blue-900/12 rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="space-y-4">
              {/* Top: Photo Placeholder + Name */}
              <div className="flex items-center gap-3.5">
                <div
                  title={item.photoPlaceholderLabel}
                  className="w-12 h-12 rounded-full bg-[#F0F9FF] border border-blue-900/15 text-[#1E3A8A] flex items-center justify-center shrink-0"
                >
                  <User className="w-5 h-5 text-[#2563EB]" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-sm text-[#1E3A8A] truncate">
                    {item.studentName}
                  </p>
                  <p className="text-xs text-slate-500 truncate">
                    {item.classAndBoard}
                  </p>
                </div>
                <Quote
                  className="w-4 h-4 text-blue-200 shrink-0"
                  aria-hidden="true"
                />
              </div>

              {/* Score Placeholder Badge */}
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
                  <Award className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{item.scoreLabel}</span>
                </span>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed italic">
                {item.feedback}
              </p>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400 font-medium">
              <span>{item.photoPlaceholderLabel}</span>
              <span>Placeholder Card</span>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
