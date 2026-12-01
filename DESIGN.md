# DESIGN.md — Team 2554 Warhawks

The design system for this site. It governs `src/index.css` and everything in
`src/components/`. If code and this file disagree, one of them is a bug.

**Direction:** Schematic Monochrome. Near-black, hairline-structured, numeral-led,
with a technical-drawing framing language that a robotics team has actually
earned. Reviewed by `/plan-design-review` on 2026-08-25.

---

## The rules

1. **Near-black, never black.** `--background` is `oklch(0.145 0 0)` (`#0a0a0a`).
   Cards sit one step up. No gradient anywhere in the chrome.
2. **Hairlines are the structure.** 1px white at 8%. Card borders, in-card
   dividers, section separators, container-edge rails.
   `--card` vs `--background` is **1.06:1** — surfaces have no luminance
   separation, so a border is not optional on a card. Without it the card
   does not look flat, it disappears.
3. **Color is rationed to meaning.** The team accent `--team` (`#15803D`) marks
   identity and action: the primary CTA, section index marks, accent text and
   small marks (dots, rules, chips). `--up` and `--down` mark a value going up
   or down. Real sponsor logos keep their color. Everything else — every
   border, label, icon tile, pill — is gray. Color is never used to make
   something look nice, and the accent is never a large surface fill.
4. **Cards have no shadow, no gradient, no glow.** Icon tiles are flat dark
   rounded squares with a plain icon. Never a gradient tile. One sanctioned
   exception lives outside any card: `.cta-glow`, a near-subliminal radial
   pool of `--team` behind the hero robot and the closing-CTA buttons (18%
   at the core, gone by about 70%). It marks the ask; it appears nowhere else.
5. **Every panel leads with a number**, set large, heavy, and `tabular-nums`.
6. **Pills carry metadata** — rounded-full, hairline, 12px.
7. **Buttons come in a matched pair** — light primary, dark hairline secondary,
   both with a trailing glyph. Never a bare label.
8. **Two text tiers only.** No third gray.
9. **Decoration must be content-bearing.** If it doesn't carry information, it
   is not allowed. This is the line between this design and the reverted one.

## Tokens (dark only — there is no light theme)

```css
--background: oklch(0.145 0 0);   --card:  oklch(0.185 0 0);
--secondary:  oklch(0.24  0 0);   --muted: oklch(0.24  0 0);
--foreground: oklch(0.985 0 0);   --muted-foreground: oklch(0.68 0 0);
--border:     oklch(1 0 0 / 8%);  --input: oklch(1 0 0 / 12%);
--ring:       oklch(0.60 0 0);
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
--team-soft:  color-mix(in oklch, var(--team) 12%, transparent); /* chips */
--ring:       oklch(0.627 0.194 149.21);  /* focus rings take the accent */
```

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

One face, self-hosted via `@fontsource`: **Inter Variable**. It carries
display, headings and body.

- **Mono** (`.mono`) uses the system monospace stack and is reserved for
  **tabular numerals only**: years, spec values. Never for labels or running
  text.

**The micro-caps eyebrow is retired.** The 11px all-caps letterspaced mono
label (eyebrows, pills, metadata) read as boilerplate "AI dashboard" texture
and hurt legibility at small sizes. Eyebrows and labels are now sentence-case
sans. No `text-transform: uppercase` below display size, no letterspacing
wider than +0.02em, nothing under 12px.

| Role | Size | Weight | Tracking |
|---|---|---|---|
| Display | `clamp(2.5rem, 5.5vw, 4rem)` | 700 | −0.03em, lh 1.06 |
| CTA display (`.cta-display`) | `clamp(1.75rem, 3.6vw, 2.75rem)` | 600 | −0.032em, lh 1.12, **sentence case** — never uppercase; closing asks read as sentences, not posters. Exactly two lines, one sentence per line. Paired with two `size="lg"` rounded-full pills (light primary + `secondary` dark, `px-7`). |
| H2 | `clamp(1.75rem, 2.8vw, 2.25rem)` | 700 | −0.02em, lh 1.15 |
| Panel title | 17px | 600 | −0.01em |
| Stat numeral | `clamp(1.75rem, 2.5vw, 2.5rem)` | 700 | −0.02em, `tabular-nums` |
| Body | 16px | 400 | lh 1.6, ≤55ch, `--muted-foreground` |
| Eyebrow / label | 14px | 500 | sentence case, sans, `--muted-foreground` |
| Pill / meta | 12px | 500 | sentence case, sans |

Headline: max three lines at any breakpoint, two preferred. Two-tone emphasis
puts **distinctive** words in white and the generic phrase in
`--muted-foreground` — never inverted.

## Space & breakpoints

4px base: 4, 8, 12, 16, 20, 24, 32, 48, 64, 96, 128. Container `max-w-6xl`
(1152px), gutter 24px.

```
sm  640px   Sponsor strip becomes one row; board grid goes 2 -> 3 columns
md  768px   Gallery captions switch from always-on to hover
lg  1024px  Full nav replaces the menu sheet; board grid 4 columns; About splits go two-column
```

## Components

- `src/components/site/` holds the page sections (Hero, Nav, Footer, About,
  Awards, Stats, SponsorStrip, ClosingCta, RobotStage, Lightbox, ImageSlot,
  Reveal, Seo, Hawk).
- `src/components/ui/` holds the generic primitives (Button, Input, Sheet).

There is no separate card or chip library. Anything that looks like a card
follows rules 2 and 4: a 1px border is mandatory, and there is no shadow,
gradient or glow. `<ClosingCta>` is the one closing ask every page ends on;
pass it two lines and the page's pair of buttons.

## Pages

Nine routes. The front page argues for one thing; everything else has its own
page.

