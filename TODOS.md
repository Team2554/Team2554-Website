# TODOS

## Tests
**What:** Vitest + Testing Library for the pieces with logic: the gallery
search and date filters, the press year grouping, the `Reveal` observer
cleanup, and the mobile nav sheet (opens, closes on navigation, traps focus).

**Why:** There is no test runner. `npm run build` catches type errors and pages
that fail to render, and nothing else.

**Depends on:** nothing.

---

## Image optimization
**What:** Serve WebP or AVIF for the gallery and sponsor logos, and give the
sponsor strip explicit `width`/`height`.

**Why:** Exec photos are 480px JPEGs at 35 to 75 KB each, so the big win is
done. What is left: `public/gallery` is about 1.6 MB of 960px JPEGs, and a few
sponsor logos are over 1000px wide for a 44px slot.

**Depends on:** nothing.

---

## Font loading
**What:** Preload Inter's Latin file so the first paint does not wait on it.

**Why:** `@fontsource-variable/inter` already sets `font-display: swap` and
splits the font by `unicode-range`, so browsers only fetch the Latin file. A
`<link rel="preload">` for it would remove the swap on first load. The file name
is hashed at build time, so this needs a small Vite plugin or a prerender step.

**Depends on:** nothing.

---

## Join page
**What:** Drive `/join` from a flag in `src/data/site.ts` (open or closed, plus
the application link) so reopening recruiting is a one-line change.

**Why:** The page hard-codes "Applications are closed", while the nav button and
every closing CTA still say "Join the team".

**Depends on:** the team deciding what the closed state should say.
