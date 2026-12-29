# PacOS

The site of PacOS, Pac's independent technology practice, live at **https://www.pacai.io**
(also https://pac-ai-phi.vercel.app).

## Pages

| Path | What's there |
| --- | --- |
| `/` | The logo hero, selected work, what I build, the approach, the person behind it, contact |
| `/portfolio` | Every project with its full story |
| `/about` | Pac's background |
| `/contact` | The contact form and direct email |
| `/boutique/` | Boutique Storefront, a concept fashion store with a 3D handbag |
| `/kaiju-stomp/` | Kaiju Stomp showcase with the playable 8-bit game (keyboard) |

## Stack

React 19, TypeScript and Vite, with no animation library. Motion is CSS, plus one small file that reads the
scroll position. Scrolling is always native. Page changes use the View Transitions API and fall back to an
instant swap. The build prerenders each page, so the text reads without JavaScript.

## Develop

```sh
npm install
npm run dev       # local dev server
npm run build     # type-check and build to dist/
npm run preview   # serve the production build
```

## Where things live

- `src/site/content.ts`: **site copy**, the six services and the contact address
- `src/site/projects.ts`: **portfolio content**: titles, summaries, tags, links and screenshots
- `src/site/routes.ts`: page addresses, titles and descriptions
- `src/site/`: the sections (`Hero`, `Work`, `Build`, `Approach`, `ContactForm`) and shared parts (`Chrome`)
- `src/pages/`: the four pages
- `src/fx/motion.ts`: all scroll motion
- `src/styles/tokens.css`: colour, type, space, line and motion tokens; `src/styles/site.css`: everything else
- `src/assets/brand/`: the cut-out logo layers and the concrete and steel textures
- `scripts/prerender.mjs`: writes real HTML for each page after the Vite build
- `api/contact.js`: the contact form's backend; needs `RESEND_API_KEY` in Vercel to send
- `public/boutique/`, `public/kaiju-stomp/`: two projects served as-is

`DESIGN.md` documents the design system. `PRODUCT.md` holds the positioning.

## Deploy

Hosted on Vercel. `vercel.json` sends every path to the app (so `/about` etc. work on reload) and redirects
`/kaiju-stomp` to `/kaiju-stomp/` and `/boutique` to `/boutique/`.

```sh
npx vercel deploy --prod
```
