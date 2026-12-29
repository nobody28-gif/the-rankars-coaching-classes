import { Suspense, lazy, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BoardShowcase from './components/BoardShowcase'
import PortalDirectory from './components/PortalDirectory'
import ScrollProgressBar from './components/ScrollProgressBar'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import MobileActionBar from './components/MobileActionBar'
import BackToTop from './components/BackToTop'
import { getPageFromHash, navigateToPage, type PageId } from './utils/navigation'

const CoursesSection = lazy(() => import('./components/CoursesSection'))
const BatchComparison = lazy(() => import('./components/BatchComparison'))
const FeaturesSection = lazy(() => import('./components/FeaturesSection'))
const ProgressTimeline = lazy(() => import('./components/ProgressTimeline'))
const MockTestsSection = lazy(() => import('./components/MockTestsSection'))
const ResultsSection = lazy(() => import('./components/ResultsSection'))
const Resources = lazy(() => import('./components/Resources'))
const FaqSection = lazy(() => import('./components/FaqSection'))
const DemoBooking = lazy(() => import('./components/DemoBooking'))
const QuickCallbackModal = lazy(() => import('./components/QuickCallbackModal'))

const STORAGE_KEY = 'rankers_demo_status'

const PAGE_TITLES: Record<PageId, string> = {
  home: 'Home',
  courses: 'Courses & Batch Comparison',
  'mock-papers': 'Demo Mock Test Papers (Class 1–10)',
  features: 'Why Choose Us & Progress Tracking',
  results: 'Student Results & Parent Reviews',
  resources: 'Free Parent Resources & FAQ',
  contact: 'Book Free Demo & Center Location',
}

function SectionFallback() {
  return <div className="py-24" aria-hidden="true" />
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getPageFromHash)
  const [isCallbackOpen, setIsCallbackOpen] = useState(false)
  const [hasRequestedDemo, setHasRequestedDemo] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'Requested Demo'
    } catch {
      return false
    }
  })

  useEffect(() => {
    const handleHashChange = () => {
      setActivePage(getPageFromHash())
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const handleNavigate = (page: PageId) => {
    setActivePage(page)
    navigateToPage(page)
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F0F9FF] text-slate-900 overflow-x-hidden pb-16 sm:pb-0">
        <ScrollProgressBar />
        <Navbar
          activePage={activePage}
          onNavigate={handleNavigate}
          onOpenCallback={() => setIsCallbackOpen(true)}
          hasRequestedDemo={hasRequestedDemo}
        />

        <main className="flex-1">
          {activePage !== 'home' && (
            <div className="bg-white border-b border-blue-900/10 py-3 px-4 sm:px-6 lg:px-8">
              <div className="max-w-6xl mx-auto flex items-center justify-between gap-4 text-xs sm:text-sm">
                <button
                  type="button"
                  onClick={() => handleNavigate('home')}
                  className="inline-flex items-center gap-1.5 font-bold text-[#1E3A8A] hover:text-[#2563EB] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Back to Home</span>
                </button>
                <span className="text-slate-500 font-semibold truncate">
                  {PAGE_TITLES[activePage]}
                </span>
              </div>
            </div>
          )}

          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
            >
              {activePage === 'home' && (
                <>
                  <Hero
                    onNavigate={handleNavigate}
                    onOpenCallback={() => setIsCallbackOpen(true)}
                    hasRequestedDemo={hasRequestedDemo}
                  />
                  <BoardShowcase />
                  <PortalDirectory onNavigate={handleNavigate} />
                </>
              )}

              {activePage === 'courses' && (
                <Suspense fallback={<SectionFallback />}>
                  <CoursesSection onNavigate={handleNavigate} />
                  <BatchComparison />
                </Suspense>
              )}

              {activePage === 'mock-papers' && (
                <Suspense fallback={<SectionFallback />}>
                  <MockTestsSection />
                </Suspense>
              )}

              {activePage === 'features' && (
                <Suspense fallback={<SectionFallback />}>
                  <FeaturesSection />
                  <ProgressTimeline />
                </Suspense>
              )}

              {activePage === 'results' && (
                <Suspense fallback={<SectionFallback />}>
                  <ResultsSection />
                </Suspense>
              )}

              {activePage === 'resources' && (
                <Suspense fallback={<SectionFallback />}>
                  <Resources />
                  <FaqSection />
                </Suspense>
              )}

              {activePage === 'contact' && (
                <Suspense fallback={<SectionFallback />}>
                  <DemoBooking />
                </Suspense>
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={handleNavigate} />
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
