import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function startMotion() {
  const media = gsap.matchMedia()
  media.add('(prefers-reduced-motion: no-preference)', (context) => {
    // Only prepare elements near the viewport. Content remains readable if JS motion fails.
    context.add('animate', (el) => {
      const lines = el.querySelectorAll('.mask > span')
      const options = lines.length
        ? { yPercent: 105, stagger: 0.09 }
        : el.hasAttribute('data-clip')
          ? { clipPath: 'inset(0 100% 0 0)', duration: 0.85 }
          : { opacity: 0, y: 28 }
      gsap.from(lines.length ? lines : el, {
        ease: 'power3.out',
        duration: 0.72,
        clearProps: 'transform,opacity,clipPath',
        ...options,
      })
    })
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            observer.unobserve(entry.target)
            context.animate(entry.target)
          }
        }
      },
      { rootMargin: '0px 0px 24px 0px' },
    )
    document
      .querySelectorAll('[data-rise],[data-stagger],[data-clip]')
      .forEach((el) => observer.observe(el))
    document.querySelectorAll('[data-parallax]').forEach((el) => {
      gsap.fromTo(
        el,
        { yPercent: -5 },
        {
          yPercent: 5,
          ease: 'none',
          scrollTrigger: {
            trigger: el.parentElement,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        },
      )
    })
    return () => observer.disconnect()
  })
  return () => media.revert()
}
