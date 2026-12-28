import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import type { ShaderField } from './ShaderField'

gsap.registerPlugin(ScrollTrigger, SplitText)

/** The backdrop, shared so pages can make it react without prop-drilling. */
export const fx: { field: ShaderField | null } = { field: null }

export function scrollToTop(immediate = true) {
  const smooth = !immediate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'instant' })
}

/** Hold the page still behind the intro and the full-screen menu. */
export function lockScroll(locked: boolean) {
  document.documentElement.classList.toggle('is-locked', locked)
}

/** Resolves once the web fonts are in, so pixel text is drawn with the real letters. */
// `document.fonts.ready` alone resolves at once if the downloads haven't started yet (common on a
// slow phone connection), so ask for the face the effects measure explicitly. Capped at 3.5 s so a
// font that never arrives can't hold the page hostage.
export const fontsReady: Promise<unknown> =
  typeof document !== 'undefined' && document.fonts
    ? Promise.race([
        document.fonts.load('expanded 750 100px "Archivo Variable"').then(() => document.fonts.ready),
        new Promise((resolve) => setTimeout(resolve, 3500)),
      ]).catch(() => undefined)
    : Promise.resolve()
