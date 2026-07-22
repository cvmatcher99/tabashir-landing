# Tabashir — Landing Page

Marketing site for **Tabashir**, an artificial-intelligence recruitment company in the UAE.
AI writes the CV, matches and applies across every UAE job board, and rehearses interviews —
with human specialists verifying every step.

**Live demo:** https://cvmatcher99.github.io/tabashir-landing/

## Stack

- Vite + React 18 + TypeScript
- Tailwind CSS
- lucide-react icons

No animation library and no `<canvas>` — every motion effect is CSS `transform`/`opacity`
running on the GPU compositor, so the page stays smooth on low-end devices. All continuous
animation respects `prefers-reduced-motion`.

## Sections

| Section | Notes |
| --- | --- |
| Hero | Headline + CSS orbit visual (rotating rings, floating chips) |
| Stats | Count-up figures, triggered once on scroll |
| Services | All 11 services, with an ✨AI badge on the AI-powered ones |
| Platform | Tabbed product mockup — auto-advances every 3s, pauses on hover |
| Journey | 6-step timeline |
| App | Mobile app mockup |
| Contact | Lead form |

## Develop

```bash
npm install
npm run dev        # http://localhost:5199
npm run typecheck
npm run build      # outputs to dist/
```

## Deploy

The site is published to GitHub Pages from the `gh-pages` branch:

```bash
npm run build
npx gh-pages -d dist      # or push dist/ to the gh-pages branch
```

`vite.config.ts` sets `base: '/tabashir-landing/'` to match the Pages sub-path. If the repo
is renamed or moved to a custom domain, update that value.
