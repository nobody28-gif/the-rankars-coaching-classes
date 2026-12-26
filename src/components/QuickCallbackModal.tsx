import { useState, useEffect, type FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, PhoneCall, Check } from 'lucide-react'
import { COACHING_CONFIG, buildWhatsAppUrl } from '../config/coachingConfig'
import { trackDemoSubmit, trackWhatsAppClick } from '../utils/trackEvent'

const STORAGE_KEY = 'rankers_demo_status'

const CLASS_GROUPS = ['Classes 1–7 (All Subjects)', 'Classes 8–10 (Science & Maths)']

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

interface QuickCallbackModalProps {
  isOpen: boolean
  onClose: () => void
  hasRequestedDemo: boolean
  onRequestSuccess: () => void
}

export default function QuickCallbackModal({
  isOpen,
  onClose,
  hasRequestedDemo,
  onRequestSuccess,
}: QuickCallbackModalProps) {
  const [parentName, setParentName] = useState('')
  const [classGroup, setClassGroup] = useState(CLASS_GROUPS[0])
  const [phone, setPhone] = useState('')
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({})

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const trimmedName = parentName.trim()
    const nextErrors: { name?: string; phone?: string } = {}

    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter parent name.'
    }
    if (!isValidIndianPhone(phone)) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number.'
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    setErrors({})
    try {
      localStorage.setItem(STORAGE_KEY, 'Requested Demo')
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    onRequestSuccess()
    trackDemoSubmit(classGroup, 'Quick Callback')
    trackWhatsAppClick('quick_callback_modal')

    const message = [
      `*Quick Callback Request — ${COACHING_CONFIG.name}*`,
      `• Parent Name: ${trimmedName}`,
      `• Class: ${classGroup}`,
      `• Phone Number: ${phone.trim()}`,
    ].join('\n')

    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-callback-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-[2px]"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-md bg-white text-slate-900 rounded-2xl shadow-2xl border border-blue-900/12 overflow-hidden overscroll-contain"
          >
            <div className="px-6 py-4 bg-[#1E3A8A] text-white flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#F59E0B] font-bold">
                  {COACHING_CONFIG.name}
                </p>
                <h2
                  id="quick-callback-title"
                  className="font-display text-xl font-bold mt-0.5"
                >
                  Quick Callback Request
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close callback modal"
                className="p-1.5 rounded-full hover:bg-white/15 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} noValidate className="p-6 space-y-4">
              <div>
                <label
                  htmlFor="qc-parent-name"
                  className="block text-xs uppercase tracking-[0.12em] font-bold text-[#1E3A8A] mb-1.5"
                >
                  Parent Name
                </label>
                <input
                  id="qc-parent-name"
                  type="text"
                  value={parentName}
                  onChange={(e) => {
                    setParentName(e.target.value)
                    if (errors.name)
                      setErrors((prev) => ({ ...prev, name: undefined }))
                  }}
                  placeholder="e.g. Rajesh Ghosh"
                  className={`w-full px-3.5 py-2.5 rounded-xl bg-[#F0F9FF]/60 border text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/40 ${
                    errors.name ? 'border-red-500' : 'border-blue-900/15'
                  }`}
                />
                {errors.name && (
                  <p className="text-xs text-red-600 mt-1">{errors.name}</p>
                )}
              </div>

              <div>
                <span className="block text-xs uppercase tracking-[0.12em] font-bold text-[#1E3A8A] mb-1.5">
                  Class
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {CLASS_GROUPS.map((group) => (
                    <button
                      key={group}
                      type="button"
                      onClick={() => setClassGroup(group)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-colors cursor-pointer text-center ${
                        classGroup === group
                          ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                          : 'bg-[#F0F9FF]/60 text-slate-700 border-blue-900/15 hover:border-[#2563EB]'
                      }`}
                    >
                      {group.split(' (')[0]}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="qc-phone"
                  className="block text-xs uppercase tracking-[0.12em] font-bold text-[#1E3A8A] mb-1.5"
                >
                  10-Digit Phone Number
                </label>
                <input
                  id="qc-phone"
                  type="tel"
                  inputMode="numeric"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value)
                    if (errors.phone)
                      setErrors((prev) => ({ ...prev, phone: undefined }))
                  }}
                  placeholder="e.g. 9876543210"
                  className={`w-full px-3.5 py-2.5 rounded-xl bg-[#F0F9FF]/60 border text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/40 ${
                    errors.phone ? 'border-red-500' : 'border-blue-900/15'
                  }`}
                />
                {errors.phone && (
                  <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
                )}
              </div>

              <button
                type="submit"
                className={`w-full py-3 rounded-xl text-sm font-bold transition-colors inline-flex items-center justify-center gap-2 cursor-pointer shadow-sm ${
                  hasRequestedDemo
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'bg-[#F59E0B] text-slate-950 hover:bg-amber-400'
                }`}
              >
                {hasRequestedDemo ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Message Sent ✓</span>
                  </>
                ) : (
                  <>
                    <PhoneCall className="w-4 h-4" aria-hidden="true" />
                    <span>Request Callback on WhatsApp</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

