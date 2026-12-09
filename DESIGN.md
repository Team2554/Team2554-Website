# DESIGN.md — Team 2554 Warhawks

The design system for this site. It governs `src/index.css` and everything in
`src/components/`. If code and this file disagree, one of them is a bug.

**Direction:** Monochrome with one green. Near-black, hairline-structured,
type-led. The team accent carries meaning and nothing else.

---

## The rules

1. **Near-black, never black.** `--background` is `oklch(0.145 0 0)` (`#0a0a0a`).
   Cards sit one step up. No gradient anywhere in the chrome.
2. **Hairlines are the structure.** 1px white at 8%. Card borders, in-card
   dividers, section separators.
   `--card` vs `--background` is **1.06:1** — surfaces have no luminance
   separation, so a border is not optional on a card. Without it the card
   does not look flat, it disappears.
3. **Color is rationed to meaning.** The team accent `--team` (`#15803D`) marks
   identity and action: the primary CTA, section accents, accent text and
   small marks (dots, rules, chips). `--up` and `--down` mark a value going up
   or down. Real sponsor logos keep their color. Everything else — every
   border, label, icon tile, pill — is gray. Color is never used to make
   something look nice, and the accent is never a large surface fill.
4. **Cards have no shadow, no gradient, no glow.** Icon tiles are flat dark
   rounded squares with a plain icon. Never a gradient tile. One sanctioned
   exception lives outside any card: `.cta-glow`, a near-subliminal radial
   pool of `--team` behind the hero wordmark and the closing-CTA buttons (18%
   at the core, gone by 72%). It marks the ask; it appears nowhere else.
5. **Pills carry metadata** — rounded-full, hairline, 12px.
6. **Buttons come in a matched pair** — a primary (light, or `team` green for
   identity actions) and a dark hairline `secondary`, both with a trailing
   glyph. Never a bare label. See "Buttons" below.
7. **Two text tiers only.** No third gray.
8. **Decoration must be content-bearing.** If it doesn't carry information, it
   is not allowed.

## Tokens (dark only — there is no light theme)

```css
--background: oklch(0.145 0 0);   --card:  oklch(0.185 0 0);
--secondary:  oklch(0.24  0 0);   --muted: oklch(0.24  0 0);
--foreground: oklch(0.985 0 0);   --muted-foreground: oklch(0.68 0 0);
--border:     oklch(1 0 0 / 8%);  --input: oklch(1 0 0 / 12%);
--primary:    oklch(0.97 0 0);    --primary-foreground: oklch(0.16 0 0);
--up:         oklch(0.723 0.192 149.58);  /* positive delta only */
--down:       oklch(0.68 0.19 22);        /* negative delta only */
--radius:     0.75rem;

/* The team accent. #15803D is the anchor; everything else in the
   family is derived from it on the same oklch hue (~150), never
   invented ad hoc. */
--team:       oklch(0.527 0.154 150.07);  /* #15803D — solid CTA fills */
--team-hover: oklch(0.448 0.119 151.33);  /* hover of a solid --team fill */
--team-text:  oklch(0.723 0.192 149.58);  /* accent TEXT on the dark bg */
--ring:       oklch(0.627 0.194 149.21);  /* focus rings take the accent */
```

**Section accents.** A section sets `--accent` to one of `--c-about`,
`--c-team`, `--c-sponsors`, `--c-press`, `--c-contact` (see `sectionColor` in
`src/data/site.ts`), each a lightness step on the same hue. `.accent-text`,
`.accent-rule` and `.accent-chip` read it. Small marks and text only, never a
fill.

**Accent derivation.** `#15803D` sits on the oklch hue-150 line. Anything that
needs "a green" — hover states, accent text, the section ladder, `--up` —
takes a lightness step on that same hue, so the site has one green family and
zero one-off greens. `--team` itself is a *fill* color: on `--background` it
measures 3.95:1, which passes for large text and graphics but NOT body text,
so accent-colored text always uses `--team-text` instead. A solid `--team`
fill takes a white label (5.01:1, AA).

Measured contrast (WCAG, sRGB) — all pass AA for body text:

