---
name: Pac AI
description: Dark portfolio led by project covers, with one wide typeface, one lime accent and a shared pixel motif
colors:
  lime: "#c8ff3d"
  lime-hover: "#dcff80"
  lime-ink: "#0a0d02"
  lime-ink-hover: "#232a10"
  background: "#050608"
  background-raised: "#101318"
  ink: "#eeede8"
  ink-secondary: "#b3b5ba"
  ink-tertiary: "#8b8e95"
  error: "#ff8f8f"
typography:
  display:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 7.6vw, 7rem)"
    fontWeight: 750
    lineHeight: 1
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.9rem, 3.4vw, 3rem)"
    fontWeight: 750
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.4rem, 2vw, 1.75rem)"
    fontWeight: 750
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  lead:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.15rem, 1.5vw, 1.35rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: "Archivo Variable, Archivo, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  control: "4px"
spacing:
  gutter: "clamp(16px, 4vw, 56px)"
  section: "clamp(72px, 11vw, 160px)"
components:
  button-main:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.lime-ink}"
    rounded: "{rounded.control}"
    padding: "0 28px"
    height: "60px"
  button-main-hover:
    backgroundColor: "{colors.lime-hover}"
  button-dark:
    backgroundColor: "{colors.lime-ink}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 28px"
    height: "60px"
  button-dark-hover:
    backgroundColor: "{colors.lime-ink-hover}"
  button-ghost:
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 20px"
    height: "48px"
  field:
    backgroundColor: "{colors.background-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "14px 16px"
---

# Design System: Pac AI

<!-- Updated 2026-12-28 after Pac asked to remove "AI slop" from the site. Describes the main site as built. North Star and rule names are Claude's wording, not confirmed by Pac. The standalone /boutique/ and /kaiju-stomp/ pages have their own designs and are not covered. -->

## Overview

**Creative North Star: "The Late-Night Garage"**

A dark room with finished machines in it. The project covers are the loudest thing on every page and supply nearly all the color. Around them sits one wide, heavy typeface, plain sentences and a single lime.

The site's own signature is the pixel block: headlines resolve out of blocks, page names do the same during page changes, and the backdrop is a field of the same blocks. Nothing else animates for show.

**Key Characteristics:**

- Dark only; there is no light theme.
- The work appears in the first screen, straight after the headline.
- One type family, with wide heavy headings and normal-width text.
- One lime accent, used on main buttons and as the full closing section.
- Small 4px corners, solid fills, no glow, blur or drop shadow.

## Colors

A near-black ground with warm off-white text and one lime.

### Primary

- **Lime** (#c8ff3d): main buttons, the closing section, current-page marks, focus outlines and text selection.
- **Lime Hover** (#dcff80): the main button on hover.
- **Lime Ink** (#0a0d02) and **Lime Ink Hover** (#232a10): text and buttons placed on lime.

### Neutral

- **Background** (#050608): the page.
- **Raised Background** (#101318): image wells, form fields and the page wipe.
- **Ink** (#eeede8): headings and primary text.
- **Secondary Ink** (#b3b5ba): supporting paragraphs and navigation.
- **Tertiary Ink** (#8b8e95): small notes. It clears 4.5:1 on the background.
- **Hairlines**: white at 16% for rules, white at 40% for control borders.
- **Error** (#ff8f8f): the form error border.

### Named Rules

**The One Accent Rule.** Lime is the only interface accent. Violet and teal belong to the logo files.

## Typography

**Family:** Archivo Variable, with its width axis, self-hosted through Fontsource. Headings use 125% width at weight 750; everything else uses normal width.

**Wordmark only:** Instrument Serif Italic draws the "AI" in the intro, matching the logo files. It is not used for emphasis anywhere else.

### Hierarchy

- **Display**: page headlines and the closing call to action.
- **Headline**: section titles and Projects page titles.
- **Title**: project names on the home page, process steps, contact heading.
- **Lead**: introductions and the About story, up to 60ch.
- **Body**: paragraphs, buttons and fields.
- **Small**: notes, copyright, the header button.

The header wordmark (1.125rem), menu page names, intro wordmark and page-wipe name have their own sizes.

### Named Rules

**The Plain Label Rule.** Sentence case everywhere. No small capitals above headings, no numbered sections and no monospace.

## Layout

Content runs full width inside one gutter. Text is held by character measure.

- **Home:** headline, one paragraph and a button, then the six projects in a 7/5 grid that swaps sides each row, a ruled list for the process, and the lime closing section.
- **Projects:** one row per project, image at 7 parts and text at 5, always image first.
- **About:** portrait beside the headline and story.
- **Contact:** form beside direct contact details.
- **Breakpoints:** 899px (menu button; two-column sections stack), 699px (projects, process and About go to one column).

## Elevation & Depth

Flat. Depth is only the pixel field behind the page and a solid fill where the header or menu covers content.

## Shapes

4px corners on buttons, fields, images and messages. Borders are 1px.

## Components

### Buttons

- **Main:** solid lime. 48px tall, 42px small, 60px large. Hover lightens the fill.
- **Dark:** the closing section's button. On hover its label rolls over to "Yo Pac".
- **Ghost:** 1px border, for links out to projects and LinkedIn.
- **Disabled:** only the form's send button: 85% opacity, a progress cursor and a spinner.
- **Focus:** a 2px lime outline offset by 4px, dark on the lime section.

### Project Items

- **Home:** the cover, then name and one line. No card around it. Hover draws a lime outline around the cover.
- **Projects page:** cover, name, description, what it was built with where known, a link and any note.

### Inputs / Fields

- **Style:** boxed on the raised background with a label above.
- **Focus:** lime outline. **Error:** a bordered message with a direct email link. **Sent:** the form is replaced by a confirmation.

### Navigation

- **Desktop:** fixed header with logo, three links and a small main button. It hides on scroll down, returns on scroll up and turns solid. The current page is underlined in lime.
- **Mobile (899px and below):** a menu button opens a solid full-screen menu.

### Signature Components

- **Pixel headline:** headlines resolve from square blocks, then break up briefly near the pointer.
- **Pixel field:** a WebGL backdrop of 10px blocks in near-black greys. Blocks near a mouse pointer turn dim lime. Plain background without WebGL.
- **Page wipe:** a full-screen panel shows the next page's name in pixels.
- **Intro:** the wordmark and tagline resolve from pixels, once per visitor, and can be skipped.

## Do's and Don'ts

### Do:

- **Do** let project covers carry the color.
- **Do** say what a thing is or does in plain words.
- **Do** keep the visible 2px focus outline on controls.
- **Do** give every animated element a still version for reduced motion.
- **Do** build new effects from the pixel block, or leave them out.

### Don't:

- **Don't** add glows, blurred glass, gradients or pulsing dots.
- **Don't** switch typeface or color for one word of a headline.
- **Don't** put small labels or numbers above headings.
- **Don't** take over scrolling or replace the mouse cursor.
- **Don't** hide content behind animation or WebGL.
