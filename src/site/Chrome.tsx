import { useEffect, useRef, useState, type ReactNode, type Ref } from 'react'
import { fontsReady, fx } from '../fx/motion'
import { createPixelText, type PixelText } from '../fx/pixelText'
import { whenIntroDone } from '../fx/intro'
import markUrl from '../assets/pac-ai-mark.svg'
import { CONTACT_EMAIL, CTA, INSTAGRAM, LINKEDIN, YEAR } from './content'
import { PAGES, linkHandler, type PagePath } from './routes'

type Navigate = (to: PagePath) => void

/** fired on window when a page transition starts */
export const NAVIGATE_EVENT = 'pac:navigate'

/** An in-site link that runs the page transition on a plain click. */
export function NavLink({
  to,
  onNavigate,
  className,
  children,
  ...rest
}: {
  to: PagePath
  onNavigate: Navigate
  className?: string
  children: ReactNode
  'data-magnetic'?: string
  'data-cursor'?: string
  'aria-current'?: 'page'
}) {
  return (
    <a href={to} className={className} onClick={linkHandler(to, onNavigate)} {...rest}>
      {children}
    </a>
  )
}

/** Text that rolls up to a copy of itself on hover. */
export function Roll({ children }: { children: string }) {
  return (
    <span className="roll" data-text={children}>
      <span>{children}</span>
    </span>
  )
}

/** Fixed header: brand, page links, a call to action and (on small screens) the menu button. Hides while scrolling down. */
export function Header({
  current,
  onNavigate,
  menuButton,
  reduced,
}: {
  current: PagePath
  onNavigate: Navigate
  menuButton: ReactNode
  reduced: boolean
}) {
  const [hidden, setHidden] = useState(false)
  const [solid, setSolid] = useState(false)
  const nameRef = useRef<HTMLSpanElement>(null)

  // "Pac AI" pixelates as the intro lifts, on every page change, and when hovered
  useEffect(() => {
    const name = nameRef.current
    if (reduced || !name) return
    let px: PixelText | null = null
    let dead = false
    let offIntro = () => {}
    const onNavigateStart = () => px?.reveal(0.12)
    // hovering the logo bursts the name into pixels and back (at most every 1.5s)
    let nextHover = 0
    const onEnter = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || performance.now() < nextHover) return
      nextHover = performance.now() + 1500
      px?.reveal(0)
    }
    const brand = name.parentElement
    brand?.addEventListener('pointerenter', onEnter)
    fontsReady.then(() => {
      if (dead) return
      px = createPixelText(name, { startVisible: true, stagger: 0.06, speed: 0.9, blockScale: 2.8 })
      // bursts as the intro lifts (or right away when there is no intro)
      offIntro = whenIntroDone(() => px?.reveal(0.4))
    })
    window.addEventListener(NAVIGATE_EVENT, onNavigateStart)
    return () => {
      dead = true
      offIntro()
      window.removeEventListener(NAVIGATE_EVENT, onNavigateStart)
      brand?.removeEventListener('pointerenter', onEnter)
      px?.destroy()
    }
  }, [reduced])

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setSolid(y > 40)
      setHidden(y > last && y > 240)
      last = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [current])

  return (
    <header className="hdr" data-hidden={hidden || undefined} data-solid={solid || undefined}>
      <NavLink to="/" onNavigate={onNavigate} className="hdr__brand" data-magnetic="0.25" aria-current={current === '/' ? 'page' : undefined}>
        <img className="hdr__mark" src={markUrl} alt="" width="36" height="36" />
        <span ref={nameRef} className="hdr__name">
          Pac AI
        </span>
      </NavLink>
      <nav className="hdr__nav" aria-label="Main">
        {PAGES.map((p) => (
          <NavLink
            key={p.path}
            to={p.path}
            onNavigate={onNavigate}
            className="hdr__link"
            aria-current={current === p.path ? 'page' : undefined}
          >
            <Roll>{p.title}</Roll>
          </NavLink>
        ))}
      </nav>
      <NavLink to="/contact" onNavigate={onNavigate} className="btn btn--small btn--cta hdr__cta" data-magnetic="0.3">
        <Roll>Start a project</Roll>
        <span className="btn__arrow" aria-hidden="true">
          →
        </span>
      </NavLink>
      {menuButton}
    </header>
  )
}

export function MenuButton({ ref, isOpen, onOpen }: { ref?: Ref<HTMLButtonElement>; isOpen: boolean; onOpen: () => void }) {
  return (
    <button
      ref={ref}
      type="button"
      className="menu-btn"
      aria-label="Open menu"
      aria-haspopup="dialog"
      aria-expanded={isOpen}
      aria-controls="site-menu"
      onClick={onOpen}
    >
      <i />
      <i />
    </button>
  )
}

/** Big closing call to action plus the footer; shared by every page. */
export function Finale({ onNavigate }: { onNavigate: Navigate }) {
  return (
    <>
      <section className="finale" aria-labelledby="finale-title">
        <p className="eyebrow" data-reveal>
          <span className="eyebrow__dot" /> Next step
        </p>
        <h2 id="finale-title" className="finale__title">
          <span className="finale__line" data-pixel>
            {CTA.lines[0]}
          </span>
          <span className="finale__line finale__line--accent" data-pixel>
            {CTA.lines[1]}
          </span>
        </h2>
        <div data-reveal>
          <NavLink to="/contact" onNavigate={onNavigate} className="orb" data-magnetic="0.45" data-cursor="Yo Pac" data-cursor-tone="dark">
            <span className="orb__text">{CTA.button}</span>
            <span className="orb__arrow" aria-hidden="true">
              →
            </span>
          </NavLink>
        </div>
      </section>

      <footer className="ftr">
        <p className="ftr__brand">Pac AI</p>
        <nav className="ftr__nav" aria-label="Footer">
          <NavLink to="/" onNavigate={onNavigate}>
            <Roll>Home</Roll>
          </NavLink>
          {PAGES.map((p) => (
            <NavLink key={p.path} to={p.path} onNavigate={onNavigate}>
              <Roll>{p.title}</Roll>
            </NavLink>
          ))}
          <a className="ftr__social" href={INSTAGRAM.url} target="_blank" rel="noopener noreferrer">
            <Roll>{`Instagram ${INSTAGRAM.handle}`}</Roll>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a className="ftr__social" href={LINKEDIN.url} target="_blank" rel="noopener noreferrer">
            <Roll>LinkedIn</Roll>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a className="ftr__social" href={`mailto:${CONTACT_EMAIL}`}>
            <Roll>{CONTACT_EMAIL}</Roll>
          </a>
        </nav>
        <p className="ftr__meta">© {YEAR} Pac AI. Imagine more, build smarter.</p>
        <button type="button" className="ftr__top" onClick={() => (fx.lenis ? fx.lenis.scrollTo(0) : window.scrollTo({ top: 0 }))}>
          <Roll>Back to top ↑</Roll>
        </button>
      </footer>
    </>
  )
}

/** Thin progress bar along the top edge. */
export function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const bar = barRef.current
    if (!bar) return
    let raf = 0
    const update = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
  return <div ref={barRef} className="progress" aria-hidden="true" />
}
