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

The visual language lives in `src/styles/`:

- `tokens.css`: the navy and amber palette, fonts and spacing. Change the accent in one place (`--accent`).
- `base.css`: typography, buttons, motion primitives and the faint board-grid background.
- `layout.css`: floating nav, mobile menu, footer, command palette.
- `sections.css`: section frame, hero and technology strip.
- `about.css`, `misc.css`: About, Projects, Skills, Chess, Journey, Writing and Contact.
- `board.css`: the SVG chess board.

Type is Geist (text and headings) and Geist Mono (labels and code), self-hosted through Fontsource. The chess pieces are original SVG drawings in `src/components/ui/shapes.tsx`; the glowing art reuses them through `NeonPiece`.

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
