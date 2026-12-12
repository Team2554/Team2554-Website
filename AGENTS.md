# AGENTS.md

Website for FRC Team 2554, the JPS Warhawks: https://jpsrobotics2554.org

## Authorship (hard rule)

- Never list an AI agent (Claude, Codex, Copilot, etc.) as an author or co-author.
- No `Co-Authored-By` trailers and no "Generated with …" lines in commit messages or PR descriptions.
- Commits are authored by the human user only. Don't change git author config.

## Stack

- Vite + React 19 + TypeScript, React Router 7
- Tailwind CSS v4 (`src/index.css`), shadcn-style components on Base UI (`src/components/ui/`)
- Icons: `lucide-react`. Self-hosted Latin fonts: Russo One for display, Barlow for text and controls, Caveat 700 only for drawing labels (`@fontsource/*`)
- Every route is prerendered to static HTML at build time; the client hydrates it

## Commands

```bash
npm install
npm run dev         # local dev server
npm run build       # typecheck + client build + SSR build + prerender + dist checks and budgets
npm run typecheck
npm run lint        # eslint (design/link rules), knip, header parity, CSS tokens and contrast
npm test
npm run format
```

Run `npm run lint`, `npm test`, `npm run format:check` and `npm run build` before you commit. CI runs the same on every PR and before every deploy. A failure message names the fix; change the code, not the rule. Rule exceptions live only in `eslint.config.js`.

## Layout

| Path | What |
|---|---|
| `src/data/site.ts` | Content: team info, exec board (`board`), legacy presidents, awards, sponsors, press, nav, social and off-site links. Change content here, not in the pages. |
| `src/data/gallery.ts` | Gallery images |
| `scripts/` | `images.sh` (image variants), `check-*.mjs` (the checks above), `prerender.mjs` |
| `src/pages/` | One component per route |
| `src/components/site/` | Site sections (Hero, Nav, Footer, RobotViewer, Seo, …) |
| `src/components/ui/` | Generic UI primitives. Reuse these instead of writing new ones |
| `src/lib/seo.ts` | Route table (`routes`), titles, descriptions, JSON-LD |
| `src/entry-server.tsx` | SSR entry used by the prerender (routes and the 404 page) |
| `scripts/prerender.mjs` | Writes `dist/<route>/index.html`, `404.html` (from `NotFoundPage`) and `sitemap.xml` |
| `public/` | Static assets: `exec_images/`, `gallery/`, `sponsor-logos/`, `robots.txt`, `llms.txt` |
| `DESIGN.md` | The design system. Read it before any UI change |

## Conventions

- Follow `DESIGN.md`. Colours are tokens in `src/index.css` `:root`; use role classes (`text-team-text`, `bg-card`, …), never a palette step.
- Add a page by adding it to `routes` in `src/lib/seo.ts` and to `pages` in `src/App.tsx`; name the file `<Key>Page.tsx` and give it a `<PageHeader>`. Prerendering and the sitemap pick it up automatically. Unknown URLs render `NotFoundPage`, which the prerender writes to `404.html`.
- `sitemap.xml` is generated at build time. Don't commit one to `public/`.
- The Awards, Executive board, Sponsors and Press sections of `llms.txt` are rewritten from `src/data/site.ts` at build time. Its History bullets are hand-written, so mention notable new awards there too.
- Exec photos go in `public/exec_images/<firstname>.jpg` (480px wide), then run `scripts/images.sh`; reference them from `board` in `src/data/site.ts` with `portrait("<firstname>", <height>)`. A member with no `image` shows their initials.
- Images use `<Picture>` with `loading="lazy"` unless they are above the fold.
- Use square edges, green fields and gold trim. Keep normal labels in sentence case. Render links with `<AppLink>` and buttons with `<Button>` (link buttons use `nativeButton={false}` and `render={<AppLink href=… />}`).
- No section reveals or automatic gallery motion. Limit home movement to results, portraits and explicit camera input. Respect reduced motion.
- Keep `stage/scene.ts` behind the intersection-triggered `import()` in `RobotViewer`. The initial HTML must include `/robot/view-iso.jpg` and all five view buttons. Render `public/robot/view-*.jpg` from the live presets with overlays hidden. Verify both WebGL and static views. Presentation colours, including SVG and canvas paint, come from `:root`.
- Match the code around your change: 2-space indent, no semicolons, double quotes, and short comments that explain why.

## Deploy

- Pushing to `main` deploys to Firebase Hosting through `.github/workflows/firebase-hosting-merge.yml`. PRs get a preview channel.
- `vercel.json` carries the same headers as `firebase.json`; `npm run lint` fails if they drift.
- `main` is production. Build locally before you push.
