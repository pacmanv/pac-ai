import { useRef, type ReactNode } from 'react'
import { usePageFx } from '../fx/usePageFx'
import { Finale } from '../site/Chrome'
import portrait from '../assets/pac-portrait.webp'
import { ABOUT, LINKEDIN } from '../site/content'
import type { PagePath } from '../site/routes'

/** Renders **double-asterisk** spans in a content string as <strong>. */
function rich(text: string): ReactNode[] {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))
}

export default function About({ onNavigate, reduced, delay }: { onNavigate: (to: PagePath) => void; reduced: boolean; delay: number }) {
  const rootRef = useRef<HTMLElement>(null)

  usePageFx(rootRef, reduced, undefined, delay)

  return (
    <main ref={rootRef} id="main" className="page page--inner">
      <header className="phead">
        <p className="eyebrow" data-reveal>
          <span className="eyebrow__dot" /> About
        </p>
        <h1 className="phead__title">
          <span className="phead__line" data-pixel="now">
            {ABOUT.title[0]}
          </span>
          <span className="phead__line phead__line--accent" data-pixel="now">
            {ABOUT.title[1]}
          </span>
        </h1>
        <p className="phead__lead about__lead" data-reveal>
          {ABOUT.lead}
        </p>
      </header>

      <section className="about" aria-label="My story">
        <aside className="about__aside">
          <figure className="about__portrait" data-reveal>
            <img src={portrait} alt="Pac, smiling, in a navy blazer and white shirt" width="720" height="1080" decoding="async" />
          </figure>
          <a className="btn btn--ghost about__linkedin" href={LINKEDIN.url} target="_blank" rel="noopener noreferrer" data-magnetic="0.25" data-reveal>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.6 8.65 21 11.2 21 14.5V21h-4v-5.8c0-1.4-.03-3.2-1.95-3.2-1.95 0-2.25 1.52-2.25 3.1V21H9z" /></svg>
            Connect on LinkedIn
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </aside>
        <div className="about__body">
          {ABOUT.body.map((para) => (
            <p key={para} className={para.includes('**') ? 'about__callout' : undefined} data-reveal>
              {rich(para)}
            </p>
          ))}
        </div>
        <div className="about__rolescol" aria-hidden="true">
          <p className="eyebrow">
            <span className="eyebrow__dot" /> My story
          </p>
          <ul className="about__roles">
            {ABOUT.roles.map((role) => (
              <li key={role}>{role}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="tagline" aria-label="In short">
        <p className="tagline__text">
          {ABOUT.tagline.map((line, i) => (
            <span key={line} className={`tagline__line${i === ABOUT.tagline.length - 1 ? ' tagline__line--accent' : ''}`} data-pixel>
              {line}
            </span>
          ))}
        </p>
      </section>

      <Finale onNavigate={onNavigate} />
    </main>
  )
}
