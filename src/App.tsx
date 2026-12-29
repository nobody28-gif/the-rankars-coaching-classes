import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import BoardShowcase from './components/BoardShowcase'
import StudyPlanRecommender from './components/StudyPlanRecommender'
import PortalDirectory from './components/PortalDirectory'
import CoursesSection from './components/CoursesSection'
import BatchComparison from './components/BatchComparison'
import FeaturesSection from './components/FeaturesSection'
import ProgressTimeline from './components/ProgressTimeline'
import MockTestsSection from './components/MockTestsSection'
import ResultsSection from './components/ResultsSection'
import Resources from './components/Resources'
import FaqSection from './components/FaqSection'
import DemoBooking from './components/DemoBooking'
import StudentPortal from './components/StudentPortal'
import QuickCallbackModal from './components/QuickCallbackModal'
import ScrollProgressBar from './components/ScrollProgressBar'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import MobileActionBar from './components/MobileActionBar'
import BackToTop from './components/BackToTop'
import ErrorBoundary from './components/ErrorBoundary'
import { getPageFromHash, navigateToPage, type PageId } from './utils/navigation'

const STORAGE_KEY = 'rankers_demo_status'

const PAGE_TITLES: Record<PageId, string> = {
  home: 'Home',
  courses: 'Courses & Batch Comparison',
  'mock-papers': 'Demo Mock Test Papers (Class 1–10)',
  features: 'Why Choose Us & Progress Tracking',
  results: 'Student Results & Parent Reviews',
  resources: 'Free Parent Resources & FAQ',
  'student-portal': 'Student Login & Exam Reports',
  contact: 'Book Free Demo & Center Location',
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

          <ErrorBoundary onResetHome={() => handleNavigate('home')}>
            <div key={activePage}>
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
                <>
                  <CoursesSection onNavigate={handleNavigate} />
                  <BatchComparison />
                </>
              )}

              {activePage === 'mock-papers' && <MockTestsSection />}

              {activePage === 'features' && (
                <>
                  <FeaturesSection />
                  <ProgressTimeline />
                </>
              )}

              {activePage === 'results' && <ResultsSection />}

              {activePage === 'resources' && (
                <>
                  <Resources />
                  <FaqSection />
                </>
              )}

              {activePage === 'student-portal' && <StudentPortal />}

              {activePage === 'contact' && <DemoBooking />}
            </div>
          </ErrorBoundary>
        </main>

        <Footer onNavigate={handleNavigate} />
        <BackToTop />
        <FloatingWhatsApp />
        <MobileActionBar />

        <QuickCallbackModal
          isOpen={isCallbackOpen}
          onClose={() => setIsCallbackOpen(false)}
          hasRequestedDemo={hasRequestedDemo}
          onRequestSuccess={() => setHasRequestedDemo(true)}
        />
      </div>
    </MotionConfig>
  )
}
