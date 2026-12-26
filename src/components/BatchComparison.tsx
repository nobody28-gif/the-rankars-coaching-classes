import { motion } from 'framer-motion'
import { Check, MessageCircle, ShieldCheck } from 'lucide-react'
import { COACHING_CONFIG, buildWhatsAppUrl } from '../config/coachingConfig'
import { trackWhatsAppClick } from '../utils/trackEvent'

const COMPARISON_ROWS = [
  {
    feature: 'Classes Covered',
    junior: 'Classes 1st to 7th',
    senior: 'Classes 8th to 10th',
  },
  {
    feature: 'Subjects Included',
    junior: 'All Subjects (Maths, Science, English, SST)',
    senior: 'Science (Physics, Chemistry, Biology) & Maths',
  },
  {
    feature: 'Boards Supported',
    junior: 'CBSE, ICSE, ISC & WB',
    senior: 'CBSE, ICSE, ISC & WB',
  },
  {
    feature: 'Weekly Schedule',
    junior: '4 Days/Week • Flexible Timing',
    senior: '4 Days/Week • Flexible Timing',
  },
  {
    feature: 'Daily Progress Tracking',
    junior: true,
    senior: true,
  },
  {
    feature: 'Weekly Tests & Exam Extra Classes',
    junior: true,
    senior: true,
  },
  {
    feature: 'Extra Effort for Weak Students',
    junior: true,
    senior: true,
  },
  {
    feature: '10 MCQ + 10 Q&A Demo PDFs',
    junior: true,
    senior: true,
  },
]

export default function BatchComparison() {
  const juniorHref = buildWhatsAppUrl(
    `Hello ${COACHING_CONFIG.name}, please share the fee & batch timings for Classes 1st–7th (All Subjects).`
  )
  const seniorHref = buildWhatsAppUrl(
    `Hello ${COACHING_CONFIG.name}, please share the fee & batch timings for Classes 8th–10th (Science & Maths).`
  )

  return (
    <section
      aria-labelledby="batch-comparison-title"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45 }}
        className="bg-white border border-blue-900/12 rounded-2xl shadow-sm overflow-hidden"
      >
        <div className="px-6 py-5 bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#F59E0B] font-bold">
              At a Glance
            </p>
            <h2
              id="batch-comparison-title"
              className="font-display text-xl sm:text-2xl font-bold mt-0.5"
            >
              Compare Programs &amp; Check Batch Fit
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-sky-100 text-xs font-semibold shrink-0">
            <ShieldCheck className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
            <span>2-Day Free Demo Available</span>
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[560px]">
            <thead>
              <tr className="bg-[#F0F9FF] border-b border-blue-900/10 text-xs uppercase tracking-wider text-[#1E3A8A]">
                <th className="py-3.5 px-5 font-bold">Program Feature</th>
                <th className="py-3.5 px-5 font-bold">
                  Classes 1st – 7th (All Subjects)
                </th>
                <th className="py-3.5 px-5 font-bold">
                  Classes 8th – 10th (Science &amp; Maths)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs sm:text-sm text-slate-700">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.feature} className="hover:bg-blue-50/30">
                  <td className="py-3.5 px-5 font-semibold text-[#1E3A8A]">
                    {row.feature}
                  </td>
                  <td className="py-3.5 px-5">
                    {typeof row.junior === 'boolean' ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>Included</span>
                      </span>
                    ) : (
                      row.junior
                    )}
                  </td>
                  <td className="py-3.5 px-5">
                    {typeof row.senior === 'boolean' ? (
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>Included</span>
                      </span>
                    ) : (
                      row.senior
                    )}
                  </td>
                </tr>
              ))}
              <tr className="bg-slate-50/80">
                <td className="py-4 px-5 font-bold text-[#1E3A8A]">
                  Fee &amp; Seat Enquiry
                </td>
                <td className="py-4 px-5">
                  <a
                    href={juniorHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsAppClick('compare_classes_1_7')}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1E3A8A] text-white text-xs font-bold hover:bg-[#2563EB] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#F59E0B]" aria-hidden="true" />
                    <span>Enquire Classes 1–7</span>
                  </a>
                </td>
                <td className="py-4 px-5">
                  <a
                    href={seniorHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsAppClick('compare_classes_8_10')}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F59E0B] text-slate-950 text-xs font-bold hover:bg-amber-400 transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Enquire Classes 8–10</span>
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </motion.div>
    </section>
  )
}

