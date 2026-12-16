import { useState, useEffect, useRef } from 'react'
import { ArrowUpRight, CodeXml, GitBranch, PenTool, Server, Sparkles } from 'lucide-react'
import { site } from '../data/siteConfig'
import { profile } from '../data/profile'
import { capabilities, skills, repositories, workflow } from '../data/skills'
import { journey, vision } from '../data/journey'
import { certificates } from '../data/certificates'
import { Tag } from '../components/ui/Elements'
import '../styles/learning.css'

function number(i) {
  return String(i + 1).padStart(2, '0')
}

// A metal relief of three application windows, independent of the project previews.
function InterfaceLayers() {
  return (
    <svg
      viewBox="0 0 540 540"
      role="img"
      aria-label="Three sculpted application windows stacked in perspective"
    >
      <defs>
        <linearGradient id="alloy" x1="0" y1="0" x2="1" y2=".7">
          <stop stopColor="#747474" />
          <stop offset=".22" stopColor="#f3f3f3" />
          <stop offset=".43" stopColor="#989898" />
          <stop offset=".74" stopColor="#dedede" />
          <stop offset="1" stopColor="#fff" />
        </linearGradient>
        <linearGradient id="edge" x2="0" y2="1">
          <stop stopColor="#ddd" />
          <stop offset=".04" stopColor="#777" />
          <stop offset=".85" stopColor="#181818" />
          <stop offset=".95" stopColor="#666" />
          <stop offset="1" stopColor="#292929" />
        </linearGradient>
        <linearGradient id="glass" x2="1" y2="1">
          <stop stopColor="#060606" />
          <stop offset=".55" stopColor="#313131" />
          <stop offset=".55" stopColor="#191919" />
          <stop offset="1" stopColor="#020202" />
        </linearGradient>
        <g id="metal-window">
          <rect x="8" y="-8" width="314" height="248" rx="12" fill="url(#edge)" stroke="#757575" />
          <rect x="3" y="-3" width="314" height="248" rx="12" fill="url(#edge)" />
          <rect width="314" height="248" rx="11" fill="url(#alloy)" stroke="#eee" strokeWidth="2" />
          <circle cx="22" cy="17" r="5" />
          <circle cx="39" cy="17" r="5" />
          <circle cx="56" cy="17" r="5" />
          <rect x="237" y="14" width="62" height="6" rx="3" />
          <rect x="10" y="34" width="294" height="204" rx="4" fill="url(#glass)" stroke="#f3f3f3" />
        </g>
      </defs>
      {[0, 1, 2].map((i) => (
        <g
          key={i}
          transform={'translate(' + (181 - i * 70) + ' ' + (53 + i * 62) + ') skewY(12)'}
          fill="#0b0b0b"
        >
          <use href="#metal-window" />
          {i === 2 && (
            <g>
              <path d="M35 72h94m-94 15h112m-112 15h68" stroke="url(#alloy)" strokeWidth="6" />
              <path d="M35 146h105m-105 9h125m-125 9h93" stroke="#777" strokeWidth="3" />
              <rect x="35" y="195" width="58" height="17" fill="#eaeaea" />
              {Array.from({ length: 9 }, (_, j) => (
                <ellipse
                  key={j}
                  cx={213 + j * 5}
                  cy={150 - j * 4}
                  rx="42"
                  ry="53"
                  transform="rotate(29 234 132)"
                  fill="url(#glass)"
                  stroke="url(#alloy)"
                  strokeWidth="3"
                />
              ))}
            </g>
          )}
        </g>
      ))}
    </svg>
  )
}

