// Runs after `vite build`. Writes a static HTML file for each page into dist/, with that
// page's own title, description and content, so the site reads without JavaScript and
// search engines and link previews see the right page.
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const ssr = path.resolve('.prerender')
const { PAGES, render } = await import(pathToFileURL(path.join(ssr, 'prerender.js')).href)

const template = await readFile(path.join(dist, 'index.html'), 'utf8')
const assets = await readdir(path.join(dist, 'assets'))
const fonts = assets.filter((f) => /^special-gothic.*-latin-(400|wght)-normal.*\.woff2$/.test(f))
if (fonts.length !== 2) throw new Error(`prerender: expected 2 fonts to preload, found ${fonts.length}`)
const preloads = fonts.map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`).join('\n    ')

const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
const [home] = PAGES

/** Replace text that must be there, so a changed template fails the build instead of shipping wrong tags. */
function swap(html, from, to) {
  if (!html.includes(from)) throw new Error(`prerender: "${from}" is missing from index.html`)
  return html.replaceAll(from, () => to)
}

for (const page of PAGES) {
  let html = swap(template, escape(home.title), escape(page.title))
  html = swap(html, escape(home.description), escape(page.description))
  html = swap(html, 'https://www.pacai.io/"', `https://www.pacai.io${page.path}"`)
  html = swap(html, '</title>', `</title>\n    ${preloads}`)
  html = swap(html, '<div id="root"></div>', `<div id="root" data-page="${page.path}">${render(page.path)}</div>`)
  const dir = path.join(dist, page.path)
  await mkdir(dir, { recursive: true })
  await writeFile(path.join(dir, 'index.html'), html)
}
await rm(ssr, { recursive: true, force: true })
console.log(`prerendered ${PAGES.length} pages`)
