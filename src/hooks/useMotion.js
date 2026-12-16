import { useEffect } from 'react'

export function useMotion() {
  useEffect(() => {
    let disposed = false
    let cleanup
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    function load() {
      import('../components/motion/scroll').then(({ startMotion }) => {
        if (!disposed) cleanup = startMotion()
      })
    }
    if (location.hash) load()
    else window.addEventListener('scroll', load, { once: true, passive: true })
    return () => {
      disposed = true
      window.removeEventListener('scroll', load)
      cleanup?.()
    }
  }, [])
}
