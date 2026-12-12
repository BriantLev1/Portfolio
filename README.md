# WDD 331R Portfolio

**Student:** Briant Woolley
**Semester:** Fall semester of 2026
**Live Site:** [View Site](https://briantlev1.github.io/Portfolio/)

## About

This repository is my portfolio for WDD 331R: Advanced CSS.
Each week I add new pages and styles as I work through the course
assignments. The site deploys automatically to GitHub Pages on
every push to main.

## Pages

- [Home](index.html)
- [Custom Properties and Nesting](unit-1/custom-properties/index.html)
- [Layered Components](unit-2/layered-components/index.html)
- [::part() and ::slotted()](unit-2/part-and-slotted/index.html)
- [Visual Effects](unit-3/visual-effects/index.html)
- [Editorial Layout](unit-4/grid-layouts/editorial.html)
- [Responsive Card Grid](unit-4/grid-layouts/cards.html) (also my `display: contents` choose topic)
- [Container Queries](unit-4/advanced/container-demo.html)
- [Sticky Positioning](unit-4/advanced/sticky-demo.html)
- [Resume and Print Stylesheet](resume.html) (also my accessible SVG icon system)
- [Contact Form](contact.html)
- [Interpolate Size](unit-5/interpolate-size/interpolate-size.html) (my `interpolate-size` choose topic)
- [Animation Choreography](choose-topics/choreography/index.html) (my animation choreography and custom easing choose topic)
- [Meaningful Motion](unit-6/motion/index.html) (also applies my animation choreography and custom easing choose topic)
- [BYU-Idaho Landing Page Redesign](https://briantlev1.github.io/Portfolio/unit-7/reimagined-home/index.html) (also my light and dark switch)

## Dark Mode

The site supports **light mode, dark mode, and a system default** option. A gear/sun/moon
toggle in the header opens a small menu where you pick a theme. The choice is saved in
`localStorage` under the key `theme-preference`, so it persists between visits. With no
saved choice, the site follows your operating system's light or dark setting.

How it works:

- **Color tokens** live in `css/tokens/colors.css`, in three parts:
  1. **Seeds** (`--seed-*`): the raw, human-chosen colors. The accent seed is an `oklch()`
     color, and the accent ramp (`--accent-200` through `--accent-800`) is generated from it
     with `color-mix(in oklch, ...)`.
  2. **Color-scheme switching rules**: `:has()` selectors that watch the checked
     `theme-preference` radio button and set `color-scheme: dark` when needed.
  3. **Semantic tokens** (`--color-*`): defined with `light-dark()`, so each token holds
     both its light and dark value. These are the only color tokens that pages and
     components should use (for example `var(--color-bg)` and `var(--color-text)`).
- **The toggle** is a `<details>` menu with three radio inputs (light, system, dark),
  styled in `css/components/theme-toggle.css`.
- **Persistence** is handled by `js/theme-preference.js`, which restores the saved choice
  before first paint (no flash of the wrong theme) and saves any new choice. It is loaded
  in the `<head>` without `defer` or `async`, before the stylesheet:

```html
<script src="js/theme-preference.js"></script>
<link rel="stylesheet" href="css/main.css">
```

To change the brand color, edit the hue in `--seed-accent` in `css/tokens/colors.css`.

## Typography

All type decisions live in one block in `css/tokens/variables.css`, the same way color
lives in `colors.css`. Components never use raw sizes; they use role tokens.

**Modular scale.** The ratio is 1.25 (major third). Every step is the base size times
1.25^n, so sizes relate to each other instead of being picked one by one. I chose it
because it gives clear steps between heading levels without making the biggest sizes too
large for a card-based portfolio. The base is 16px on a 320px viewport and 18px on a
1280px viewport.

| Step | Scale position | At 320px | At 1280px | Fluid? |
| --- | --- | --- | --- | --- |
| `--font-size-sm` | n-1 | 14px | 14px | No (fixed so small text stays legible) |
| `--font-size-md` | n0 | 16px | 18px | Yes |
| `--font-size-lg` | n1 | 20px | 22.5px | Yes |
| `--font-size-xl` | n2 | 25px | 28.1px | Yes |
| `--font-size-2xl` | n3 | 31.3px | 35.2px | Yes |
| `--font-size-3xl` | n4 | 39.1px | 44px | Yes |
| `--font-size-4xl` | n5 | 48.8px | 54.9px | Yes |

**Fluid sizing.** Each fluid step is `clamp(min, intercept + slope vw, max)`, where
`slope = (max - min) / (1280 - 320) x 100` and `intercept = min - slope x 320px` (in rem).
That makes every step land on its exact target size at 320px and 1280px, and scale
linearly in between. Because the min and max are in `rem`, the text still respects the
user's browser font size setting.

**Line height.** Each step has a matching `--line-height-*` token: open (1.5 to 1.6) for
reading sizes, tighter (1.1 to 1.3) for big headings so multi-line headings hold together.

**Semantic roles.** A second layer points roles at scale steps. Components use only these:

| Role | Points at | Used for |
| --- | --- | --- |
| `--font-size-caption` | `sm` | Bylines, tags, footer text |
| `--font-size-body` | `md` | Body text |
| `--font-size-heading-sm` | `lg` | `h3` and `h4`, card titles |
| `--font-size-heading-md` | `xl` | `h2` |
| `--font-size-heading-lg` | `3xl` | `h1` on inner pages |
| `--font-size-display` | `4xl` | Homepage `h1` |

Each size role has a matching `--line-height-*` role. To change which step a role uses,
edit one line.

**Web font.** Headings use Space Grotesk, a variable font (weights 300 to 700) in one
22 KB Latin subset file, self-hosted in `fonts/`. It is declared in `css/main.css` with
`font-display: swap`: the browser shows the fallback stack immediately and swaps the font
in when it loads, so text is never invisible. I chose `swap` over `optional` because the
heading font is part of the site's look and I want it to always show up. Body text uses
the system font stack, so only one font file is downloaded. `index.html` preloads the font
file so the swap happens sooner. The font license is in `fonts/OFL-Space-Grotesk.txt`.

```css
--font-family-heading: "Space Grotesk", system-ui, -apple-system, "Segoe UI", sans-serif;
--font-family-body: system-ui, -apple-system, "Segoe UI", sans-serif;
```

**Unused tokens.** The old aliases `--font-family-sans`, `--font-family-base`, and
`--font-size-base` were removed in the Unit 5 token audit (see below).

## Project Structure

```
Portfolio/
├── css/
│   ├── base/
│   │   ├── elements.css      # Bare element styles (body, headings, links, forms)
│   │   └── reset.css         # Minimal CSS reset
│   ├── components/
│   │   ├── card.css          # Homepage link cards (scoped under .card-group)
│   │   ├── effects.css       # Unit 3 visual effects (scoped under .effects-page)
│   │   ├── icons.css         # Sizing and alignment for the inline SVG icons
│   │   └── theme-toggle.css  # Light / system / dark theme toggle
│   ├── layout/
│   │   └── primary.css       # Page skeleton: top bar, header, card grid, footer
│   ├── tokens/
│   │   ├── colors.css        # Seed, color-scheme, and semantic color tokens (light-dark)
│   │   └── variables.css     # Type scale and roles, spacing, radius, transition, icon, and focus tokens
│   ├── utilities/
│   │   └── utilities.css     # Single-purpose helpers (.visually-hidden, .text-center)
│   └── main.css              # Entry point: layer order, imports, resume screen and print styles
├── fonts/
│   ├── space-grotesk-latin-wght-normal.woff2  # Self-hosted variable heading font
│   └── OFL-Space-Grotesk.txt                  # Font license
├── dist/
│   └── styles.css            # Bundled, minified build output (committed on purpose)
├── js/
│   └── theme-preference.js   # Restores and saves the theme choice (loaded in <head>)
├── unit-1/                   # Unit 1 assignments
├── unit-2/                   # Unit 2 assignments and choose topics
├── unit-3/                   # Unit 3 choose topics (visual effects)
├── unit-4/
│   ├── advanced/             # Unit 4 assignments: container queries and sticky positioning
│   │   ├── container-demo.html  # One card in a narrow and a wide container (@container)
│   │   ├── container-demo.css
│   │   ├── sticky-demo.html     # Sticky TOC and headings, plus the overflow fix
│   │   └── sticky-demo.css
│   └── grid-layouts/         # Unit 4 assignments and choose topic
│       ├── editorial.html    # Editorial layout (grid-template-areas)
│       ├── editorial.css
│       ├── cards.html        # Responsive card grid (auto-fit, display: contents)
│       └── cards.css
├── unit-5/
│   └── interpolate-size/     # Unit 5 choose topic: animating height to auto
│       ├── interpolate-size.html  # Animated accordion (native details and summary)
│       └── interpolate-size.css
├── unit-6/
│   ├── choreography/         # Unit 6 choose topic: stagger, crossfade, custom easing
│   │   ├── index.html        # Fish market catch cards (stagger + skeleton crossfade)
│   │   └── choreography.css
│   └── motion/               # Unit 6 assignment: transitions, keyframes, reduced motion
│       ├── index.html        # Activity dashboard (provided markup, unmodified)
│       └── motion.css        # All motion CSS for the page
├── resume.html               # Resume page (prints cleanly to PDF, inline SVG icon sprite)
├── contact.html              # Contact form page (stub, does not submit)
├── index.html                # Homepage
├── package.json              # Build script and dev dependency
└── README.md
```

## Unit 4: Grid Layouts and Advanced Techniques

Both pages in `grid-layouts/` load `css/main.css` for the shared tokens and then add their
own stylesheet. The two demos in `advanced/` are standalone: each loads only its own
stylesheet, so they do not use the shared tokens or follow the theme toggle.

- **Editorial layout** (`editorial.html`): `.layout` uses `grid-template-areas`. It is a
  single stacked column on small screens and two columns with a fixed-width sidebar on
  wider screens. The header nav uses Flexbox because its links are a one-dimensional row.
- **Responsive card grid** (`cards.html`): `.card-grid` uses
  `repeat(auto-fit, minmax(min(240px, 100%), 1fr))`, so cards are at least 240px wide, share
  extra space equally, and never overflow their container.
- **Choose topic, `display: contents`:** each card's body wrapper `div` is removed from the
  layout tree so its heading, text, and link become direct items of the card's grid. The
  `1fr` text row pins the "Read more" link to the bottom of every card. The wrapper is a
  plain `div` with no role, no ARIA attributes, and no interactivity, so it is safe to flatten.
- **Container queries** (`container-demo.html`): the same card component is placed in a
  narrow sidebar slot and a wide main slot. The wrapper around each card sets
  `container-type: inline-size` and `container-name: card-slot`, and `@container` rules
  style the card inside it. The card is stacked by default, becomes image-left and
  text-right at 28rem, and gains a larger image, roomier spacing, an extra paragraph, and a
  button-style link at 48rem. There are no media queries and no JavaScript, so the card
  responds to the space it is given rather than to the viewport.
- **Sticky positioning** (`sticky-demo.html`): a table of contents (`top: 1.5rem`) and
  section headings (`top: 0`) stay pinned while the reader scrolls. The rounded page
  wrapper originally used `overflow: hidden` to clip a decorative shape, which made it a
  scroll container and silently stopped sticky from working. Changing it to
  `overflow: clip` keeps the same clipping without creating a scroll container. The CSS
  has a comment at the fix explaining the cause and the alternative.

## Unit 5: Resume, Print Stylesheet, and Contact Form

Both pages sit at the repo root and load only `css/main.css`.

- **Resume** (`resume.html`): semantic sections (`h2` per section, `article` per
  entry, a description list for skills), styled on screen with the shared color, type,
  spacing, and shadow tokens.
- **Print stylesheet:** the `@media print` block is at the bottom of `css/main.css`, after the resume screen styles. It:
  - forces the light theme, even if the visitor chose dark mode;
  - hides the top bar, theme toggle, and footer;
  - switches to 11pt Georgia, with sizes in `pt`;
  - prints each link's URL with `::after`, skipping `#`, `mailto:`, and `tel:` links;
  - uses `break-inside: avoid` on each entry, `break-after: avoid` on headings, and
    `orphans` and `widows` of 3;
  - uses `print-color-adjust: exact` only on the accent header band, the one place where the
    background color carries meaning.
- **Contact form** (`contact.html`): every field has a `<label>` tied to its
  input with matching `for` and `id`. The base look of the controls is in
  `css/base/elements.css`, and the form layout is there too, using element selectors only. `accent-color` is set
  once on `:root` in `colors.css`, so the checkbox uses the brand color. The textarea uses
  `field-sizing: content` with `min-block-size` and `max-block-size`, so it grows with its text
  in Chrome, Edge, and Safari 26.2+ and stays a normal resizable textarea elsewhere. The form
  does not submit anywhere.

### Choose topic: `interpolate-size`

The page in `unit-5/interpolate-size/` is standalone, like the demos in `unit-4/advanced/`.
It loads only its own stylesheet, so it does not use the shared tokens or follow the theme
toggle. It does follow the visitor's system light or dark setting through
`prefers-color-scheme`.

Animating an element from a fixed height to `auto` has never worked in CSS, because
`auto` is not a number until layout runs, so the browser has no midpoint to calculate.
`interpolate-size: allow-keywords` lets the browser resolve keywords like `auto`,
`min-content`, and `max-content` to concrete values before interpolating.

- **Opt-in:** `interpolate-size: allow-keywords` is set once on `:root`. The property is
  inherited, so every element on the page gets the behavior.
- **Markup:** four native `<details>` and `<summary>` disclosures, each with a `.panel`
  wrapper around the expandable content. The browser handles the open state, so no
  JavaScript is needed to open or close anything.
- **Animation:** `.panel` starts at `height: 0` with `overflow: hidden` and
  `transition: height 0.35s ease`. `details[open] .panel` sets `height: auto`. The
  `overflow: hidden` is required to clip the content while the panel is growing.
- **Reduced motion:** a `prefers-reduced-motion: reduce` block sets `transition: none` on
  the panel and on the plus/close icon, so visitors who ask for less motion get an
  instant open.
- **Progressive enhancement:** in browsers without support (Firefox and Safari at the time
  of writing), the accordion still opens and closes instantly. Chrome and Edge 129 and
  later get the smooth animation.
- **Optional fallback:** a small script in the page checks
  `CSS.supports('interpolate-size', 'allow-keywords')`. Only when it returns false, it
  measures each panel's `scrollHeight` on toggle and sets an explicit pixel height, so
  older browsers can animate too. Wrapping it in `CSS.supports()` keeps it from
  conflicting with `height: auto` in browsers that support the property. The same check
  fills in a small status label at the top of the page so it is clear which path is running.
- **Known limitation:** the opening animation is smooth, but because `<details>` hides its
  content as soon as `open` is removed, closing can still snap shut in some browsers.

### Token audit

I searched for each custom property in `colors.css` and `variables.css` and checked for
`var()` uses outside the defining file.

- **Removed (unused):** `--font-family-mono`, `--font-family-sans`, `--font-family-base`,
  `--font-size-base`, and the duplicate `--shadow-*` block in `colors.css`.
- **Naming drift settled:** the site uses `--spacing-*`. The old `--space-*` aliases were
  removed after `primary.css`, `cards.css`, and `editorial.css` were renamed to match.
- **Added:** `--color-surface-alt`, which `editorial.css` already used with a light-only
  fallback.
- **Now used:** `--color-border-strong` (input borders), `--color-accent-hover` (button
  hover), and `--font-size-2xl` (resume name).
- **Kept on purpose:** the accent ramp (`--accent-200` to `--accent-800`) was required by the
  dark mode assignment. `--accent-300` and `--accent-700` are used by the print stylesheet; the
  other five steps are not used yet.
- **Fixed bug:** `variables.css` set `color-scheme: light dark`, which overrode `colors.css`
  and broke the Light option of the theme toggle. Only `colors.css` sets `color-scheme` now.

## Unit 6: Animation Choreography and Custom Easing

### Choose topic: choreography

The page in `unit-6/choreography/` is standalone, like the demos in `unit-4/advanced/`
and `unit-5/interpolate-size/`. It loads only its own stylesheet, so it does not use the
shared tokens or follow the theme toggle. Choreography is about the timing relationships
between animations: six cards appearing at once feel like a page load, while six cards
appearing 60ms apart feel like the interface is presenting them.

- **Stagger with `--index`:** each card has an inline `style="--index: N"`, and one rule
  computes the delay, so adding a card needs no new CSS. A small script sets `--index`
  from DOM order as a backup if it is missing.

```css
.card {
  animation: slide-up 400ms var(--ease-enter) both;
  animation-delay: calc(var(--index, 0) * 60ms);
}
```

- **Stagger size:** 60ms is 15% of the 400ms duration, inside the 20 to 30 percent
  guideline, and the total stagger across six cards is 300ms, well under one second.
- **`animation-fill-mode: both`:** cards are invisible during their delay and stay visible
  after the animation ends. Without it, a delayed card would show, vanish, then fade in.
- **Skeleton to content crossfade:** each card holds a skeleton and its real content in the
  same grid cell (`grid-area: 1 / 1`). Adding `is-loaded` to the list runs a staggered
  fade-out on the skeleton and a staggered fade-in on the content, which starts 150ms later
  so the skeleton begins leaving first. The demo simulates a data fetch with a 1.4 second
  timer, and the "Reload the catch" button replays the whole sequence.
- **Custom easing:** two `cubic-bezier()` curves are stored as tokens on `:root`:
  - `--ease-enter: cubic-bezier(0.16, 1, 0.3, 1)` (Considered Enter) starts fast and
    brakes hard to a precise stop. It drives the card entrance and the content fade-in.
  - `--ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1)` (Spring) has a y2 above 1, so it
    overshoots and settles. It pops the "Just in" badges and is not used on exits.
- **Reduced motion:** a `prefers-reduced-motion: reduce` block removes every animation and
  leaves each element in its finished state, with the skeletons hidden and the content
  visible, so the layout is complete without motion.
- **Accessibility:** the list sets `aria-busy` while loading, and a `role="status"` line
  announces when the catch has loaded. The skeleton bars are `aria-hidden`.
- **Fonts:** headings use Bricolage Grotesque and body text uses Karla, loaded from Google
  Fonts, with system fonts as the fallback.

## Unit 6: Meaningful Motion with Reduced-Motion Support

The page in `unit-6/motion/` links to the shared `css/main.css` for tokens and base styles,
and to its own `motion.css` for every motion rule. The HTML is the provided markup, unchanged.

- **Transitions:** every transition names its properties explicitly, and `transition: all`
  is not used anywhere. Motion scales with visual weight: the primary button lifts, scales,
  and springs; the secondary button lifts slightly; the ghost button only tints its
  background. Nav links get a quiet curve, while `.nav-cta` gets a livelier one.
- **Forward and reverse timing:** the base rule holds the slower "leave" transition and the
  `:hover` / `:focus-visible` rule overrides it with a faster "enter" transition, so
  elements respond quickly and settle back gently.
- **Cards:** `.card` lifts with a shadow and border change, and `.card-link` transitions
  independently with a small nudge to the right.
- **Status badge keyframes:** `badge-pulse` animates only `transform` and `opacity`, loops
  with `animation-iteration-count: infinite`, and uses `animation-direction: alternate` so
  it reverses smoothly. It is a slow breathing pulse that signals "live" without drawing
  alarm.
- **Reduced motion:** all transitions and keyframes live inside
  `@media (prefers-reduced-motion: no-preference)`, and I use that one approach throughout
  the file. Hover and focus color changes sit outside the block, so they still happen
  instantly. With reduced motion, the badge gets a static green ring (`box-shadow`) so it
  still reads as active, rather than being left with nothing.
- **Choose topic (choreography and custom easing):** the badge uses a custom
  `cubic-bezier(0.45, 0.05, 0.55, 0.95)` curve instead of `ease-in-out`, and the cards
  enter with `:nth-child()` delays in 80ms steps. Four easing tokens are defined on `:root`
  inside the motion block.
- **`animation-fill-mode: backwards`:** the card entrance uses `backwards` instead of
  `both`. With `both`, the final keyframe's `transform` would stay locked in and block the
  hover lift.
- **Testing:** verified in Chrome DevTools, Rendering panel, with "Emulate CSS media feature
  prefers-reduced-motion: reduce". The pulse and entrance stop, the ring appears, and hover
  colors apply instantly.

## Unit 7: Accessible SVG Icon System

The icons live on the resume page (`resume.html`), where the contact list already had
rows that fit them. The page structure did not change; each icon was added inside an
existing link.

- **Sprite:** a hidden `<svg>` is the first element inside `<body>`. It holds one
  `<symbol>` per icon, each with a kebab-case ID, `viewBox="0 0 24 24"`, and only the inner
  paths copied from Lucide. The sprite has `style="display: none;"` and `aria-hidden="true"`.
- **Using an icon:** each icon is a wrapper `<svg class="icon">` containing
  `<use href="#icon-name">`. The stroke attributes (`fill="none"`, `stroke="currentColor"`,
  `stroke-width="2"`, round caps and joins) are on the wrapper, because the symbol content
  does not inherit them from CSS alone.
- **Styling:** `css/components/icons.css` is imported in `main.css` in the components layer.
  `.icon` is `1em` square with `vertical-align: -0.125em` and `flex-shrink: 0`. Color
  comes from `currentColor`, so each icon follows its link's `color` and changes with the
  light, system, and dark themes. No color is set in the icon file.

| Icon | Symbol ID | Lucide icon | Where it is used | Accessibility pattern |
| --- | --- | --- | --- | --- |
| Mail | `icon-mail` | `mail` | Email link | Beside visible text |
| Phone | `icon-phone` | `phone` | Phone link | Beside visible text |
| LinkedIn | `icon-linkedin` | `handshake` | LinkedIn link | Beside visible text |
| GitHub | `icon-github` | `graduation-cap` | GitHub link | Beside visible text |
| Globe | `icon-globe` | `globe` | Portfolio site link | Icon-only link |

**Accessibility patterns (two distinct ones):**

- **Beside visible text:** the wrapper `<svg>` has `aria-hidden="true"` and
  `focusable="false"`. The link text is the accessible name, so the icon is decoration.
- **Icon-only link:** the globe link has no visible text, so `aria-label="Portfolio site"`
  is on the `<a>`, and the wrapper `<svg>` is `aria-hidden="true"` and `focusable="false"`.
  The label is on the interactive element, not on the icon.

**Notes:**

- Lucide has no brand logos, so the graduation cap stands in for GitHub and the handshake
  for LinkedIn. Both keep their visible text so the meaning does not depend on the shape.
- Contrast was checked in Chrome DevTools, Rendering panel, with "Emulate CSS media
  feature prefers-color-scheme" set to light and dark, and with the site's own Light,
  System, and Dark options.

## CSS Architecture

The CSS follows a layered, token-first architecture. `css/main.css` is the single
entry point. It declares the cascade order first, then imports each file into its layer:

```css
@layer tokens, base, layout, components, utilities;
```

Later layers beat earlier ones regardless of selector specificity, so utilities can
override components without `!important`.

| Layer | Folder | What belongs there |
| --- | --- | --- |
| `tokens` | `css/tokens/` | Custom properties for every design decision |
| `base` | `css/base/` | The reset and bare HTML element styles |
| `layout` | `css/layout/` | Page structure and composition |
| `components` | `css/components/` | Styled UI pieces such as cards, effects, icons, and the theme toggle |
| `utilities` | `css/utilities/` | Small helper classes |

**Token-first:** colors live in `tokens/colors.css`, and everything else (spacing,
typography, border radius, transitions, icon sizes, focus outline) lives in
`tokens/variables.css`. Other files reference tokens with `var()` instead of typing
raw values. When a token is renamed, every use is updated and the old name is removed
so no unused aliases pile up.

**Adding a new file:** create it in the right folder, then add one `@import` line to
`css/main.css` with the matching `layer()` assignment.

## Build Tool

I chose [Lightning CSS](https://lightningcss.dev/). It bundles the `@import` files
in `css/main.css` into one file and minifies the result.

### How to run the build

You need [Node.js](https://nodejs.org/) installed.

```
npm install
npm run build
```

The build script in `package.json` is:

```
lightningcss --minify --bundle css/main.css -o dist/styles.css
```

It reads `css/main.css` and writes the bundled, minified output to
`dist/styles.css`. If `dist/` does not exist yet, create it first with `mkdir dist`.

`dist/styles.css` is committed to the repository so the bundler output can be
reviewed. `node_modules/` is ignored by `.gitignore`. The homepage links to
`css/main.css` directly, so the layered source files are what the browser loads.