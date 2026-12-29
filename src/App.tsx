import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { Analytics } from '@vercel/analytics/react'
import { bindMotion, REDUCED_MOTION } from './fx/motion'
import Home from './pages/Home'
import Projects from './pages/Projects'
import About from './pages/About'
import Contact from './pages/Contact'
import { Footer, Header } from './site/Chrome'
import { pageFor, toPagePath, type PagePath } from './site/routes'

const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

/** The site shell: a small history router over four pages, with a shutter transition between them. */
export default function App({ initialPath }: { initialPath: PagePath }) {
  const [path, setPath] = useState<PagePath>(initialPath)
  const mainRef = useRef<HTMLElement>(null)
  const shownRef = useRef(path)

  // Back and forward restore the scroll position saved on the way out.
  useEffect(() => {
    window.history.scrollRestoration = 'manual'
    const saved = (window.history.state as { y?: number } | null)?.y
    if (saved) window.scrollTo(0, saved)
    // unknown paths render the landing page; make the address bar agree
    if (toPagePath(window.location.pathname) === '/' && window.location.pathname !== '/') window.history.replaceState(null, '', '/')
    const save = () => window.history.replaceState({ ...window.history.state, y: window.scrollY }, '')
    window.addEventListener('pagehide', save)
    return () => window.removeEventListener('pagehide', save)
  }, [])

  useBrowserLayoutEffect(() => {
    document.title = pageFor(path).title
    return mainRef.current ? bindMotion(mainRef.current) : undefined
  }, [path])

  const show = useCallback((to: PagePath, y: number) => {
    const swap = () => {
      flushSync(() => setPath(to))
      shownRef.current = to
      window.scrollTo({ top: y, behavior: 'instant' })
      mainRef.current?.focus({ preventScroll: true })
    }
    if (!document.startViewTransition || window.matchMedia(REDUCED_MOTION).matches) swap()
    else document.startViewTransition(swap)
  }, [])

  const navigate = useCallback(
    (to: PagePath) => {
      if (to === shownRef.current && !window.location.hash) {
        window.scrollTo({ top: 0 })
        return
      }
      window.history.replaceState({ y: window.scrollY }, '')
      window.history.pushState(null, '', to)
      show(to, 0)
    },
    [show],
  )

  useEffect(() => {
    const onPop = (e: PopStateEvent) => {
      const to = toPagePath(window.location.pathname)
      const y = (e.state as { y?: number } | null)?.y
      if (to !== shownRef.current) show(to, y ?? 0)
      else if (y !== undefined) window.scrollTo({ top: y })
      else if (window.location.hash) document.querySelector(window.location.hash)?.scrollIntoView()
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [show])

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header current={path} onNavigate={navigate} />
      <main ref={mainRef} id="main" tabIndex={-1} key={path}>
        {path === '/' && <Home onNavigate={navigate} />}
        {path === '/portfolio' && <Projects onNavigate={navigate} />}
        {path === '/about' && <About onNavigate={navigate} />}
        {path === '/contact' && <Contact />}
      </main>
      <Footer onNavigate={navigate} />

      {/* Vercel Web Analytics: one page view per page, reported on every in-site navigation */}
      <Analytics route={path} path={path} />
    </>
  )
}
