import { useEffect, useRef, useState, type FormEvent } from 'react'
import { CONTACT, CONTACT_EMAIL } from './content'
import { Arrow, Cut } from './Chrome'

type Status = 'idle' | 'sending' | 'sent' | 'failed'
type Field = 'idea' | 'name' | 'email'
type Values = Record<Field, string>

const EMPTY: Values = { idea: '', name: '', email: '' }
const ORDER: readonly Field[] = ['idea', 'name', 'email']

/** What the visitor has typed. It outlives the form, so looking at another page doesn't lose it. */
let draft: Values = EMPTY

/** The same rules as api/contact.js, so the server never refuses something this form accepted. */
const VALID: Record<Field, (value: string) => boolean> = {
  idea: (v) => v.trim().length >= 5,
  name: (v) => v.trim().length > 0,
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
}

/**
 * Posts to /api/contact (a Vercel Function that emails the studio inbox). If sending
 * fails, the visitor gets the same message as a pre-filled email, so no enquiry is lost.
 */
export function ContactForm() {
  const [values, setValues] = useState(draft)
  const [wrong, setWrong] = useState<readonly Field[]>([])
  const [website, setWebsite] = useState('') // honeypot: hidden from people, filled by bots
  const [status, setStatus] = useState<Status>('idle')
  const form = useRef<HTMLFormElement>(null)
  const outcome = useRef<HTMLParagraphElement>(null)
  const { fields, errors, sent, failed } = CONTACT
  const { idea, name, email } = values

  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`New project from ${name || 'the website'}`)}&body=${encodeURIComponent(`${idea}\n\n${name}`)}`

  // the result of a send takes focus, so keyboard and screen reader users land on it
  useEffect(() => {
    if (status === 'sent' || status === 'failed') outcome.current?.focus()
  }, [status])

  const refuse = (invalid: readonly Field[]) => {
    setWrong(invalid)
    setStatus('idle')
    const field = form.current?.querySelector<HTMLElement>(`[name="${invalid[0]}"]`)
    field?.focus({ preventScroll: true })
    field?.closest('label')?.scrollIntoView({ block: 'nearest' }) // its label too, clear of the header
  }

  const change = (field: Field, value: string) => {
    draft = { ...values, [field]: value }
    setValues(draft)
    if (status === 'failed') setStatus('idle')
    if (wrong.includes(field) && VALID[field](value)) setWrong(wrong.filter((f) => f !== field))
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (status === 'sending') return
    const invalid = ORDER.filter((field) => !VALID[field](values[field]))
    if (invalid.length) return refuse(invalid)
    setWrong([])
    setStatus('sending')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ name, email, idea, website }),
      })
      if (!res.ok) throw new Error(String(res.status))
      draft = { ...values, idea: '' }
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  const props = (field: Field) => ({
    name: field,
    value: values[field],
    required: true,
    'aria-invalid': wrong.includes(field) || undefined,
    'aria-describedby': wrong.includes(field) ? `${field}-error` : undefined,
    onChange: (e: { target: { value: string } }) => change(field, e.target.value),
  })
  const problem = (field: Field) =>
    wrong.includes(field) && (
      <span className="field__error" id={`${field}-error`}>
        {errors[field]}
      </span>
    )

  if (status === 'sent') {
    return (
      <div className="form form--sent" role="status">
        <p className="display display--m" ref={outcome} tabIndex={-1}>
          {sent.title}
        </p>
        <p>{sent.body.replace('{name}', name).replace('{email}', email)}</p>
        <button
          type="button"
          className="link link--strong"
          onClick={() => {
            setValues(draft)
            setStatus('idle')
          }}
        >
          {sent.again}
        </button>
      </div>
    )
  }

  return (
    <form className="form" ref={form} onSubmit={submit} noValidate aria-busy={status === 'sending'}>
      <label className="field field--wide">
        <span>{fields.idea}</span>
        <textarea {...props('idea')} rows={3} maxLength={5000} />
        {problem('idea')}
      </label>
      <label className="field">
        <span>{fields.name}</span>
        <input {...props('name')} autoComplete="name" maxLength={100} />
        {problem('name')}
      </label>
      <label className="field">
        <span>{fields.email}</span>
        <input type="email" {...props('email')} autoComplete="email" maxLength={200} />
        {problem('email')}
      </label>
      {/* honeypot: off-screen and skipped by keyboard and screen readers */}
      <label className="form__trap" aria-hidden="true">
        Website
        <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </label>
      {status === 'failed' && (
        <p className="form__error" role="alert" ref={outcome} tabIndex={-1}>
          {failed.before}
          <a className="link link--strong" href={mailto}>
            {failed.link}
          </a>
          {failed.after}
        </p>
      )}
      <p className="form__note">{fields.note}</p>
      <button type="submit" className="btn btn--lime btn--swap" aria-disabled={status === 'sending' || undefined}>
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
        <Cut lines={CONTACT.title} />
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
