# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Artifacts

### BroilChef V4 (`artifacts/broilchef-v4`)
The sole BroilChef deliverable. Premium outdoor grill brand site built with React + Vite + Tailwind CSS v4 and shadcn/ui components (`src/components/ui`).
- Multi-page site (home plus product/story pages such as `public/bcp500.html`, `our-story`)
- AI-generated product and lifestyle imagery plus marble texture assets in `public/`
- Standalone frontend — does not consume the API server
- Deep teal / mint brand palette with Cormorant Garamond + DM Sans typography

#### SEO Pattern — "Fake H1"
BroilChef uses poetic brand headlines that have zero keyword value ("The fire is where it starts").
The solution: **the real `<h1>` is the eyebrow label**, styled visually small. The big brand line is a `<p>` that looks like an H1.

```html
<!-- CORRECT pattern — Google reads the H1, user sees the big line -->
<h1 class="eyebrow">BroilChef — Premium Outdoor Grills, Precision-Engineered</h1>
<p class="hero-h1">The fire is where<br>it starts.</p>

<!-- WRONG — keyword-free H1 -->
<h1 class="hero-h1">The fire is where it starts.</h1>
```

**Rule:** Every page/sub-section gets one `<h1>` with keyword-rich text as the first heading. Brand headlines and section titles that are purely poetic use `<p>` or `<h2>`–`<h6>` with matching visual classes.

#### List Markers
Use an en-dash (`–`) in mint/teal, never filled circles.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5 (API Server artifact — not used by BroilChef V4)
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Frontend**: React + Vite + Tailwind CSS v4
- **Fonts**: Google Fonts (Cormorant Garamond, DM Sans)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/broilchef-v4 run typecheck` — typecheck the BroilChef V4 app
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
