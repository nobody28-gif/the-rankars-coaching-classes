import { motion } from 'framer-motion'
import {
  Activity,
  Award,
  BookCheck,
  CalendarDays,
  Clock,
  FileSpreadsheet,
  HeartHandshake,
  Layers,
  Smile,
  TrendingUp,
} from 'lucide-react'

const FEATURES = [
  {
    icon: Activity,
    title: 'Daily Progress Tracking Method',
    description:
      'Consistent monitoring of classwork, homework, and concept retention every single day so parents always know how their child is progressing.',
    span: 'lg:col-span-6',
    featured: true,
    badge: 'Core System',
  },
  {
    icon: TrendingUp,
    title: 'Extra Effort for Weak Students',
    description:
      'Patient one-on-one attention, foundational revision, and extra practice worksheets for students who need an extra boost in confidence.',
    span: 'lg:col-span-6',
    featured: false,
    badge: 'Personal Care',
  },
  {
    icon: Smile,
    title: 'Student-Friendly Teaching Method',
    description:
      'Simple, relatable explanations that remove subject fear and encourage active questions in class.',
    span: 'lg:col-span-4',
    featured: false,
  },
  {
    icon: FileSpreadsheet,
    title: 'Regular Tests & Exams',
    description:
      'Frequent chapter tests and mock exams to build writing speed, accuracy, and exam confidence.',
    span: 'lg:col-span-4',
    featured: false,
  },
  {
    icon: Layers,
    title: 'Coverage of All Boards',
    description:
      'Dedicated syllabus alignment for CBSE, ICSE, ISC & WB (West Bengal Board) students.',
    span: 'lg:col-span-4',
    featured: false,
    boards: ['CBSE', 'ICSE', 'ISC', 'WB'],
  },
  {
    icon: Clock,
    title: 'Flexible Timing',
    description:
      'Convenient batch slots designed around school hours and student schedules.',
    span: 'lg:col-span-4',
    featured: false,
  },
  {
    icon: HeartHandshake,
    title: 'Friendly Learning Atmosphere',
    description:
      'A supportive, stress-free classroom where every student feels respected and motivated.',
    span: 'lg:col-span-4',
    featured: false,
  },
  {
    icon: CalendarDays,
    title: 'Classes 4 Days a Week',
    description:
      'Balanced 4-day weekly schedule leaving ample time for self-study and school homework.',
    span: 'lg:col-span-4',
    featured: false,
  },
  {
    icon: BookCheck,
    title: 'Extra Classes During Exams',
    description:
      'Additional revision and doubt-clearing sessions right before school unit tests and final exams.',
    span: 'lg:col-span-6',
    featured: false,
  },
  {
    icon: Award,
    title: 'Experienced & Qualified Teachers',
    description:
      'Guided by dedicated educators who focus on long-term understanding, strong fundamentals, and steady improvement.',
    span: 'lg:col-span-6',
    featured: false,
  },
]

export default function FeaturesSection() {
  return (
    <section
      id="features"
      className="bg-white border-y border-blue-900/10 py-16 sm:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs uppercase tracking-[0.18em] text-[#2563EB] font-bold mb-2">
            Why Choose Us
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E3A8A] tracking-tight">
            10 Pillars of Our Coaching Method
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2.5">
            Everything we do is built to help students understand better,
            practice consistently, and perform with confidence.
          </p>
        </div>

        {/* 12-Column Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5">
          {FEATURES.map((feature, idx) => {
            const Icon = feature.icon
            const isFeatured = feature.featured

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.38, delay: idx * 0.03 }}
                className={`${feature.span} rounded-2xl p-6 transition-all flex flex-col justify-between ${
                  isFeatured
                    ? 'bg-gradient-to-br from-[#1E3A8A] to-[#2563EB] text-white shadow-md'
                    : 'bg-[#F0F9FF]/70 border border-blue-900/10 hover:bg-white hover:border-[#2563EB]/35 hover:shadow-md'
                }`}
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isFeatured
                          ? 'bg-white/15 text-[#F59E0B]'
                          : 'bg-[#1E3A8A] text-[#F59E0B]'
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>

                    {feature.badge && (
                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                          isFeatured
                            ? 'bg-[#F59E0B] text-slate-950'
                            : 'bg-amber-100 text-amber-900'
                        }`}
                      >
                        {feature.badge}
                      </span>
                    )}
                  </div>

                  <h3
                    className={`font-display text-lg font-bold leading-snug ${
                      isFeatured ? 'text-white' : 'text-[#1E3A8A]'
                    }`}
                  >
                    {feature.title}
                  </h3>

                  <p
                    className={`text-xs sm:text-sm leading-relaxed ${
                      isFeatured ? 'text-sky-100' : 'text-slate-600'
                    }`}
                  >
                    {feature.description}
                  </p>
                </div>

                {feature.boards && (
                  <div className="mt-4 pt-3 border-t border-blue-900/10 flex flex-wrap gap-1.5">
                    {feature.boards.map((board) => (
                      <span
                        key={board}
                        className="px-2.5 py-0.5 rounded-md bg-white border border-blue-900/15 text-[11px] font-bold text-[#1E3A8A]"
                      >
                        {board}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
