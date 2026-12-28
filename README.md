# Pac AI: imagine more, build smarter

Portfolio site for Pac AI, live at **https://www.pacai.io** (also https://pac-ai-phi.vercel.app).

A dark site that leads with the work: the project covers follow straight after the headline. Its signature is the
pixel block. Headlines and page changes resolve out of pixels, over a WebGL field of the same blocks that lights up
near the pointer. `DESIGN.md` records the design.

## Pages

| Path | What's there |
| --- | --- |
| `/` | Headline, the six projects, the process, call to action |
| `/portfolio` | One large row per project |
| `/about` | Pac's portrait and story |
| `/contact` | A form that emails the inbox through `/api/contact`, plus direct contact details |
| `/boutique/` | Boutique Storefront, a concept fashion store with a 3D handbag |
| `/kaiju-stomp/` | Kaiju Stomp showcase with the playable 8-bit game (keyboard) |

## Stack

React 19, TypeScript and Vite. The backdrop is a hand-written WebGL shader (`src/fx/ShaderField.ts`): one
fullscreen triangle of noise at one canvas pixel per 10 px block. Motion is GSAP (ScrollTrigger, SplitText). Visitors
who prefer reduced motion get every page without the animation or intro; browsers without WebGL get a plain background.

## Develop

```sh
npm install
npm run dev       # local dev server
npm run build     # type-check and build to dist/
npm run preview   # serve the production build
```

## Where things live

- `src/site/content.ts` — **site copy**: hero, process, About and Contact text, contact email
- `src/site/projects.ts` — **portfolio content**: titles, summaries and links
- `src/pages/` — the four pages
- `src/App.tsx` — routing, intro loader, page wipe and backdrop
- `src/fx/` — pixel field, pixel headlines and the shared page hook
- `src/styles.css` — all styles (colour tokens at the top)
- `public/boutique/` — the Boutique Storefront concept site, served as-is
- `public/kaiju-stomp/` — the Kaiju Stomp showcase and game, served as-is

## Deploy

Hosted on Vercel. `vercel.json` sends every path to the app (so `/about` etc. work on reload) and redirects
`/kaiju-stomp` to `/kaiju-stomp/` and `/boutique` to `/boutique/`.

```sh
npx vercel deploy --prod
```
