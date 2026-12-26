import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FileText,
  Eye,
  X,
  MessageCircle,
  CheckCircle2,
} from 'lucide-react'
import {
  BOARDS,
  CLASS_NUMBERS,
  getMockPapersFor,
  type BoardId,
  type ClassMockPaper,
  type ClassNumber,
} from '../data/mockPapersData'
import { COACHING_CONFIG, buildWhatsAppUrl } from '../config/coachingConfig'
import { trackWhatsAppClick } from '../utils/trackEvent'

function PdfIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M5 2h9l5 5v14a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 21V3.5A1.5 1.5 0 0 1 5 2Z"
        fill="#FFFFFF"
        stroke="#CBD5E1"
        strokeWidth="1.2"
      />
      <path d="M14 2v5h5l-5-5Z" fill="#E2E8F0" />
      <rect x="4.5" y="10.5" width="14" height="7" rx="1.2" fill="#DC2626" />
      <text
        x="11.5"
        y="15.8"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="5.4"
        fontWeight="800"
        fontFamily="system-ui, sans-serif"
      >
        PDF
      </text>
    </svg>
  )
}

export default function MockTestsSection() {
  const [selectedClass, setSelectedClass] = useState<ClassNumber>(8)
  const [selectedBoard, setSelectedBoard] = useState<BoardId>('CBSE')
  const [previewPaper, setPreviewPaper] = useState<ClassMockPaper | null>(null)
  const [previewTab, setPreviewTab] = useState<'mcqs' | 'detailed'>('mcqs')
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({})

  const papers = getMockPapersFor(selectedClass, selectedBoard)

  useEffect(() => {
    if (!previewPaper) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewPaper(null)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [previewPaper])

  const fullSeriesHref = buildWhatsAppUrl(
    `Hello ${COACHING_CONFIG.name}, please share the complete Class ${selectedClass} (${selectedBoard} Board) mock test series.`
  )

  return (
    <section
      id="mock-papers"
      className="bg-[#F0F9FF] border-t border-blue-900/10 py-16 sm:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.18em] text-[#2563EB] font-bold mb-2">
              Class &amp; Board-Wise Practice
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E3A8A] tracking-tight">
              Demo Mock Test Papers (Class 1–10)
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2.5 leading-relaxed">
              Select your child&apos;s exact class (1st to 10th) and board
              (CBSE, ICSE, ISC, WB) to preview sample Q&amp;A or download the
              dedicated Demo PDF for each subject.
            </p>
          </div>

          {/* Board Filter Pills */}
          <div className="flex flex-col sm:items-end gap-2">
            <span className="text-[11px] uppercase tracking-[0.14em] text-slate-500 font-bold">
              Select Board
            </span>
            <div className="flex flex-wrap gap-2">
              {BOARDS.map((board) => (
                <button
                  key={board}
                  type="button"
                  onClick={() => setSelectedBoard(board)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                    selectedBoard === board
                      ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                      : 'bg-white text-[#1E3A8A] border-blue-900/15 hover:border-[#2563EB]'
                  }`}
                >
                  {board}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Individual Class 1–10 Selector */}
        <div className="mb-8">
          <span className="block text-[11px] uppercase tracking-[0.14em] text-slate-500 font-bold mb-2.5">
            Select Class (1st – 10th)
          </span>
          <div
            role="tablist"
            aria-label="Select class from 1 to 10"
            className="flex items-center gap-2 overflow-x-auto pb-2"
          >
            {CLASS_NUMBERS.map((num) => {
              const isActive = num === selectedClass
              return (
                <button
                  key={num}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setSelectedClass(num)}
                  className={`relative px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap border transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#F59E0B] text-slate-950 border-[#F59E0B] shadow-xs'
                      : 'bg-white text-[#1E3A8A] border-blue-900/15 hover:border-[#2563EB]'
                  }`}
                >
                  Class {num}
                </button>
              )
            })}
          </div>
        </div>

        {/* Subject Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {papers.map((paper, idx) => (
            <motion.article
              key={paper.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: idx * 0.04 }}
              className="bg-white border border-blue-900/12 rounded-2xl p-5 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-[#2563EB]/35 transition-all"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="w-9 h-9 rounded-xl bg-[#F0F9FF] text-[#2563EB] flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[11px] font-bold">
                    Class {paper.classNumber} • {paper.board}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-lg font-bold text-[#1E3A8A]">
                    {paper.subject}
                  </h3>
                  <p className="text-[11px] font-semibold text-slate-500 mt-0.5">
                    10 MCQs + 10 Detailed Q&amp;A • {paper.totalMarks} Marks
                  </p>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {paper.topicsCovered}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    setPreviewTab('mcqs')
                    setSelectedAnswers({})
                    setPreviewPaper(paper)
                  }}
                  className="w-full py-2 px-3 rounded-xl bg-[#F0F9FF] text-[#1E3A8A] text-xs font-bold hover:bg-blue-100 transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Preview 10 MCQs &amp; 10 Q&amp;A</span>
                </button>

                <a
                  href={`${import.meta.env.BASE_URL}mock-papers/${paper.pdfFileName}`}
                  download={paper.pdfFileName}
                  aria-label={`Download ${paper.subject} Class ${paper.classNumber} ${paper.board} Demo PDF`}
                  title={`Download ${paper.subject} Demo PDF`}
                  className="w-full py-2 px-3 rounded-xl bg-[#1E3A8A] text-white hover:bg-[#2563EB] transition-colors inline-flex items-center justify-center"
                >
                  <PdfIcon className="w-7 h-7 shrink-0" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Full Test Series CTA */}
        <div className="mt-10 bg-white border border-blue-900/12 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div>
              <p className="font-display text-base font-bold text-[#1E3A8A]">
                Want the Complete Class {selectedClass} ({selectedBoard}) Test
                Series?
              </p>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                Students enrolled in our regular batches receive weekly printed
                mock papers and guided answer-writing practice.
              </p>
            </div>
          </div>

          <a
            href={fullSeriesHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackWhatsAppClick(`mock_series_c${selectedClass}_${selectedBoard}`)
            }
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 text-white text-xs sm:text-sm font-bold hover:bg-emerald-700 transition-colors shrink-0"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Request on WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Q&A Preview Modal */}
      <AnimatePresence>
        {previewPaper && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="mock-preview-title"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setPreviewPaper(null)}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-[2px]"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.22 }}
              className="relative z-10 w-full max-w-2xl bg-white text-slate-900 rounded-2xl shadow-2xl border border-blue-900/12 max-h-[88vh] flex flex-col overflow-hidden overscroll-contain"
            >
              <div className="px-6 py-4 bg-[#1E3A8A] text-white flex items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.16em] text-[#F59E0B] font-bold">
                    Class {previewPaper.classNumber} • {previewPaper.board}{' '}
                    Board
                  </p>
                  <h3
                    id="mock-preview-title"
                    className="font-display text-xl font-bold mt-0.5"
                  >
                    {previewPaper.subject} — 10 MCQs &amp; 10 Detailed Q&amp;A
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewPaper(null)}
                  aria-label="Close mock paper preview"
                  className="p-1.5 rounded-full hover:bg-white/15 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Section Tabs + Live MCQ Scoreboard */}
              <div className="px-6 pt-3 pb-2 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setPreviewTab('mcqs')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      previewTab === 'mcqs'
                        ? 'bg-[#1E3A8A] text-white'
                        : 'bg-white text-slate-700 border border-slate-200 hover:border-[#2563EB]'
                    }`}
                  >
                    Section A: 10 MCQs ({previewPaper.mcqs.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewTab('detailed')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      previewTab === 'detailed'
                        ? 'bg-[#1E3A8A] text-white'
                        : 'bg-white text-slate-700 border border-slate-200 hover:border-[#2563EB]'
                    }`}
                  >
                    Section B: 10 Detailed Q&amp;A (
                    {previewPaper.detailedQuestions.length})
                  </button>
                </div>

                {previewTab === 'mcqs' && (
                  <div className="flex items-center gap-2.5 text-xs">
                    <span className="px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-900 font-bold">
                      Score:{' '}
                      {
                        previewPaper.mcqs.filter((mcq, i) => {
                          const picked = selectedAnswers[i]
                          if (picked === undefined) return false
                          return mcq.correct.startsWith(
                            `${String.fromCharCode(65 + picked)})`
                          )
                        }).length
                      }{' '}
                      / {previewPaper.mcqs.length}
                    </span>
                    {Object.keys(selectedAnswers).length > 0 && (
                      <button
                        type="button"
                        onClick={() => setSelectedAnswers({})}
                        className="text-[#2563EB] font-bold hover:underline cursor-pointer"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                )}
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-4 overscroll-contain">
                {previewTab === 'mcqs'
                  ? previewPaper.mcqs.map((mcq, i) => {
                      const pickedIdx = selectedAnswers[i]
                      const hasPicked = pickedIdx !== undefined
                      const pickedLetter = hasPicked
                        ? String.fromCharCode(65 + pickedIdx)
                        : ''
                      const isCorrect =
                        hasPicked && mcq.correct.startsWith(`${pickedLetter})`)

                      return (
                        <div
                          key={mcq.q}
                          className="bg-[#F0F9FF]/70 border border-blue-900/10 rounded-xl p-4 space-y-2.5"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <p className="text-sm font-bold text-[#1E3A8A]">
                              Q{i + 1}. {mcq.q}
                            </p>
                            <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 text-[11px] font-bold shrink-0">
                              1 Mark
                            </span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
                            {mcq.options.map((opt, oi) => {
                              const letter = String.fromCharCode(65 + oi)
                              const isThisPicked = pickedIdx === oi
                              const isOptionCorrect = mcq.correct.startsWith(
                                `${letter})`
                              )

                              let btnStyle =
                                'bg-white border-blue-900/10 text-slate-700 hover:border-[#2563EB]'
                              if (hasPicked) {
                                if (isOptionCorrect) {
                                  btnStyle =
                                    'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold'
                                } else if (isThisPicked) {
                                  btnStyle =
                                    'bg-red-50 border-red-400 text-red-900 font-semibold'
                                }
                              }

                              return (
                                <button
                                  key={opt}
                                  type="button"
                                  onClick={() =>
                                    setSelectedAnswers((prev) => ({
                                      ...prev,
                                      [i]: oi,
                                    }))
                                  }
                                  className={`text-left px-3 py-2 rounded-lg border transition-colors cursor-pointer ${btnStyle}`}
                                >
                                  <span className="font-bold text-[#1E3A8A]">
                                    {letter}){' '}
                                  </span>
                                  {opt}
                                </button>
                              )
                            })}
                          </div>
                          {hasPicked && (
                            <div
                              className={`text-xs sm:text-sm leading-relaxed rounded-lg p-3 border ${
                                isCorrect
                                  ? 'bg-emerald-50/80 border-emerald-200 text-slate-700'
                                  : 'bg-amber-50/80 border-amber-200 text-slate-700'
                              }`}
                            >
                              <p
                                className={`font-bold ${
                                  isCorrect
                                    ? 'text-emerald-800'
                                    : 'text-amber-900'
                                }`}
                              >
                                {isCorrect ? 'Correct! ' : 'Not quite — '}
                                Answer: {mcq.correct}
                              </p>
                              <p className="mt-1">
                                <span className="font-semibold">
                                  Explanation:{' '}
                                </span>
                                {mcq.explanation}
                              </p>
                            </div>
                          )}
                        </div>
                      )
                    })
                  : previewPaper.detailedQuestions.map((item, i) => (
                      <div
                        key={item.q}
                        className="bg-[#F0F9FF]/70 border border-blue-900/10 rounded-xl p-4 space-y-2.5"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <p className="text-sm font-bold text-[#1E3A8A]">
                            Q{i + 1}. {item.q}
                          </p>
                          <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 text-[11px] font-bold shrink-0">
                            {item.marks} Marks
                          </span>
                        </div>
                        <div className="text-xs sm:text-sm text-slate-700 leading-relaxed bg-white border border-blue-900/8 rounded-lg p-3 space-y-1.5">
                          <p>
                            <span className="font-bold text-[#1E3A8A]">
                              Detailed Answer:{' '}
                            </span>
                            {item.answer}
                          </p>
                          <p className="text-emerald-800">
                            <span className="font-bold">Explanation: </span>
                            {item.explanation}
                          </p>
                        </div>
                      </div>
                    ))}
              </div>

              <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                <span className="text-xs text-slate-500">
                  Dedicated Class {previewPaper.classNumber} •{' '}
                  {previewPaper.board} Demo PDF
                </span>
                <a
                  href={`${import.meta.env.BASE_URL}mock-papers/${previewPaper.pdfFileName}`}
                  download={previewPaper.pdfFileName}
                  aria-label={`Download ${previewPaper.subject} Class ${previewPaper.classNumber} ${previewPaper.board} Demo PDF`}
                  title={`Download ${previewPaper.subject} Demo PDF`}
                  className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-2 rounded-xl bg-[#1E3A8A] text-white hover:bg-[#2563EB] transition-colors"
                >
                  <PdfIcon className="w-7 h-7 shrink-0" />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
