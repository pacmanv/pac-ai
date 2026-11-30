import { useRef, useState, type FormEvent } from 'react'
import { usePageFx } from '../fx/usePageFx'
import { fx } from '../fx/motion'
import { Roll } from '../site/Chrome'
import { CONTACT, CONTACT_EMAIL, INSTAGRAM, LINKEDIN, YEAR } from '../site/content'

type Status = 'idle' | 'sending' | 'sent' | 'failed'

/**
 * Contact: a form that posts to /api/contact (a Vercel Function that emails the
 * studio inbox), plus the address itself, very large. If sending fails, the page
 * offers a pre-filled email instead, so no enquiry is lost.
 */
export default function Contact({ reduced, delay }: { reduced: boolean; delay: number }) {
  const rootRef = useRef<HTMLElement>(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [idea, setIdea] = useState('')
  const [website, setWebsite] = useState('') // honeypot: hidden from people, filled by bots
  const [status, setStatus] = useState<Status>('idle')

  usePageFx(rootRef, reduced, undefined, delay)

  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`New project from ${name || 'the website'}`)}&body=${encodeURIComponent(`${idea}\n\n${name}`)}`

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ name, email, idea, website }),
      })
      if (!res.ok) throw new Error(String(res.status))
      fx.field?.pulse(1.4)
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  const reset = () => {
    setIdea('')
    setStatus('idle')
  }

  return (
    <main ref={rootRef} id="main" className="page page--inner page--contact">
      <header className="phead">
        <p className="eyebrow" data-reveal>
          <span className="eyebrow__dot" /> Contact
        </p>
        <h1 className="phead__title">
          <span className="phead__line" data-pixel="now">
            {CONTACT.title[0]}
          </span>
          <span className="phead__line phead__line--accent" data-pixel="now">
            {CONTACT.title[1]}
          </span>
        </h1>
        <p className="phead__lead" data-reveal>
          {CONTACT.lead}
        </p>
      </header>

      <section className="contact" aria-label="Send a message">
        {status === 'sent' ? (
          <div className="form form--sent" role="status" aria-live="polite">
            <p className="form__sent-title">{CONTACT.sent.title}</p>
            <p className="form__sent-body">{CONTACT.sent.body.replace('{name}', name).replace('{email}', email)}</p>
            <button type="button" className="btn btn--ghost" onClick={reset}>
              <Roll>{CONTACT.sent.again}</Roll>
            </button>
          </div>
        ) : (
          <form className="form" onSubmit={submit} data-reveal aria-busy={status === 'sending'}>
            <label className="field">
              <span className="field__label">{CONTACT.fields.name}</span>
              <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={100} required />
            </label>
            <label className="field">
              <span className="field__label">{CONTACT.fields.email}</span>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" maxLength={200} required />
            </label>
            <label className="field">
              <span className="field__label">{CONTACT.fields.idea}</span>
              <textarea value={idea} onChange={(e) => setIdea(e.target.value)} rows={4} minLength={5} maxLength={5000} required data-lenis-prevent />
            </label>
            {/* honeypot: off-screen and skipped by keyboard and screen readers */}
            <label className="form__trap" aria-hidden="true">
              Website
              <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
            </label>
            {status === 'failed' && (
              <p className="form__error" role="alert">
                {CONTACT.failed.split('{email}')[0]}
                <a href={mailto}>{CONTACT_EMAIL}</a>
                {CONTACT.failed.split('{email}')[1]}
              </p>
            )}
            <button type="submit" className="btn btn--accent btn--large" data-magnetic="0.3" disabled={status === 'sending'}>
              {status === 'sending' ? (
                <>
                  <span>{CONTACT.fields.sending}</span>
                  <span className="form__spinner" aria-hidden="true" />
                </>
              ) : (
                <>
                  <Roll>{CONTACT.fields.send}</Roll>
                  <span aria-hidden="true">→</span>
                </>
              )}
            </button>
          </form>
        )}

        <div className="contact__direct" data-reveal>
          <p className="eyebrow">
            <span className="eyebrow__dot" /> {CONTACT.orEmail}
          </p>
          <a className="contact__email" href={`mailto:${CONTACT_EMAIL}`} data-cursor="Write">
            {CONTACT_EMAIL.split('@')[0]}
            <wbr />@{CONTACT_EMAIL.split('@')[1]}
          </a>
          <div className="contact__socials">
            <a className="contact__social" href={INSTAGRAM.url} target="_blank" rel="noopener noreferrer" data-cursor="Follow">
              Instagram {INSTAGRAM.handle} <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a className="contact__social" href={LINKEDIN.url} target="_blank" rel="noopener noreferrer" data-cursor="Connect">
              LinkedIn <span aria-hidden="true">↗</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </section>

      <footer className="ftr ftr--slim">
        <p className="ftr__meta">© {YEAR} Pac AI. Imagine more, build smarter.</p>
      </footer>
    </main>
  )
}
