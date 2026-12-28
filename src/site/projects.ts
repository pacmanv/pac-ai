import dadsStoryLab from '../assets/projects/dads-story-lab.webp'
import dadsStoryLabSmall from '../assets/projects/dads-story-lab-800.webp'
import feelingWheel from '../assets/projects/feeling-wheel-for-men.webp'
import feelingWheelSmall from '../assets/projects/feeling-wheel-for-men-800.webp'
import boutique from '../assets/projects/boutique-storefront.webp'
import boutiqueSmall from '../assets/projects/boutique-storefront-800.webp'
import roast from '../assets/projects/roast-my-bmw.webp'
import roastSmall from '../assets/projects/roast-my-bmw-800.webp'
import pacAmp from '../assets/projects/pacamp.webp'
import pacAmpSmall from '../assets/projects/pacamp-800.webp'
import kaijuStomp from '../assets/projects/kaiju-stomp.webp'

/** a 4:3 screenshot at two widths, for srcset. Every project uses the same shape. */
export interface Shot {
  src: string
  small?: string
  width: number
  height: number
}

export interface Project {
  id: string
  title: string
  /** short label above the title, e.g. "AI web app" */
  kind: string
  /** the question the project answers, for the home page */
  problem: string
  /** one line for the home page */
  short: string
  /** a few sentences for the Projects page */
  summary: string
  tags: readonly string[]
  image: Shot
  imageAlt: string
  url?: string
  /** a page on this site (same tab) rather than an external site (new tab) */
  internal?: boolean
  /** button text; defaults to "Visit <host>" */
  linkLabel?: string
  /** a short note shown beside (or instead of) the link */
  note?: string
  /** pixel art: scale up crisp instead of smoothed */
  pixelated?: boolean
}

