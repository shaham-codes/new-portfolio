import { useLayoutEffect, useState } from 'react'
import Signature from '../ui/Signature'

function shouldPlay() {
  if (location.hash || matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    return !sessionStorage.getItem('brand-intro')
  } catch {
    return false
  }
}

export default function Opening() {
  const [play, setPlay] = useState(shouldPlay)

  useLayoutEffect(() => {
    if (!play) return
    try {
      sessionStorage.setItem('brand-intro', '1')
    } catch {
      /* private browsing */
    }
    const timer = setTimeout(() => setPlay(false), 1480)
    return () => clearTimeout(timer)
  }, [play])
  return play ? (
    <div className="opening" aria-hidden="true">
      <Signature />
    </div>
  ) : null
}
