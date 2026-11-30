import './App.css'
import React, { Suspense } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
const HomePage = React.lazy(() => import('./pages/HomePage'))
// Imported directly (not via the './components' barrel) so Rollup's
// bundler doesn't pull every other component the barrel re-exports -
// including Calendar.jsx (@mui/x-date-pickers) and MapWithPolyline.jsx
// (@react-google-maps/api) - into this synchronously-loaded entry chunk.
// Those are only used from already-lazy pages; importing the barrel here
// was forcing their heavy dependencies into the critical-path bundle that
// has to download before the very first paint.
import ProtectedRoute from './components/layout/ProtectedRoute'
import ScrollToTop from './components/common/ScrollToTop'
import Loader from './components/common/Loader'
import Footer from './components/layout/Footer'
import usePageSeo from './hooks/usePageSeo'
import AppLayout from './components/layout/AppLayout'
import { authRoutes, customerRoutes, cleanerRoutes, adminRoutes, CLEANER_ROLES } from './routeGroups'
const NotFoundPage = React.lazy(() => import('./pages/NotFoundPage'))

const AboutPage = React.lazy(() => import('./pages/legal/AboutPage'))
const ContactPage = React.lazy(() => import('./pages/legal/ContactPage'))
const PrivacyPolicyPage = React.lazy(() => import('./pages/legal/PrivacyPolicyPage'))
const TermsPage = React.lazy(() => import('./pages/legal/TermsPage'))
const ServicesPage = React.lazy(() => import('./pages/ServicesPage'))
const OpenAppPage = React.lazy(() => import('./pages/OpenAppPage'))
const AgentsPage = React.lazy(() => import('./pages/AgentsPage'))
const ServiceLandingPage = React.lazy(() => import('./pages/seo/ServiceLandingPage'))
const GuidePage = React.lazy(() => import('./pages/seo/GuidePage'))
import { SERVICE_PAGES } from './pages/seo/serviceContent'
import { GUIDE_PAGES } from './pages/seo/guideContent'

// Public — no login/signup wall. Both already support being used without an
// account: PostNewJobPage collects guest name/phone/email via OTP at the
// final step, and LocationPage's own guard only requires an account outside
// the guest-post-a-job path (see routeGroups.js for the detail).
const PostNewJobPage = React.lazy(() => import('./pages/customer/PostNewJobPage'))
const LocationPage = React.lazy(() => import('./pages/customer/LocationPage'))

// Public — this is the actual landing page (per client direction): the
// "Book a cleaner" dashboard with Popular Services / My Jobs, not the
// separate marketing HomePage. CustomerDashboard's own data-fetching effects
// are guest-safe (skip user-only API calls when there's no logged-in user),
// and it shows a logged-in customer's real data normally when there is one.
const CustomerDashboard = React.lazy(() => import('./pages/customer/CustomerDashboard'))

function AppContent() {
  const location = useLocation()
  usePageSeo()
  
  // Hide footer on chat pages (cleaner chat, customer chat, live chat)
  const isChatPage = location.pathname.toLowerCase().includes('chat')

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow flex flex-col [&>div]:flex-grow">
        <Routes>
          {/* Public — the bare domain shows the "Book a cleaner" dashboard
              (CustomerDashboard) as the landing page, per client direction.
              It is rendered AT "/" (no redirect) so Google can index the
              homepage URL itself; /customer-dashboard still works as before.
              It renders correctly for guests (no login wall) and shows a
              logged-in customer's real data when there is one, so this
              covers both cases correctly. The marketing HomePage stays
              reachable at /home for anything still linking to it. */}
          <Route path="/" element={<AppLayout><CustomerDashboard /></AppLayout>} />
          <Route path="/customer-dashboard" element={<AppLayout><CustomerDashboard /></AppLayout>} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/open-app" element={<OpenAppPage />} />
          <Route path="/agents" element={<AgentsPage />} />
          {/* Brisbane service pages (SEO) */}
          {SERVICE_PAGES.map((p) => (
            <Route key={p.slug} path={`/${p.slug}`} element={<ServiceLandingPage slug={p.slug} />} />
          ))}
          {/* Guides (SEO) */}
          {GUIDE_PAGES.map((p) => (
            <Route key={p.slug} path={`/${p.slug}`} element={<GuidePage slug={p.slug} />} />
          ))}
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-and-conditions" element={<TermsPage />} />
          <Route path="/post-new-job" element={<AppLayout><PostNewJobPage /></AppLayout>} />
          <Route path="/location" element={<AppLayout showHeader={false}><LocationPage /></AppLayout>} />
          {authRoutes.map(({ path, component: Component }, i) => (
            <Route key={i} path={path} element={<Component />} />
          ))}

          {/* Customer protected */}
          {customerRoutes.map(({ path, component: Component, allowedRoles, showHeader }, i) => (
            <Route
              key={i}
              path={path}
              element={
                <ProtectedRoute allowedRoles={allowedRoles || ['Customer']} showHeader={showHeader !== false}>
                  <Component />
                </ProtectedRoute>
              }
            />
          ))}

          {/* Cleaner protected */}
          {cleanerRoutes.map(({ path, component: Component, allowedRoles, showHeader }, i) => (
            <Route
              key={i}
              path={path}
              element={
                <ProtectedRoute allowedRoles={allowedRoles || CLEANER_ROLES} showHeader={showHeader !== false}>
                  <Component />
                </ProtectedRoute>
              }
            />
          ))}

          {/* Admin protected */}
          {adminRoutes.map(({ path, component: Component, showHeader }, i) => (
            <Route
              key={i}
              path={path}
              element={
                <ProtectedRoute allowedRoles={['Admin']} showHeader={showHeader !== false}>
                  <Component />
                </ProtectedRoute>
              }
            />
          ))}

          {/* 404 */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      {!isChatPage && <Footer />}
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <ScrollToTop />
        <Suspense fallback={<Loader fullscreen message="Setting up your Aussie Mate journey..." />}>
          <AppContent />
        </Suspense>
      </Router>
    </AuthProvider>
  )
}

export default App