| Route | Job |
|---|---|
| `/` | Who we are, the newest awards, the ask. |
| `/about` | The team's story, its history, and the four subteams. |
| `/team` | The executive board and past presidents. |
| `/awards` | The full award history. |
| `/press` | Every article, each linked to the real thing. |
| `/sponsors` | Who backs us and how to become a sponsor. |
| `/gallery` | Photos, searchable and filterable by date; a photo opens full-size. |
| `/join` | Recruiting status. |
| `/info` | Every link and contact in one place. |

Routes are listed in `src/lib/seo.ts` and prerendered to static HTML at build
time (`scripts/prerender.mjs`); React Router takes over in the browser. The
build also writes `404.html` and `sitemap.xml`.

## Section layouts

| Section | Page | Audience | Job | Layout |
|---|---|---|---|---|
| Hero | `/` | both | Identify + two paths | The Warhawks wordmark and two actions (solid `--team` primary + hairline secondary) over the robot drawing. |
| About | `/` | both | Who we are | Sponsor strip, a two-tone statement, the team photo. |
| Stats | `/` | sponsor | Scale at a glance | Four numerals in a hairline-ruled row, every one derived from `data/site.ts`. |
| Awards | `/` | sponsor | Credibility | The five newest awards as a ledger, linking to `/awards`. |
| Closing CTA | every page | both | Convert | `<ClosingCta>`: two lines, two pill buttons. |
| Story, history, subteams | `/about` | recruit | Show the work | Split rows: heading left, lead and copy right. |
| Awards | `/awards` | sponsor | Credibility | Full ledger, newest first. |
| Board | `/team` | both | Names and faces | Portrait grid per group, then past presidents in ruled columns. |
| Press | `/press` | sponsor | Credibility | Year-grouped ledger, one hairline per item, every one linked out. |
| Sponsors | `/sponsors` | sponsor | Who backs us | Logo strip, then a name table for sponsors without a logo. |
| Footer | all | both | Complete index | Link columns over an oversized outlined `2554`. |

Nav keeps six plain links plus a primary **Join** button in the accent green —
no index numbers on the links (a menu is not a numbered run), and no team
number beside the logo (the wordmark already carries it). The old red
recruiting CTA is retired: every call to action is `--team` green, so action
has one colour sitewide. The footer is the complete index. It links nothing back to `jpsrobotics2554.org` — this site IS that site.

**The season section is gone.** It hard-coded REBUILT, the 2026 game. A section
whose whole job is "prove it's current" goes stale faster than anything else on
the site, and it did. The current-season signal now lives where it cannot rot:
Impact's seasons-competed figure and the award ledger, both derived from data.
(The hero's tick strip carried that signal until the hero went to photographs;
the derived figures survived the change, the chart did not.)

## Motion

One piece of motion is the centrepiece: the hero robot. Everything else stays
quiet so it reads as the one moving thing on the page.

- **Hero robot.** Draws in once on load, turns slowly, follows a sideways drag
  or the arrow keys, and raises its elevator as the page scrolls.
- **Hero copy.** Rises in once (500ms, staggered).
- **Sections below the fold** fade up once as they scroll in (`<Reveal>`, 600ms).
- **Stat numerals** count up once when they scroll in.
- **Page changes** cross-fade (140ms out, 280ms in) through the View
  Transitions API where the browser has it.
- Hover and focus changes take 150ms.

All easing is `cubic-bezier(0.16, 1, 0.3, 1)`. Under `prefers-reduced-motion`
the robot holds still (it still turns when dragged), numerals show their final
value, and reveals and page transitions are off. Do not add per-card hover
effects or more entrance animations; they are what makes a page look generated.

## The hero robot

`src/components/site/robot/scene.ts`, mounted by `<RobotStage>`.

- It is a hairline drawing, not a render: `--muted-foreground` lines for
  structure, the accent green only for parts that move (wheels, the elevator's
  moving stage, the scorer's rollers). Faces are filled with `--background` so
  hidden lines stay hidden. No lighting, no textures, no shadows.
- three.js is fetched with `import()` after the page is idle. It must never be
  imported at the top level of anything the pages import, or it lands in the
  main bundle and the prerender.
- The model is an estimate built from photos of the 2025 robot. The caption
  under it says so. **To use real CAD:** export the robot as a `.glb`, put it in
  `public/models/`, and replace `buildRobot()` with a `GLTFLoader` that draws
  each mesh's edges the same way. Keep the caption honest about which robot it
  is.
- Without WebGL the stage removes itself and the hero is the wordmark and
  buttons.

## Accessibility

- All text tokens clear AA (table above). Never rely on color alone.
- `:focus-visible` ring on every interactive element.
- Decorative elements (the backglow, the footer numeral) are `aria-hidden`.
- Touch targets ≥44px.
- One `h1`, section `h2`s, logical heading order.
- Empty states **hide their section** rather than announce absence.

## The test

Put it beside linear.app or the shadcn/studio blocks it came from. If any section
could appear unchanged in another AI-generated site, redesign it until it
couldn't.

## Composition rules (from /design-shotgun, 6 rounds)

1. **A large decorative numeral needs a reserved empty region.** Placed behind
   content it collides every time. Proven across five separate placements.
2. **Cards may crop at the viewport edge, never past their own label.** The
   reference crops cards; it never makes one unreadable.
3. **Chart bars: 9px wide, 9px gap.** Wider bars read as squares, not bars.
4. **Two-tone headline: the distinctive word takes white, the generic word takes
   `--muted-foreground`.** Never inverted. `THE` is gray; `WARHAWKS` is white.
5. **Nothing on the site carries a drop shadow.** (The one exception used to
   be the hero's `2554` tile; it was cut with the orbit on 2026-09-21.)