/** The portfolio, in display order. Edit freely: copy, tags and links live here. */
export const PROJECTS: readonly Project[] = [
  {
    id: 'dads-story-lab',
    title: "Dad’s Story Lab",
    kind: 'AI web app',
    problem: 'Bedtime needs a story, and kids want a say in it.',
    short: 'Kids pick the hero and the world, and AI writes a cozy bedtime story to read aloud.',
    summary:
      'A bedtime story maker built for reading together. Kids choose their hero, from foxes and pandas to dinosaurs, then pick a world and an adventure, and AI writes a cozy story sized for tonight: a quick tale, a classic story or a longer adventure. Every story is new, gentle and ready to read aloud.',
    tags: ['AI stories', 'Animals & dinos', 'Read aloud'],
    image: { src: dadsStoryLab, small: dadsStoryLabSmall, width: 1600, height: 1200 },
    imageAlt: "Dad's Story Lab: choosing Fox as the hero, with a finished five-minute bedtime story open in front.",
    url: 'https://www.dadsstorylab.app',
  },
  {
    id: 'feeling-wheel-for-men',
    title: 'The Feeling Wheel for Men',
    kind: 'Web app · Emotional literacy',
    problem: 'Something’s going on and you can’t name it.',
    short: 'A guided wheel that turns a vague mood into the right word for it.',
    summary:
      "Something's going on and you can't name it. The Feeling Wheel for Men starts with six core feelings and narrows them down to seventy-two precise words, asking a few guided questions along the way to help you land on the one that fits. A simple, practical way to build emotional literacy, one feeling at a time.",
    tags: ['Emotional literacy', 'Guided questions', 'Interactive wheel'],
    image: { src: feelingWheel, small: feelingWheelSmall, width: 1600, height: 1200 },
    imageAlt: 'The Feeling Wheel for Men: a colour-coded wheel of six core feelings branching into seventy-two words.',
    url: 'https://www.feelingwheelformen.com',
  },
  {
    id: 'boutique-storefront',
    title: 'Boutique Storefront',
    kind: 'Website · Retail concept',
    problem: 'Most shop sites feel like a catalog. This one had to feel like a window display.',
    short: 'A concept fashion store with a 3D handbag you can turn and a lookbook that moves as you scroll.',
    summary:
      "A concept site for a women's fashion boutique that feels more like a window display than a catalog. It opens on a leather handbag modeled in code, which you can drag to turn. Scroll and the room warms to ivory, the bag gives way to a campaign portrait, and the page moves on to a draggable 3D collection and a sideways lookbook.",
    tags: ['Three.js', 'GSAP ScrollTrigger', 'Responsive'],
    image: { src: boutique, small: boutiqueSmall, width: 1600, height: 1200 },
    imageAlt: 'Boutique Storefront: a tan leather handbag modeled in 3D beside the words Good clothes, worn often.',
    url: '/boutique/',
    internal: true,
    linkLabel: 'Open the store',
    note: 'Concept store, nothing is for sale',
  },
  {
    id: 'kaiju-stomp',
    title: 'Kaiju Stomp',
    kind: 'Game · HTML5 Canvas',
    problem: 'How much arcade game fits in a single file?',
    short: 'An 8-bit arcade rampage: flatten the city and survive two boss fights.',
    summary:
      'A single-file 8-bit arcade game written in plain JavaScript. Pick your kaiju, flatten a pixel city block by block, dodge the military as it fights back, and survive two boss fights. The sprites, the city and the sound are all made in code with Canvas 2D and Web Audio, and it plays right in the browser.',
    tags: ['Vanilla JS', 'Canvas 2D', 'Web Audio'],
    image: { src: kaijuStomp, width: 527, height: 395 },
    imageAlt: 'Kaiju Stomp: pixel-art monsters rampaging through a night-time city skyline under a full moon.',
    url: '/kaiju-stomp/',
    internal: true,
    linkLabel: 'Play in browser',
    note: 'Needs a keyboard',
    pixelated: true,
  },
  {
    id: 'roast-my-bmw',
    title: 'Roast My BMW',
    kind: 'AI web app · 2026',
    problem: 'Some cars deserve a hearing.',
    short: 'Upload a BMW and a panel of AI stewards hands down the verdict.',
    summary:
      'Upload a photo of a BMW and a panel of AI stewards reviews the evidence, then files the charges: chrome grilles, fake badges, oversized exhaust tips and more, each with a mock verdict. It runs on AI vision behind a serverless API and is designed mobile-first, so you can roast a car the moment you spot it.',
    tags: ['Claude Vision', 'Serverless API', 'Mobile-first'],
    image: { src: roast, small: roastSmall, width: 1600, height: 1200 },
    imageAlt: "Roast My BMW: a photo upload bay beside a stewards' decision listing charges against a grey 3 Series.",
    url: 'https://roast-my-bmw.vercel.app',
  },
  {
    id: 'pacamp',
    title: 'PacAmp',
    kind: 'Web app · Music player',
    problem: 'Nobody picks a skin before picking a song anymore.',
    short: 'A desktop classic rebuilt for the browser, with two skins and trippy visuals.',
    summary:
      'Remember picking a skin before picking a song? PacAmp brings the Winamp-era desktop player back in the browser: chunky buttons, a glowing track display and a one-click switch between green and amber skins. It connects to Spotify Premium, runs a hundred MilkDrop presets and five AVS-style visualizers, and comes with three demo tunes synthesized in code. It can also float on a Windows desktop as a small borderless window.',
    tags: ['Web Audio', 'Spotify SDK', 'MilkDrop visuals'],
    image: { src: pacAmp, small: pacAmpSmall, width: 1600, height: 1200 },
    imageAlt: 'PacAmp: a retro music player in green and amber skins under a visualizer full of swirling purple shapes.',
    url: 'https://pacamp.vercel.app',
    note: 'Demo tunes play without a login',
  },
]

export function projectById(id: string): Project {
  const project = PROJECTS.find((p) => p.id === id)
  if (!project) throw new Error(`Unknown project: ${id}`)
  return project
}
