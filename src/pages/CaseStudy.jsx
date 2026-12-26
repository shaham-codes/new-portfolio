import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { caseStudies } from '../data/projects'
import Preview, { ProjectLinks } from '../components/ui/Preview'
import { useRoutePosition } from '../hooks/useRoutePosition'

const caseSections = [
  ['problem', 'Problem'],
  ['scope', 'Project scope'],
  ['contribution', 'Personal contribution'],
  ['features', 'Implemented features'],
  ['technical', 'Technical decisions'],
  ['challenges', 'Development challenges'],
  ['workflow', 'AI-assisted workflow'],
  ['learning', 'Learning outcomes'],
]

export default function CaseStudy() {
  useRoutePosition()
  const { slug } = useParams()
  const index = caseStudies.findIndex((project) => project.slug === slug)
  const project = caseStudies[index]
  if (!project) return <Navigate to="/#work" replace />
  const next = caseStudies[(index + 1) % caseStudies.length]
  const extra =
    project.screens?.details ||
    project.images?.slice(project.screens?.desktop ? 0 : 1) ||
    []
  const hasMedia = Boolean(
    project.screens?.desktop ||
    project.screens?.mobile ||
    project.images?.length,
  )
  const back = (
    <Link to={'/#project-' + slug} className="back">
      <ArrowLeft size={18} /> Back to work
    </Link>
  )

  return (
    <article
      className={'case' + (hasMedia ? ' case-with-media' : '')}
      key={slug}
    >
      <div className="shell">
        <nav className="case-nav" aria-label="Project navigation">
          {back}
          <span className="mono">Case study / {project.status}</span>
        </nav>
        <header className="case-header">
          <div>
            <p className="mono">{project.category}</p>
            <h1>{project.name}</h1>
            <p className="case-intro">{project.description}</p>
          </div>
          {(project.role ||
            project.stack.length > 0 ||
            project.github ||
            project.live) && (
            <div className="case-facts">
              <dl>
                {project.role && (
                  <div>
                    <dt className="mono">Role</dt>
                    <dd>{project.role}</dd>
                  </div>
                )}
                {!!project.stack.length && (
                  <div>
                    <dt className="mono">Stack</dt>
                    <dd>{project.stack.join(' · ')}</dd>
                  </div>
                )}
              </dl>
              <div className="project-links">
                <ProjectLinks project={project} />
              </div>
            </div>
          )}
        </header>
        <Preview project={project} eager compact={!hasMedia} />
      </div>

      <div className="case-body paper block-pad">
        <div className="shell case-layout">
          {project.flow?.length > 0 && (
            <section className="case-flow">
              <h2>Application flow</h2>
              <ol>
                {project.flow.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </section>
          )}
          <div className="case-notes">
            {caseSections.map(([field, title]) => {
              const content = project.study?.[field]
              if (!content?.length) return null
              return (
                <section key={field}>
                  <h2>{title}</h2>
                  {Array.isArray(content) ? (
                    <ul>
                      {content.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p>{content}</p>
                  )}
                </section>
              )
            })}
          </div>
          {!!extra.length && (
            <div
              className={
                'case-shots' + (extra.length === 1 ? ' single-shot' : '')
              }
            >
              {extra.map((image) => (
                <figure key={image.src}>
                  <img
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    loading="lazy"
                  />
                  {image.caption && <figcaption>{image.caption}</figcaption>}
                </figure>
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
