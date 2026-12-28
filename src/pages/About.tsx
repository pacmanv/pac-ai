import portrait from '../assets/pac-portrait.webp'
import { Closing, Cut, NewTab, type Navigate } from '../site/Chrome'
import { ABOUT, LINKEDIN } from '../site/content'
import { projectById } from '../site/projects'
import { projectLink, Screenshot } from '../site/Work'

const MADE = ['dads-story-lab', 'feeling-wheel-for-men', 'kaiju-stomp']

export default function About({ onNavigate }: { onNavigate: Navigate }) {
  return (
    <>
      <section className="about" aria-labelledby="about-title">
        <figure className="about__photo">
          <img src={portrait} alt="Pac, smiling, in a navy blazer and white shirt" width="720" height="1080" />
        </figure>
        <h1 id="about-title" className="about__title display display--xl">
          <Cut lines={['Hey,', 'I’m Pac.']} />
        </h1>
        <div className="about__text">
          <p className="human__lead">{ABOUT.lead}</p>
          {ABOUT.body.map((para) => (
            <p key={para}>{para}</p>
          ))}
          <p>
            <a className="link link--strong" href={LINKEDIN.url} target="_blank" rel="noopener noreferrer">
              Connect on LinkedIn
              <NewTab />
            </a>
          </p>
        </div>
      </section>

      <section className="made" aria-labelledby="made-title">
        <h2 id="made-title" className="display display--l">
          <Cut lines={[ABOUT.made]} />
        </h2>
        <ul>
          {MADE.map(projectById).map((p) => (
            <li key={p.id}>
              <a {...projectLink(p)}>
                <span className="made__shot" data-cut>
                  <Screenshot shot={p.image} alt="" sizes="(max-width: 760px) 100vw, 34vw" pixelated={p.pixelated} />
                </span>
                <span className="display display--s">
                  {p.title}
                  {!p.internal && <NewTab />}
                </span>
              </a>
              <p>{p.short}</p>
            </li>
          ))}
        </ul>
      </section>
      <Closing onNavigate={onNavigate} />
    </>
  )
}
