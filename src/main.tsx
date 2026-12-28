import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource/special-gothic-expanded-one/400.css'
import '@fontsource-variable/special-gothic/wght.css'
import './styles/tokens.css'
import './styles/site.css'
import App from './App'
import { toPagePath } from './site/routes'

const root = document.getElementById('root')!
const path = toPagePath(window.location.pathname)
const app = (
  <StrictMode>
    <App initialPath={path} />
  </StrictMode>
)

// The build writes real HTML for each page (scripts/prerender.mjs). Take it over when it
// matches this address; otherwise (dev server, unknown path) render from scratch.
if (root.dataset.page === path) hydrateRoot(root, app)
else {
  root.replaceChildren()
  createRoot(root).render(app)
}
