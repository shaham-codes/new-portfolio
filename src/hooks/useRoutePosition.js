import { useLayoutEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

const positions = new Map()

export function useRoutePosition() {
  const { key, hash, pathname } = useLocation()
  const navigationType = useNavigationType()

  useLayoutEffect(() => {
    const saved = navigationType === 'POP' && positions.get(key)
    const target = hash && document.getElementById(hash.slice(1))
    if (saved) {
      window.scrollTo({ top: saved.top, behavior: 'instant' })
      if (saved.focus)
        document.getElementById(saved.focus)?.focus({ preventScroll: true })
    } else if (target) {
      target.tabIndex = -1
      target.scrollIntoView({ behavior: 'instant' })
      target.focus({ preventScroll: true })
    } else if (pathname !== '/' || key !== 'default') {
      window.scrollTo({ top: 0, behavior: 'instant' })
      document.getElementById('main')?.focus({ preventScroll: true })
    }

    const position = { top: window.scrollY, focus: document.activeElement?.id }
    positions.set(key, position)
    function recordScroll() {
      position.top = window.scrollY
    }
    function recordFocus(event) {
      position.focus = event.target.id
    }
    window.addEventListener('scroll', recordScroll, { passive: true })
    document.addEventListener('focusin', recordFocus)
    return () => {
      window.removeEventListener('scroll', recordScroll)
      document.removeEventListener('focusin', recordFocus)
    }
  }, [key, hash, pathname, navigationType])
}
