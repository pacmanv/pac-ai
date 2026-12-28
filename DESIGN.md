---
name: Pac AI
description: Dark, animated studio portfolio with one lime accent and oversized two-typeface headlines
colors:
  lime: "#c8ff3d"
  lime-hover: "#d6ff66"
  lime-ink: "#0a0d02"
  violet: "#8b6cff"
  teal: "#22c3b5"
  background: "#050608"
  background-raised: "#0b0d12"
  ink: "#eeede8"
  ink-secondary: "#a6a8ad"
  ink-tertiary: "#6c6f76"
typography:
  display:
    fontFamily: "Inter Variable, Inter, system-ui, sans-serif"
    fontSize: "clamp(3.6rem, 13.5vw, 14rem)"
    fontWeight: 700
    lineHeight: 0.88
    letterSpacing: "-0.065em"
  display-accent:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "clamp(3.4rem, 12vw, 12rem)"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Inter Variable, Inter, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 6vw, 5.5rem)"
    fontWeight: 650
    lineHeight: 0.98
    letterSpacing: "-0.045em"
  title:
    fontFamily: "Inter Variable, Inter, system-ui, sans-serif"
    fontSize: "clamp(1.4rem, 2.2vw, 2rem)"
    fontWeight: 650
    lineHeight: 1.1
    letterSpacing: "-0.035em"
  lead:
    fontFamily: "Inter Variable, Inter, system-ui, sans-serif"
    fontSize: "clamp(1.05rem, 1.6vw, 1.3rem)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Inter Variable, Inter, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "12px"
    fontWeight: 500
    letterSpacing: "0.14em"
  button:
    fontFamily: "IBM Plex Mono, ui-monospace, monospace"
    fontSize: "13px"
    fontWeight: 600
    letterSpacing: "0.08em"
rounded:
  message: "14px"
  panel: "22px"
  media: "28px"
  pill: "999px"
spacing:
  tight: "8px"
  inline: "12px"
  stack: "18px"
  group: "28px"
  gutter: "clamp(16px, 4vw, 56px)"
components:
  button-cta:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.lime-ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 26px"
    height: "54px"
  button-cta-hover:
    backgroundColor: "{colors.lime-hover}"
  button-ghost:
    backgroundColor: "rgb(255 255 255 / 0.03)"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 26px"
    height: "54px"
  tag:
    textColor: "{colors.ink-secondary}"
    rounded: "{rounded.pill}"
    padding: "6px 12px"
  project-card:
    backgroundColor: "rgb(255 255 255 / 0.04)"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
  contact-panel:
    backgroundColor: "rgb(255 255 255 / 0.03)"
    rounded: "{rounded.panel}"
    padding: "32px"
---

# Design System: Pac AI

<!-- Recorded 2026-12-28 from src/styles.css, src/fx/ and the rendered pages. It describes the site as built; it is not a judgement that every habit here should be kept. North Star and rule names are Claude's wording, not yet confirmed by Pac. The standalone /boutique/ and /kaiju-stomp/ pages have their own designs and are not covered. -->

## Overview

**Creative North Star: "The Late-Night Garage"**

A near-black room with something running in it. A slow WebGL ink field in violet, teal and deep blue flows behind every page and follows the pointer. Against it sit very large, tightly set headlines in off-white, with one phrase switched to a lime italic serif.

Lime is the only strong interface color. Small monospaced capitals act as the labels on the equipment, and project screenshots bring in every other color. Motion is heavy: type resolves out of pixel blocks, project cards travel sideways, and a full-screen wipe covers page changes. All of it has a still version for visitors who prefer reduced motion.

**Key Characteristics:**

- Dark only; there is no light theme.
- One lime accent on a near-black ground.
- Oversized sans headlines with an italic serif accent phrase.
- Monospaced capitals for labels, tags and buttons.
- Pills and large radii; no square corners on controls.
- Pointer-driven and scroll-driven motion on almost every section.

## Colors

A near-black, slightly blue ground with warm off-white text and a single electric lime.

### Primary

