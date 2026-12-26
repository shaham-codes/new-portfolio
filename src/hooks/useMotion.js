import { useEffect } from 'react'

export function useMotion() {
  useEffect(() => {
    let disposed = false
    let cleanup
    function load() {
      import('../components/motion/scroll')
        .then(({ startMotion }) => {
          if (!disposed) cleanup = startMotion()
        })
        .catch(() => {
          // The page stays visible and operable when optional motion is unavailable.
        })
    }
    if (window.location.hash || window.scrollY > 0) load()
    else window.addEventListener('scroll', load, { once: true, passive: true })
    return () => {
      disposed = true
      window.removeEventListener('scroll', load)
      cleanup?.()
    }
  }, [])
}
