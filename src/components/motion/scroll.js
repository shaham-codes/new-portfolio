import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function startMotion() {
  const media = gsap.matchMedia()
  media.add('(prefers-reduced-motion: no-preference)', (context) => {
    if (typeof IntersectionObserver === 'undefined') return
    context.add('reveal', (element) => {
      gsap.fromTo(
        element,
        element.hasAttribute('data-highlight') ? { x: -8 } : { y: 14 },
        {
          x: 0,
          y: 0,
          duration: 0.54,
          ease: 'power3.out',
          clearProps: 'transform',
        },
      )
    })
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          observer.unobserve(entry.target)
          context.reveal(entry.target)
        }
      },
      { threshold: 0.15 },
    )
    // Elements already on screen never acquire an entrance state after load.
    document
      .querySelectorAll('[data-reveal],[data-highlight]')
      .forEach((element) => {
        if (element.getBoundingClientRect().top >= window.innerHeight)
          observer.observe(element)
      })

    document.querySelectorAll('[data-parallax]').forEach((element) => {
      gsap.to(element, {
        yPercent: 3,
        ease: 'none',
        scrollTrigger: {
          trigger: element.parentElement,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })
    })
    return () => observer.disconnect()
  })
  return () => media.revert()
}
