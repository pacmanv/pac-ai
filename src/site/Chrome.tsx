import { Fragment, useEffect, useState, type ReactNode } from 'react'
import mark from '../assets/brand/mark.webp'
import { CONTACT, CONTACT_EMAIL, INSTAGRAM, LINKEDIN, YEAR } from './content'
import { NAV, linkHandler, type PagePath } from './routes'

export type Navigate = (to: PagePath) => void

/** An in-site link that runs the page transition on a plain click. */
export function NavLink({
  to,
  onNavigate,
  className,
  children,
  current,
}: {
  to: PagePath
  onNavigate: Navigate
  className?: string
  children: ReactNode
  current?: boolean
}) {
  return (
    <a href={to} className={className} onClick={linkHandler(to, onNavigate)} aria-current={current ? 'page' : undefined}>
      {children}
    </a>
  )
}

/** The one icon the site uses. `out` points up and to the right, for links that leave. */
export function Arrow({ direction = 'right' }: { direction?: 'right' | 'down' | 'out' }) {
  const turn = { right: 0, down: 90, out: -45 }[direction]
  return (
    <svg className="arrow" viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" style={{ rotate: `${turn}deg` }}>
      <path d="M1 10h17M11 3l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.25" />
    </svg>
  )
}

/**
 * The display face's f runs into the dot of a following i. Tight tracking turns the ligature
 * off, so that one pair gets its room back.
 */
export function Kerned({ children }: { children: string }) {
  const [first, ...rest] = children.split('fi')
  return (
    <>
      {first}
      {rest.map((part, i) => (
        <Fragment key={i}>
          <span className="kern-fi">f</span>i{part}
        </Fragment>
      ))}
    </>
  )
}

/** Lines of display type that slide out from behind a cut edge. */
export function Cut({ lines }: { lines: readonly string[] }) {
  return (
    <>
      {lines.map((line, i) => (
        <span className="cut" data-cut key={line} style={{ '--line': i }}>
          <span className="cut__type">
            <Kerned>{line}</Kerned>
            {i < lines.length - 1 ? ' ' : ''}
          </span>
        </span>
      ))}
    </>
  )
}

export function NewTab() {
  return <span className="sr-only"> (opens in a new tab)</span>
}

export function Header({ current, onNavigate }: { current: PagePath; onNavigate: Navigate }) {
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="header" data-solid={solid || current === '/about' || undefined} data-over-logo={current === '/' || undefined}>
      <NavLink to="/" onNavigate={onNavigate} className="header__brand" current={current === '/'}>
        <img src={mark} alt="PacOS" width="40" height="40" />
        <span aria-hidden="true">PacOS</span>
      </NavLink>
      <nav className="header__nav" aria-label="Main">
        {NAV.map((p) => (
          <NavLink key={p.path} to={p.path} onNavigate={onNavigate} className="header__link" current={current === p.path}>
            {p.label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}

/** Closing call to action for pages that don't carry the contact form themselves. */
export function Closing({ onNavigate }: { onNavigate: Navigate }) {
  return (
    <section className="closing" aria-labelledby="closing-title">
      <h2 id="closing-title" className="display display--xl">
        <Cut lines={CONTACT.title} />
      </h2>
      <NavLink to="/contact" onNavigate={onNavigate} className="btn btn--lime">
        <span>Let’s build something</span>
        <Arrow />
      </NavLink>
    </section>
  )
}

export function Footer({ onNavigate }: { onNavigate: Navigate }) {
  return (
    <footer className="footer">
      <p>© {YEAR} PacOS</p>
      <nav aria-label="Footer">
        {NAV.map((p) => (
          <NavLink key={p.path} to={p.path} onNavigate={onNavigate} className="link">
            {p.label}
          </NavLink>
        ))}
        <a className="link" href={INSTAGRAM.url} target="_blank" rel="noopener noreferrer">
          Instagram
          <NewTab />
        </a>
        <a className="link" href={LINKEDIN.url} target="_blank" rel="noopener noreferrer">
          LinkedIn
          <NewTab />
        </a>
        <a className="link" href={`mailto:${CONTACT_EMAIL}`}>
          Email
        </a>
      </nav>
    </footer>
  )
}
