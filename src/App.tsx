import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import CoursesSection from './components/CoursesSection'
import FeaturesSection from './components/FeaturesSection'
import ProgressTimeline from './components/ProgressTimeline'
import ResultsSection from './components/ResultsSection'
import FaqSection from './components/FaqSection'
import DemoBooking from './components/DemoBooking'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'
import MobileActionBar from './components/MobileActionBar'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F0F9FF] text-slate-900 overflow-x-hidden pb-16 sm:pb-0">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <CoursesSection />
          <FeaturesSection />
          <ProgressTimeline />
          <ResultsSection />
          <FaqSection />
          <DemoBooking />
        </main>
        <Footer />
        <FloatingWhatsApp />
        <MobileActionBar />
      </div>
    </MotionConfig>
  )
}

