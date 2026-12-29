---
name: PacOS
description: Engineered brutalism for an independent technology practice. Concrete, steel, heavy type, and one live colour.
colors:
  carbon: "#111111"
  graphite: "#282A28"
  steel: "#A6A8A4"
  concrete: "#EAE9E2"
  concrete-2: "#D3D3CD"
  concrete-3: "#BCBDB8"
  lime: "#C6FF00"
  ink-soft: "#454743"
typography:
  display:
    fontFamily: "Special Gothic Expanded One"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Special Gothic Variable"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  none: "0"
spacing:
  unit: "0.5rem"
components:
  button-primary:
    backgroundColor: "{colors.carbon}"
    textColor: "{colors.concrete}"
    rounded: "{rounded.none}"
  button-lime:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.carbon}"
    rounded: "{rounded.none}"
---

# PacOS design system

Source of truth: `src/styles/tokens.css`. This file explains how the tokens are used.

## Overview

A contemporary architecture studio crossed with an engineering workshop. The logo is a building: it stands on a
concrete slab and throws a shadow on it. The rest of the site takes its rules from that. Sections are slabs of one
material, content sits on hard edges, and parts slide into place.

## Colors

- **Carbon** and **graphite** are the dark grounds; **concrete** and **steel** are the light ones. Sections alternate. No page is all dark.
- **Lime is a signal, not a colour scheme.** It marks what is active or can be pressed: the current page, the open service, focus, the send button, a locked joint, and the light inside the logo. Never use it for text on concrete or steel, for body text, or as a section ground.
- `ink-soft` is secondary text on concrete. On carbon, secondary text is steel.
- Project screenshots and Pac's portrait keep their own colours. They are the only other colour on the site.

## Typography

- **Special Gothic Expanded One** for headings, always sentence case. Sizes `--size-xl`, `-l`, `-m`, `-s`.
- **Special Gothic** for everything else. Same family, normal width. `--size-lead`, `-body`, `-small`.
- No monospace: nothing on the site is code or measurement.

## Layout

- Twelve columns, `--edge` margins, `--gap` gutters, `--section` between sections. All spacing is a multiple of `--u` (8px).
- The hero, the approach beams and the portrait sections are lopsided on purpose. The work is not: it stays calm so the projects stand out.
- Every large project picture is the same size: 4:3, half the content width, never wider than 44rem. The rows below the features use one smaller 4:3 thumbnail. Sides alternate; sizes never do (Pac, 2026-12-28).
- Screenshots are prepared at 4:3 (1600x1200 plus an 800 version) and shown whole. Text and slabs never cover them.

## Elevation & Depth

- One shadow exists: the logo's, on the hero slab. Everything else is flat. Depth comes from overlap.
- Textures (`concrete.webp`, `steel.webp`) are seamless tiles and stay barely visible.

## Shapes

- No rounded corners anywhere. `--rule` (2px) separates and underlines; `--hair` (1px) is for secondary lines.
- One icon, an arrow drawn in SVG, turned to point right, down or out.

## Components

- **Button:** a rectangle with a label left and an arrow right. On hover a new fill slides across like a shutter.
- **Link:** underlined. The line withdraws to the right on hover.
- **Feature:** screenshot beside its title, problem, description and destination. The whole block is one link.
- **Index row:** a service. The lime key slides in and pushes the title along; the panel opens below. One open at a time.
- **Beam:** an approach step. Steps overlap by four columns and are pinned at the joint.
- **Field:** graphite block with a steel baseline; lime outline on focus.

## Motion

One idea: heavy parts on rails. They leave slowly, travel fast and stop dead (`--slide`).

- `--quick` 180ms for colour, `--move` 520ms for controls, `--assemble` 900ms for sections.
- **Hero entrance in CSS, once per load:** guide lines drop, six sections of the logo slide into fixed windows cut along its own joints, then the lime comes on in one sweep. About two seconds. The headline, text and buttons are there from the first frame.
- **Logo build (screens over 760px):** a silent 3.6 second clip of the blocks closing up, played once per visit, drawn with transparency over the still logo (`useLogoBuild.ts`). The headline and buttons never wait for it. If it isn't ready in 1.8 seconds, the CSS entrance runs instead. Phones always use the CSS entrance; reduced motion and data saver never load the clip.
- **On scroll:** headings slide out from behind a cut edge, screenshots are uncovered from the left, section lines run out, beams close up. Project screenshots hold still once uncovered.
- **Between pages:** the new page rises like a shutter and the header holds still.
- Fades are not part of the language. Scrolling is never intercepted.
- With reduced motion, or without JavaScript, everything is in its final place.

## Do's and Don'ts

- Do let the logo be enormous or leave it out. Between the hero and the 48px header mark (the single P, unframed) there is no middle size.
- Do say what a project solved before saying what it is.
- Don't add section numbers, eyebrow labels, version numbers, status lights, coordinates or fake readouts.
- Don't use gradients as decoration, glass, glows, pills, cards with icons, particles, custom cursors or a loading screen.
- Don't redraw the logo or rebuild it in 3D.
- Don't invent clients, quotes or numbers.
