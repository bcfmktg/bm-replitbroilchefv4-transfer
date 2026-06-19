# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Artifacts

### BroilChef (`artifacts/broilchef`)
Premium outdoor grill brand website. Single-page luxury landing page with:
- Deep teal near-black (#0e2a2b) dominant color scheme with mint (#9ed9cf) accents
- Typography: Cormorant Garamond (serif headlines) + DM Sans (body/UI)
- Sections: Hero, credential bar, product collection, spec comparison table, heritage story, testimonials, dealer enquiry form, footer
- No backend — purely frontend presentation site
- AI-generated product and lifestyle imagery
- Framer Motion scroll animations

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Frontend**: React + Vite + Tailwind CSS v4
- **Fonts**: Google Fonts (Cormorant Garamond, DM Sans)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

### BroilChef V2 (`artifacts/broilchef-v2`)
Primary deliverable — pure HTML/CSS single-file site (`index.html`). No framework.
- Same brand tokens as V1 (teal `#0e2a2b`, mint `#9ed9cf`, Cormorant Garamond + DM Sans)
- Hero carousel (vanilla JS, touch swipe, dot nav, slide counter)
- Full semantic text color token system (8 CSS vars, hard rule: nothing below 0.4 opacity)
- Viewport fit: nav (76px) + hero + cred-bar = exactly 100vh via CSS calc + JS measurement
- SEO: meta/OG/Twitter tags, two JSON-LD schema blocks (Organization + Product), all in `<head>`

#### SEO Pattern — "Fake H1" (apply to every new page/section)
BroilChef uses poetic brand headlines that have zero keyword value ("The fire is where it starts").
The solution: **the real `<h1>` is the eyebrow label**, styled visually small. The big brand line is a `<p>` that looks like an H1.

```html
<!-- CORRECT pattern — Google reads the H1, user sees the big line -->
<h1 class="eyebrow">BroilChef — Premium Outdoor Grills, Precision-Engineered</h1>
<p class="hero-h1">The fire is where<br>it starts.</p>

<!-- WRONG — keyword-free H1 -->
<h1 class="hero-h1">The fire is where it starts.</h1>

<!-- ALSO WRONG — hidden span hack (discarded) -->
<h1 class="hero-h1"><span style="...sr-only...">keywords</span>brand line</h1>
```

**Rule:** Every page/sub-section gets one `<h1 class="eyebrow">` with keyword-rich text as the first heading. Brand headlines and section titles that are purely poetic use `<p>` or `<h2>`–`<h6>` with matching visual classes. Flag any new page section where the dominant headline contains no searchable keywords — it needs this treatment.

#### Cred-bar height
Locked at `height: 220px` in CSS. JS measures the actual element on load/resize and sets `--cred-h`, which the hero uses in `calc(100vh - var(--nav-h) - var(--cred-h))` for perfect viewport fit.

---

#### Marble Texture System — Named Palette

Four marble files live at `artifacts/broilchef-v2/public/`. Each has a named CSS modifier class (`.m-*`) pre-configured with opacity + blend mode. To apply any texture to a section: add `position: relative; overflow: hidden` to the section CSS, add `> * { position: relative; z-index: 1; }` to lift content, then drop `<div class="marble-tex m-[name]"><img src="marble-XX.jpg" alt="" /></div>` as the first child.

| Handle | File | Blend mode | Opacity | Character | Status |
|---|---|---|---|---|---|
| **TX-1 "Mint Glow"** | `marble-03.jpg` | `screen` | 0.09 | Horizontal mint+gold streaks; subtle glow on dark backgrounds | ✅ Go-to |
| **TX-2 "Ink Panel"** | `marble-01.jpg` | `luminosity` | 0.18 | Deep green/gold ink swirls; richens dark panel fills | — Set aside |
| **TX-3 "Cream Bloom"** | `marble-02.jpg` | `multiply` | 0.60 | White/turquoise veining; corner circle accent on cream/light sections | ✅ Go-to |
| **TX-4 "Fluid Art"** | `marble-04.jpg` | `screen` | 0.14 | Organic fluid-pour; full-width warmth on dark strips | ✅ Go-to |

**Current assignments on homepage:**
- TX-3 Cream Bloom → `.section.on-cream` testimonials (480px circle, top-right corner)
- TX-4 Fluid Art → `.dealer-strip`

**Available / unassigned:** TX-1 Mint Glow (ready to apply to any dark-background section on request)

---

#### BroilChef V2 Design Conventions

**Bullet / list marker style:** Use an en-dash (`–`) in mint (`var(--mint)`) rather than a circular dot. Implemented via `.win-dot::before { content: '–'; }`. Apply this pattern to any new list or feature callout added to the site — no filled circles.

---

### BroilChef V3 (`artifacts/broilchef-v3`)
Primary deliverable — pure HTML/CSS single-file site (`index.html`). No framework.
Light, summery, premium feel. Dark teal is used only as ink/type and in fixed structural anchors — not as a dominant background.

#### Brand Tokens
```
--dark:   #0e2a2b   Deep Teal — headings on light backgrounds; never a section background
--teal:   #008080   Primary pop colour — eyebrows, labels, links, stars, stat subtitles; text that must stand out
--mint:   #9ed9cf   Secondary accent — hero eyebrows/text on dark; not for use on light backgrounds
--aqua:   #bae5e6   Nav + CTA bar backgrounds; borders and dividers. Never for body text.
--copper: #a0674a   Secondary pop colour — stat figures, card top borders, hover state
--white:  #ffffff   Card interiors; occasional section pop (sparingly)
--cream:  #f4f2ee   Primary section background (warm)
--sand:   #e2dbd3   Alternating section background; footer; preferred gradient base
--stone:  #c0b5a8   Captions, metadata, placeholder text
```

#### Colour Roles — Summary
| Purpose | Token |
|---|---|
| Section backgrounds | cream → sand → cream (alternating); white sparingly as "pop" |
| Nav bar background | `--aqua` |
| CTA / callout bars (e.g. dealer-slim, material-strip) | `--aqua` |
| Gradients / overlays | sand (`--sand`) preferred; aqua occasionally |
| Text pop (primary) | `--teal` |
| Text pop (secondary / hover) | `--copper` |
| Headings on light | `--dark` |
| Body copy | `--text-on-light-body` = `#222222` |

#### Section Background Rules (strict)
Content sections alternate **cream → sand → cream → sand**. Never two of the same colour in a row. Current page order:
- Lineup → `on-cream`
- Features carousel → `on-sand`
- Brand Story → `on-cream` (story-split layout)
- Testimonials → `on-cream`
- Footer → sand

**White** (`--white`): card interiors, plus occasional section "pop." Rare — works precisely because it's rare.

**Aqua** (`--aqua`): nav bar + CTA/callout bars (material-strip, dealer-slim). Not for content section backgrounds.

**Dark** (`--dark` = `#0e2a2b`): headings and ink on light backgrounds only. No dark section backgrounds.

#### Text Colour System — Light Backgrounds
| Role | Token / Value |
|---|---|
| Headings | `var(--dark)` = `#0e2a2b` |
| Body copy | `var(--text-on-light-body)` = `#222222` |
| Eyebrow labels | `class="eyebrow dark"` → `var(--teal)` |
| Series/card labels | `var(--teal)` |
| Stat figures | `var(--copper)` |
| Stat subtitles | `var(--teal)` |
| Captions / metadata | `var(--stone)` = `#c0b5a8` |
| Star ratings | `var(--teal)` |
| Inline links | `var(--teal)`, hover `var(--copper)` |
| Footer tagline | `var(--teal)` |
| Footer nav titles | `var(--dark)` |
| Footer nav links | `rgba(14,42,43,0.78)`, hover `var(--copper)` |
| Footer fine print | `rgba(14,42,43,0.58)` |
| Table footnotes | `rgba(14,42,43,0.52)` |

#### Text Colour System — Dark Backgrounds
| Role | Token / Value |
|---|---|
| Primary headings | `var(--white)` |
| Body / secondary | `var(--text-secondary)` = `rgba(255,255,255,0.75)` |
| Tertiary / dim | `var(--text-tertiary)` = `rgba(255,255,255,0.45)` |
| Eyebrow on dark | `class="eyebrow"` (no modifier) → `var(--mint)` |
| Accent text | `var(--mint)` |
| Dimmed mint body | `var(--text-mint-dim)` = `rgba(158,217,207,0.65)` |

#### Typography
- **Headlines**: Cormorant Garamond, serif — weight 400–500, italic for poetic sub-lines only (`<em>`)
- **All other text**: DM Sans, sans-serif — weight 300 (body), 400 (base), 500 (labels)
- **Eyebrow**: 11–13px, weight 500, letter-spacing 0.18–0.22em, uppercase, with leading dash via `::before`
- **Section headline** (`.sec-headline`): `clamp(40px, 5vw, 60px)`, weight 400
- **Body copy**: 17–20px, weight 300, line-height 1.8–1.85

#### Eyebrow Pattern
```html
<!-- On light backgrounds -->
<div class="eyebrow dark">Short Label</div>

<!-- On dark backgrounds -->
<div class="eyebrow">Short Label</div>
```
The `.eyebrow` class handles colour and the leading dash automatically. Never add `color:` inline.

#### Card Accent Border
All cards (`.lineup-card`, `.proof-card`) have `border-top: 2px solid var(--copper)`. Do not remove or change this — it is the only structural use of copper.

#### List Markers
Use an en-dash (`–`) in teal, never filled circles. Pattern: `class="win-dot"` on the marker element. CSS: `.win-dot::before { content: '–'; color: var(--teal); }`.

#### Spacing — Always Use CSS Variables
```
--pad-x: clamp(24px, 5vw, 72px)   ← horizontal page padding
--pad-y: clamp(48px, 8vw, 96px)   ← vertical section padding
```
`class="section on-cream"` applies both automatically. Never hard-code pixel padding on a section element.

#### Adding a New Section
1. Decide which warm neutral continues the alternation (cream or sand after the previous)
2. `<section class="section on-cream" id="your-id">` (or `on-sand`)
3. Open with `<div class="eyebrow dark">Short Label</div>`
4. Follow with `<h2 class="sec-headline dark-text">Headline</h2>`
5. Body: use `.story-body` or `.feat-card-body` class patterns for copy
6. Cards inside get `background: var(--white)` + `border-top: 2px solid var(--copper)`

#### Hard Stops — Things That Break the System
- `var(--dark)` as a new content section background — no
- `var(--mint)` for text on light backgrounds — too pale, dark-only
- `var(--aqua)` for text — borders/dividers only
- New `rgba()` text colours invented outside the table above — no
- `style="color:..."` inline overrides — add a class instead
- Two consecutive same-colour sections — breaks the alternation rhythm
- White as a section background — cards only
- **`var(--stone)` on `var(--sand)` — never.** Insufficient contrast. Use `rgba(14,42,43,0.62)` or darker for text on sand backgrounds.

---

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
