import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import './components/HeroSection.css'
import { PageLayout } from './components/layout/PageLayout'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import HomePage from './pages/HomePage'
import ServicesPage from './pages/ServicesPage'
import SentryCapitalPage from './pages/SentryCapitalPage'
import SentryConstructionPage from './pages/SentryConstructionPage'
import SentryLivingPage from './pages/SentryLivingPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PageLayout />}>
          <Route index element={<HomePage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="services/sentry-capital" element={<SentryCapitalPage />} />
          <Route path="services/sentry-living" element={<SentryLivingPage />} />
          <Route path="services/sentry-construction" element={<SentryConstructionPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
