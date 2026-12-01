# AGENTS.md

Website for FRC Team 2554, the JPS Warhawks: https://jpsrobotics2554.org

## Authorship (hard rule)

- Never list an AI agent (Claude, Codex, Copilot, etc.) as an author or co-author.
- No `Co-Authored-By` trailers and no "Generated with …" lines in commit messages or PR descriptions.
- Commits are authored by the human user only. Don't change git author config.

## Stack

- Vite + React 19 + TypeScript, React Router 7
- Tailwind CSS v4 (`src/index.css`), shadcn-style components on Base UI (`src/components/ui/`)
- Icons: `lucide-react`. Font: Inter (`@fontsource-variable/inter`)
- Every route is prerendered to static HTML at build time; the client hydrates it

## Commands

```bash
npm install
npm run dev         # local dev server
npm run build       # typecheck + client build + SSR build + prerender (the real check)
npm run typecheck
npm run lint        # must pass clean
npm run format
```

There are no tests. Run `npm run build` before you commit. It fails on type errors and on routes that don't render.

## Layout

| Path | What |
|---|---|
| `src/data/site.ts` | Content: team info, exec board (`board`), legacy presidents, awards, events, sponsors, press, nav. Change content here, not in the pages. |
| `src/data/gallery.ts` | Gallery images |
| `src/pages/` | One component per route |
| `src/components/site/` | Site sections (Hero, Nav, Footer, Reveal, Seo, …) |
| `src/components/ui/` | Generic UI primitives. Reuse these instead of writing new ones |
| `src/lib/seo.ts` | Route table (`routes`), titles, descriptions, JSON-LD |
| `src/entry-server.tsx` | SSR entry used by the prerender |
| `scripts/prerender.mjs` | Writes `dist/<route>/index.html`, `404.html` and `sitemap.xml` |
| `public/` | Static assets: `exec_images/`, `gallery/`, `sponsor-logos/`, `robots.txt`, `llms.txt` |
| `DESIGN.md` | The design system. Read it before any UI change |

## Conventions

- Follow `DESIGN.md`: near-black background, 1px hairlines, the team green (`--team`) only for meaning, no gradients or shadows on cards.
- Add a page by adding it to `routes` in `src/lib/seo.ts` and to the router in `src/App.tsx`. Prerendering and the sitemap pick it up automatically.
- `sitemap.xml` is generated at build time. Don't commit one to `public/`.
- Exec photos go in `public/exec_images/<firstname>.jpg` (480px wide, under ~100 KB), referenced from `board` in `src/data/site.ts`. A member with no `image` shows their initials.
- Wrap animated sections in `<Reveal>`.
- Match the code around your change: 2-space indent, no semicolons, double quotes, and short comments that explain why.

## Deploy

- Pushing to `main` deploys to Firebase Hosting through `.github/workflows/firebase-hosting-merge.yml`. PRs get a preview channel.
- `vercel.json` is also kept up to date with matching headers and rewrites.
- `main` is production. Build locally before you push.