- **Lime** (#c8ff3d): main buttons, accent phrases, the status dot, numbers, current-page marks, focus outlines, text selection and the first marquee band.
- **Lime Hover** (#d6ff66): the main button on hover and keyboard focus.
- **Lime Ink** (#0a0d02): text placed on lime.

### Secondary

- **Violet** (#8b6cff): atmosphere only, in the backdrop fallback and loader glow. It also appears in the logo.

### Tertiary

- **Teal** (#22c3b5): one of the three loader glows, and in the logo. The CSS writes it as `rgb(34 195 181)` rather than a variable.

### Neutral

- **Background** (#050608): the page.
- **Raised Background** (#0b0d12): image wells, the second marquee band and the page wipe.
- **Ink** (#eeede8): headlines and primary text.
- **Secondary Ink** (#a6a8ad): paragraphs, navigation and labels.
- **Tertiary Ink** (#6c6f76): small meta text such as card categories, notes and the copyright line. At 11 to 13px it measures about 4:1 on the background, just under the 4.5:1 WCAG AA level.
- **Hairlines**: white at 10% for section and card borders, white at 18% for controls and inputs.

### Named Rules

**The One Accent Rule.** Lime is the only accent used on controls and text. Violet and teal stay in the backdrop, the loader and the logo.

## Typography

**Display Font:** Inter Variable, with Inter and system-ui fallbacks
**Accent Font:** Instrument Serif Italic, with Georgia fallback
**Body Font:** Inter Variable
**Label/Mono Font:** IBM Plex Mono, with ui-monospace fallback

The character comes from scale and contrast: heavy, tightly tracked Inter beside a light italic serif, with small wide-tracked monospace around them. All three families are self-hosted through Fontsource.

### Hierarchy

- **Display** (700, clamp(3.6rem, 13.5vw, 14rem), 0.88, -0.065em): the home headline. Inner page titles use clamp(3.4rem, 12vw, 12rem) at 0.9; the closing call to action uses clamp(3rem, 10vw, 10.5rem) at 0.92.
- **Display Accent** (400 italic serif, same size as its neighbor, -0.02em to -0.03em): the lime phrase inside or under a display line.
- **Headline** (650, clamp(2.4rem, 6vw, 5.5rem), 0.98, -0.045em): home section titles.
- **Title** (650): clamp(1.4rem, 2.2vw, 2rem) on home cards, clamp(1.8rem, 3vw, 2.6rem) on process steps, clamp(2.2rem, 4.6vw, 4.4rem) on Projects page rows.
- **Lead** (400, clamp(1.05rem, 1.6vw, 1.3rem), 34 to 44ch): introductions.
- **Body** (400, 16px, 1.55, 34 to 54ch): paragraphs. Card summaries are 15px; the About story grows to clamp(1.15rem, 1.7vw, 1.5rem).
- **Label** (500, 11 to 13px, 0.06em to 0.14em, uppercase mono): section labels, categories, tags, field labels and buttons.

### Named Rules

**The Switched Phrase Rule.** Emphasis in a headline changes typeface and color together: Instrument Serif Italic in lime.

## Layout

Content runs full width inside one gutter (clamp(16px, 4vw, 56px)); there is no centered maximum-width container. Text is held by character measure instead.

- **Vertical rhythm:** set in viewport height, from 4vh to 20vh between sections, so pages feel spacious and long.
- **Home:** bottom-aligned full-height hero, two tilted marquee bands, a large statement, a pinned sideways project track, three process columns, then a centered closing section.
- **Projects:** rows of image and text at 1.25fr to 1fr, alternating sides, 18vh apart.
- **About:** photo (280px), story (up to 54ch) and role words in three columns.
- **Contact:** form and direct-contact panel at 1.1fr to 1fr.
- **Breakpoints:** 1199px (About drops to two columns), 899px (single column, menu button, cards stack), 700px (loader hint), 560px (full-width hero buttons, compact cards).

## Elevation & Depth

Depth comes from the moving backdrop, translucent layers and lime glow rather than ordinary drop shadows. Panels are white at 3 to 4% with a hairline border; the header, ghost button, footer and contact panel also blur what is behind them.

### Shadow Vocabulary

- **Button glow** (`0 0 0 1px rgb(200 255 61 / 0.6), 0 8px 30px -8px rgb(200 255 61 / 0.55), inset 0 1px 0 rgb(255 255 255 / 0.45)`): main button at rest.
- **Card hover glow** (`0 30px 90px -30px rgb(200 255 61 / 0.35)`): home project cards on hover.
- **Orb glow** (`0 0 80px -10px rgb(200 255 61 / 0.6)`): the round closing button.
- **Portrait shadow** (`0 30px 80px -30px rgb(0 0 0 / 0.8)`): the About photo, the only dark drop shadow.

## Shapes

Controls are pills (999px) or circles. Panels and home cards use generous corners (22px), Projects page images slightly larger ones (28px), and the form error message smaller ones (14px). Borders are 1px hairlines throughout. Two forms break the grid: the marquee bands tilted at -3deg and 2deg, and the round orb button with a slowly turning dashed ring.

## Components

### Buttons

Bright, pill-shaped and restless.

- **Main:** lime fill, lime-ink monospaced capitals at 13px, 54px tall with 26px side padding. Small is 42px, large is 64px. A light ring pulses every 2.8s. Hover and keyboard focus lift it 2px, strengthen the glow, sweep a highlight across and move the arrow 5px.
- **Ghost:** 1px border at white 18%, a 3% white fill and a 10px blur. Hover turns the border to ink and the fill to 8%.
- **Disabled:** only the form's send button has this state: 85% opacity, a progress cursor and a spinner.
- **Focus:** a 2px lime outline offset by 4px, shared by every control.
- **Pointer behavior:** buttons marked magnetic lean toward a mouse pointer, and their text rolls to a copy of itself on hover.

### Chips

- **Style:** outlined pills with 11px monospaced capitals in secondary ink, 6px by 12px padding. They are labels, not controls, so they have no interactive states.

### Cards / Containers

- **Home project card:** 22px corners, 4% white fill, hairline border, a 16:10 image above a number, category, title, one-line summary and a round arrow. Hover brings a lime border and glow, a slightly larger and more saturated image, and a lime arrow turned 45 degrees.
- **All-projects card:** the same shape filled with lime.
- **Projects page row:** no card around the text. The 16:10 image has 28px corners, tilts toward the pointer and shows a soft moving highlight, with an oversized faint number behind the row.
- **Contact panel:** 22px corners, 3% white fill, 14px blur and 32px padding.

### Inputs / Fields

- **Style:** underlined only, with large text (clamp(1.2rem, 2vw, 1.6rem)) under a small monospaced label.
- **Focus:** the underline turns lime; the shared outline is removed here.
- **Error:** a bordered soft-red message above the button with a direct email link.
- **Sent:** the form is replaced by a lime-tinted panel.

### Navigation

- **Desktop:** fixed header with logo, three 14px text links in secondary ink and a small main button. It hides when scrolling down, returns when scrolling up and gains a blurred background. The current page has a lime dot below it.
- **Mobile (899px and below):** a round menu button opens a full-screen menu from the top right, with very large page names and the main button.

### Signature Components

- **Ink field:** one WebGL noise shader behind every page, reacting to pointer, scroll and page changes, with a CSS gradient fallback.
- **Pixel headline:** large headlines resolve from square blocks, then break up briefly near the pointer.
- **Section label:** a pulsing lime dot followed by monospaced capitals, above most sections.
- **Marquee bands:** two crossing strips, lime sans and dark italic serif.
- **Orb:** the round lime button that closes most pages.
- **Custom cursor:** a lime dot and ring on fine pointers, which grows and shows a word over projects.

## Do's and Don'ts

### Do:

- **Do** keep lime (#c8ff3d) as the only accent on controls and text.
- **Do** use Lime Ink (#0a0d02) for text on lime.
- **Do** keep the visible 2px lime focus outline on controls.
- **Do** give every animated element a complete still version for reduced motion.
- **Do** let project screenshots carry their own colors on the neutral ground.

### Don't:

- **Don't** use violet or teal for text or controls.
- **Don't** set new small text in Tertiary Ink (#6c6f76) where it must be read; it measures under 4.5:1.
- **Don't** add square-cornered controls; the system uses pills and circles.
- **Don't** hide content behind animation, WebGL or a custom cursor.
