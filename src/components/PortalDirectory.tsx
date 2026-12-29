import { motion } from 'framer-motion'
import {
  ArrowRight,
  Award,
  BookOpen,
  FileText,
  HelpCircle,
  Layers,
  Lock,
  MapPin,
} from 'lucide-react'
import type { PageId } from '../utils/navigation'

const PORTAL_CARDS: {
  page: PageId
  icon: typeof BookOpen
  badge: string
  title: string
  description: string
  cta: string
}[] = [
  {
    page: 'courses',
    icon: BookOpen,
    badge: 'Classes 1st – 10th',
    title: 'Courses & Batch Comparison',
    description:
      'Explore All Subjects (Classes 1–7) and Science & Maths (Classes 8–10) across CBSE, ICSE, ISC & WB.',
    cta: 'Open Courses Page',
  },
  {
    page: 'mock-papers',
    icon: FileText,
    badge: '160+ Demo PDFs',
    title: 'Board-Wise Mock Test Papers',
    description:
      'Practice interactive 10 MCQs + 10 Detailed Q&A with explanations or download Class 1–10 PDFs.',
    cta: 'Open Mock Papers',
  },
  {
    page: 'features',
    icon: Layers,
    badge: '10 Pillars',
    title: 'Why Choose Us & Tracking',
    description:
      'See our 10-pillar coaching method and 4-step Daily Progress Tracking cycle for parents.',
    cta: 'Open Features Page',
  },
  {
    page: 'results',
    icon: Award,
    badge: 'Parent Trust',
    title: 'Student Results & Reviews',
    description:
      'Browse student progress highlights and parent feedback across boards and grade levels.',
    cta: 'Open Results Page',
  },
  {
    page: 'resources',
    icon: HelpCircle,
    badge: 'Free Guides + FAQ',
    title: 'Parent Resources & Top FAQs',
    description:
      'Request free study planners & checklists on WhatsApp and read answers to common parent questions.',
    cta: 'Open Resources & FAQ',
  },
  {
    page: 'student-portal',
    icon: Lock,
    badge: 'Private Login',
    title: 'Student Marks & Report Portal',
    description:
      'Registered students log in with their fixed ID & password to view personal test marks & reports.',
    cta: 'Open Student Login',
  },
  {
    page: 'contact',
    icon: MapPin,
    badge: 'Kolkata Center',
    title: 'Book Free Demo & Location',
    description:
      'Schedule a Free Demo Class via WhatsApp, call +91 8820005297, or view our Naskarhatt map.',
    cta: 'Open Booking & Map',
  },
]

interface PortalDirectoryProps {
  onNavigate: (page: PageId) => void
}

export default function PortalDirectory({ onNavigate }: PortalDirectoryProps) {
  return (
    <section
      aria-labelledby="portal-directory-title"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
    >
      <div className="text-center max-w-2xl mx-auto mb-12">
        <p className="text-xs uppercase tracking-[0.18em] text-[#2563EB] font-bold mb-2">
          Explore Every Detail
        </p>
        <h2
          id="portal-directory-title"
          className="font-display text-3xl sm:text-4xl font-extrabold text-[#1E3A8A] tracking-tight"
        >
          Tap Any Section to Open Its Dedicated Page
        </h2>
        <p className="text-sm sm:text-base text-slate-600 mt-2.5">
          No endless scrolling—jump directly to courses, mock test PDFs,
          tracking methods, or demo booking.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {PORTAL_CARDS.map((card, idx) => {
          const Icon = card.icon
          return (
            <motion.button
              key={card.page}
              type="button"
              onClick={() => onNavigate(card.page)}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="group text-left bg-white border border-blue-900/12 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-[#2563EB]/45 transition-all flex flex-col justify-between cursor-pointer"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="w-10 h-10 rounded-xl bg-[#1E3A8A] text-[#F59E0B] flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 text-[11px] font-bold">
                    {card.badge}
                  </span>
                </div>

                <h3 className="font-display text-lg sm:text-xl font-bold text-[#1E3A8A]">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {card.description}
                </p>
              </div>

              <div className="mt-5 pt-3.5 border-t border-slate-100 inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#2563EB] group-hover:text-[#1E3A8A]">
                <span>{card.cta}</span>
                <ArrowRight
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                  aria-hidden="true"
                />
              </div>
            </motion.button>
          )
        })}
      </div>
    </section>
  )
}

