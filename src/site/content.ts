/**
 * Site copy. Everything a visitor reads (apart from the projects, which live in
 * projects.ts) is here, so it can be edited without touching components.
 */

/** Shown on the Contact page and in the footer and menu; the form's fallback email goes here too. */
export const CONTACT_EMAIL = 'pacinprogress87@gmail.com'

export const INSTAGRAM = { handle: '@pacmanv', url: 'https://www.instagram.com/pacmanv/' }

export const LINKEDIN = { label: 'LinkedIn', url: 'https://www.linkedin.com/in/pac-kotcharag-188425b9/' }

/** shown in the footer */
export const YEAR = new Date().getFullYear()

export const HERO = {
  lines: ['Imagine more.', 'Build smarter.'],
  intro: 'Pac AI is an independent AI garage. Bring me an idea for a website, app, tool or game, and I’ll build it with you.',
  /** the main call to action */
  primary: 'Start a project',
}

export const HOME_PROJECTS = {
  title: 'Open one and try it.',
  all: 'More about each project',
}

export const PROCESS = {
  title: 'The process',
  steps: [
    {
      title: 'Envision',
      body: 'We work out who it’s for, what it has to do, and what someone sees when they first open it.',
    },
    {
      title: 'Prototype',
      body: 'You get a version you can click through in days. Try it, and change your mind while changes are still cheap.',
    },
    {
      title: 'Build & ship',
      body: 'I build the full version and put it live on the web. AI goes in only where it helps.',
    },
  ],
} as const

export const CTA = {
  lines: ['Have an idea?', 'Let’s build it.'],
  button: 'Start a project',
  /** what the button says when a mouse is over it */
  hover: 'Yo Pac',
}

export const PROJECTS_PAGE = {
  title: 'Featured projects',
  lead: 'AI apps, interactive tools, a concept store, a music player and a game. All of them are live.',
}

export const ABOUT = {
  title: ['Hey,', 'I’m Pac.'],
  body: [
    'I’m a cloud engineer by trade, a proud dad, and a creative at heart. I’ve spent nearly two decades in technology, building data platforms along the way.',
    'Pac AI is where that experience goes into something of my own. I use AI to build websites, web apps, automations and digital tools, for myself and for other people with ideas.',
  ],
}

export const CONTACT = {
  title: ['Tell me', 'your idea.'],
  lead: 'Rough is fine. You’ll hear back within a couple of days.',
  fields: {
    name: 'Your name',
    email: 'Your email',
    idea: 'What do you want to build?',
    send: 'Send it',
    sending: 'Sending',
  },
  sent: { title: 'Message sent.', body: 'Thanks, {name}. I’ll reply to {email} within a couple of days.', again: 'Send another' },
  failed: 'That didn’t go through. Email me directly at {email} and I’ll get back to you.',
  orEmail: 'Or reach me directly',
}
