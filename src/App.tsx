import { Suspense, lazy, useEffect, useState } from 'react'
import { MotionConfig, motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BoardShowcase from './components/BoardShowcase'
import StudyPlanRecommender from './components/StudyPlanRecommender'
import PortalDirectory from './components/PortalDirectory'
import ScrollProgressBar from './components/ScrollProgressBar'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import MobileActionBar from './components/MobileActionBar'
import BackToTop from './components/BackToTop'
import { getPageFromHash, navigateToPage, type PageId } from './utils/navigation'

const loadCoursesSection = () => import('./components/CoursesSection')
const loadBatchComparison = () => import('./components/BatchComparison')
const loadFeaturesSection = () => import('./components/FeaturesSection')
const loadProgressTimeline = () => import('./components/ProgressTimeline')
const loadMockTestsSection = () => import('./components/MockTestsSection')
const loadResultsSection = () => import('./components/ResultsSection')
const loadResources = () => import('./components/Resources')
const loadFaqSection = () => import('./components/FaqSection')
const loadDemoBooking = () => import('./components/DemoBooking')
const loadQuickCallbackModal = () => import('./components/QuickCallbackModal')

const CoursesSection = lazy(loadCoursesSection)
const BatchComparison = lazy(loadBatchComparison)
const FeaturesSection = lazy(loadFeaturesSection)
const ProgressTimeline = lazy(loadProgressTimeline)
const MockTestsSection = lazy(loadMockTestsSection)
const ResultsSection = lazy(loadResultsSection)
const Resources = lazy(loadResources)
const FaqSection = lazy(loadFaqSection)
const DemoBooking = lazy(loadDemoBooking)
const QuickCallbackModal = lazy(loadQuickCallbackModal)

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
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-4" aria-hidden="true">
      <div className="h-7 w-48 rounded-lg bg-blue-900/10 animate-pulse" />
      <div className="h-40 w-full rounded-2xl bg-white/80 border border-blue-900/10 animate-pulse" />
    </div>
  )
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

  // Prefetch secondary route chunks during browser idle time so page switches feel instant
  useEffect(() => {
    const prefetchAll = () => {
      void loadCoursesSection()
      void loadBatchComparison()
      void loadMockTestsSection()
      void loadFeaturesSection()
      void loadProgressTimeline()
      void loadResultsSection()
      void loadResources()
      void loadFaqSection()
      void loadDemoBooking()
      void loadQuickCallbackModal()
    }

    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(prefetchAll, { timeout: 1200 })
      return () => window.cancelIdleCallback(id)
    }
    const timer = setTimeout(prefetchAll, 350)
    return () => clearTimeout(timer)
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

          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.14, ease: 'easeOut' }}
          >
            {activePage === 'home' && (
              <>
                <Hero
                  onNavigate={handleNavigate}
                  onOpenCallback={() => setIsCallbackOpen(true)}
                  hasRequestedDemo={hasRequestedDemo}
                />
                <BoardShowcase />
                <StudyPlanRecommender onNavigate={handleNavigate} />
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