| Token | Hex | vs bg | vs card |
|---|---|---|---|
| `--foreground` | `#fafafa` | 18.96 | 17.85 |
| `--muted-foreground` | `#989898` | 6.87 | 6.47 |
| `--team-text` | `#22c55e` | 8.70 | 8.19 |
| `--team` (fill; white label on top: 5.01) | `#15803d` | 3.95 (large/graphics only) | 3.72 |
| `--up` | `#22c55e` | 8.70 | 8.19 |
| `--down` | `#f75c61` | 6.29 | 5.92 |

`--up` / `--down` are never the only signal — always paired with a sign or arrow.

## Type

One face: **Inter** (variable), self-hosted via `@fontsource-variable/inter`.
Mono (`--font-mono`, the system monospace stack) is reserved for **tabular
numerals only** — award years. Never for labels or running text.

**Eyebrows and labels are sentence-case sans.** No `text-transform: uppercase`,
no letterspacing wider than +0.02em, nothing under 12px.

| Role | Size | Weight | Tracking |
|---|---|---|---|
| Masthead and closing ask (`.cta-display`) | `clamp(1.75rem, 3.6vw, 2.75rem)` | 600 | −0.032em, lh 1.12, **sentence case**. Closing asks are exactly two lines, one sentence per line, paired with two `size="lg"` buttons (light primary + `secondary`). |
| Split heading (About, Legacy) | 1.75rem, 2rem from `sm` | 600 | same class |
| Lead paragraph | 17px | 600 | lh snug |
| Body | 14–16px | 400 | lh 1.6, `--muted-foreground` |
| Eyebrow / label (`.eyebrow`) | 14px | 500 | sentence case, `--muted-foreground` |
| Pill / meta | 12px | 500 | sentence case |

Headline: max three lines at any breakpoint, two preferred. Two-tone emphasis
puts **distinctive** words in white and the generic phrase in
`--muted-foreground` — never inverted.

## Space & breakpoints

4px base. Container `max-w-6xl` (1152px) with a 24px gutter. Section padding
80px mobile / 96px from `sm`; closing asks 96px / 160px.

```
sm  640px   Hero and page mastheads gain height; footer columns pair up
md  768px   Gallery filters get their desktop type size; hover captions begin
lg  1024px  Nav shows its links; About splits into two columns
```

## Building blocks

Generic primitives live in `src/components/ui/` (`Button`, `Input`, `Sheet`).
Reuse them. Site sections live in `src/components/site/`:

| Component | Job |
|---|---|
| `<Reveal>` | One-time fade-up on scroll. Wrap animated sections in it. |
| `<ClosingCta>` | The two-line ask, backglow and matched button pair every page ends on. |
| `<AwardRow>` | One line of the award ledger, shared by `/` and `/awards`. |
| `<SponsorStrip>` | Sponsor logo row in each mark's own color; shared by `/` and `/sponsors`. |
| `<ImageSlot>` | A framed, lazy-loaded photo with explicit `width`/`height`. |
| `<Picture>` | The one `<picture>`: AVIF source plus a JPEG/PNG `<img>`. Variants come from `scripts/images.sh`. |
| `<AppLink>` | The one link: router for pages, new tab for web links and files, same tab for `mailto:`. |
| `<Seo>` | Keeps `<head>` in step with the route after client navigation. |
| `<Hawk>` | The animated hawk on `/join`. Decorative, `aria-hidden`. |

## Pages

Every route is prerendered to static HTML at build time and hydrated by the
client (`react-router-dom`, `BrowserRouter`). Unknown URLs render
`NotFoundPage`; the build writes it to `404.html` with `noindex` and no
canonical, Open Graph or JSON-LD, and Firebase and Vercel serve it with a 404
status.

| Route | Job |
|---|---|
| `/` | Hero wordmark and two actions, who we are with the sponsor strip, the five newest awards, the closing ask. |
| `/about` | Story, history, and one split per subteam. `/about#operations` is the outreach anchor. |
| `/team` | The executive board and every past president. |
| `/awards` | The full award ledger. |
| `/sponsors` | The logo strip, sponsors without a mark, the sponsor ask. |
| `/press` | Every article, year-grouped, each linked to the real thing. |
| `/gallery` | Searchable photo grid with year and month filters. |
| `/join` | Applications notice and the hawk. |
| `/info` | Every external link and resource. |

Nav is six plain links plus a primary **Join the team** button in the accent
green. The footer is the complete index: three link columns, a social icon
row, and the outlined team number across the bottom. It links nothing back to
`jpsrobotics2554.org` — this site IS that site.

