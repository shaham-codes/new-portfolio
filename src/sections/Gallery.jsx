import { useRef, useState } from 'react'
import { Expand, X } from 'lucide-react'
import { gallery, interests } from '../data/gallery'
import { Arrows } from '../components/ui/Elements'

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
    <section
      className="gallery block-pad"
      id="gallery"
      aria-labelledby="gallery-title"
    >
      <div className="shell">
        <div className="gallery-heading">
          <h2 className="section-title" id="gallery-title">
            Beyond the screen
          </h2>
          <ul className="interests" aria-label="Interests">
            {interests.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
        </div>
        <div className="photos">
          {gallery.map((item, i) => (
            <button
              key={item.title}
              onClick={() => open(i)}
              aria-label={'View photo: ' + item.title}
              aria-haspopup="dialog"
            >
              <span>
                <img
                  loading="lazy"
                  src={item.src}
                  alt={item.alt}
                  srcSet={
                    item.small && item.smallWidth && item.width
                      ? item.small +
                        ' ' +
                        item.smallWidth +
                        'w, ' +
                        item.src +
                        ' ' +
                        item.width +
                        'w'
                      : undefined
                  }
                  sizes="(max-width:760px) 48vw, 49vw"
                  width={item.width}
                  height={item.height}
                  data-parallax
                />
              </span>
              <span className="mono flex items-center justify-between">
                {item.title}
                <Expand size={16} />
              </span>
            </button>
          ))}
        </div>
      </div>
      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
            e.preventDefault()
            step(e.key === 'ArrowRight' ? 1 : -1)
          }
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
          <img
            key={photo.src}
            loading="lazy"
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
          />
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
