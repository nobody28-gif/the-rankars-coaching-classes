import { Suspense, lazy, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BoardShowcase from './components/BoardShowcase'
import CoursesSection from './components/CoursesSection'
import ScrollProgressBar from './components/ScrollProgressBar'
import FeaturesSection from './components/FeaturesSection'
import ProgressTimeline from './components/ProgressTimeline'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import MobileActionBar from './components/MobileActionBar'
import BackToTop from './components/BackToTop'

const BatchComparison = lazy(() => import('./components/BatchComparison'))
const MockTestsSection = lazy(() => import('./components/MockTestsSection'))
const ResultsSection = lazy(() => import('./components/ResultsSection'))
const Resources = lazy(() => import('./components/Resources'))
const FaqSection = lazy(() => import('./components/FaqSection'))
const DemoBooking = lazy(() => import('./components/DemoBooking'))
const QuickCallbackModal = lazy(() => import('./components/QuickCallbackModal'))

const STORAGE_KEY = 'rankers_demo_status'

function SectionFallback() {
  return <div className="py-16" aria-hidden="true" />
}

export default function App() {
  const [isCallbackOpen, setIsCallbackOpen] = useState(false)
  const [hasRequestedDemo, setHasRequestedDemo] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'Requested Demo'
    } catch {
      return false
    }
  })

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F0F9FF] text-slate-900 overflow-x-hidden pb-16 sm:pb-0">
        <ScrollProgressBar />
        <Navbar
          onOpenCallback={() => setIsCallbackOpen(true)}
          hasRequestedDemo={hasRequestedDemo}
        />
        <main className="flex-1">
          <Hero
            onOpenCallback={() => setIsCallbackOpen(true)}
            hasRequestedDemo={hasRequestedDemo}
          />
          <BoardShowcase />
          <CoursesSection />
          <Suspense fallback={<SectionFallback />}>
            <BatchComparison />
          </Suspense>
          <FeaturesSection />
          <ProgressTimeline />
          <Suspense fallback={<SectionFallback />}>
            <MockTestsSection />
            <ResultsSection />
            <Resources />
            <FaqSection />
            <DemoBooking />
          </Suspense>
        </main>
        <Footer />
        <BackToTop />
        <FloatingWhatsApp />
        <MobileActionBar />
        {isCallbackOpen && (
          <Suspense fallback={null}>
            <QuickCallbackModal
              isOpen={isCallbackOpen}
              onClose={() => setIsCallbackOpen(false)}
              hasRequestedDemo={hasRequestedDemo}
              onRequestSuccess={() => setHasRequestedDemo(true)}
            />
          </Suspense>
        )}
      </div>
    </MotionConfig>
  )
}
