# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Artifacts

### BroilChef (`artifacts/broilchef`)
Premium outdoor grill brand website. Single-page luxury landing page with:
- Deep teal near-black (#002b2b) dominant color scheme with mint (#9ed9cf) accents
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
- Same brand tokens as V1 (teal `#002b2b`, mint `#9ed9cf`, Cormorant Garamond + DM Sans)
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

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
