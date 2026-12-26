import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, Layers } from 'lucide-react'

type BoardKey = 'CBSE' | 'ICSE' | 'ISC' | 'WB'

const BOARD_DETAILS: Record<
  BoardKey,
  {
    fullName: string
    focus: string
    highlights: string[]
  }
> = {
  CBSE: {
    fullName: 'Central Board of Secondary Education (NCERT)',
    focus:
      'Line-by-line NCERT mastery, competency-based MCQs, case-study questions, and step-marking board answer presentation.',
    highlights: [
      'Complete NCERT + Exemplar problem sets',
      'Assertion-Reason & Case-Study drills',
      'Weekly CBSE sample paper practice',
    ],
  },
  ICSE: {
    fullName: 'Indian Certificate of Secondary Education',
    focus:
      'In-depth analytical explanations, structured numericals, grammar precision, and Selina/Frank-aligned concept clarity.',
    highlights: [
      'Detailed theory & structured long answers',
      'Strong numerical practice in Physics & Maths',
      'Section A & Section B mock test format',
    ],
  },
  ISC: {
    fullName: 'Indian School Certificate',
    focus:
      'Concept depth, logical derivations, and rigorous chapter-wise testing to prepare students for higher secondary excellence.',
    highlights: [
      'Step-by-step derivations & concept proofs',
      'Balanced objective + descriptive practice',
      'Extra doubt-clearing before school exams',
    ],
  },
  WB: {
    fullName: 'West Bengal Board (WBBSE / WBCHSE)',
    focus:
      'Patient bilingual-friendly explanations, Madhyamik-aligned Maths & Physical/Life Science practice, and regular chapter tests.',
    highlights: [
      'WBBSE textbook + test paper coverage',
      'Extra effort for weak topics & theorems',
      'Regular parent updates on weekly marks',
    ],
  },
}

const BOARD_KEYS: BoardKey[] = ['CBSE', 'ICSE', 'ISC', 'WB']

export default function BoardShowcase() {
  const [activeBoard, setActiveBoard] = useState<BoardKey>('CBSE')
  const info = BOARD_DETAILS[activeBoard]

  return (
    <section
      aria-labelledby="board-showcase-title"
      className="bg-white border-b border-blue-900/10 py-12 sm:py-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-[#F0F9FF] to-white border border-blue-900/12 rounded-2xl p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-blue-900/10">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#2563EB] font-bold flex items-center gap-1.5 mb-1.5">
                <Layers className="w-3.5 h-3.5 text-[#F59E0B]" aria-hidden="true" />
                <span>Board-Specific Approach</span>
              </p>
              <h2
                id="board-showcase-title"
                className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A8A]"
              >
                Tailored Teaching for Every Board
              </h2>
            </div>

            {/* Interactive Board Tabs */}
            <div
              role="tablist"
              aria-label="Board curriculum details"
              className="flex flex-wrap gap-2"
            >
              {BOARD_KEYS.map((board) => {
                const isActive = board === activeBoard
                return (
                  <button
                    key={board}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveBoard(board)}
                    className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                      isActive
                        ? 'text-white'
                        : 'bg-white text-[#1E3A8A] border border-blue-900/15 hover:border-[#2563EB]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="boardShowcasePill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-[#1E3A8A] -z-0"
                      />
                    )}
                    <span className="relative z-10">{board}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeBoard}
              role="tabpanel"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            >
              <div className="lg:col-span-7 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#D97706]">
                  {info.fullName}
                </p>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {info.focus}
                </p>
              </div>

              <div className="lg:col-span-5 space-y-2.5">
                {info.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2.5 bg-white border border-blue-900/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#1E3A8A]"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-emerald-600 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
