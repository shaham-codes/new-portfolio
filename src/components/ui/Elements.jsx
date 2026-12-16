import { ArrowUpRight, ArrowLeft, ArrowRight } from 'lucide-react'
import { profile } from '../../data/profile'

export function Resume({ className = '', onClick }) {
  const props = {
    onClick,
    className: 'resume-link ' + className,
    children: (
      <>
        Resume <ArrowUpRight size={18} />
      </>
    ),
  }
  if (profile.resume?.toLowerCase().endsWith('.pdf'))
    return <a href={profile.resume} download aria-label="Download resume (PDF)" {...props} />
  return null
}

export function Tag({ children }) {
  return <div className="tag mono flex items-center gap-3">{children}</div>
}

export function Arrows({ onStep, noun }) {
  return (
    <div className="flex gap-2">
      <button
        type="button"
        className="circle"
        aria-label={'Previous ' + noun}
        onClick={() => onStep(-1)}
      >
        <ArrowLeft />
      </button>
      <button
        type="button"
        className="circle"
        aria-label={'Next ' + noun}
        onClick={() => onStep(1)}
      >
        <ArrowRight />
      </button>
    </div>
  )
}

export function Globe() {
  return (
    <svg
      className="globe"
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      aria-hidden="true"
    >
      <g transform="rotate(-28 50 50)">
        <circle cx="50" cy="50" r="46" />
        {[17, 33].map((r) => (
          <ellipse key={r} cx="50" cy="50" rx={r} ry="46" />
        ))}
        <path d="M4 50h92M9 29Q50 39 91 29M9 71Q50 61 91 71M20 15Q50 25 80 15M20 85Q50 75 80 85" />
      </g>
    </svg>
  )
}
