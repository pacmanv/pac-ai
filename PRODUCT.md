# Product

<!-- impeccable:product-schema 1 -->

> Pac confirmed the primary audience on 2026-12-28. Lines marked (to confirm) are inferred from the site and its code.

## Platform

web

## Users

- **Primary:** someone with an idea for a website, app, tool or game who wants a person to build it. They arrive to judge whether Pac can make it real, then get in touch.
- **Secondary (to confirm):** people who come to try the projects, and professional contacts checking Pac's background.

## Product Purpose

pacai.io is the portfolio and front door of Pac AI, Pac's independent studio. It shows finished work that visitors can open and use, says who is behind it, and turns interest into a conversation. Success is a visitor sending a real project enquiry.

## Positioning

One person takes an idea to a live product: a cloud engineer with nearly two decades in technology who uses AI to build. The proof is work people can open and use, not only pictures of it (to confirm).

## Operating Context

- Pages: Home, Projects (`/portfolio`), About, Contact.
- Two projects run on the site itself: `/boutique/` and `/kaiju-stomp/`. The other four open on their own domains.
- The described way of working is Envision, Prototype, Build & ship.
- Copy lives in `src/site/content.ts`; projects live in `src/site/projects.ts`.

## Capabilities and Constraints

- React 19, TypeScript and Vite, hosted on Vercel.
- The contact form posts to `/api/contact`, which sends through Resend and needs `RESEND_API_KEY`. If sending fails, the page offers a direct email link.
- Every page must work without animation and without WebGL.
- Kaiju Stomp needs a keyboard, so it is not playable on phones today.
- PacAmp's demo tunes play without a login; Spotify playback needs Premium.
- Boutique Storefront is a concept store. Nothing is for sale, and it must never be presented as client work.

## Brand Commitments

- Name: Pac AI. Tagline: "Imagine more. Build smarter."
- Logo and mark: `brand/`, with usage notes in `brand/README.md`.
- Voice (to confirm): first person, warm and plain-spoken, with some playfulness.

## Evidence on Hand

- Six projects with covers and write-ups: Dad's Story Lab, The Feeling Wheel for Men, Boutique Storefront, Kaiju Stomp, Roast My BMW, PacAmp.
- Pac's background and portrait on the About page.
- Not on the site, so do not invent: testimonials, client names, prices, usage numbers, awards.

## Product Principles

All to confirm.

1. Let the work make the case: visitors should reach something they can use quickly.
2. Keep a real person visible. This is Pac, not an anonymous agency.
3. Claim only what is true and can be shown.
4. Make getting in touch easy from anywhere, and never lose an enquiry.
5. Effects support the work and never block reading, navigation or contact.

## Accessibility & Inclusion

Keep what the site already supports: reduced-motion versions of every page, screen-reader labels and a fallback without WebGL. No formal standard has been set.
