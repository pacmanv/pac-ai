import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import type { PagePath } from './site/routes'

export { PAGES } from './site/routes'

/** Renders one page to HTML at build time; see scripts/prerender.mjs. */
export function render(path: PagePath): string {
  return renderToString(
    <StrictMode>
      <App initialPath={path} />
    </StrictMode>,
  )
}
