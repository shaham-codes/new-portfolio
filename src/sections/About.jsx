import { profile } from '../data/profile'
import { Tag } from '../components/ui/Elements'

export default function About() {
  const { portrait } = profile.photos
  return (
    <section id="about" className="about block-pad">
      <div className="shell">
        <Tag>About me</Tag>
        <h2 className="section-title" data-stagger>
          <span className="mask">
            <span>The person</span>
          </span>
          <span className="mask">
            <span>behind the pixels.</span>
          </span>
        </h2>
        <div className="bio">
          <figure>
            <div data-clip>
              <img
                loading="lazy"
                src={portrait.src}
                srcSet={portrait.small + ' 560w, ' + portrait.src + ' 1107w'}
                sizes="(max-width: 760px) 78vw, 33vw"
                alt={portrait.alt}
                width="1107"
                height="1421"
              />
            </div>
            <figcaption className="mono">{profile.name}</figcaption>
          </figure>
          <div className="biography" data-rise>
            {profile.biography.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <strong>{profile.statement}</strong>
          </div>
        </div>
      </div>
    </section>
  )
}