export function Capabilities() {
  return (
    <section className="shell block-pad practices" aria-label="What I do">
      {capabilities.map((item, i) => (
        <article key={item.title}>
          <div className="practice-visual" data-clip>
            {item.image ? (
              <img
                src={item.image}
                srcSet={item.small ? item.small + ' 420w, ' + item.image + ' 712w' : undefined}
                sizes="(max-width:760px) 76vw, 40vw"
                loading="lazy"
                alt={item.alt}
              />
            ) : (
              <InterfaceLayers />
            )}
          </div>
          <div className="practice-copy" data-rise>
            <Tag>What I do / {number(i)}</Tag>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
            <ul className="mono flex flex-wrap gap-x-5 gap-y-2">
              {item.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </section>
  )
}

const skillIcons = [CodeXml, Server, GitBranch, Sparkles, PenTool]

export function Skills() {
  return (
    <section className="shell block-pad tool-index">
      <Tag>Technical skills</Tag>
      <h2 className="section-title" data-rise>
        Tools I work with.
      </h2>
      <ol>
        {skills.map(({ category, tools }, i) => {
          const Icon = skillIcons[i]
          return (
            <li key={category}>
              <span className="mono">{number(i)}</span>
              <h3>
                {Icon && <Icon aria-hidden="true" />}
                {category}
              </h3>
              <ul>
                {tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </li>
          )
        })}
      </ol>
    </section>
  )
}

export function Workflow() {
  const [step, setStep] = useState(0)
  const count = workflow.steps.length
  const current = workflow.steps[step]
  return (
    <section className="paper block-pad">
      <div className="shell process">
        <div className="process-title">
          <Tag>Development process</Tag>
          <h2 className="section-title" data-stagger>
            <span className="mask">
              <span>Human ideas.</span>
            </span>
            <span className="mask">
              <span>AI-assisted</span>
            </span>
            <span className="mask">
              <span>execution.</span>
            </span>
          </h2>
          <p>{workflow.description}</p>
        </div>
        <div className="process-loop" data-rise>
          <svg viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="currentColor">
            <circle cx="50" cy="50" r="35" strokeWidth=".28" />
            {workflow.steps.map(({ name }, i) => (
              <path
                key={name}
                d="M48 13L50 15L48 17"
                strokeWidth=".6"
                transform={'rotate(' + ((i + 0.5) * 360) / count + ' 50 50)'}
              />
            ))}
          </svg>
          <strong>
            Human
            <br /> judgment
          </strong>
          <ol aria-label="Workflow examples">
            {workflow.steps.map(({ name }, i) => {
              const angle = (i * 2 * Math.PI) / count
              return (
                <li
                  key={name}
                  style={{
                    left: 50 + 35 * Math.sin(angle) + '%',
                    top: 50 - 35 * Math.cos(angle) + '%',
                  }}
                >
                  <button
                    type="button"
                    aria-pressed={i === step}
                    aria-controls="process-note"
                    onClick={() => setStep(i)}
                  >
                    <span>{name}</span>
                  </button>
                </li>
              )
            })}
          </ol>
        </div>
        <div id="process-note" aria-live="polite" aria-atomic="true">
          <h3 className="mono">
            Example {number(step)} / {current.name}
          </h3>
          <p key={current.name}>{current.example}</p>
        </div>
      </div>
    </section>
  )
}

export function PublicWork() {
  return (
    <>
      {site.sections.repositories && profile.github && (
        <section className="shell block-pad practice-git">
          <div>
            <Tag>Problem solving</Tag>
            <h2 className="section-title" data-rise>
              Learning in public.
            </h2>
            <a className="inline-action" href={profile.github}>
              View GitHub Profile <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <div>
            {repositories
              .filter((item) => item.url)
              .map((item) => (
                <article key={item.name}>
                  <span className="mono">{item.technology}</span>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <a href={item.url} className="inline-action">
                    View repository <ArrowUpRight aria-hidden="true" />
                  </a>
                </article>
              ))}
          </div>
        </section>
      )}
      {site.sections.certificates && certificates.length > 0 && (
        <section className="shell block-pad credentials">
          <h2 className="section-title" data-rise>
            Certificates.
          </h2>
          <div className="grid sm:grid-cols-2 gap-8">
            {certificates.map((item) => (
              <article key={item.title}>
                {item.image && (
                  <img loading="lazy" src={item.image} alt={item.title + ' certificate'} />
                )}
                <h3>{item.title}</h3>
                <p>
                  {item.issuer} · {item.date}
                </p>
                {item.url && (
                  <a href={item.url} className="inline-action">
                    Verify certificate <ArrowUpRight aria-hidden="true" />
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>
      )}
    </>
  )
}

export function Journey() {
  const [active, setActive] = useState(0)
  const list = useRef(null)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) setActive(Number(entry.target.dataset.index))
      },
      { rootMargin: '-42% 0px -42% 0px' },
    )
    Array.from(list.current.children).forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
  return (
    <section className="block-pad milestones" id="journey">
      <div className="shell">
        <Tag>Education &amp; journey</Tag>
        <h2 className="section-title" data-rise>
          Becoming better.
        </h2>
        <div className="milestone-grid">
          <div className="milestone-strip" aria-hidden="true">
            {journey.map(({ title, photo, position }, i) => (
              <div key={title} className={i === active ? 'lit' : ''}>
                <img
                  alt=""
                  loading="lazy"
                  src={photo.small || photo.src}
                  style={{ objectPosition: position }}
                />
              </div>
            ))}
          </div>
          <ol ref={list}>
            {journey.map((item, i) => (
              <li key={item.title} data-index={i} className={i === active ? 'lit' : ''}>
                <img
                  src={item.photo.small || item.photo.src}
                  loading="lazy"
                  alt=""
                  style={{ objectPosition: item.position }}
                />
                <h3>
                  <button
                    type="button"
                    aria-pressed={active === i}
                    onClick={() => setActive(i)}
                    onFocus={() => setActive(i)}
                  >
                    <span className="mono">{item.date}</span>
                    {item.title}
                  </button>
                </h3>
                <p>{item.description}</p>
                {item.areas && (
                  <ul>
                    {item.areas.map((area) => (
                      <li key={area}>{area}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </div>
        <p className="milestone-quote" data-rise>
          {profile.statement}
        </p>
      </div>
    </section>
  )
}

export function Vision() {
  return (
    <section className="shell block-pad horizon">
      <div>
        <Tag>Future interests</Tag>
        <h2 className="section-title" data-rise>
          What&apos;s next?
        </h2>
        <p>{vision.description}</p>
      </div>
      <ol>
        {vision.interests.map((interest, i) => (
          <li key={interest}>
            <span className="mono">{number(i)}</span>
            {interest}
          </li>
        ))}
      </ol>
    </section>
  )
}
