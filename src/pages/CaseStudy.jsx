import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { caseStudies } from '../data/projects'
import { profile } from '../data/profile'
import Preview, { ProjectLinks } from '../components/ui/Preview'
import { Tag } from '../components/ui/Elements'

export default function CaseStudy() {
  const { slug } = useParams()
  const i = caseStudies.findIndex((project) => project.slug === slug)
  const project = caseStudies[i]
  useEffect(() => {
    if (!project) return
    document.title = project.name + ' — ' + profile.name
    return () => {
      document.title = profile.pageTitle
    }
  }, [project])

  if (!project) return <Navigate to="/#work" replace />
  const next = caseStudies[(i + 1) % caseStudies.length]
  const back = (
    <Link to="/#work" state={{ project: slug }} className="back">
      <ArrowLeft size={18} /> Back to work
    </Link>
  )

  return (
    <article className="case" key={slug}>
      <div className="shell">
        <nav className="case-nav" aria-label="Project navigation">
          {back}
          <Tag>Case study / {project.number}</Tag>
        </nav>
        <h1>{project.name}</h1>
        <div className="case-meta">
          <span className="mono">
            {project.category} / {project.status}
          </span>
          {(project.github || project.live) && (
            <div className="project-links">
              <ProjectLinks project={project} />
            </div>
          )}
        </div>
        <Preview project={project} eager />
        <div className="case-overview">
          <h2 className="mono">Overview</h2>
          <div>
            <p>{project.description}</p>
            {project.stack.length > 0 && (
              <p className="project-stack">{project.stack.join(' · ')}</p>
            )}
          </div>
        </div>
      </div>
      <div className="paper block-pad">
        <div className="shell">
          {project.flow && (
            <section className="case-flow">
              <h2 className="mono">Application flow</h2>
              <ol>
                {project.flow.map((step, index) => (
                  <li key={step}>
                    <span className="mono">0{index + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </section>
          )}
          <div className="case-notes">
            {project.notes.map((note) => (
              <section key={note.title}>
                <h2>{note.title}</h2>
                <p>{note.copy}</p>
              </section>
            ))}
          </div>
          {project.images.length > 1 && (
            <div className="case-shots">
              {project.images.slice(1).map((image) => (
                <img key={image.src} src={image.src} alt={image.alt} loading="lazy" />
              ))}
            </div>
          )}
        </div>
      </div>
      <nav className="case-next shell" aria-label="Case studies">
        {back}
        {next !== project && (
          <Link to={'/work/' + next.slug}>
            <span className="mono">Next project</span>
            <strong>
              {next.name} <ArrowUpRight />
            </strong>
          </Link>
        )}
      </nav>
    </article>
  )
}
