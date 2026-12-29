import { useState, useRef, type FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  PhoneCall,
} from 'lucide-react'
import { COACHING_CONFIG, buildWhatsAppUrl } from '../config/coachingConfig'
import { trackCallClick, trackDemoSubmit, trackWhatsAppClick } from '../utils/trackEvent'

const CLASS_OPTIONS = [
  'Class 1st',
  'Class 2nd',
  'Class 3rd',
  'Class 4th',
  'Class 5th',
  'Class 6th',
  'Class 7th',
  'Class 8th',
  'Class 9th',
  'Class 10th',
]

const TIMING_OPTIONS = ['Morning', 'Evening', 'Flexible']

function isValidIndianPhone(input: string): boolean {
  const digits = input.replace(/\D/g, '')
  const tenDigits =
    digits.length === 12 && digits.startsWith('91')
      ? digits.slice(2)
      : digits.length === 11 && digits.startsWith('0')
        ? digits.slice(1)
        : digits
  return /^[6-9]\d{9}$/.test(tenDigits)
}

export default function DemoBooking() {
  const [studentName, setStudentName] = useState('')
  const [studentClass, setStudentClass] = useState('Class 8th')
  const [board, setBoard] = useState(COACHING_CONFIG.boards[0])
  const [parentPhone, setParentPhone] = useState('')
  const [preferredTiming, setPreferredTiming] = useState(TIMING_OPTIONS[2])
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({})
  const [toastMsg, setToastMsg] = useState('')
  const toastTimerRef = useRef<number | null>(null)

  const triggerToast = (msg: string) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current)
    }
    setToastMsg(msg)
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg('')
    }, 3800)
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const trimmedName = studentName.trim()
    const nextErrors: { name?: string; phone?: string } = {}

    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter the student name (at least 2 characters).'
    }
    if (!isValidIndianPhone(parentPhone)) {
      nextErrors.phone =
        'Please enter a valid 10-digit Indian mobile number (starting with 6–9).'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setErrors({})

    const formattedMessage = [
      `*Free Demo Class Inquiry — ${COACHING_CONFIG.name}*`,
      `• Student Name: ${trimmedName}`,
      `• Class: ${studentClass}`,
      `• Board: ${board}`,
      `• Parent Phone: ${parentPhone.trim()}`,
      `• Preferred Timing: ${preferredTiming}`,
    ].join('\n')

    triggerToast(
      `Demo request ready for ${trimmedName} (${studentClass}) — opening WhatsApp`
    )
    trackDemoSubmit(studentClass, board)
    trackWhatsAppClick('demo_booking_form')

    window.open(
      buildWhatsAppUrl(formattedMessage),
      '_blank',
      'noopener,noreferrer'
    )
  }

  return (
    <section
      id="contact"
      className="bg-white border-t border-blue-900/10 py-16 sm:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs uppercase tracking-[0.18em] text-[#2563EB] font-bold mb-2">
            Free Demo Booking &amp; Contact
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E3A8A] tracking-tight">
            Book a Free Demo Class
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Enter your details below to open a pre-filled WhatsApp message
            directly to{' '}
            <span className="font-semibold text-[#1E3A8A]">
              {COACHING_CONFIG.phoneFull}
            </span>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Booking Form */}
          <motion.form
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-6 bg-[#F0F9FF]/70 border border-blue-900/12 rounded-2xl p-6 sm:p-8 shadow-sm space-y-5"
          >
            <div>
              <label
                htmlFor="demo-student-name"
                className="block text-xs uppercase tracking-[0.12em] font-bold text-[#1E3A8A] mb-1.5"
              >
                Student Name
              </label>
              <input
                id="demo-student-name"
                type="text"
                value={studentName}
                onChange={(e) => {
                  setStudentName(e.target.value)
                  if (errors.name)
                    setErrors((prev) => ({ ...prev, name: undefined }))
                }}
                placeholder="e.g. Ananya Das"
                className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/40 ${
                  errors.name ? 'border-red-500' : 'border-blue-900/15'
                }`}
              />
              {errors.name && (
                <p className="text-xs font-medium text-red-600 mt-1">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="demo-class"
                  className="block text-xs uppercase tracking-[0.12em] font-bold text-[#1E3A8A] mb-1.5"
                >
                  Class (1st – 10th)
                </label>
                <select
                  id="demo-class"
                  value={studentClass}
                  onChange={(e) => setStudentClass(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl bg-white border border-blue-900/15 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/40"
                >
                  {CLASS_OPTIONS.map((cls) => (
                    <option key={cls} value={cls}>
                      {cls}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="demo-board"
                  className="block text-xs uppercase tracking-[0.12em] font-bold text-[#1E3A8A] mb-1.5"
                >
                  Board
                </label>
                <select
                  id="demo-board"
                  value={board}
                  onChange={(e) => setBoard(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl bg-white border border-blue-900/15 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/40"
                >
                  {COACHING_CONFIG.boards.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="demo-phone"
                className="block text-xs uppercase tracking-[0.12em] font-bold text-[#1E3A8A] mb-1.5"
              >
                Parent Phone Number
              </label>
              <input
                id="demo-phone"
                type="tel"
                inputMode="numeric"
                value={parentPhone}
                onChange={(e) => {
                  setParentPhone(e.target.value)
                  if (errors.phone)
                    setErrors((prev) => ({ ...prev, phone: undefined }))
                }}
                placeholder="e.g. 9876543210"
                className={`w-full px-4 py-3 rounded-xl bg-white border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/40 ${
                  errors.phone ? 'border-red-500' : 'border-blue-900/15'
                }`}
              />
              {errors.phone && (
                <p className="text-xs font-medium text-red-600 mt-1">
                  {errors.phone}
                </p>
              )}
            </div>

            <div>
              <span className="block text-xs uppercase tracking-[0.12em] font-bold text-[#1E3A8A] mb-2">
                Preferred Timing
              </span>
              <div className="grid grid-cols-3 gap-2.5">
                {TIMING_OPTIONS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setPreferredTiming(slot)}
                    className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                      preferredTiming === slot
                        ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                        : 'bg-white text-slate-700 border-blue-900/15 hover:border-[#2563EB]'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-[#1E3A8A] text-white text-sm font-bold hover:bg-[#2563EB] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer shadow-sm"
            >
              <MessageCircle
                className="w-4 h-4 text-[#F59E0B]"
                aria-hidden="true"
              />
              <span>Book Demo via WhatsApp</span>
            </button>

            <p className="text-[11px] text-slate-500 text-center">
              Opens WhatsApp directly to {COACHING_CONFIG.phoneFull}
            </p>
          </motion.form>

          {/* Call Now Card + Location + Interactive Map */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-6 space-y-5"
          >
            {/* Direct Call Now Card */}
            <div className="bg-gradient-to-r from-[#1E3A8A] to-[#2563EB] text-white rounded-2xl p-6 shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#F59E0B] font-bold">
                  Direct Parent Helpline
                </p>
                <p className="font-display text-2xl sm:text-3xl font-bold mt-1">
                  Call Now: {COACHING_CONFIG.phoneDisplay}
                </p>
                <p className="text-xs text-sky-100 mt-1">
                  {COACHING_CONFIG.scheduleSummary}
                </p>
              </div>

              <a
                href={COACHING_CONFIG.telHref}
                onClick={() => trackCallClick('demo_section_call')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#F59E0B] text-slate-950 text-sm font-bold hover:bg-amber-400 transition-colors shrink-0 shadow-sm"
              >
                <PhoneCall className="w-4 h-4" aria-hidden="true" />
                <span>Call Now</span>
              </a>
            </div>

            {/* Center Info */}
            <div className="bg-[#F0F9FF]/70 border border-blue-900/12 rounded-2xl p-5 space-y-3 text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <MapPin
                  className="w-4 h-4 text-[#2563EB] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-bold text-[#1E3A8A]">Center Location</p>
                  <p>{COACHING_CONFIG.locationArea}</p>
                  <a
                    href={COACHING_CONFIG.googleMapsDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-1 text-xs font-bold text-[#2563EB] hover:underline"
                  >
                    Open Directions in Google Maps →
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock
                  className="w-4 h-4 text-[#2563EB] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-bold text-[#1E3A8A]">Schedule</p>
                  <p>{COACHING_CONFIG.scheduleSummary}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail
                  className="w-4 h-4 text-[#2563EB] shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-bold text-[#1E3A8A]">Email</p>
                  <a
                    href={`mailto:${COACHING_CONFIG.email}`}
                    className="text-[#2563EB] hover:underline"
                  >
                    {COACHING_CONFIG.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Interactive Google Maps Placeholder */}
            <div className="rounded-2xl overflow-hidden border border-blue-900/12 bg-slate-100 h-56 shadow-sm">
              <iframe
                title="The Rankars Coaching Classes Location Map"
                src={COACHING_CONFIG.googleMapEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Confirmation Toast */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 pointer-events-none px-4 w-full max-w-md flex justify-center"
      >
        <AnimatePresence>
          {toastMsg && (
            <motion.div
              key={toastMsg}
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 420, damping: 30 }}
              className="pointer-events-auto inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#1E3A8A] text-white shadow-xl border border-[#F59E0B]/40 text-xs sm:text-sm font-semibold"
            >
              <CheckCircle2
                className="w-4 h-4 text-[#F59E0B] shrink-0"
                aria-hidden="true"
              />
              <span>{toastMsg}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