Layout choices that avoid a named slop pattern: the hero is a wordmark on an
empty canvas (not a photo orbit); awards, press and legacy are hairline
ledgers (not badge tiles or image cards); the board is a bare portrait grid
(not avatar cards); subteams are heading-and-copy splits (not icon cards).

## Radius

One scale. Nothing else is allowed (no `rounded-md`, `rounded-2xl`, arbitrary
`rounded-[…]`); `--radius-xl` is pinned to 16px and `2xl` is an alias of it.

| Token | Value | Used for |
|---|---|---|
| `rounded-full` | pill | **Buttons** (every size), pills/chips, dots |
| `rounded-xl` | 16px | Surfaces: cards, photos, image slots |
| `rounded-lg` | 12px | Controls and small tiles: inputs, selects, member portraits, row-hover wells |

Nesting: inner radius = outer radius − the gap between them. A photo clipped
inside a bordered card (`overflow-hidden`) inherits the card's curve, so it needs
no radius of its own. Never give a nested child the same radius as its parent
when there is padding between them.

## Buttons

Every button-like element goes through `src/components/ui/button.tsx`. Links
render through it with `render={<Link />}` / `render={<a />}` and
`nativeButton={false}`. No hand-rolled pill classes, no `rounded-full px-7`
overrides, no per-page colour classes.

| Variant | Look | Use |
|---|---|---|
| `default` | light fill | Primary action |
| `team` | `--team` fill, white label | Identity actions (Join, hero primary) |
| `secondary` | dark fill + hairline | Second half of a pair |
| `ghost` | text, muted fill on hover | Icon buttons (menu, close) |
| `link` | underline on hover | Inline text actions |

| Size | Height | Use |
|---|---|---|
| `sm` | 32px | Nav |
| `default` | 40px | In-flow |
| `lg` | 44px | Page-level CTAs and pairs (touch-target floor) |
| `icon` / `icon-sm` | 40 / 32px | Icon-only (always `aria-label`) |

All variants are pills. Trailing glyphs are `<Icon data-icon="inline-end" />`
(dimmed to 60%, optical right padding is handled by the size). Internal
destination: `ArrowRight`; external or `mailto`/file: `ArrowUpRight`. Press is
`scale(0.96)`. Plain text links with an arrow (e.g. "See the coverage") are
not buttons and keep their own muted-text style.

## Motion

One easing, `--ease-site` (`cubic-bezier(0.16, 1, 0.3, 1)`, `ease-site` in
Tailwind). 150ms for hover/press colour changes, 200ms for the sheet slide and
nav border, 500ms hero entrance, 600ms scroll reveal. Hover transitions name
their properties; never `transition: all`. `prefers-reduced-motion` drops the
entrances and, via a catch-all in `index.css`, collapses every transition so
hover lifts and image zooms stop moving.

## Images

Photos carry `.img-outline` (1px white at 10%, inset). Every `<img>` has
explicit `width` and `height` (the file's intrinsic size) so layout never
shifts. Below-the-fold images are `loading="lazy" decoding="async"`; the nav
logo, the hero wordmark (`fetchpriority="high"`) and the `/about` and
`/sponsors` lead images are eager.

The one gradient besides `.cta-glow` is the black scrim under gallery captions:
a legibility aid over a photo, not chrome.

## Accessibility

- All text tokens clear AA (table above). Never rely on color alone.
- `:focus-visible` ring on every interactive element.
- Decoration (`.cta-glow`, the footer numeral, `<Hawk>`) is `aria-hidden`.
- Touch targets ≥44px.
- Exactly one `h1` per page (on `/` it is the wordmark image, named by its
  alt text), section `h2`s, logical heading order.
- Empty states **hide their section** rather than announce absence.

## The test

Put it beside linear.app or the shadcn/studio blocks it came from. If any section
could appear unchanged in another AI-generated site, redesign it until it
couldn't.

## Composition rules

1. **A large decorative numeral needs a reserved empty region.** Placed behind
   content it collides every time. The footer numeral owns the bottom edge for
   this reason.
2. **Two-tone headline: the distinctive word takes white, the generic word takes
   `--muted-foreground`.** Never inverted.
3. **Nothing on the site carries a drop shadow.**
