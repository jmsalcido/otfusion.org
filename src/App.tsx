import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import './App.css'
import { startAnalytics } from './lib/analytics'
import { LocaleProvider, useLocale } from './i18n/LocaleContext'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { Expertise } from './components/sections/Expertise'
import { Ventures } from './components/sections/Ventures'
import { Timeline } from './components/sections/Timeline'
import { Newsletter } from './components/sections/Newsletter'
import { Contact } from './components/sections/Contact'
import { NotFound } from './components/pages/NotFound'
import { NewsletterLanding } from './components/pages/NewsletterLanding'
import { PensarClaroLanding } from './components/pages/PensarClaroLanding'
import { ContactPage } from './components/pages/ContactPage'
import { PrivacyPolicy } from './components/pages/PrivacyPolicy'
import { IndieHackPage } from './components/pages/IndieHackPage'
import { applySeo } from './lib/seo'
import { road } from './lib/imagery'
import { usePageScroll } from './lib/scrollToSection'

const HomePage = () => {
  const { t, locale } = useLocale()
  useEffect(() => {
    applySeo({
      title: `José M. Salcido | ${t.hero.title.join(' ')}`,
      description: t.hero.subtitle,
      image: road,
      url: 'https://www.otfusion.org/',
      lang: locale
    })
  }, [locale, t])
  return (
    <>
      <Hero />
      <Expertise />
      <Ventures />
      <Timeline />
      <Newsletter />
      <Contact />
    </>
  )
}

function Site() {
  const { pathname } = useLocation()
  const newsletter = ['/carta-stoica', '/pensar-claro'].includes(pathname.replace(/\/$/, ''))
  usePageScroll()
  return (
    <>
      <Header key={pathname} newsletter={newsletter} />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/index.html" element={<HomePage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/carta-stoica" element={<NewsletterLanding />} />
          <Route path="/pensar-claro" element={<PensarClaroLanding />} />
          <Route path="/indie-hack" element={<IndieHackPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!newsletter && <Footer />}
    </>
  )
}
export default function App() {
  useEffect(() => {
    void startAnalytics()
  }, [])

  return (
    <BrowserRouter>
      <LocaleProvider>
        <Site />
      </LocaleProvider>
    </BrowserRouter>
  )
}
