import { ArrowUpRight } from 'lucide-react'

// A graphic cover always identifies itself as a placeholder, never an app screen.
function Poster({ project }) {
  return (
    <div className="project-poster" data-poster={project.slug} aria-hidden="true">
      <div className="poster-art">
        {project.slug === 'betterinu-football-league' && (
          <svg viewBox="0 0 720 460" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M2 2H718V458H2Z M360 2V458 M2 101H126V359H2 M2 173H45V287H2 M718 101H594V359H718 M718 173H675V287H718 M126 176A68 68 0 0 1 126 284 M594 176A68 68 0 0 0 594 284" />
            <circle cx="360" cy="230" r="68" />
          </svg>
        )}
      </div>
      <span className="poster-type">{project.poster}</span>
      <span className="poster-caption mono">Preview placeholder</span>
    </div>
  )
}

export function ProjectLinks({ project }) {
  return (
    <>
      {project.github && (
        <a
          className="inline-action"
          href={project.github}
          aria-label={'GitHub repository for ' + project.name}
        >
          GitHub <ArrowUpRight size={18} />
        </a>
      )}
      {project.live && (
        <a
          className="inline-action"
          href={project.live}
          aria-label={'Live project ' + project.name}
        >
          Live project <ArrowUpRight size={18} />
        </a>
      )}
    </>
  )
}

export default function Preview({ project, eager = false }) {
  const image = project.images[0]
  return (
    <div className="preview">
      {image ? (
        <img src={image.src} alt={image.alt} loading={eager ? 'eager' : 'lazy'} />
      ) : (
        <Poster project={project} />
      )}
    </div>
  )
}
