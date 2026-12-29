import type { Project, Shot } from './projects'
import { projectById } from './projects'
import { WORK } from './content'
import { Arrow, Cut, NavLink, NewTab, type Navigate } from './Chrome'

export function Screenshot({ shot, alt, sizes, pixelated, eager }: { shot: Shot; alt: string; sizes: string; pixelated?: boolean; eager?: boolean }) {
  return (
    <img
      src={shot.src}
      srcSet={shot.small ? `${shot.small} 800w, ${shot.src} ${shot.width}w` : undefined}
      sizes={shot.small ? sizes : undefined}
      alt={alt}
      width={shot.width}
      height={shot.height}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      data-pixelated={pixelated || undefined}
    />
  )
}

/** Props for a link to a project: its own page here, or a new tab elsewhere. */
export function projectLink(project: Project) {
  return project.internal ? { href: project.url } : { href: project.url, target: '_blank', rel: 'noopener noreferrer' }
}

export function linkLabel(project: Project): string {
  return project.linkLabel ?? `Visit ${new URL(project.url!).hostname.replace(/^www\./, '')}`
}

/** One project: screenshot on one side, words on the other. Every picture is the same size. */
function Feature({ id }: { id: string }) {
  const project = projectById(id)
  return (
    <article className="feature">
      <a className="feature__shot" {...projectLink(project)} tabIndex={-1} aria-hidden="true" data-cut>
        <Screenshot shot={project.image} alt="" sizes="(max-width: 760px) 92vw, 45vw" pixelated={project.pixelated} />
      </a>
      <div className="feature__slab">
        <h3 className="display display--m">
          <a {...projectLink(project)}>
            {project.title}
            {!project.internal && <NewTab />}
          </a>
        </h3>
        <p className="feature__problem">{project.problem}</p>
        <p>
          {project.short} {project.pixelated && `${project.note}.`}
        </p>
        <p className="feature__go" aria-hidden="true">
          <span>{linkLabel(project)}</span>
          <Arrow direction={project.internal ? 'right' : 'out'} />
        </p>
      </div>
    </article>
  )
}

/** The remaining projects as rows. */
function Drawer({ id }: { id: string }) {
  const project = projectById(id)
  return (
    <li>
      <a className="drawer" {...projectLink(project)}>
        <span className="drawer__title display display--s">
          {project.title}
          {!project.internal && <NewTab />}
        </span>
        <span className="drawer__text">
          {project.short} {project.pixelated && `${project.note}.`}
        </span>
        <span className="drawer__shot">
          <Screenshot shot={project.image} alt="" sizes="22rem" pixelated={project.pixelated} />
        </span>
      </a>
    </li>
  )
}

export function Work({ onNavigate }: { onNavigate: Navigate }) {
  return (
    <section id="work" className="work" aria-labelledby="work-title">
      <header className="head" data-scrub="through">
        <h2 id="work-title" className="display display--l">
          <Cut lines={[WORK.title]} />
        </h2>
        <p className="head__lead">{WORK.lead}</p>
      </header>

      <Feature id="dads-story-lab" />
      <Feature id="feeling-wheel-for-men" />
      <Feature id="boutique-storefront" />
      <Feature id="kaiju-stomp" />

      <ul className="drawers">
        <Drawer id="roast-my-bmw" />
        <Drawer id="pacamp" />
      </ul>
      <p className="work__more">
        <NavLink to="/portfolio" onNavigate={onNavigate} className="link link--strong">
          {WORK.more}
        </NavLink>
      </p>
    </section>
  )
}
