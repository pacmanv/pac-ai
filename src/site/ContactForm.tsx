import { useState, type FormEvent } from 'react'
import { CONTACT, CONTACT_EMAIL } from './content'
import { Arrow } from './Chrome'

type Status = 'idle' | 'sending' | 'sent' | 'failed'

/**
 * Posts to /api/contact (a Vercel Function that emails the studio inbox). If sending
 * fails, the visitor gets the same message as a pre-filled email, so no enquiry is lost.
 */
export function ContactForm() {
  const [idea, setIdea] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [website, setWebsite] = useState('') // honeypot: hidden from people, filled by bots
  const [status, setStatus] = useState<Status>('idle')
  const { fields, sent, failed } = CONTACT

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
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  if (status === 'sent') {
    return (
      <div className="form form--sent" role="status">
        <p className="display display--m">{sent.title}</p>
        <p>{sent.body.replace('{name}', name).replace('{email}', email)}</p>
        <button
          type="button"
          className="link link--strong"
          onClick={() => {
            setIdea('')
            setStatus('idle')
          }}
        >
          {sent.again}
        </button>
      </div>
    )
  }

  return (
    <form className="form" onSubmit={submit} aria-busy={status === 'sending'}>
      <label className="field field--wide">
        <span>{fields.idea}</span>
        <textarea value={idea} onChange={(e) => setIdea(e.target.value)} rows={3} minLength={5} maxLength={5000} required />
      </label>
      <label className="field">
        <span>{fields.name}</span>
        <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={100} required />
      </label>
      <label className="field">
        <span>{fields.email}</span>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" maxLength={200} required />
      </label>
      {/* honeypot: off-screen and skipped by keyboard and screen readers */}
      <label className="form__trap" aria-hidden="true">
        Website
        <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </label>
      {status === 'failed' && (
        <p className="form__error" role="alert">
          {failed.before}
          <a className="link link--strong" href={mailto}>
            {failed.link}
          </a>
          {failed.after}
        </p>
      )}
      <button type="submit" className="btn btn--lime btn--swap" disabled={status === 'sending'}>
        {status === 'sending' ? (
          <span>{fields.sending}</span>
        ) : (
          <span className="swap" data-hover={fields.hover}>
            <span>{fields.send}</span>
          </span>
        )}
        <Arrow />
      </button>
    </form>
  )
}

/** "What isn't working? Let's fix it." Used at the end of the home page and as the Contact page. */
export function Conversation({ as: Heading }: { as: 'h1' | 'h2' }) {
  return (
    <section id="contact" className="talk" aria-labelledby="contact-title">
      <Heading id="contact-title" className="display display--xl">
        {CONTACT.title.map((line, i) => (
          <span className="cut" data-cut key={line} style={{ '--line': i }}>
            <span className="cut__type">{line} </span>
          </span>
        ))}
      </Heading>
      <div className="talk__aside">
        <p className="talk__lead">{CONTACT.lead}</p>
        <p>
          {CONTACT.direct}:<br />
          <a className="link link--strong" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>
      <ContactForm />
    </section>
  )
}
