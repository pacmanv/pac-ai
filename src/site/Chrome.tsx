import { useEffect, useRef, useState, type ReactNode, type Ref } from 'react'
import { fontsReady, scrollToTop } from '../fx/motion'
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
  'aria-current'?: 'page'
}) {
  return (
    <a href={to} className={className} onClick={linkHandler(to, onNavigate)} {...rest}>
      {children}
    </a>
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
      <NavLink to="/" onNavigate={onNavigate} className="hdr__brand" aria-current={current === '/' ? 'page' : undefined}>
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
            {p.title}
          </NavLink>
        ))}
      </nav>
      <NavLink to="/contact" onNavigate={onNavigate} className="btn btn--small btn--accent hdr__cta">
        Start a project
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

/** Arrow for links that open another site. */
export function ArrowOut() {
  return (
    <svg className="arrow-out" aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M3 11 11 3M4.5 3H11v6.5" />
    </svg>
  )
}

/** Closing call to action plus the footer; shared by every page. */
export function Finale({ onNavigate }: { onNavigate: Navigate }) {
  return (
    <>
      <section className="finale" aria-labelledby="finale-title">
        <h2 id="finale-title" className="finale__title">
          <span className="finale__line" data-pixel>
            {CTA.lines[0]}
          </span>
          <span className="finale__line" data-pixel>
            {CTA.lines[1]}
          </span>
        </h2>
        {/* the label rolls over to a hello on hover */}
        <NavLink to="/contact" onNavigate={onNavigate} className="btn btn--dark btn--large">
          <span className="roll" data-text={CTA.hover}>
            <span>{CTA.button}</span>
          </span>
        </NavLink>
      </section>

      <footer className="ftr">
        <nav className="ftr__nav" aria-label="Footer">
          <NavLink to="/" onNavigate={onNavigate}>
            Home
          </NavLink>
          {PAGES.map((p) => (
            <NavLink key={p.path} to={p.path} onNavigate={onNavigate}>
              {p.title}
            </NavLink>
          ))}
        </nav>
        <div className="ftr__nav">
          <a href={INSTAGRAM.url} target="_blank" rel="noopener noreferrer">
            {`Instagram ${INSTAGRAM.handle}`}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={LINKEDIN.url} target="_blank" rel="noopener noreferrer">
            LinkedIn
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </div>
        <p className="ftr__meta">© {YEAR} Pac AI</p>
        <button type="button" className="ftr__top" onClick={() => scrollToTop(false)}>
          Back to top
        </button>
      </footer>
    </>
  )
}
