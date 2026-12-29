import { motion } from 'framer-motion'
import {
  ClipboardList,
  FileCheck2,
  MessageSquareText,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react'

const TIMELINE_STEPS = [
  {
    step: '01',
    icon: ClipboardList,
    title: 'Daily Class Check',
    description:
      'Attendance, classwork, and daily homework are checked every session so gaps never pile up.',
  },
  {
    step: '02',
    icon: FileCheck2,
    title: 'Weekly Test',
    description:
      'Short chapter-wise assessments test real understanding and build exam writing confidence.',
  },
  {
    step: '03',
    icon: MessageSquareText,
    title: 'Parent Update',
    description:
      'Test marks, attendance, and honest progress notes are shared regularly with parents.',
  },
  {
    step: '04',
    icon: Sparkles,
    title: 'Extra Focus for Weak Areas',
    description:
      'Students who need more clarity receive extra guided practice and revision before exams.',
  },
]

export default function ProgressTimeline() {
  return (
    <section
      aria-labelledby="progress-timeline-title"
      className="relative bg-gradient-to-br from-[#1E3A8A] via-[#1E3A8A] to-[#172554] text-white py-16 sm:py-24 overflow-hidden"
    >
      <div
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
      >
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <p className="text-xs uppercase tracking-[0.2em] text-[#F59E0B] font-bold mb-2">
            Transparent Monitoring
          </p>
          <h2
            id="progress-timeline-title"
            className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight"
          >
            How Our Daily Progress Tracking Works
          </h2>
          <p className="text-sm sm:text-base text-sky-100 mt-3 leading-relaxed">
            A clear 4-step weekly cycle so parents stay informed and students
            never fall behind.
          </p>
        </div>

        <div className="relative">
          {/* Desktop Horizontal Connecting Line */}
          <div
            className="hidden md:block absolute top-10 left-[12%] right-[12%] h-[2px] bg-white/20"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-5 sm:gap-6 relative">
            {TIMELINE_STEPS.map((item, idx) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="relative bg-white/8 backdrop-blur-sm border border-white/15 rounded-2xl p-6 hover:bg-white/12 hover:-translate-y-1 transition-all flex flex-col items-start md:items-center md:text-center"
                >
                  {/* Step Circle */}
                  <div className="relative z-10 flex items-center gap-3 md:flex-col md:gap-2.5 mb-4">
                    <span className="w-12 h-12 rounded-2xl bg-[#F59E0B] text-slate-950 flex items-center justify-center shadow-md">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-[#F59E0B] text-[11px] font-bold tracking-wider">
                      STEP {item.step}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-sky-100/90 mt-2 leading-relaxed">
                    {item.description}
                  </p>

                  {idx < TIMELINE_STEPS.length - 1 && (
                    <ArrowRight
                      className="hidden md:block absolute -right-4 top-10 z-20 w-4 h-4 text-[#F59E0B] bg-[#1E3A8A] rounded-full"
                      aria-hidden="true"
                    />
                  )}
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* Bottom Assurance Strip */}
        <div className="mt-10 flex justify-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/15 text-xs sm:text-sm text-sky-100 font-medium">
            <ShieldCheck
              className="w-4 h-4 text-[#F59E0B] shrink-0"
              aria-hidden="true"
            />
            <span>
              Honest weekly feedback &amp; extra revision classes before every
              school exam
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
