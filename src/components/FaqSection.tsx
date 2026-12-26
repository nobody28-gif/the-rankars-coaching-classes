import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, MessageCircle } from 'lucide-react'
import { COACHING_CONFIG, buildWhatsAppUrl } from '../config/coachingConfig'
import { trackWhatsAppClick } from '../utils/trackEvent'

const FAQ_ITEMS = [
  {
    id: 'timings',
    question: 'What are the weekly batch timings and schedule?',
    answer:
      'Classes run 4 days a week with flexible morning, afternoon, and evening batch options so students can easily balance school hours and self-study.',
  },
  {
    id: 'boards',
    question: 'Which school boards do you cover?',
    answer:
      'We cover CBSE, ICSE, ISC, and WB (West Bengal Board). Students receive board-specific explanations, worksheets, and exam-pattern question practice.',
  },
  {
    id: 'extra-classes',
    question: 'Are extra classes conducted before school exams?',
    answer:
      'Yes. We conduct extra revision and doubt-clearing classes right before unit tests, half-yearly exams, and final board examinations at no extra trouble.',
  },
  {
    id: 'weak-students',
    question: 'How do you help students who are weak in Maths or Science?',
    answer:
      'We put extra effort into weak students through patient, step-by-step explanations, foundational practice sheets, and daily progress tracking so they catch up without pressure.',
  },
  {
    id: 'demo-class',
    question: 'How does the Free Demo Class work?',
    answer:
      'Parents can book a Free Demo Class using the form below or by messaging +91 8820005297 on WhatsApp. Your child can attend a live session to experience our teaching method before enrolling.',
  },
  {
    id: 'fee-inquiry',
    question: 'What is the fee structure for Classes 1st–7th and 8th–10th?',
    answer:
      'Monthly fees depend on the class group (All Subjects for Classes 1st–7th or Science & Maths for Classes 8th–10th) and board. Call or WhatsApp 8820005297 for complete fee details.',
  },
]

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id)

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

  const feeWhatsAppHref = buildWhatsAppUrl(
    `Hello ${COACHING_CONFIG.name}, I would like to know the fee structure and available batch timings.`
  )

  return (
    <section
      id="faq"
      className="bg-[#F0F9FF] border-t border-blue-900/10 py-16 sm:py-24"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <p className="text-xs uppercase tracking-[0.18em] text-[#2563EB] font-bold mb-2">
            Parent Questions Answered
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E3A8A] tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2.5">
            Quick answers about timings, boards, exam preparation, and admissions.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="space-y-3"
        >
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id
            const panelId = `faq-panel-${item.id}`

            return (
              <div
                key={item.id}
                className="bg-white border border-blue-900/12 rounded-2xl overflow-hidden shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-blue-50/40 transition-colors"
                >
                  <span className="font-display text-sm sm:text-base font-bold text-[#1E3A8A]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#2563EB] shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </motion.div>

        <div className="mt-8 text-center">
          <a
            href={feeWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick('faq_whatsapp')}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#1E3A8A] hover:text-[#2563EB] transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-emerald-600" aria-hidden="true" />
            <span>Still have a question? Ask us on WhatsApp →</span>
          </a>
        </div>
      </div>
    </section>
  )
}

