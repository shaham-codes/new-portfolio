import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '../data/projects'
import Preview, { ProjectLinks } from '../components/ui/Preview'

const featured = projects.filter((project) => project.group === 'featured')
const building = projects.filter((project) => project.group === 'building')
const concepts = projects.filter((project) => project.group === 'concept')

function Project({ project, featured = false }) {
  const route = '/work/' + project.slug
  return (
    <article
      className={'showcase' + (featured ? ' flagship' : '')}
      id={'project-' + project.slug}
      tabIndex={-1}
    >
      <Preview project={project} compact={!featured} />
      <div className="project-info">
        <p className="mono project-status">
          {project.category} <span>/</span> {project.status}
        </p>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        {project.role && <p className="project-role">{project.role}</p>}
        {!!project.stack.length && (
          <p className="project-stack">{project.stack.join(' · ')}</p>
        )}
        <div className="project-links">
          <Link
            id={'case-link-' + project.slug}
            to={route}
            className="inline-action"
            aria-label={'View case study for ' + project.name}
          >
            Case study <ArrowUpRight size={17} />
          </Link>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  )
}

export default function Work() {
  const [flagship, ...otherFeatured] = featured
  return (
    <section
      className="paper block-pad work"
      id="work"
      aria-labelledby="work-title"
    >
      <div className="shell">
        <div className="work-heading">
          <h2 className="big-title" id="work-title">
            Selected work<span>.</span>
          </h2>
          <nav aria-label="Selected projects" className="work-index">
            {[...featured, ...building].map((project) => (
              <Link key={project.slug} to={'/#project-' + project.slug}>
                {project.shortName || project.name} <ArrowUpRight size={13} />
              </Link>
            ))}
          </nav>
        </div>
        {flagship && <Project project={flagship} featured />}
        <div className="work-grid">
          {[...otherFeatured, ...building].map((project) => (
            <Project key={project.slug} project={project} />
          ))}
        </div>
        {!!concepts.length && (
          <div className="concepts">
            <h3 className="mono">Future concepts</h3>
            {concepts.map((project) => (
              <div key={project.name}>
                <strong>{project.name}</strong>
                <p>{project.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
