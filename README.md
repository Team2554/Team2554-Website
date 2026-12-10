# Team 2554 Warhawks — Website

The official website of **FIRST Robotics Competition Team 2554, The Warhawks**, from John P. Stevens High School in Edison, NJ.

**Live:** https://jpsrobotics2554.org

Built with Vite, React 19, TypeScript, React Router 7 and Tailwind CSS v4. At build time, every route is turned into static HTML, so pages load fast and search engines and link previews see real content. React then takes over the page in the browser.

---

## Quick start

You need **Node.js 24**. CI uses the same version.

```bash
git clone https://github.com/Team2554/Team2554-Website.git
cd Team2554-Website
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173). Edits reload instantly.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the local dev server with hot reload |
| `npm run build` | Typecheck, then build the client, the server-render bundle and the static HTML for every route, plus `sitemap.xml`, then check the output (`scripts/check-dist.mjs`: one `h1` per page, links resolve, size budgets). Output goes to `dist/` |
| `npm run preview` | Serve `dist/` locally to check the production build |
| `npm run typecheck` | TypeScript only, no output |
| `npm run lint` | ESLint (design-system and link rules), knip (dead code), the Firebase/Vercel header parity check and the CSS token and contrast check. Must pass with no errors or warnings |
| `npm test` | Unit tests (`src/**/*.test.ts`, Node's test runner) |
| `npm run format` | Prettier on all `.ts` / `.tsx` / `.js` / `.mjs` files (`format:check` only checks) |

**Run `npm run lint`, `npm test` and `npm run build` before every push.** CI runs the same checks on every pull request and before every deploy.

## Project layout

```
src/
  data/site.ts        All site content: team info, exec board, past presidents,
                      awards, sponsors, press, nav and social links
  data/gallery.ts     Gallery photos and captions
  pages/              One component per route (HomePage, TeamPage, …)
  components/site/    Page sections: Nav, Footer, Hero, Reveal, Seo, …
  components/ui/      Shared primitives (Button, Input, Sheet)
  lib/seo.ts          Route table: paths, titles, descriptions, structured data
  entry-server.tsx    Server-render entry used by the prerender step
  main.tsx            Browser entry (hydrates the prerendered HTML)
  index.css           Tailwind setup, theme tokens, global styles
scripts/prerender.mjs Writes dist/<route>/index.html, 404.html and sitemap.xml
public/               Static files served as-is (photos, logos, robots.txt, PDF); run `scripts/images.sh` after adding a photo to regenerate its AVIF and resized variants
DESIGN.md             The design system. Read before changing any UI
```

## Common tasks

### Update text, awards, sponsors or press
Almost all content lives in **`src/data/site.ts`**. Edit it there, not in the page components. Each section has a comment that explains its fields and where the facts come from.

### Update the executive board
1. Add or replace the photo in `public/exec_images/` as a **JPEG about 480px wide** (`firstname.jpg`). Keep it under ~100 KB, then run `scripts/images.sh` to make its AVIF.
2. Edit the `board` array in `src/data/site.ts`. Set `image: portrait("firstname", <the file's pixel height>)`, or leave `image` out to show the person's initials.
3. When a year ends, add the outgoing presidents to `legacyPresidents` in the same file.

### Add a gallery photo
Put the image in `public/gallery/`, resized to about **960px wide**, run `scripts/images.sh` (it writes the 480px and AVIF variants), then add an entry to `src/data/gallery.ts` with `galleryPhoto("name", width, height)` using the file's own size. The year filter updates on its own.

To resize on macOS:
```bash
sips --resampleWidth 960 -s format jpeg -s formatOptions 70 photo.jpg
```

### Add a new page
1. Create `src/pages/MyPage.tsx` (the file name must be the route key capitalised plus `Page`, which the sitemap's `lastmod` relies on) and render `<Seo page="mypage" />` at the top. Give it exactly one `h1`, normally through `<PageHeader>`.
2. Add a `mypage` entry to `routes` in `src/lib/seo.ts` (path, title, description).
3. Add it to the `pages` map in `src/App.tsx`. TypeScript fails the build if a route has no page or a page has no route.

The page is then prerendered and added to the sitemap automatically. Don't commit a `sitemap.xml`; the build generates it. Unknown URLs render `src/pages/NotFoundPage.tsx`, which the build also writes to `dist/404.html`.

### Change the look
Read `DESIGN.md` first. In short: near-black background, 1px hairline borders, the team green (`--team`) used only where it means something, and no gradients or shadows on cards.

## Deployment

The site is hosted on **Firebase Hosting**.

- **Push to `main`:** GitHub Actions builds the site and deploys it to production (`.github/workflows/firebase-hosting-merge.yml`).
- **Open a pull request:** a preview deploy goes up and the link is posted on the PR.

Caching headers are set in `firebase.json`. Hashed assets in `/assets` are cached forever, and HTML is always re-checked so a new deploy shows up right away. `vercel.json` mirrors that setup in case the site ever moves to Vercel.

## Contributing

1. Branch off `main`, make your change and run `npm run build && npm run lint`.
2. Open a PR and check the preview link.
3. Merge once it looks right. Merging deploys it.

Commit messages follow a loose conventional style: `feat:`, `fix:`, `content:`, `style:`, `perf:`, `docs:`, `ci:`. Commits are authored by people only. See `AGENTS.md` for the rules AI coding tools must follow in this repo.

## Contact

Questions about the site or the team: **jpsrobotics@gmail.com**
