/**
 * Site copy. Everything a visitor reads (apart from the projects, which live in
 * projects.ts) is here, so it can be edited without touching components.
 */

/** Shown on the contact form and in the footer; the form's fallback email goes here too. */
export const CONTACT_EMAIL = 'pacinprogress87@gmail.com'

export const INSTAGRAM = { handle: '@pacmanv', url: 'https://www.instagram.com/pacmanv/' }

export const LINKEDIN = { label: 'LinkedIn', url: 'https://www.linkedin.com/in/pac-kotcharag-188425b9/' }

export const YEAR = new Date().getFullYear()

export const HERO = {
  /** desktop breaks after the first line; phones stack one word per line */
  lines: ['From friction', 'to function.'],
  copy: 'Independent technology solutions. Designed around real problems, engineered to work.',
  scope: 'Websites and apps, automation, integrations, data, consulting and prototypes.',
  primary: 'Explore the work',
  secondary: 'Let’s build something',
}

export const WORK = {
  title: 'Selected work',
  lead: 'All of it is live. Open one and use it.',
  more: 'See every project',
}

export interface Service {
  id: string
  title: string
  purpose: string
  uses: readonly string[]
  /** ids from projects.ts */
  related: readonly string[]
  /** said beside (or instead of) related projects */
  note?: string
  /** where the note's link goes */
  noteLink?: { label: string; to: '/about' | '/contact' }
}

export const BUILD = {
  title: 'What I build',
  lead: 'Six kinds of work. Most problems need two or three of them at once. AI goes in only where it earns its place.',
  services: [
    {
      id: 'web',
      title: 'Websites & web apps',
      purpose: 'A site or app shaped around what your visitors came to do, not around a template.',
      uses: ['A site that explains what you do and gets people to call', 'A tool your customers use in the browser', 'An online shop window with some life in it'],
      related: ['boutique-storefront', 'feeling-wheel-for-men'],
    },
    {
      id: 'automation',
      title: 'Business process automation',
      purpose: 'The copying, chasing and re-typing that eats your week, handed to software that doesn’t get bored.',
      uses: ['Intake that sorts and answers itself', 'Reports that arrive without anyone building them', 'Photos and documents read, checked and filed'],
      related: ['roast-my-bmw'],
      note: 'It’s a joke app, but the machinery is real: a photo goes in, a vision model reviews it, and a structured verdict comes out.',
    },
    {
      id: 'integration',
      title: 'Systems integration',
      purpose: 'Two tools that should talk to each other, finally talking.',
      uses: ['Connecting the services you already pay for', 'One login, one set of numbers', 'Putting a clean front end on an awkward API'],
      related: ['pacamp'],
      note: 'PacAmp joins Spotify playback, two visualizer engines and a retro player into one app.',
    },
    {
      id: 'data',
      title: 'Data engineering & analytics',
      purpose: 'Getting information out of the places it’s stuck and into a shape you can decide with.',
      uses: ['Data platforms and pipelines', 'Bringing scattered sources together', 'Dashboards that answer the actual question'],
      related: [],
      note: 'This is the longest part of my career. That work lives inside organizations, so there’s no public demo to open.',
      noteLink: { label: 'Read my background', to: '/about' },
    },
    {
      id: 'consulting',
      title: 'Technology consulting',
      purpose: 'A straight answer about what to build, what to buy and what to leave alone.',
      uses: ['A second opinion before you commit', 'Untangling a setup that grew by accident', 'Working out where AI helps and where it doesn’t'],
      related: [],
      note: 'This one starts with a conversation.',
      noteLink: { label: 'Tell me what’s going on', to: '/contact' },
    },
    {
      id: 'prototyping',
      title: 'Prototypes & new products',
      purpose: 'An idea turned into something people can click, so you learn whether it works before you spend on it.',
      uses: ['A first version to put in front of real people', 'A game, a toy or an experiment', 'A side project that deserves to exist'],
      related: ['dads-story-lab', 'kaiju-stomp'],
    },
  ] satisfies readonly Service[] as readonly Service[],
}

export const APPROACH = {
  title: 'The approach',
  lead: 'Four steps, each one resting on the last.',
  steps: [
    {
      title: 'Understand',
      body: 'What’s going wrong, who it slows down, and what fixed would look like. Sometimes the answer is smaller than you expected.',
    },
    {
      title: 'Design',
      body: 'You get something you can click through early, while changing your mind is still cheap.',
    },
    {
      title: 'Engineer',
      body: 'I build the real thing: fast, accessible, connected to the tools you already use, and live.',
    },
    {
      title: 'Refine',
      body: 'Real use shows what the plan missed. We adjust until the problem stays solved.',
    },
  ],
}

export const ABOUT = {
  title: 'Hey, I’m Pac.',
  lead: 'I’ve spent nearly two decades in technology, building data platforms, solving complex problems, and helping organizations turn information into solutions. Now, I’m bringing that experience into something of my own.',
  short: 'I’m a cloud engineer by trade, a proud dad, and a creative at heart. When you work with PacOS, you work with me.',
  body: [
    'That’s where PacOS comes in.',
    'I’m a cloud engineer by trade, a proud dad, and a creative at heart. I turn ideas into real products, from websites and web apps to automations and digital tools that make life easier. AI is one of the tools on the bench. It isn’t the whole workshop.',
    'PacOS is about exploring what’s possible, creating something cool with purpose, and helping others bring their ideas to life.',
  ],
  more: 'More about me',
  made: 'What I make says the rest.',
}

export const CONTACT = {
  title: ['What isn’t working?', 'Let’s fix it.'],
  lead: 'Rough is fine. A sentence or two is enough to start, and you’ll hear back within a couple of days.',
  fields: {
    idea: 'What’s going on?',
    name: 'Your name',
    email: 'Your email',
    send: 'Send it',
    /** what the button says when a mouse is over it */
    hover: 'Yo Pac',
    sending: 'Sending',
    note: 'I need all three to reply.',
  },
  errors: {
    idea: 'Tell me a little more, even one sentence.',
    name: 'Add your name.',
    email: 'Check this address. It should look like name@example.com.',
  },
  sent: { title: 'Message sent.', body: 'Thanks, {name}. I’ll reply to {email} within a couple of days.', again: 'Send another' },
  failed: { before: 'That didn’t go through, but nothing is lost. ', link: 'Open it as an email instead', after: ' and I’ll get back to you.' },
  direct: 'Or write to me directly',
}
