import { useLayoutEffect, type RefObject } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { fontsReady } from './motion'
import { createPixelText, type PixelText } from './pixelText'

/**
 * Pixel headlines, the one piece of motion every page shares. Elements marked
 * `data-pixel` resolve out of pixel blocks when they scroll into view, then
 * glitch near the pointer. `data-pixel="now"` plays immediately, after `delay`
 * seconds, and glitches on its own now and then. Reduced motion skips it.
 */
export function usePageFx(rootRef: RefObject<HTMLElement | null>, reduced: boolean, delay = 0) {
  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || reduced) return

    const pixels: PixelText[] = []
    let ctx: gsap.Context | null = null
    let cancelled = false
    const targets = gsap.utils.toArray<HTMLElement>('[data-pixel]', root)

    // hide the headlines now so they never flash before fonts arrive
    gsap.set(targets, { autoAlpha: 0 })

    fontsReady.then(() => {
      if (cancelled) return
      ctx = gsap.context(() => {
        let nowIndex = 0
        targets.forEach((el) => {
          const now = el.dataset.pixel === 'now'
          const px = createPixelText(el, { ambient: now })
          pixels.push(px)
          gsap.set(el, { autoAlpha: 1 })
          if (now) {
            px.reveal(delay + nowIndex++ * 0.22)
          } else {
            // lines of one heading follow each other
            const lineIndex = Array.from(el.parentElement?.children ?? []).indexOf(el)
            ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => px.reveal(Math.max(0, lineIndex) * 0.22) })
          }
        })
      }, root)
      ScrollTrigger.refresh()
    })

    return () => {
      cancelled = true
      ctx?.revert()
      pixels.forEach((p) => p.destroy())
      gsap.set(targets, { clearProps: 'opacity,visibility' })
    }
  }, [reduced, rootRef, delay])
}
