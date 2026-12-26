import { lazy, Suspense, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import {
  BrowserRouter,
  Navigate,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom'
import Header from './components/layout/Header'
import Home from './pages/Home'
import { site } from './data/siteConfig'
import { caseStudies } from './data/projects'
import { getPageMetadata } from './data/metadata'
import './styles/base.css'
import './styles/sections.css'
import './styles/work.css'

const CaseStudy = lazy(() => import('./pages/CaseStudy'))

function App() {
  const { pathname } = useLocation()
  useEffect(() => {
    const path = pathname.replace(/\/$/, '')
    const project =
      site.sections.work &&
      caseStudies.find(({ slug }) => path === '/work/' + slug)
    const { title, url, names, properties } = getPageMetadata(project)
    document.title = title
    for (const [attribute, values] of [
      ['name', names],
      ['property', properties],
    ]) {
      for (const [key, value] of Object.entries(values)) {
        document
          .querySelector('meta[' + attribute + '="' + key + '"]')
          ?.setAttribute('content', value)
      }
    }
    if (url)
      document.querySelector('link[rel="canonical"]')?.setAttribute('href', url)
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
            {site.sections.work && (
              <Route path="/work/:slug" element={<CaseStudy />} />
            )}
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
