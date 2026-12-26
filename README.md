# @directoo/landing-ui-components

Reusable React UI component library for landing page websites (`directoo-io/landing-ui-library`), built for direct installation in React (`>= 18`) applications with zero runtime CDN waterfall.

---

## Installation

Install directly from GitHub:

```bash
npm install git+https://github.com/directoo-io/landing-ui-library.git#feat/sync-components-and-style-props
```

Or via pnpm:

```bash
pnpm add "@directoo/landing-ui-components@git+https://github.com/directoo-io/landing-ui-library.git#feat/sync-components-and-style-props"
```

---

## Quick Start

Import default root styles once in your app entry (optional if using `<ThemeProvider>`), then import components from the root package or tree-shakeable subpath exports:

```tsx
import '@directoo/landing-ui-components/root-styles.css';
import {
  ThemeProvider,
  AnteraHeader,
  AnteraHero,
  AcetAuroraHero,
  AcetGlowCards,
  CtaBanner,
} from '@directoo/landing-ui-components';

export function LandingPage() {
  return (
    <ThemeProvider theme="antera" rootStyles={{ primary: '#1c4b27' }}>
      <AnteraHeader brandName="My Restaurant" />
      <AnteraHero headline="Crafted Fresh Daily" />
      <AcetAuroraHero
        headline="Evenings under the stars"
        styleOverrides={{ backgroundColor: '#1a1033', headingColor: '#fde68a' }}
      />
      <AcetGlowCards
        cardStyles={{ bg: '#2d1b69', radius: '24px', borderColor: '#8b5cf6' }}
      />
      <CtaBanner
        title="Book a Table"
        buttonLabel="Reserve"
        buttonUrl="#book"
        styles={{ marginTop: '2rem' }}
      />
    </ThemeProvider>
  );
}
```

---

## Component-Level & Card-Level Style Props

Every exported component supports `ComponentStyleProps`:

- `styles?: React.CSSProperties` — inline styles applied to the component wrapper.
- `style?: React.CSSProperties` — standard React style alias (merged with `styles`).
- `className?: string` — CSS class applied to the component wrapper.
- `rootStyles?: ThemeRootStyles` — scoped CSS custom property overrides (`bg`, `surface`, `primary`, `accent`, `text`, `muted`, `fontHeading`, `fontBody`, `radiusCard`, `radiusButton`, `containerMaxWidth`).
- `cardStyles?: CardStyleOverrides` — card-level overrides (`bg`, `borderColor`, `radius`, `padding`, `shadow`).
- `styleOverrides?: ComponentStyleOverrides` — full section/text/card/button overrides (`backgroundColor`, `headingColor`, `headingSize`, `bodyColor`, `cardBg`, `cardBorderColor`, `cardRadius`, `cardPadding`, `cardShadow`, `buttonBg`, `buttonText`, `buttonRadius`, etc.).

---

## Subpath Imports

- `@directoo/landing-ui-components/themes/antera`
- `@directoo/landing-ui-components/themes/saffron-ember`
- `@directoo/landing-ui-components/themes/kalingapatnam`
- `@directoo/landing-ui-components/themes/le-tosoro`
- `@directoo/landing-ui-components/themes/seadock`
- `@directoo/landing-ui-components/themes/maryadaramanna`
- `@directoo/landing-ui-components/themes/refined-one`
- `@directoo/landing-ui-components/effects`
- `@directoo/landing-ui-components/sections`
- `@directoo/landing-ui-components/root-styles.css`
