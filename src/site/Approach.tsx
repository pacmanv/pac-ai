import { APPROACH } from './content'
import { Cut, Kerned } from './Chrome'

/**
 * Four beams that slide in along their courses as the section scrolls into view. When two
 * have closed up, a steel pin drops through the joint and its lime core lights.
 */
export function Approach() {
  return (
    <section className="approach" aria-labelledby="approach-title">
      <header className="head" data-scrub="through">
        <h2 id="approach-title" className="display display--l">
          <Cut lines={[APPROACH.title]} />
        </h2>
        <p className="head__lead">{APPROACH.lead}</p>
      </header>
      <ol className="beams" data-scrub="arrive">
        {APPROACH.steps.map((step, i) => (
          <li key={step.title} className="beam" style={{ '--i': i, '--from': i % 2 ? -1 : 1 }}>
            <h3 className="beam__title"><Kerned>{step.title}</Kerned></h3>
            <p>{step.body}</p>
            {i > 0 && <span className="beam__pin" aria-hidden="true" />}
          </li>
        ))}
      </ol>
    </section>
  )
}
