import { useState } from 'react'
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  CodeXml,
  GitBranch,
  Server,
  Sparkles,
  Compass,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { site } from '../data/siteConfig'
import { profile } from '../data/profile'
import { capabilities, skills, repositories, workflow } from '../data/skills'
import { journey } from '../data/journey'
import { certificates } from '../data/certificates'
import '../styles/learning.css'

export function Capabilities() {
  return (
    <section
      className="block-pad capabilities"
      aria-labelledby="capabilities-title"
      id="capabilities"
    >
      <div className="shell">
        <h2 id="capabilities-title" className="section-title">
          Creative capabilities
        </h2>
        <div className="practices">
          {capabilities.map((item) => (
            <article key={item.title} className={'practice ' + item.layout}>
              <div className="practice-visual" data-reveal>
                <img
                  src={item.image}
                  srcSet={item.small + ' 420w, ' + item.image + ' 712w'}
                  sizes="(max-width: 580px) 52vw, (max-width: 900px) 42vw, 32vw"
                  width="712"
                  height="712"
                  loading="lazy"
                  alt={item.alt}
                />
              </div>
              <div className="practice-copy">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <p className="mono">{item.tags.join(' / ')}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

const skillIcons = [CodeXml, Server, GitBranch, Sparkles, Compass]
const toolLogos = {
  HTML: 'html5',
  CSS: 'css',
  JavaScript: 'javascript',
  React: 'react',
  'Redux Toolkit': 'redux',
  'Tailwind CSS': 'tailwindcss',
  Python: 'python',
  Git: 'git',
  GitHub: 'github',
  Figma: 'figma',
}

export function Skills() {
  return (
    <section
      className="tool-index block-pad"
      id="skills"
      aria-labelledby="skills-title"
    >
      <div className="shell">
        <div className="skills-heading">
          <h2 className="section-title" id="skills-title">
            Technical skills
          </h2>
          {site.sections.repositories && profile.github && (
            <a className="inline-action" href={profile.github}>
              GitHub profile <ArrowUpRight size={18} />
            </a>
          )}
        </div>
        <div className="skills-grid">
          <ul className="skills-list">
            {skills.map(({ category, tools }, i) => {
              const Icon = skillIcons[i]
              return (
                <li key={category}>
                  <h3>
                    <Icon size={18} aria-hidden="true" />
                    {category}
                  </h3>
                  <ul>
                    {tools.map((tool) => (
                      <li key={tool}>
                        {toolLogos[tool] && (
                          <span
                            aria-hidden="true"
                            className="tool-logo"
                            style={{
                              '--tool-logo':
                                'url(/images/tech/' + toolLogos[tool] + '.svg)',
                            }}
                          />
                        )}
                        {tool}
                      </li>
                    ))}
                  </ul>
                </li>
              )
            })}
          </ul>
          {site.sections.repositories &&
            repositories.some((item) => item.url) && (
              <aside
                className="practice-git"
                aria-label="Problem-solving repositories"
              >
                <p className="mono">Learning in public</p>
                {repositories
                  .filter((item) => item.url)
                  .map((item) => (
                    <div key={item.name}>
                      <h3>Problem solving</h3>
                      <p>{item.description}</p>
                      <a href={item.url} className="inline-action">
                        View repository <ArrowUpRight size={17} />
                      </a>
                      <p className="repo-name">{item.name}</p>
                    </div>
                  ))}
              </aside>
            )}
        </div>
        {site.sections.certificates && certificates.length > 0 && (
          <section className="credentials">
            <h3>Certificates</h3>
            {certificates.map((item) => (
              <article key={item.title}>
                {item.image && (
                  <img
                    loading="lazy"
                    src={item.image}
                    alt={item.title + ' certificate'}
                  />
                )}
                <h4>{item.title}</h4>
                <p>
                  {item.issuer} · {item.date}
                </p>
                {item.url && (
                  <a href={item.url} className="inline-action">
                    Verify certificate <ArrowUpRight size={17} />
                  </a>
                )}
              </article>
            ))}
          </section>
        )}
      </div>
    </section>
  )
}

export function Workflow() {
  const [step, setStep] = useState(0)
  const count = workflow.steps.length
  const current = workflow.steps[step]
  function move(event, index) {
    const increment = {
      ArrowRight: 1,
      ArrowDown: 1,
      ArrowLeft: -1,
      ArrowUp: -1,
    }[event.key]
    if (!increment) return
    event.preventDefault()
    const next = (index + increment + count) % count
    setStep(next)
    document.getElementById('workflow-step-' + next)?.focus()
  }
  return (
    <section
      className="paper block-pad"
      id="workflow"
      aria-labelledby="workflow-title"
    >
      <div className="shell process">
        <div className="process-title">
          <p className="mono">Development process</p>
          <h2 className="section-title" id="workflow-title">
            AI development workflow
          </h2>
          <p>{workflow.description}</p>
          <div className="workflow-example">
            <p className="mono">In practice</p>
            <p>{workflow.portfolioExample}</p>
            {site.sections.work && (
              <Link to="/#work" className="inline-action">
                Explore the portfolio work <ArrowUpRight size={17} />
              </Link>
            )}
          </div>
        </div>
        <div className="process-controls">
          <ol aria-label="Workflow steps">
            {workflow.steps.map(({ name }, i) => (
              <li key={name}>
                <button
                  type="button"
                  id={'workflow-step-' + i}
                  aria-pressed={i === step}
                  aria-controls="process-note"
                  onClick={() => setStep(i)}
                  onKeyDown={(event) => move(event, i)}
                >
                  <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                  {name}
                </button>
              </li>
            ))}
          </ol>
          <div className="process-panel">
            <div id="process-note" aria-live="polite" aria-atomic="true">
              <div key={current.name} className="process-note">
                <h3>{current.name}</h3>
                <p>{current.example}</p>
              </div>
            </div>
            <div className="process-arrows">
              <button
                type="button"
                className="circle"
                aria-label="Previous workflow step"
                onClick={() => setStep((step - 1 + count) % count)}
              >
                <ArrowLeft size={20} />
              </button>
              <button
                type="button"
                className="circle"
                aria-label="Next workflow step"
                onClick={() => setStep((step + 1) % count)}
              >
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Journey() {
  return (
    <section
      className="block-pad milestones"
      id="journey"
      aria-labelledby="journey-title"
    >
      <div className="shell milestone-grid">
        <div>
          <p className="mono">Education &amp; ambitions</p>
          <h2 className="section-title" id="journey-title">
            Developer journey
          </h2>
        </div>
        <ol>
          {journey.map((item) => (
            <li key={item.title}>
              <p className="mono">{item.date}</p>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                {item.photo && (
                  <img
                    src={item.photo.src}
                    alt={item.photo.alt}
                    width={item.photo.width}
                    height={item.photo.height}
                    loading="lazy"
                  />
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
