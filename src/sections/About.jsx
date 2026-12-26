import { profile } from '../data/profile'

export default function About() {
  const { portrait } = profile.photos
  return (
    <section
      id="about"
      className="about block-pad"
      aria-labelledby="about-title"
    >
      <div className="shell bio">
        <div className="biography">
          <h2 id="about-title" className="section-title">
            About me
          </h2>
          {profile.biography.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <dl className="bio-details">
            <div>
              <dt className="mono">Education</dt>
              <dd>
                {profile.qualification}
                <br />
                {profile.university} · {profile.graduationYear}
              </dd>
            </div>
            <div>
              <dt className="mono">Current institute</dt>
              <dd>{profile.institute}</dd>
            </div>
            <div>
              <dt className="mono">Based in</dt>
              <dd>{profile.location}</dd>
            </div>
          </dl>
        </div>
        <figure className="bio-portrait">
          <div className="bio-crop">
            <img
              loading="lazy"
              src={portrait.src}
              srcSet={
                portrait.small +
                ' ' +
                portrait.smallWidth +
                'w, ' +
                portrait.src +
                ' ' +
                portrait.width +
                'w'
              }
              sizes="(max-width: 680px) 76vw, 35vw"
              alt={portrait.alt}
              width={portrait.width}
              height={portrait.height}
            />
          </div>
          <figcaption className="mono">{profile.name}</figcaption>
        </figure>
        <blockquote data-highlight>{profile.statement}</blockquote>
      </div>
    </section>
  )
}
