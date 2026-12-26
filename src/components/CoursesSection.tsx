import { motion } from 'framer-motion'
import { BookOpen, CheckCircle2, ArrowRight } from 'lucide-react'
import { COURSE_PROGRAMS } from '../config/coachingConfig'

export default function CoursesSection() {
  return (
    <section
      id="courses"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
    >
      <div className="max-w-2xl mb-10 sm:mb-12">
        <p className="text-xs uppercase tracking-[0.18em] text-[#2563EB] font-bold mb-2">
          Courses &amp; Programs
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E3A8A] tracking-tight">
          Structured Coaching for Every Stage
        </h2>
        <p className="text-sm sm:text-base text-slate-600 mt-2.5 leading-relaxed">
          Dedicated programs tailored for primary, middle, and secondary school
          students across all major boards.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {COURSE_PROGRAMS.map((program, idx) => (
          <motion.article
            key={program.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            className="bg-white border border-blue-900/12 rounded-2xl p-6 sm:p-8 shadow-sm hover:shadow-lg hover:border-[#2563EB]/35 transition-all flex flex-col justify-between"
          >
            <div className="space-y-5">
              {/* Top Header */}
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold">
                    {program.classes}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1E3A8A] mt-3">
                    {program.title}
                  </h3>
                </div>
                <span className="w-11 h-11 rounded-xl bg-[#F0F9FF] text-[#2563EB] flex items-center justify-center shrink-0">
                  <BookOpen className="w-5 h-5" aria-hidden="true" />
                </span>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                {program.description}
              </p>

              {/* Subjects */}
              <div className="p-3.5 rounded-xl bg-[#F0F9FF] border border-blue-100">
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#1E3A8A] font-bold mb-1">
                  Subjects Covered
                </p>
                <p className="text-xs sm:text-sm font-medium text-slate-800">
                  {program.subjects}
                </p>
              </div>

              {/* Board Badges */}
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-slate-500 font-bold mb-2">
                  Boards Covered
                </p>
                <div className="flex flex-wrap gap-2">
                  {program.boards.map((board) => (
                    <span
                      key={board}
                      className="px-3 py-1 rounded-lg bg-[#1E3A8A]/8 text-[#1E3A8A] text-xs font-bold"
                    >
                      {board}
                    </span>
                  ))}
                </div>
              </div>

              {/* Schedule & Highlights */}
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-slate-100">
                {program.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-xs sm:text-sm text-slate-700 font-medium"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#F59E0B] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href="#contact"
              className="mt-7 inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#1E3A8A] text-white text-sm font-bold hover:bg-[#2563EB] transition-colors"
            >
              <span>Book Free Demo for {program.classes}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

