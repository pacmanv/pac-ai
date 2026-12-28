import { Arrow, Closing, Cut, NewTab, type Navigate } from '../site/Chrome'
import { WORK } from '../site/content'
import { PROJECTS } from '../site/projects'
import { frameRatio, linkLabel, projectLink, Screenshot } from '../site/Work'

/** Every project, with the full story. Pictures alternate sides and sit on a shared baseline grid. */
export default function Projects({ onNavigate }: { onNavigate: Navigate }) {
  return (
    <>
      <header className="page-head">
        <h1 className="display display--xl">
          <Cut lines={['The work']} />
        </h1>
        <p className="head__lead">{WORK.lead}</p>
        <nav aria-label="Projects on this page" className="page-head__index">
          <ul>
            {PROJECTS.map((p) => (
              <li key={p.id}>
                <a className="link" href={`#${p.id}`}>
                  {p.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <div className="entries">
        {PROJECTS.map((p, i) => (
          <article key={p.id} id={p.id} className="entry" data-wide={p.image.width / p.image.height > 1.5 || undefined} aria-labelledby={`${p.id}-title`}>
            <a className="entry__shot" {...projectLink(p)} tabIndex={-1} aria-hidden="true" data-cut data-scrub="through" style={{ aspectRatio: frameRatio(p) }}>
              <Screenshot shot={p.image} alt="" sizes="(max-width: 760px) 100vw, 50vw" pixelated={p.pixelated} eager={i === 0} />
            </a>
            <div className="entry__text">
              <h2 id={`${p.id}-title`} className="display display--m">
                {p.title}
              </h2>
              <p className="entry__kind">{p.kind}</p>
              <p>{p.summary}</p>
              <p className="entry__made">{p.tags.join(', ')}</p>
              <p className="entry__go">
                <a className="btn" {...projectLink(p)}>
                  <span>
                    {linkLabel(p)}
                    {!p.internal && <NewTab />}
                  </span>
                  <Arrow direction={p.internal ? 'right' : 'out'} />
                </a>
                {p.note && <span className="entry__note">{p.note}</span>}
              </p>
            </div>
          </article>
        ))}
      </div>
      <Closing onNavigate={onNavigate} />
    </>
  )
}
