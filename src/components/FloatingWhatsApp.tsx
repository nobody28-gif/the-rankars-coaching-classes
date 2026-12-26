import { MessageCircle } from 'lucide-react'
import { COACHING_CONFIG, buildWhatsAppUrl } from '../config/coachingConfig'
import { trackWhatsAppClick } from '../utils/trackEvent'

export default function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(
    `Hello ${COACHING_CONFIG.name}, I would like to enquire about classes and demo timings.`
  )

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick('floating_whatsapp')}
      aria-label="Chat on WhatsApp with The Rankars Coaching Classes"
      className="hidden sm:inline-flex fixed bottom-5 right-5 z-50 items-center gap-2 px-4 py-3 rounded-full bg-emerald-600 text-white text-sm font-bold shadow-lg shadow-slate-900/25 hover:bg-emerald-700 hover:scale-105 active:scale-95 transition-all"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span>WhatsApp Us</span>
    </a>
  )
}

