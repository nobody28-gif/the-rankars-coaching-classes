import { MessageCircle, PhoneCall } from 'lucide-react'
import { COACHING_CONFIG, buildWhatsAppUrl } from '../config/coachingConfig'
import { trackCallClick, trackWhatsAppClick } from '../utils/trackEvent'

export default function MobileActionBar() {
  const whatsAppHref = buildWhatsAppUrl(
    `Hello ${COACHING_CONFIG.name}, I would like to book a Free Demo Class.`
  )

  return (
    <div
      aria-label="Quick mobile actions"
      className="fixed bottom-0 left-0 right-0 z-50 sm:hidden bg-white/95 backdrop-blur-md border-t border-blue-900/15 px-3 py-2.5 shadow-[0_-6px_20px_rgba(30,58,138,0.08)]"
    >
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={COACHING_CONFIG.telHref}
          onClick={() => trackCallClick('mobile_bar_call')}
          className="inline-flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-[#1E3A8A] text-white text-xs font-bold active:scale-[0.98] transition-transform"
        >
          <PhoneCall className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
          <span>Call Now</span>
        </a>

        <a
          href={whatsAppHref}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackWhatsAppClick('mobile_bar_whatsapp')}
          className="inline-flex items-center justify-center gap-2 py-3 px-3 rounded-xl bg-emerald-600 text-white text-xs font-bold active:scale-[0.98] transition-transform"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          <span>WhatsApp Demo</span>
        </a>
      </div>
    </div>
  )
}

