/**
 * The intro loader plays once per visitor. After that (or once it is skipped)
 * the site opens straight onto the page. Parts of the page that wait for the
 * intro (the header's "Pac AI" burst) listen for it to finish here.
 */
const KEY = 'pacai:intro-seen'
export const INTRO_DONE_EVENT = 'pac:intro-done'

let done = false

/** true when this browser has already seen the intro (storage can be blocked: then play it) */
export function introSeenBefore(): boolean {
  try {
    return localStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

/** the intro has finished or been skipped: remember it and tell whoever is waiting */
export function markIntroDone() {
  if (done) return
  done = true
  try {
    localStorage.setItem(KEY, '1')
  } catch {
    /* private mode: it just plays again next visit */
  }
  window.dispatchEvent(new Event(INTRO_DONE_EVENT))
}

/** run `cb` once the intro is done (right away if it already is); returns an unsubscribe */
export function whenIntroDone(cb: () => void): () => void {
  if (done) {
    cb()
    return () => {}
  }
  const handler = () => cb()
  window.addEventListener(INTRO_DONE_EVENT, handler, { once: true })
  return () => window.removeEventListener(INTRO_DONE_EVENT, handler)
}
