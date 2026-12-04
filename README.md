# Aissa Dahmani Portfolio

A React 18 and TypeScript portfolio for AI engineer Aissa Dahmani.

## Local development

```bash
npm install
npm run dev
```

Quality checks:

```bash
npm run build
npm run lint
npm run format
npm run preview
```

## Design system

The look is a dark "character sheet": navy base, parchment panels, Bodoni display type and amber accents (the original palette). It lives in `src/styles/`:

- `tokens.css`: palette (`--gold` is the accent), parchment colours, fonts, spacing and grain textures.
- `base.css`: typography, rectangular buttons, key hints, the `.paper` panel and motion primitives.
- `layout.css`: tab navigation with L1/R1 section keys, mobile menu, footer, command palette.
- `sections.css`: section frame and the hero.
- `about.css`, `misc.css`: Profile, Projects inventory, Skills, Chess, Journey, Writing and Contact.
- `board.css`: the SVG chess board.

Type is Bodoni Moda (display), IM Fell English (book text), Pinyon Script (signature), Geist and Geist Mono, all self-hosted through Fontsource. Your character is `src/assets/character.png` (hero) and `avatar.png` (cards and favicon). Chess pieces are original SVG drawings in `src/components/ui/shapes.tsx`, drawn as line art by `NeonPiece`.

The Projects section is built live from your public GitHub repositories (forks and the profile README repo are hidden), so new repositories appear without a code change.

## Edit content

Update typed content in `src/data/profile.ts`, `skills.ts`, `projects.ts`, `writing.ts`, `chess.ts`, and `timeline.ts`.
Replace placeholders marked `TODO_*` and project comments marked `// TODO: replace with real project`.

Set `VITE_FORMSPREE_ID` in `.env.local` to a Formspree form ID, or copy `.env.example`.

## Deploy

The repository is configured for `https://ikaelx.github.io` and Vite base `/`.

1. Push the `main` branch to GitHub.
2. In repository Settings -> Pages, set Source to **GitHub Actions**.
3. The workflow runs `npm ci`, `npm run build`, and deploys `dist`.
