# JUNAID SHAIK — LUNA®

A cinematic, streaming-inspired personal portfolio for Junaid Shaik. The experience presents education, projects, skills, learning credentials and the evolving LUNA Studio identity.

## Run locally

Requires Node.js 18+.

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

## Update portfolio content

Portfolio content is centralised in `src/data/portfolio.ts`.

- Profile, education, projects, skills, achievements and credentials are edited there.
- Replace `public/assets/portrait-420.webp`, `portrait-720.webp` and `portrait-1100.webp` to change the portrait.
- Add verified credential URLs to the `link` field in the certifications array when available.
- Add real contact links to `profile.links` and `profile.email` when ready.

## Stack

React 18, TypeScript, Vite 6, Tailwind CSS 4, Framer Motion 11 and Lenis.

The project uses an original cinematic portfolio presentation and does not use third-party streaming-service logos or branding.
