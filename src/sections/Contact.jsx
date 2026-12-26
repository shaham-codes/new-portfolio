import { useEffect, useRef, useState } from 'react'
import { ArrowUp, ArrowUpRight, Copy, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { profile } from '../data/profile'
import { site } from '../data/siteConfig'
import { Resume, Tag } from '../components/ui/Elements'
import Signature from '../components/ui/Signature'

export default function Contact() {
  const [status, setStatus] = useState('')
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])
  const { email } = profile
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('Copied')
    } catch {
      setStatus('Select the address to copy it')
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setStatus(''), 2500)
  }
  return (
    <footer id="contact" className="contact">
      <div className="shell">
        <Tag>Contact</Tag>
        <h2 className="big-title">
          {profile.contactHeading.map((line) => (
            <span key={line} className="mask">
              <span>{line}</span>
            </span>
          ))}
        </h2>
        <p>{profile.invitation}</p>
        <div className="contact-line">
          <div>
            {email && (
              <div className="email">
                <a href={'mailto:' + email}>{email}</a>
                <button
                  className="circle"
                  onClick={copy}
                  aria-label="Copy email"
                  title="Copy email"
                >
                  {status === 'Copied' ? <Check /> : <Copy size={18} />}
                </button>
                <span role="status" className="mono">
                  {status}
                </span>
              </div>
            )}
            <div className="socials">
              {['GitHub', 'LinkedIn', 'Instagram'].map(
                (label) =>
                  profile[label.toLowerCase()] && (
                    <a
                      key={label}
                      className="resume-link"
                      href={profile[label.toLowerCase()]}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {label} <ArrowUpRight size={18} />
                    </a>
                  ),
              )}
              <Resume />
            </div>
          </div>
          <Signature />
        </div>
        <div className="credits mono">
          <span>
            © {site.edition} {profile.name}
          </span>
          <Link to="/#home">
            Back to top <ArrowUp size={17} />
          </Link>
        </div>
      </div>
    </footer>
  )
}
