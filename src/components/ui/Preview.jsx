import { useState } from 'react'
import { ArrowUpRight, Monitor, Smartphone } from 'lucide-react'

function Device({ image, mobile, eager }) {
  const [failed, setFailed] = useState(false)
  const Icon = mobile ? Smartphone : Monitor
  return (
    <div
      className={
        'project-device ' + (mobile ? 'device-mobile' : 'device-desktop')
      }
    >
      {!mobile && (
        <div className="device-bar" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
      )}
      <div className="device-screen">
        {image && !failed ? (
          <img
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            onError={() => setFailed(true)}
          />
        ) : (
          <div className="device-placeholder">
            <Icon
              aria-hidden="true"
              size={mobile ? 17 : 23}
              strokeWidth={1.4}
            />
            <span>{mobile ? 'Mobile' : 'Desktop'} screenshot pending</span>
          </div>
        )}
      </div>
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
          GitHub <ArrowUpRight size={17} />
        </a>
      )}
      {project.live && (
        <a
          className="inline-action"
          href={project.live}
          aria-label={'Live demo for ' + project.name}
        >
          Live demo <ArrowUpRight size={17} />
        </a>
      )}
    </>
  )
}

export default function Preview({ project, eager = false, compact = false }) {
  const desktop = project.screens?.desktop || project.images?.[0]
  const mobile = project.screens?.mobile
  return (
    <div
      className={
        'preview' +
        (compact ? ' preview-compact' : '') +
        (desktop || mobile ? ' has-media' : '')
      }
      style={
        project.previewColor
          ? { '--preview-color': project.previewColor }
          : undefined
      }
    >
      <div className="device-layout" data-reveal={eager ? undefined : ''}>
        <Device key={desktop?.src || 'desktop'} image={desktop} eager={eager} />
        <Device
          key={mobile?.src || 'mobile'}
          image={mobile}
          eager={eager}
          mobile
        />
      </div>
    </div>
  )
}
