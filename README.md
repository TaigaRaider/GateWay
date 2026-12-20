# GateWay

Personal site for **Adetunji Timothy Ojo**, full-stack engineer and voice-over artist in Abuja. A minimal neo-brutalist ("Spec sheet") site built with Next.js 16 and React 19, framed around one idea: from problem to peace.

Live: [gate-way-one.vercel.app](https://gate-way-one.vercel.app)

## Stack

- **Framework:** Next.js 16 (App Router, Cache Components)
- **UI:** React 19, plain CSS tokens in `src/app/globals.css`, Archivo via `next/font`
- **Email:** Resend (optional) with a mailto fallback

## Editing content

All copy and facts live in `src/content/site.ts`. A field set to `null` shows a dashed "To fill" box on the site; the CV link and testimonials stay hidden until they're filled in.

## Getting started

```bash
npm install
cp .env.example .env.local   # optional — see Environment
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Environment

All variables are optional for local development.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for metadata, Open Graph, sitemap and robots. Defaults to `http://localhost:3000`. |
| `RESEND_API_KEY` | Enables the contact form to send email through Resend. If unset, the form opens the visitor's mail client with the message pre-filled. |
| `CONTACT_TO` | Enquiry recipient. Defaults to the address in the API route. |
| `CONTACT_FROM` | Verified Resend sender. |

## Structure

```
src/
  app/          # Layout, page, metadata routes, contact API
  components/   # Sections, motion primitives, SVG artwork
  components/providers/
```

Design tokens (colour, type scale, spacing) live in `src/app/globals.css`. Update them there rather than hard-coding values in components.

## Accessibility and motion

The site respects `prefers-reduced-motion` and includes an in-page motion toggle. Both smooth scroll and scroll-triggered animation fall back to native scrolling when motion is disabled.
