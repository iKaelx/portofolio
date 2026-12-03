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

- `tokens.css`: colours (light and dark), fonts, spacing. Change the accent in one place (`--accent`).
- `base.css`: typography, buttons, links, motion primitives.
- `layout.css`: header, mobile menu, footer, dialogs, command palette.
- `sections.css`: every page section.
- `board.css`: the SVG chess board.

Type is Newsreader (serif, display and body accents), Geist (UI text) and Geist Mono (labels), all self-hosted through Fontsource. The theme follows the system setting and can be toggled; the choice is saved.

## Edit content

Update typed content in `src/data/profile.ts`, `skills.ts`, `projects.ts`, `writing.ts`, `chess.ts`, and `timeline.ts`.
Replace placeholders marked `TODO_*` and project comments marked `// TODO: replace with real project`.

Set `VITE_FORMSPREE_ID` in `.env.local` to a Formspree form ID, or copy `.env.example`.

## Deploy

The repository is configured for `https://ikaelx.github.io` and Vite base `/`.

1. Push the `main` branch to GitHub.
2. In repository Settings -> Pages, set Source to **GitHub Actions**.
3. The workflow runs `npm ci`, `npm run build`, and deploys `dist`.
