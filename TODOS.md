# TODOS

Open work only. Deploy (Firebase Hosting, `.github/workflows/`), the team
accent (`--team`) and exec-photo compression are done.

## Tests
**What:** Vitest and Testing Library, plus a prerender smoke test.

**Why:** There is no test runner. `npm run build` catches type errors and routes
that crash, but not a page that loses its `h1`, a link to an id that does not
exist, or a broken gallery filter.

**Worth covering first:**
- Prerender smoke test: every route in `dist/` has exactly one `h1`, and every
  internal `href` (including `#hash`) resolves to a route or an id.
- Gallery search, year and month filtering.
- `<Reveal>` observer cleanup, and the mobile nav sheet closing on navigation.

**Depends on:** nothing.

---

## Photo formats
**What:** Serve `public/gallery/` (1.6 MB, 12 JPEGs) and `public/exec_images/`
(668 KB, 9 JPEGs) as WebP or AVIF, keeping the JPEGs as originals elsewhere.

**Why:** They are already resized (960px and 480px wide), so this is a modest
saving, not a fix. Worth doing only if the Gallery is slow on phones.

**Cost:** Lossy. Needs a home for the originals, and every `src` in
`src/data/gallery.ts` and `src/data/site.ts` changes.

---

## Exec photos for the remaining captains
**What:** Twelve board members show initials because no photo has been added
(see `board` in `src/data/site.ts`).

**Depends on:** the members sending photos; see "Update the executive board" in
the README.
