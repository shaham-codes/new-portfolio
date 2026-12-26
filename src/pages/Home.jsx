import Opening from '../components/motion/Opening'
import Hero from '../sections/Hero'
import About from '../sections/About'
import Work from '../sections/Work'
import {
  Capabilities,
  Journey,
  Workflow,
  Skills,
} from '../sections/IndexSections'
import Gallery from '../sections/Gallery'
import Contact from '../sections/Contact'
import { site } from '../data/siteConfig'
import { useMotion } from '../hooks/useMotion'
import { useRoutePosition } from '../hooks/useRoutePosition'

export default function Home() {
  const visible = site.sections
  useRoutePosition()
  useMotion()
  return (
    <>
      <Opening />
      <Hero />
      {visible.work && <Work />}
      {visible.about && <About />}
      {visible.capabilities && <Capabilities />}
      {visible.skills && <Skills />}
      {visible.workflow && <Workflow />}
      {visible.journey && <Journey />}
      {visible.gallery && <Gallery />}
      {visible.contact && <Contact />}
    </>
  )
}
