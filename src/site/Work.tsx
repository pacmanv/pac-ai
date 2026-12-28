import type { Project, Shot } from './projects'
import { projectById } from './projects'
import { WORK } from './content'
import { Arrow, Cut, NavLink, NewTab, type Navigate } from './Chrome'

export function Screenshot({ shot, alt, sizes, pixelated, eager }: { shot: Shot; alt: string; sizes: string; pixelated?: boolean; eager?: boolean }) {
  return (
    <img
      src={shot.src}
      srcSet={shot.small ? `${shot.small} 640w, ${shot.src} ${shot.width}w` : undefined}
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

/**
 * The frame a screenshot sits in. Pictures drift inside their frame, so the frame is 5% shorter
 * than the picture and nothing is lost at the sides. Pixel art stays put and is shown whole.
 */
export function frameRatio({ image, pixelated }: Project): number {
  return (image.width / image.height) * (pixelated ? 1 : 1.05)
}

/** Props for a link to a project: its own page here, or a new tab elsewhere. */
export function projectLink(project: Project) {
  return project.internal ? { href: project.url } : { href: project.url, target: '_blank', rel: 'noopener noreferrer' }
}

export function linkLabel(project: Project): string {
  return project.linkLabel ?? `Visit ${new URL(project.url!).hostname.replace(/^www\./, '')}`
}

/** One large project: the screenshot, and a slab of page that bites into its corner. */
function Feature({ id, layout, sizes }: { id: string; layout: 'left' | 'right' | 'wide' | 'inset'; sizes: string }) {
  const project = projectById(id)
  return (
    <article className={`feature feature--${layout}`}>
      <a className="feature__shot" {...projectLink(project)} tabIndex={-1} aria-hidden="true" data-cut data-scrub="through" style={{ aspectRatio: frameRatio(project) }}>
        <Screenshot shot={project.image} alt="" sizes={sizes} />
      </a>
      <div className="feature__slab">
        <h3 className="display display--m">
          <a {...projectLink(project)}>
            {project.title}
            {!project.internal && <NewTab />}
          </a>
        </h3>
        <p className="feature__problem">{project.problem}</p>
        <p>{project.short}</p>
        <p className="feature__go" aria-hidden="true">
          <span>{linkLabel(project)}</span>
          <Arrow direction={project.internal ? 'right' : 'out'} />
        </p>
      </div>
    </article>
  )
}

/** The remaining projects as rows; the picture opens to its full frame on hover or focus. */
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

      <Feature id="dads-story-lab" layout="left" sizes="(max-width: 760px) 100vw, 62vw" />
      <Feature id="feeling-wheel-for-men" layout="right" sizes="(max-width: 760px) 100vw, 50vw" />
      <Feature id="boutique-storefront" layout="wide" sizes="100vw" />
      <Feature id="pacamp" layout="inset" sizes="(max-width: 760px) 100vw, 44vw" />

      <ul className="drawers">
        <Drawer id="kaiju-stomp" />
        <Drawer id="roast-my-bmw" />
      </ul>
      <p className="work__more">
        <NavLink to="/portfolio" onNavigate={onNavigate} className="link link--strong">
          {WORK.more}
        </NavLink>
      </p>
    </section>
  )
}
