import type { MouseEvent } from 'react'

/** The site's pages. The landing page is '/'. */
export type PagePath = '/' | '/portfolio' | '/about' | '/contact'

export interface PageInfo {
  path: PagePath
  /** the name used in navigation */
  label: string
  /** document title */
  title: string
  description: string
}

/**
 * Titles and descriptions are used twice: by the browser on navigation, and by
 * scripts/prerender.mjs, which writes them into each page's static HTML.
 */
export const PAGES: readonly PageInfo[] = [
  {
    path: '/',
    label: 'Home',
    title: 'PacOS | Independent technology solutions',
    description:
      'PacOS is Pac’s independent technology practice: custom websites and web apps, automation, systems integration, data engineering, consulting and prototypes.',
  },
  {
    path: '/portfolio',
    label: 'Work',
    title: 'Work | PacOS',
    description: 'Projects designed and built by Pac: web apps, a concept store, a music player and an arcade game. All of them are live to use.',
  },
  {
    path: '/about',
    label: 'About',
    title: 'About Pac | PacOS',
    description: 'Pac is a cloud engineer with nearly two decades in technology, a proud dad, and the person behind PacOS.',
  },
  {
    path: '/contact',
    label: 'Contact',
    title: 'Contact | PacOS',
    description: 'What isn’t working? Tell Pac about it in a sentence or two and get a reply within a couple of days.',
  },
]

/** Pages listed in the header and footer. */
export const NAV = PAGES.filter((p) => p.path !== '/')

/** Map any pathname onto a known page; unknown paths fall back to the landing page. */
export function toPagePath(pathname: string): PagePath {
  const clean = pathname.replace(/\/+$/, '') || '/'
  return PAGES.find((p) => p.path === clean)?.path ?? '/'
}

export function pageFor(path: PagePath): PageInfo {
  return PAGES.find((p) => p.path === path) ?? PAGES[0]
}

/**
 * Click handler for an in-site <a href>: plain left clicks run the page
 * transition; modified clicks (new tab, new window) keep the browser default.
 */
export function linkHandler(to: PagePath, onNavigate: (to: PagePath) => void) {
  return (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    onNavigate(to)
  }
}
