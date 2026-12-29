import lime from '../assets/brand/pacos-lime-2216.webp'
import limeSmall from '../assets/brand/pacos-lime-1200.webp'
import shadow from '../assets/brand/pacos-shadow.webp'
import unlit from '../assets/brand/pacos-unlit-2216.webp'
import unlitSmall from '../assets/brand/pacos-unlit-1200.webp'
import { HERO } from './content'
import { Arrow } from './Chrome'
import { useLogoBuild } from './useLogoBuild'

const SIZES = '(max-width: 760px) 95vw, min(84vw, 122svh)'

/**
 * The logo is one supplied image. It is cut along its own joints: each window below is a fixed
 * opening over one section, and the image slides into it from the edge named by x/y (in % of the
 * whole logo, far enough that the window starts empty). Windows overlap by a hair so no seam shows once they have closed up.
 * `rail` is where that section's guide line stands.
 */
const SECTIONS = [
  { name: 'p-bowl', clip: 'polygon(0 0, 39% 0, 39% 73%, 19.6% 64%, 10.4% 59.6%, 16% 34%, 6% 36.6%, 0 36.6%)', x: 40, y: 0 },
  { name: 'p-leg', clip: 'polygon(0 36.4%, 6% 36.4%, 16.2% 33.8%, 10.6% 59.4%, 19.8% 63.8%, 39% 72.8%, 39% 100%, 0 100%)', x: 0, y: 100 },
  { name: 'a', clip: 'inset(0 45% 0 38.8%)', x: 0, y: -100 },
  { name: 'c', clip: 'inset(0 31.6% 0 54.8%)', x: 0, y: 100 },
  { name: 'o', clip: 'inset(0 15.2% 0 68.2%)', x: 0, y: -100 },
  { name: 's', clip: 'inset(0 0 0 84.6%)', x: -16, y: 0 },
]
const RAILS = [0.4, 38.9, 54.9, 68.3, 84.7, 99.3]

export function Hero() {
  const { canvas, state } = useLogoBuild()
  return (
    <section className="hero" aria-labelledby="hero-title" data-scrub="leave">
      <div className="hero__stage">
        <div className="logo" role="img" aria-label="PacOS" data-build={state}>
          <div className="logo__rails" aria-hidden="true">
            {RAILS.map((x, i) => (
              <i key={x} style={{ left: `${x}%`, '--i': i }} />
            ))}
          </div>
          <img className="logo__shadow" src={shadow} alt="" width="654" height="416" />
          {SECTIONS.map((s, i) => (
            <div className="logo__section" key={s.name} style={{ clipPath: s.clip, '--i': i, '--x': `${s.x}%`, '--y': `${s.y}%` }}>
              <img src={unlit} srcSet={`${unlitSmall} 1200w, ${unlit} 2216w`} sizes={SIZES} alt="" width="2216" height="1262" fetchPriority={i ? undefined : 'high'} />
            </div>
          ))}
          <img className="logo__lime" src={lime} srcSet={`${limeSmall} 1200w, ${lime} 2216w`} sizes={SIZES} alt="" width="2216" height="1262" />
          <canvas className="logo__build" ref={canvas} width="1600" height="900" aria-hidden="true" />
        </div>
      </div>

      <div className="hero__slab">
        <h1 id="hero-title" className="hero__title">
          {HERO.lines.map((line) => (
            <span key={line}>{line} </span>
          ))}
        </h1>
        <div className="hero__side">
          <p className="hero__copy">{HERO.copy}</p>
          <p className="hero__scope">{HERO.scope}</p>
          <div className="hero__actions">
            <a className="btn" href="#work">
              <span>{HERO.primary}</span>
              <Arrow direction="down" />
            </a>
            <a className="link link--strong" href="#contact">
              {HERO.secondary}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
