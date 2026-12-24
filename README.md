# @directoo/landing-ui-components

Reusable React UI component library for landing page websites, with a separate CDN ESM build for `dynamic-themes-app`.

## Installation (Web Design Team)

```bash
npm install @directoo/landing-ui-components
```

Or install directly from GitHub:

```bash
npm install git+https://github.com/directoo-io/landing-ui-library.git#v1.0.0
```

## Quick Start

Import default CSS tokens once in your app entry (optional if using `<ThemeProvider>`), then import components from the root package or tree-shakeable subpath exports:

```tsx
import '@directoo/landing-ui-components/tokens.css';
import {
  ThemeProvider,
  AnteraHeader,
  AnteraHero,
  AcetAuroraHero,
  CtaBanner,
} from '@directoo/landing-ui-components';

export function LandingPage() {
  return (
    <ThemeProvider theme="antera" tokens={{ primary: '#1c4b27' }}>
      <AnteraHeader brandName="My Restaurant" />
      <AnteraHero headline="Crafted Fresh Daily" />
      <AcetAuroraHero headline="Evenings under the stars" />
      <CtaBanner title="Book a Table" buttonLabel="Reserve" buttonUrl="#book" />
    </ThemeProvider>
  );
}
```

### Subpath Imports

* `@directoo/landing-ui-components/themes/antera`
* `@directoo/landing-ui-components/themes/saffron-ember`
* `@directoo/landing-ui-components/themes/kalingapatnam`
* `@directoo/landing-ui-components/themes/le-tosoro`
* `@directoo/landing-ui-components/themes/seadock`
* `@directoo/landing-ui-components/themes/maryadaramanna`
* `@directoo/landing-ui-components/themes/refined-one`
* `@directoo/landing-ui-components/effects`
* `@directoo/landing-ui-components/sections`
* `@directoo/landing-ui-components/tokens.css`

## Builds & Publishing

* **NPM Library Build (`lib/`):** `npm run build:lib` — builds ESM, CJS, TypeScript `.d.ts` declarations, and `tokens.css` into `lib/`.
* **CDN Component Build (`dist/`):** `npm run build` — generates `dist/<component-id>/<version>/index.js` and `dist/registry.json` for `dynamic-themes-app` (completely separate from `lib/`).
* **Publish Publicly to npm:** `npm publish --access public`

## Adding a New Component

1. Create a folder under `src/components/<component-id>/` with `manifest.json` and `index.tsx`.
2. Consume semantic CSS variables (`var(--brand-primary)`, `var(--brand-surface)`, `var(--font-heading)`, `var(--radius-card)`) so any tenant theme applies automatically.
3. Re-export it from `src/entries/` (or `src/index.ts`) for the npm library build.
4. Run `npm run build:all` and `npm test`.
