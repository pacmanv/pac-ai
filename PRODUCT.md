# Product

<!-- impeccable:product-schema 1 -->

> Rewritten 2026-12-28 from Pac's PacOS brief. Pac confirmed the primary audience the same day. Lines marked (to confirm) are inferred.

## Platform

web

## Users

- **Primary:** someone with an idea for a website, app, tool or game who wants a person to build it. They arrive to judge whether Pac can make it real, then get in touch.
- **Secondary (to confirm):** people who come to try the projects, and professional contacts checking Pac's background.

## Product Purpose

pacai.io is the front door of PacOS (Pac Operating System), Pac's independent technology practice. It shows finished work that visitors can open and use, says what Pac can build and how, introduces the person behind it, and turns interest into a conversation. Success is a visitor sending a real enquiry.

## Positioning

PacOS is an independent technology solutions consultancy: thoughtful engineering, creative development and practical digital solutions for real problems. It is **not** an AI agency and **not** an operating system product. AI is one tool within the practice.

Capabilities: custom websites and web apps, business process automation, systems integration, data engineering and analytics, technology consulting, prototyping and digital product development.

The brand should feel independent, inventive, technically competent and human: an experienced technologist who enjoys building things and solving problems.

## Operating Context

- Pages: Home, Work (`/portfolio`), About, Contact.
- Two projects run on the site itself: `/boutique/` and `/kaiju-stomp/`. The other four open on their own domains.
- The way of working is Understand, Design, Engineer, Refine.
- Copy lives in `src/site/content.ts`; projects live in `src/site/projects.ts`.

## Capabilities and Constraints

- React 19, TypeScript and Vite, hosted on Vercel.
- The contact form posts to `/api/contact`, which sends through Resend and needs `RESEND_API_KEY`. If sending fails, the page offers a direct email link.
- Every page must work without animation, and its text must be readable without JavaScript.
- Kaiju Stomp needs a keyboard, so it is not playable on phones today.
- PacAmp's demo tunes play without a login; Spotify playback needs Premium.
- Boutique Storefront is a concept store. Nothing is for sale, and it must never be presented as client work.

## Brand Commitments

- Name: PacOS. The domain stays pacai.io.
- Headline: "From friction to function." Closing line: "What isn't working? Let's fix it."
- Logo: the concrete, steel and lime PacOS lettering in `brand/pacos/`. Show it as an architectural object, never redraw it.
- Voice: first person, plain, candid, a little playful. No agency phrases.
- Never name a client. Never present Boutique Storefront as client work.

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

Keep what the site already supports: reduced-motion versions of every page, screen-reader labels and readable pages without JavaScript. No formal standard has been set.
