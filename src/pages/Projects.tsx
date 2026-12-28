import { useRef } from 'react'
import { usePageFx } from '../fx/usePageFx'
import { ArrowOut, Finale } from '../site/Chrome'
import { PROJECTS_PAGE } from '../site/content'
import { PROJECTS, type Project } from '../site/projects'
import type { PagePath } from '../site/routes'

function hostOf(url: string): string {
  return new URL(url).host.replace(/^www\./, '')
}

/** The full portfolio: one large row per project. */
export default function Projects({ onNavigate, reduced, delay }: { onNavigate: (to: PagePath) => void; reduced: boolean; delay: number }) {
  const rootRef = useRef<HTMLElement>(null)

  usePageFx(rootRef, reduced, delay)

  return (
    <main ref={rootRef} id="main" className="page">
      <header className="phead">
        <h1 className="phead__title" data-pixel="now">
          {PROJECTS_PAGE.title}
        </h1>
        <p className="phead__lead">{PROJECTS_PAGE.lead}</p>
      </header>

      <ul className="plist">
        {PROJECTS.map((p, i) => (
          <ProjectRow key={p.id} project={p} eager={i === 0} />
        ))}
      </ul>

      <Finale onNavigate={onNavigate} />
    </main>
  )
}

function ProjectRow({ project, eager }: { project: Project; eager: boolean }) {
  const titleId = `project-${project.id}`
  const external = project.url && !project.internal
  return (
    <li>
      <article className="prow" aria-labelledby={titleId}>
        <div className="prow__media">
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
        <div className="prow__text">
          <h2 id={titleId} className="prow__title">
            {project.title}
          </h2>
          <p className="prow__summary">{project.summary}</p>
          {project.builtWith && <p className="prow__built">Built with {project.builtWith}.</p>}
          {project.url && (
            <a
              className="btn btn--ghost"
              href={project.url}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
            >
              {project.linkLabel ?? (external ? `Visit ${hostOf(project.url)}` : 'Open')}
              {external && <ArrowOut />}
              {external && <span className="sr-only"> (opens in a new tab)</span>}
            </a>
          )}
          {project.note && <p className="prow__note">{project.note}</p>}
        </div>
      </article>
    </li>
  )
}
