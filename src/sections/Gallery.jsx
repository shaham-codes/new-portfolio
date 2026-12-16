import { useRef, useState } from 'react'
import { Expand, X } from 'lucide-react'
import { gallery, interests } from '../data/gallery'
import { Arrows, Tag } from '../components/ui/Elements'

export default function Gallery() {
  const [current, setCurrent] = useState(0)
  const dialog = useRef(null)
  const start = useRef(0)
  if (!gallery.length) return null
  const photo = gallery[current]
  function step(direction) {
    setCurrent((i) => (i + direction + gallery.length) % gallery.length)
  }
  function open(index) {
    setCurrent(index)
    dialog.current.showModal()
  }
  return (
    <section className="gallery block-pad">
      <div className="shell">
        <Tag>Personal photographs</Tag>
        <h2 className="big-title" data-rise>
          Life beyond the screen.
        </h2>
        <div className="photos">
          {gallery.map((item, i) => (
            <button
              key={item.title}
              onClick={() => open(i)}
              aria-label={'0' + (i + 1) + ' / ' + item.title + ' — View image'}
              aria-haspopup="dialog"
            >
              <span data-clip>
                <img
                  loading="lazy"
                  src={item.src}
                  alt={item.alt}
                  srcSet={item.small ? item.small + ' 560w, ' + item.src + ' 960w' : undefined}
                  sizes="(max-width:760px) 86vw, 46vw"
                  data-parallax
                />
              </span>
              <span className="mono flex items-center justify-between">
                0{i + 1} / {item.title}
                <Expand size={16} />
              </span>
            </button>
          ))}
        </div>
        <div className="interests" data-rise>
          <span className="mono">Interests</span>
          <ul>
            {interests.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </div>
      </div>
      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close()
        }}
      >
        <button
          className="circle close"
          aria-label="Close gallery"
          onClick={() => dialog.current.close()}
        >
          <X />
        </button>
        <figure
          onTouchStart={(e) => {
            start.current = e.touches[0].clientX
          }}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - start.current
            if (Math.abs(dx) > 45) step(dx < 0 ? 1 : -1)
          }}
        >
          <img key={photo.src} loading="lazy" src={photo.src} alt={photo.alt} />
          <figcaption>
            <span aria-live="polite" className="mono">
              0{current + 1} / {photo.title}
            </span>
            {gallery.length > 1 && <Arrows noun="image" onStep={step} />}
          </figcaption>
        </figure>
      </dialog>
    </section>
  )
}
