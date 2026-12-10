# TODOS

Open work only. Deploy (Firebase Hosting, `.github/workflows/`), the team
accent (`--team`), photo formats (AVIF via `scripts/images.sh`) and the
prerender checks (`scripts/check-dist.mjs`) are done.

## Component tests
**What:** Testing Library tests for `<Reveal>` observer cleanup and the mobile
menu closing on navigation.

**Why:** `npm test` covers the gallery filter and `check-dist` covers each built
page, but neither runs a component in a browser-like DOM. Both behaviours were
checked by hand.

**Depends on:** a DOM test environment (jsdom or happy-dom) as a devDependency.

---

## Exec photos for the remaining captains
**What:** Twelve board members show initials because no photo has been added
(see `board` in `src/data/site.ts`).

**Depends on:** the members sending photos; see "Update the executive board" in
the README.
