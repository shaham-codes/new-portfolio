import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data/projects'
import Preview, { ProjectLinks } from '../components/ui/Preview'
import { Arrows } from '../components/ui/Elements'

const featured = projects.filter((project) => project.group === 'featured')
const building = projects.filter((project) => project.group === 'building')
const concepts = projects.filter((project) => project.group === 'concept')
const narrow = '(max-width: 760px)'

function Project({ project }) {
  return (
    <article className="showcase" id={'project-' + project.slug}>
      <Link
        className="preview-link"
        to={'/work/' + project.slug}
        aria-label={'Open ' + project.name + ' case study'}
      >
        <Preview project={project} />
      </Link>
      <div className="project-info">
        <div className="mono">
          {project.number} / {project.status}
        </div>
        <h4>{project.name}</h4>
        <p>{project.description}</p>
        {project.stack.length > 0 && <p className="project-stack">{project.stack.join(' · ')}</p>}
        <div className="project-links">
          <Link
            to={'/work/' + project.slug}
            className="inline-action"
            aria-label={'View case study for ' + project.name}
          >
            View case study <ArrowUpRight size={18} />
          </Link>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  )
}

function Featured() {
  const { state } = useLocation()
  const [index, setIndex] = useState(() =>
    Math.max(
      0,
      featured.findIndex((p) => p.slug === state?.project),
    ),
  )
  const [mobile, setMobile] = useState(() => window.matchMedia(narrow).matches)
  useEffect(() => {
    const query = window.matchMedia(narrow)
    function resize() {
      setMobile(query.matches)
    }
    query.addEventListener('change', resize)
    return () => query.removeEventListener('change', resize)
  }, [])

  function select(i) {
    setIndex(i)
    if (mobile) {
      const target = document.getElementById('project-' + featured[i].slug)
      target?.scrollIntoView()
      target?.querySelector('a').focus({ preventScroll: true })
    }
  }

  return (
    <div>
      <h3 className="big-title" data-rise>
        Featured work.
      </h3>
      <div className="project-index">
        <div className="index-links">
          {featured.map((project, i) => (
            <button
              key={project.slug}
              className="mono"
              onClick={() => select(i)}
              aria-pressed={mobile ? undefined : i === index}
            >
              {project.number} <b>{project.shortName || project.name}</b>
            </button>
          ))}
        </div>
        {!mobile && (
          <Arrows
            onStep={(step) => select((index + step + featured.length) % featured.length)}
            noun="project"
          />
        )}
      </div>
      {mobile ? (
        <div className="mobile-work">
          {featured.map((project) => (
            <Project key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <div className="desktop-work" aria-live="polite">
          <Project key={featured[index].slug} project={featured[index]} />
        </div>
      )}
    </div>
  )
}

export default function Work() {
  return (
    <section className="paper block-pad" id="work">
      <div className="shell">
        <h2 className="sr-only">Projects</h2>
        {featured.length > 0 && <Featured />}
        {building.length > 0 && (
          <div className="building">
            <h3 className="section-title" data-rise>
              Currently building.
            </h3>
            {building.map((project) => (
              <Project key={project.slug} project={project} />
            ))}
          </div>
        )}
        {concepts.length > 0 && (
          <div className="concepts">
            <h3 className="tag mono flex items-center gap-3">Future concepts</h3>
            {concepts.map((project) => (
              <article key={project.name}>
                <div className="mono">
                  {project.number} / {project.status}
                </div>
                <h4>{project.name}</h4>
                <p>{project.description}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
