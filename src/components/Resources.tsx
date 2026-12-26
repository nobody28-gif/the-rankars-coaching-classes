import { motion } from 'framer-motion'
import { CalendarRange, CheckSquare, ClipboardList, MessageCircle } from 'lucide-react'
import { COACHING_CONFIG, buildWhatsAppUrl } from '../config/coachingConfig'
import { trackWhatsAppClick } from '../utils/trackEvent'

const RESOURCES = [
  {
    icon: CalendarRange,
    title: 'Weekly Study Planner Template (Classes 1–10)',
    description:
      'A printable weekly routine balancing school homework, tuition practice, and revision without burnout.',
  },
  {
    icon: CheckSquare,
    title: 'Exam Preparation Checklist (CBSE / ICSE / ISC / WB)',
    description:
      'Chapter-by-chapter revision tracker to help students finish NCERT, reference problems, and mock tests on time.',
  },
  {
    icon: ClipboardList,
    title: 'Daily Progress Tracking Sample Sheet',
    description:
      'See the exact daily attendance, classwork, and weekly test format we share with parents.',
  },
]

export default function Resources() {
  return (
    <section
      id="resources"
      className="bg-white border-t border-blue-900/10 py-14 sm:py-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-xs uppercase tracking-[0.18em] text-[#2563EB] font-bold mb-2">
            Helpful Guides
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#1E3A8A] tracking-tight">
            Free Parent &amp; Student Resources
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Request any of these study tools directly on WhatsApp—we&apos;ll
            send a free copy straight to your phone.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {RESOURCES.map((item, idx) => {
            const Icon = item.icon
            const href = buildWhatsAppUrl(
              `Hello ${COACHING_CONFIG.name}, please send me a free copy of: "${item.title}".`
            )

            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.38, delay: idx * 0.06 }}
                className="bg-[#F0F9FF]/70 border border-blue-900/12 rounded-2xl p-6 flex flex-col justify-between hover:bg-white hover:border-[#2563EB]/35 hover:shadow-md transition-all"
              >
                <div className="space-y-3">
                  <span className="w-10 h-10 rounded-xl bg-[#1E3A8A] text-[#F59E0B] flex items-center justify-center">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-lg font-bold text-[#1E3A8A] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick(`resource_${item.title}`)}
                  className="mt-5 inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-emerald-600 text-white text-xs sm:text-sm font-bold hover:bg-emerald-700 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Get Free Copy on WhatsApp</span>
                </a>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

