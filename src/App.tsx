import React, { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { QuickBookingModal } from '@/components/QuickBookingModal'
import { HomePage } from '@/pages/HomePage'
import { ModelsPage } from '@/pages/ModelsPage'
import { ModelDetailPage } from '@/pages/ModelDetailPage'
import { ComparePage } from '@/pages/ComparePage'
import { ServicesPage } from '@/pages/ServicesPage'
import { FinancePage } from '@/pages/FinancePage'
import { TestDrivePage } from '@/pages/TestDrivePage'
import { ContactPage } from '@/pages/ContactPage'

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname])
  return null
}

const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -8 }}
    transition={{ duration: 0.28, ease: 'easeOut' }}
  >
    {children}
  </motion.div>
)

const AppRoutes: React.FC<{ onQuickBook: (slug?: string) => void }> = ({ onQuickBook }) => {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageWrapper>
              <HomePage onQuickBook={onQuickBook} />
            </PageWrapper>
          }
        />
        <Route
          path="/models"
          element={
            <PageWrapper>
              <ModelsPage onQuickBook={onQuickBook} />
            </PageWrapper>
          }
        />
        <Route
          path="/models/:slug"
          element={
            <PageWrapper>
              <ModelDetailPage onQuickBook={onQuickBook} />
            </PageWrapper>
          }
        />
        <Route
          path="/compare"
          element={
            <PageWrapper>
              <ComparePage onQuickBook={onQuickBook} />
            </PageWrapper>
          }
        />
        <Route
          path="/services"
          element={
            <PageWrapper>
              <ServicesPage />
            </PageWrapper>
          }
        />
        <Route
          path="/finance"
          element={
            <PageWrapper>
              <FinancePage />
            </PageWrapper>
          }
        />
        <Route
          path="/book-test-drive"
          element={
            <PageWrapper>
              <TestDrivePage />
            </PageWrapper>
          }
        />
        <Route
          path="/contact"
          element={
            <PageWrapper>
              <ContactPage />
            </PageWrapper>
          }
        />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false)
  const [selectedSlug, setSelectedSlug] = useState<string>('seltos')

  const handleOpenBooking = (slug?: string) => {
    if (slug) setSelectedSlug(slug)
    setBookingOpen(true)
  }

  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="flex min-h-screen flex-col bg-white text-[#05141F]">
        <Navbar onQuickBook={() => handleOpenBooking()} />
        <main className="flex-1">
          <AppRoutes onQuickBook={handleOpenBooking} />
        </main>
        <Footer />
        <QuickBookingModal
          open={bookingOpen}
          onOpenChange={setBookingOpen}
          defaultModel={selectedSlug}
        />
      </div>
    </BrowserRouter>
  )
}
