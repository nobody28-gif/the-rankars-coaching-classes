declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    fbq?: (...args: unknown[]) => void
  }
}

export function trackWhatsAppClick(source: string): void {
  if (typeof window === 'undefined') return
  window.gtag?.('event', 'whatsapp_click', { event_category: 'engagement', source })
  window.fbq?.('trackCustom', 'WhatsAppClick', { source })
}

export function trackCallClick(source: string): void {
  if (typeof window === 'undefined') return
  window.gtag?.('event', 'call_click', { event_category: 'engagement', source })
  window.fbq?.('trackCustom', 'CallClick', { source })
}

export function trackDemoSubmit(studentClass: string, board: string): void {
  if (typeof window === 'undefined') return
  window.gtag?.('event', 'demo_submit', {
    event_category: 'lead',
    student_class: studentClass,
    board,
  })
  window.fbq?.('track', 'Lead', { student_class: studentClass, board })
}

