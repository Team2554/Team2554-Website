# Game Day | Warhawks 2554

Design the site like a varsity programme. Lead with the team's jersey, real photos and results. Use an engineering drawing for the robot, not stadium lighting behind the copy.

## Rules

- Light pages only. Use white for the masthead and sponsor art, mist for results, solid green for team sections and deep green for the footer. Set ink on gold. No glows, drop shadows, decorative gradients or translucent text.
- All colour literals live in `src/index.css` under `:root`. Use semantic classes, SVG paint variables or `paintColor` for canvas materials. Never use palette utilities. Use rule grey for decoration, not as the only control edge.
- Square controls, tickets, portraits and surfaces. Only metadata pills take `rounded-full`. Divide with a single rule, a gold seam or a ticket perforation. No stacked cards.
- Use `<AppLink>` for links, `<Button>` for buttons. Green primary and green outline on white; gold primary and white outline on green. Inside closing actions keep directional arrows. Label icon buttons, expose active state and preserve visible focus. Controls are at least 44px tall.
- Keep one accessible `h1`. Use `<PageHeader>` on inside pages. Use `<Picture>` with intrinsic dimensions for responsive art. Load below-fold photos lazily. Tint only the home gallery and roster; never recolour sponsor marks.
- Programme width: 1230px maximum with 5vw gutters. Stack the jersey and photo at 740px, switch the roster to rows and split tickets vertically. Keep navigation and Join usable on phones.

## Type and contrast

Self-host Latin WOFF2 via Fontsource. Russo One 400 for mastheads, section titles and roster names. Barlow 500 to 800 for copy, controls and results; preload the regular 400 face. Use tabular Barlow for years. Caveat 700 is exclusive to the six drawing labels. Reserve capitals for jersey artwork and full-size programme headings. Never space out small labels. No text below 12px.

Measured WCAG ratios from `scripts/check-css.mjs`. Body text needs 4.5:1, large display and UI 3:1. The checked display colours also pass 4.5:1.

| Role | Ground | Ratio |
| --- | --- | --- |
| Ink `--foreground` #151B18 | white `--background` / mist `--card` #EFF3EF / gold `--gold` #FFCB43 | 17.47 / 15.59 / 11.55 |
| Secondary `--muted-foreground` #456153 | white / mist | 6.80 / 6.07 |
| Team `--team-text` #155735 | white / mist / paper | 8.58 / 7.66 / 8.50 |
| White `--team-foreground` | green `--team` / deep `--team-hover` #103F2A / ink scrim / charcoal `--viewport` #333333 | 8.58 / 11.89 / 17.47 / 12.63 |
| Gold | green / deep / charcoal | 5.67 / 7.85 / 8.35 |
| Graphite `--graphite` #222D2C | paper `--paper` #FFFEF9 | 14.05 |
| Focus `--ring` (deep) | white / mist / paper / gold | 11.89 / 10.61 / 11.77 / 7.85 |
| Input `--input` #65796E | white / mist | 4.65 / 4.15 |
| Invalid `--destructive` #AB2424 | mist | 6.23 |

`--border` #C7D1CB is a divider. `--popover` uses white and ink. Use white focus on fields, gold inside the viewport.

## Motion and robot sheet

Only three home moments: a 280ms results flip on selection, 200ms portrait zoom on hover and 450ms camera changes. The gallery steps manually. Reduced motion disables CSS movement and jumps to each camera. No page-scroll animation or automatic orbit.

Keep the graphite double frame, registration marks, segmented controls, projection symbol and assembly title block. `RobotViewer` starts with `public/robot/view-iso.jpg`. Without WebGL the five controls switch between 1620 × 796 JPEGs rendered from the live model on the charcoal viewport, without overlays. Show drag instructions only when the viewer is live. Only import `stage/scene` once the viewport intersects. Keep three.js out of the entry chunk and server rendering. Drag or use focused arrows; preserve vertical touch scrolling. Project named model points during camera changes and resize. Labels sit beside a wide drawing and above/below a narrow one. Resetting a preset after a custom view must work.

## Pages

Prerender every route, then hydrate. Home: jersey and six photos, season results, drawing, presidents, sponsors, join and sponsor tickets. Use the board, awards and sponsors data rather than duplicating facts. Credit FIRST separately. Keep applications closed until the team updates the notice.

About retains the story, history and subteams including `#operations`. Team retains portraits and past presidents. Awards and Press are ledgers. Sponsors retains its marks, names, contact and packet. Gallery keeps search and date filters. Info indexes resources. Join keeps the notice and hawk. Unknown paths render the noindex 404.

## What this branch changes

- Replaces dark surfaces, the glow, display/stat band, lit statement and drifting photo with the light varsity programme. Replaces the footer numeral with programme credit, social links and the site index.
- Replaces Inter and Big Shoulders with the three roles above, moves the wordmark to navigation and preloads the team photograph on home.
- Restricts radii to metadata pills, removes the hawk paint exemption, checks SVG and canvas token references, expands contrast checks and requires a Barlow regular preload.
- Moves the 3D scene into the drawing, removes first-visit and scroll effects, and replaces section reveals with explicit interactions.
- Raises the largest inlined HTML limit from 16 to 17 KB gzip for the jersey paths, drawing and programme. Keeps initial JS 107, total JS 252, CSS 10 KB gzip and individual images 270 KB raw.
