import { useLayoutEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import Opening from '../components/motion/Opening'
import Hero from '../sections/Hero'
import About from '../sections/About'
import Work from '../sections/Work'
import {
  Capabilities,
  Journey,
  Workflow,
  PublicWork,
  Skills,
  Vision,
} from '../sections/IndexSections'
import Gallery from '../sections/Gallery'
import Contact from '../sections/Contact'
import { site } from '../data/siteConfig'
import { useMotion } from '../hooks/useMotion'

export default function Home() {
  const { hash, key } = useLocation()
  const visible = site.sections
  const firstVisit = useRef(true)
  useMotion()
  useLayoutEffect(() => {
    const initial = firstVisit.current
    firstVisit.current = false
    if (!hash && key === 'default' && initial) return
    const target = document.getElementById(hash.slice(1) || 'home')
    if (!target) return
    target.scrollIntoView({ behavior: initial ? 'instant' : 'auto' })
    target.tabIndex = -1
    target.focus({ preventScroll: true })
  }, [hash, key])
  return (
    <>
      <Opening />
      <Hero />
      {visible.about && <About />}
      {visible.capabilities && <Capabilities />}
      {visible.work && <Work />}
      {visible.skills && <Skills />}
      {visible.workflow && <Workflow />}
      <PublicWork />
      {visible.journey && <Journey />}
      {visible.gallery && <Gallery />}
      {visible.vision && <Vision />}
      {visible.contact && <Contact />}
    </>
  )
}
