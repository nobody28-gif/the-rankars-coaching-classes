import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  CalendarCheck,
  FileText,
  MessageCircle,
  Sparkles,
  Target,
} from 'lucide-react'
import { COACHING_CONFIG, buildWhatsAppUrl } from '../config/coachingConfig'
import { trackWhatsAppClick } from '../utils/trackEvent'
import type { PageId } from '../utils/navigation'

type GradeBand = '1-4' | '5-7' | '8-10'
type BoardChoice = 'CBSE' | 'ICSE' | 'ISC' | 'WB'
type GoalChoice = 'basics' | 'top-scores' | 'consistency'

const GRADE_OPTIONS: { id: GradeBand; label: string }[] = [
  { id: '1-4', label: 'Classes 1st – 4th' },
  { id: '5-7', label: 'Classes 5th – 7th' },
  { id: '8-10', label: 'Classes 8th – 10th' },
]

const BOARD_OPTIONS: BoardChoice[] = ['CBSE', 'ICSE', 'ISC', 'WB']

const GOAL_OPTIONS: { id: GoalChoice; label: string }[] = [
  { id: 'basics', label: 'Strengthen Weak Areas' },
  { id: 'top-scores', label: 'Score 90%+ in Exams' },
  { id: 'consistency', label: 'Daily Homework & Routine' },
]

interface StudyPlanRecommenderProps {
  onNavigate: (page: PageId) => void
}

export default function StudyPlanRecommender({
  onNavigate,
}: StudyPlanRecommenderProps) {
  const [grade, setGrade] = useState<GradeBand>('8-10')
  const [board, setBoard] = useState<BoardChoice>('CBSE')
  const [goal, setGoal] = useState<GoalChoice>('top-scores')

  const isSenior = grade === '8-10'
  const recommendedProgram = isSenior
    ? 'Science & Maths Mastery (Classes 8th to 10th)'
    : 'All Subjects Foundation (Classes 1st to 7th)'

  const focusStrategy =
    goal === 'basics'
      ? 'Step-by-step concept rebuilding + extra doubt-clearing sessions + daily classwork checks.'
      : goal === 'top-scores'
        ? 'Weekly board-pattern mock tests + 10 MCQ & 10 Detailed Q&A drills + answer presentation review.'
        : 'Structured 4-day weekly timetable + daily homework tracking + regular parent WhatsApp updates.'

  const whatsAppHref = buildWhatsAppUrl(
    `Hello ${COACHING_CONFIG.name}, I used the Study Plan Finder:\n• Class Group: Classes ${grade}\n• Board: ${board}\n• Goal: ${
      GOAL_OPTIONS.find((g) => g.id === goal)?.label
    }\nPlease share matching batch timings and a Free Demo slot.`
  )

  return (
    <section
      aria-labelledby="study-plan-title"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.4 }}
        className="bg-gradient-to-br from-[#1E3A8A] via-[#1E3A8A] to-[#2563EB] text-white rounded-3xl p-6 sm:p-10 shadow-xl overflow-hidden relative"
      >
        <div
          className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-[#F59E0B]/15 blur-3xl pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Interactive Selectors */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#F59E0B] font-bold mb-2">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Personalized Study Blueprint</span>
              </p>
              <h2
                id="study-plan-title"
                className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight"
              >
                Find the Exact Batch &amp; Study Plan in 3 Taps
              </h2>
            </div>

            {/* Grade Selector */}
            <div>
              <span className="block text-[11px] uppercase tracking-[0.14em] text-sky-200 font-bold mb-2">
                1. Select Student&apos;s Class
              </span>
              <div className="grid grid-cols-3 gap-2">
                {GRADE_OPTIONS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setGrade(item.id)}
                    className={`py-2 px-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                      grade === item.id
                        ? 'bg-[#F59E0B] text-slate-950 border-[#F59E0B]'
                        : 'bg-white/10 text-white border-white/20 hover:bg-white/20'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Board Selector */}
            <div>
              <span className="block text-[11px] uppercase tracking-[0.14em] text-sky-200 font-bold mb-2">
                2. Select School Board
              </span>
              <div className="grid grid-cols-4 gap-2">
                {BOARD_OPTIONS.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setBoard(b)}
                    className={`py-2 px-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                      board === b
                        ? 'bg-white text-[#1E3A8A] border-white'
                        : 'bg-white/10 text-white border-white/20 hover:bg-white/20'
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            {/* Goal Selector */}
            <div>
              <span className="block text-[11px] uppercase tracking-[0.14em] text-sky-200 font-bold mb-2">
                3. Primary Focus Goal
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {GOAL_OPTIONS.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setGoal(g.id)}
                    className={`py-2 px-2.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                      goal === g.id
                        ? 'bg-emerald-400 text-slate-950 border-emerald-400'
                        : 'bg-white/10 text-white border-white/20 hover:bg-white/20'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Live Blueprint Output */}
          <div className="lg:col-span-6 bg-white text-slate-900 rounded-2xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Target className="w-5 h-5 text-[#2563EB]" aria-hidden="true" />
                <span className="font-display text-base font-extrabold text-[#1E3A8A]">
                  Recommended Plan ({board} • Class {grade})
                </span>
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[11px] font-bold">
                4 Days/Wk
              </span>
            </div>

            <div className="space-y-3 text-xs sm:text-sm">
              <div className="p-3 rounded-xl bg-[#F0F9FF] border border-blue-100">
                <p className="text-[11px] uppercase tracking-wider text-[#2563EB] font-bold">
                  Ideal Batch Program
                </p>
                <p className="font-bold text-[#1E3A8A] mt-0.5">
                  {recommendedProgram}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/70">
                <p className="text-[11px] uppercase tracking-wider text-slate-500 font-bold">
                  Tailored Teaching Focus
                </p>
                <p className="text-slate-700 mt-0.5 leading-relaxed">
                  {focusStrategy}
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs text-emerald-700 font-semibold">
                <CalendarCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>
                  Includes Weekly Tests + Extra Classes During Exams
                </span>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackWhatsAppClick(`blueprint_${grade}_${board}`)
                }
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 text-white text-xs sm:text-sm font-bold hover:bg-emerald-700 transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Get This Plan on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => onNavigate('mock-papers')}
                className="inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl bg-[#F0F9FF] border border-blue-900/15 text-[#1E3A8A] text-xs sm:text-sm font-bold hover:bg-blue-100 transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[#2563EB]" aria-hidden="true" />
                <span>Demo PDFs</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

