import { useState } from 'react'
import { BUILD, type Service } from './content'
import { projectById } from './projects'
import { projectLink } from './Work'
import { Arrow, Cut, NavLink, NewTab, type Navigate } from './Chrome'

function Row({ service, open, onToggle, onNavigate }: { service: Service; open: boolean; onToggle: (button: HTMLElement) => void; onNavigate: Navigate }) {
  const { id, title, purpose, uses, related, note, noteLink } = service
  return (
    <li className="row" data-open={open || undefined}>
      <h3 className="row__head">
        <button type="button" id={`row-${id}`} aria-expanded={open} aria-controls={`panel-${id}`} onClick={(e) => onToggle(e.currentTarget)}>
          <span className="row__key" aria-hidden="true" />
          <span className="row__title">{title}</span>
          <svg className="row__sign" viewBox="0 0 20 20" width="28" height="28" aria-hidden="true">
            <path d="M0 10h20" stroke="currentColor" strokeWidth="2.25" />
            <path className="row__post" d="M10 0v20" stroke="currentColor" strokeWidth="2.25" />
          </svg>
        </button>
      </h3>
      <div className="row__panel" id={`panel-${id}`} role="region" aria-labelledby={`row-${id}`} inert={!open}>
        <div className="row__clip">
          <div className="row__body">
            <p className="row__purpose">{purpose}</p>
            <div>
              <h4>Useful for</h4>
              <ul className="row__uses">
                {uses.map((use) => (
                  <li key={use}>{use}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4>{related.length ? 'Related work' : 'Where to look'}</h4>
              {related.map((projectId) => {
                const project = projectById(projectId)
                return (
                  <p key={projectId}>
                    <a className="link link--strong" {...projectLink(project)}>
                      {project.title}
                      {!project.internal && <NewTab />}
                    </a>
                  </p>
                )
              })}
              {note && <p className="row__note">{note}</p>}
              {noteLink && (
                <p>
                  <NavLink to={noteLink.to} onNavigate={onNavigate} className="link link--strong">
                    {noteLink.label} <Arrow />
                  </NavLink>
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </li>
  )
}

/**
 * Opening a row closes the one above it, which would pull the tapped title off a phone screen.
 * Hold the title where it was tapped until the panels settle, unless the visitor starts scrolling.
 */
function holdInPlace(el: HTMLElement) {
  const top = el.getBoundingClientRect().top
  const end = performance.now() + 700
  const stop = new AbortController()
  for (const type of ['wheel', 'touchmove', 'keydown']) window.addEventListener(type, () => stop.abort(), { signal: stop.signal, passive: true })
  const step = () => {
    if (stop.signal.aborted) return
    const moved = el.getBoundingClientRect().top - top
    if (Math.abs(moved) >= 1) window.scrollBy({ top: moved, behavior: 'instant' })
    if (performance.now() < end) requestAnimationFrame(step)
    else stop.abort()
  }
  requestAnimationFrame(step)
}

/** Services as an index: one row open at a time, the first open to show how it works. */
export function Build({ onNavigate }: { onNavigate: Navigate }) {
  const [open, setOpen] = useState<string | null>(BUILD.services[0].id)
  return (
    <section id="build" className="build" aria-labelledby="build-title">
      <header className="head" data-scrub="through">
        <h2 id="build-title" className="display display--l">
          <Cut lines={[BUILD.title]} />
        </h2>
        <p className="head__lead">{BUILD.lead}</p>
      </header>
      <ul className="rows">
        {BUILD.services.map((s) => (
          <Row
            key={s.id}
            service={s}
            open={open === s.id}
            onToggle={(button) => {
              holdInPlace(button)
              setOpen(open === s.id ? null : s.id)
            }}
            onNavigate={onNavigate}
          />
        ))}
      </ul>
    </section>
  )
}
