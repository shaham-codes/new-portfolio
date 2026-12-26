import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Moon, Sun } from 'lucide-react'
import { profile } from '../../data/profile'
import { navigation } from '../../data/siteConfig'
import { Resume } from '../ui/Elements'
import Signature from '../ui/Signature'

function ThemeToggle() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme)
  const next = theme === 'light' ? 'dark' : 'light'
  function toggle() {
    document.documentElement.dataset.theme = next
    document.querySelector('meta[name="theme-color"]').content =
      next === 'dark' ? '#080808' : '#F4F4F2'
    setTheme(next)
    try {
      localStorage.setItem('theme', next)
    } catch {
      /* Storage is optional. */
    }
  }
  return (
    <button
      className="theme-toggle"
      onClick={toggle}
      aria-label={'Switch to ' + next + ' theme'}
      title={'Switch to ' + next + ' theme'}
    >
      {next === 'light' ? <Sun /> : <Moon />}
    </button>
  )
}

export default function Header() {
  const { pathname, key } = useLocation()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [fixed, setFixed] = useState(false)
  const toggle = useRef(null)
  const nav = useRef(null)
  useEffect(() => {
    const sections = navigation
      .map((id) => document.getElementById(id))
      .filter(Boolean)
    let frame
    function track() {
      frame = undefined
      setFixed(window.scrollY > 16)
      const atEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2
      const current = sections.findLast(
        (el) => el.getBoundingClientRect().top < window.innerHeight * 0.4,
      )
      setActive(
        atEnd && navigation.includes('contact')
          ? 'contact'
          : current?.id || 'home',
      )
    }
    if (pathname !== '/') {
      setActive('work')
      return
    }
    function schedule() {
      if (frame === undefined) frame = requestAnimationFrame(track)
    }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [pathname])
  useEffect(() => setOpen(false), [key])
  useEffect(() => {
    if (open) nav.current.querySelector('a')?.focus()
  }, [open])
  function close() {
    setOpen(false)
  }
  return (
    <header
      className={
        'topbar ' +
        (fixed || open || pathname !== '/' ? 'solid ' : '') +
        (open ? 'expanded' : '')
      }
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) {
          close()
          toggle.current.focus()
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close()
      }}
    >
      <div className="shell header-inner">
        <Link className="logo" to="/#home" onClick={close}>
          <Signature />
          {profile.wordmark}
        </Link>
        <button
          ref={toggle}
          className="menu-toggle"
          aria-controls="nav"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav ref={nav} id="nav" aria-label="Main navigation">
          {navigation.map((id) => (
            <Link
              key={id}
              to={'/#' + id}
              aria-current={id === active ? 'location' : undefined}
              onClick={close}
            >
              {id}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <Resume className="nav-resume" onClick={close} />
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
