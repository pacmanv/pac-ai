/**
 * All of the site's scroll motion, in one small file and without a library.
 * Scrolling stays native: this only reads the scroll position.
 *
 * Markup attributes:
 * - `data-cut`     a one-time sectional reveal. The CSS hides nothing by itself; elements
 *                  still below the fold get `.is-waiting` here and lose it as they arrive.
 * - `data-scrub`   continuous progress written to the CSS variable `--p`:
 *                  "through" runs 0 to 1 while the element crosses the viewport,
 *                  "arrive"  runs 0 to 1 while it scrolls into full view,
 *                  "leave"   runs 0 to 1 while it scrolls off the top.
 *
 * With reduced motion (or if this never runs) every element sits in its finished state.
 */
export const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'

const clamp = (n: number) => Math.min(1, Math.max(0, n))

function progress(el: HTMLElement, vh: number): number {
  const { top, height } = el.getBoundingClientRect()
  switch (el.dataset.scrub) {
    case 'arrive':
      return clamp((vh * 0.92 - top) / (Math.min(height, vh) * 0.95))
    case 'leave':
      return clamp(-top / height)
    default:
      return clamp((vh - top) / (vh + height))
  }
}

export function bindMotion(root: HTMLElement): () => void {
  if (window.matchMedia(REDUCED_MOTION).matches) return () => {}

  const cuts = Array.from(root.querySelectorAll<HTMLElement>('[data-cut]'))
  const scrubs = Array.from(root.querySelectorAll<HTMLElement>('[data-scrub]'))

  const arrive = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.remove('is-waiting')
        arrive.unobserve(entry.target)
      }
    },
    { rootMargin: '0px 0px -12% 0px' },
  )
  for (const el of cuts) {
    if (el.getBoundingClientRect().top < window.innerHeight * 0.95) continue
    el.classList.add('is-waiting')
    arrive.observe(el)
  }

  // only elements near the viewport are measured on scroll
  const near = new Set<HTMLElement>()
  let frame = 0
  const paint = () => {
    frame = 0
    const vh = window.innerHeight
    for (const el of near) el.style.setProperty('--p', progress(el, vh).toFixed(4))
  }
  const request = () => {
    if (!frame) frame = requestAnimationFrame(paint)
  }
  const nearby = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const el = entry.target as HTMLElement
        if (entry.isIntersecting) near.add(el)
        else if (near.delete(el)) el.style.setProperty('--p', progress(el, window.innerHeight).toFixed(4))
      }
      request()
    },
    { rootMargin: '10% 0px' },
  )
  scrubs.forEach((el) => {
    el.style.setProperty('--p', progress(el, window.innerHeight).toFixed(4))
    nearby.observe(el)
  })
  window.addEventListener('scroll', request, { passive: true })
  window.addEventListener('resize', request)

  return () => {
    arrive.disconnect()
    nearby.disconnect()
    cancelAnimationFrame(frame)
    window.removeEventListener('scroll', request)
    window.removeEventListener('resize', request)
    cuts.forEach((el) => el.classList.remove('is-waiting'))
    scrubs.forEach((el) => el.style.removeProperty('--p'))
  }
}
