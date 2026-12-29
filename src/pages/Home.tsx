import portrait from '../assets/pac-portrait.webp'
import { Approach } from '../site/Approach'
import { Build } from '../site/Build'
import { Cut, NavLink, type Navigate } from '../site/Chrome'
import { Conversation } from '../site/ContactForm'
import { ABOUT } from '../site/content'
import { Hero } from '../site/Hero'
import { Work } from '../site/Work'

export default function Home({ onNavigate }: { onNavigate: Navigate }) {
  return (
    <>
      <Hero />
      <Work onNavigate={onNavigate} />
      <Build onNavigate={onNavigate} />
      <Approach />
      <section className="human" aria-labelledby="human-title">
        <figure className="human__photo" data-cut data-scrub="through">
          <img src={portrait} alt="Pac, smiling, in a navy blazer and white shirt" width="720" height="1080" loading="lazy" decoding="async" />
        </figure>
        <div className="human__text">
          <h2 id="human-title" className="display display--l">
            <Cut lines={['Hey,', 'I’m Pac.']} />
          </h2>
          <p className="human__lead">{ABOUT.lead}</p>
          <p>{ABOUT.short}</p>
          <p>
            <NavLink to="/about" onNavigate={onNavigate} className="link link--strong">
              {ABOUT.more}
            </NavLink>
          </p>
        </div>
      </section>
      <Conversation as="h2" />
    </>
  )
}
