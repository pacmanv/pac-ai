// POST /api/contact: the contact form's backend (a Vercel Function).
//
// Sends each enquiry to the studio inbox through Resend (https://resend.com),
// with the visitor's address as Reply-To so a reply goes straight to them.
//
// Environment variables (Vercel project → Settings → Environment Variables):
//   RESEND_API_KEY  required. A Resend API key.
//   CONTACT_TO      optional. Where enquiries go (default pacinprogress87@gmail.com).
//   CONTACT_FROM    optional. The sender (default "Pac AI <onboarding@resend.dev>").
//                   Resend's test sender only delivers to the email you signed up
//                   to Resend with; verify pacai.io in Resend to send from your
//                   own domain, e.g. "Pac AI <hello@pacai.io>".

const DEFAULT_TO = 'pacinprogress87@gmail.com'
const DEFAULT_FROM = 'Pac AI <onboarding@resend.dev>'
const MAX_BODY = 20_000

const json = (status, body) => Response.json(body, { status, headers: { 'cache-control': 'no-store' } })
const clean = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const oneLine = (v) => v.replace(/[\r\n]+/g, ' ')
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export default {
  async fetch(request) {
    if (request.method !== 'POST') return json(405, { error: 'method_not_allowed' })

    let data
    try {
      const raw = await request.text()
      if (raw.length > MAX_BODY) return json(413, { error: 'too_large' })
      data = JSON.parse(raw)
    } catch {
      return json(400, { error: 'bad_request' })
    }

    // honeypot: a hidden field people never see; bots fill it in. Pretend it worked.
    if (clean(data.website, 200)) return json(200, { ok: true })

    const name = oneLine(clean(data.name, 100))
    const email = oneLine(clean(data.email, 200))
    const idea = clean(data.idea, 5000)
    if (!name || !EMAIL.test(email) || idea.length < 5) return json(422, { error: 'invalid' })

    const key = process.env.RESEND_API_KEY
    if (!key) return json(503, { error: 'not_configured' })

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || DEFAULT_FROM,
        to: [process.env.CONTACT_TO || DEFAULT_TO],
        reply_to: email,
        subject: `New project enquiry from ${name}`,
        text: `${idea}\n\nFrom: ${name} <${email}>\nSent from the contact form on pacai.io`,
      }),
    }).catch(() => null)

    if (!res || !res.ok) {
      console.error('contact: Resend send failed', res ? res.status : 'network error', res ? await res.text().catch(() => '') : '')
      return json(502, { error: 'send_failed' })
    }
    return json(200, { ok: true })
  },
}
