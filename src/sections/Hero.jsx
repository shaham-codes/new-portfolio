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
          srcSet={
            photo.small +
            ' ' +
            photo.smallWidth +
            'w, ' +
            photo.src +
            ' ' +
            photo.width +
            'w'
          }
          sizes="(max-width: 760px) 100vw, (max-width: 900px) 65vw, 58vw"
          width={photo.width}
          height={photo.height}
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
                  <span className="hero-mark" aria-hidden="true" />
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
          <Link
            to={'/#' + navigation[1]}
            aria-label="Scroll down"
            className="scroll-link"
          >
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
