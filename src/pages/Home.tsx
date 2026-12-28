import { useRef } from 'react'
import { usePageFx } from '../fx/usePageFx'
import { ArrowOut, Finale, NavLink } from '../site/Chrome'
import { HERO, HOME_PROJECTS, PROCESS } from '../site/content'
import { PROJECTS, type Project } from '../site/projects'
import type { PagePath } from '../site/routes'

/** The projects come straight after the headline: the work is the pitch. */
export default function Home({ onNavigate, reduced, delay }: { onNavigate: (to: PagePath) => void; reduced: boolean; delay: number }) {
  const rootRef = useRef<HTMLElement>(null)

  usePageFx(rootRef, reduced, delay)

  return (
    <main ref={rootRef} id="main" className="page">
      <section className="hero" aria-labelledby="hero-title">
        <h1 id="hero-title" className="hero__title">
          {HERO.lines.map((line) => (
            <span key={line} className="hero__line" data-pixel="now">
              {line}
            </span>
          ))}
        </h1>
        <div className="hero__foot">
          <p className="hero__intro">{HERO.intro}</p>
          <NavLink to="/contact" onNavigate={onNavigate} className="btn btn--accent btn--large">
            {HERO.primary}
          </NavLink>
        </div>
      </section>

      <section className="work" aria-labelledby="work-title">
        <div className="work__head">
          <h2 id="work-title" className="work__title">
            {HOME_PROJECTS.title}
          </h2>
          <NavLink to="/portfolio" onNavigate={onNavigate} className="link">
            {HOME_PROJECTS.all}
          </NavLink>
        </div>
        <ul className="work__grid">
          {PROJECTS.map((p, i) => (
            <WorkItem key={p.id} project={p} eager={i < 2} />
          ))}
        </ul>
      </section>

      <section className="process" aria-labelledby="process-title">
        <h2 id="process-title" className="process__title">
          {PROCESS.title}
        </h2>
        <ol className="process__steps">
          {PROCESS.steps.map((step) => (
            <li key={step.title} className="step">
              <h3 className="step__title">{step.title}</h3>
              <p className="step__body">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <Finale onNavigate={onNavigate} />
    </main>
  )
}

function WorkItem({ project, eager }: { project: Project; eager: boolean }) {
  const external = project.url && !project.internal
  return (
    <li className="witem">
      <a href={project.url} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
        <div className="witem__media">
          <img
            className={project.pixelated ? 'is-pixel' : undefined}
            src={project.image}
            alt={project.imageAlt}
            width={project.width}
            height={project.height}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
          />
        </div>
        <h3 className="witem__title">
          {project.title}
          {external && <ArrowOut />}
        </h3>
        <p className="witem__summary">{project.short}</p>
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    </li>
  )
}
