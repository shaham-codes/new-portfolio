import { ArrowDown, ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { profile } from '../data/profile'
import { navigation, site } from '../data/siteConfig'
import { Globe } from '../components/ui/Elements'

export default function Hero() {
  const photo = profile.photos.hero
  return (
    <section id="home" className="hero" aria-label="Introduction">
      <div className="hero-photo">
        <img
          src={photo.src}
          srcSet={photo.small + ' 640w, ' + photo.src + ' 1122w'}
          sizes="(max-width: 760px) 100vw, 56vw"
          fetchPriority="high"
          alt={photo.alt}
        />
      </div>
      <div className="shell hero-center">
        <p className="hero-detail identity">
          Hello, I'm <strong>{profile.name}.</strong>
        </p>
        <h1 aria-label={profile.title}>
          {profile.headline.map((line, index) => (
            <span key={line} className="mask">
              <span className="hero-line">
                {line}
                {index === 1 && (
                  <span className="bolt" aria-hidden="true">
                    <svg viewBox="0 0 112 120" fill="none">
                      <path
                        d="M68 6 6 67H51L40 114 106 50H61Z"
                        stroke="currentColor"
                        strokeWidth="8.5"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                )}
              </span>
            </span>
          ))}
        </h1>
        <p className="hero-detail caption">{profile.caption}</p>
        <div className="hero-actions hero-detail">
          {site.sections.work && (
            <Link to="/#work" className="button">
              View My Work <ArrowDownRight size={20} />
            </Link>
          )}
          {site.sections.contact && (
            <Link to="/#contact" className="inline-action">
              Get in Touch <ArrowUpRight size={19} />
            </Link>
          )}
        </div>
      </div>
      <div className="hero-detail hero-foot shell mono">
        <span>
          <Globe />
          {profile.location}
        </span>
        {navigation[1] && (
          <Link to={'/#' + navigation[1]} aria-label="Scroll down" className="scroll-link">
            <ArrowDown size={17} /> Scroll down
          </Link>
        )}
        <span>
          Portfolio <b>/</b> {site.edition}
        </span>
      </div>
    </section>
  )
}
