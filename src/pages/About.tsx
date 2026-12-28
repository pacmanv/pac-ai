import { useRef } from 'react'
import { usePageFx } from '../fx/usePageFx'
import { ArrowOut, Finale } from '../site/Chrome'
import portrait from '../assets/pac-portrait.webp'
import { ABOUT, LINKEDIN } from '../site/content'
import type { PagePath } from '../site/routes'

export default function About({ onNavigate, reduced, delay }: { onNavigate: (to: PagePath) => void; reduced: boolean; delay: number }) {
  const rootRef = useRef<HTMLElement>(null)

  usePageFx(rootRef, reduced, delay)

  return (
    <main ref={rootRef} id="main" className="page">
      <div className="about">
        <h1 className="about__title">
          {ABOUT.title.map((line) => (
            <span key={line} className="phead__line" data-pixel="now">
              {line}
            </span>
          ))}
        </h1>
        <img
          className="about__portrait"
          src={portrait}
          alt="Pac, smiling, in a navy blazer and white shirt"
          width="720"
          height="1080"
          decoding="async"
        />
        <div className="about__body">
          {ABOUT.body.map((para) => (
            <p key={para}>{para}</p>
          ))}
          <a className="btn btn--ghost" href={LINKEDIN.url} target="_blank" rel="noopener noreferrer">
            Connect on LinkedIn
            <ArrowOut />
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </div>

      <Finale onNavigate={onNavigate} />
    </main>
  )
}
