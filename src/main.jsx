import { lazy, Suspense, useLayoutEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Navigate, Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/layout/Header'
import Home from './pages/Home'
import { site } from './data/siteConfig'
import './styles/base.css'
import './styles/sections.css'
import './styles/work.css'

const CaseStudy = lazy(() => import('./pages/CaseStudy'))

function App() {
  const { pathname } = useLocation()
  useLayoutEffect(() => {
    if (pathname !== '/') {
      window.scrollTo({ top: 0, behavior: 'instant' })
      document.getElementById('main').focus({ preventScroll: true })
    }
  }, [pathname])
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            {site.sections.work && <Route path="/work/:slug" element={<CaseStudy />} />}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>
    </>
  )
}

history.scrollRestoration = 'manual'
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <div id="top">
      <App />
    </div>
  </BrowserRouter>,
)
