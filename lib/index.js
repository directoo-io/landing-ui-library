'use client';
import {
  MaryadaramannaFooter,
  MaryadaramannaHeader,
  MaryadaramannaHero,
  MaryadaramannaMenu,
  MaryadaramannaTestimonials,
  MaryadaramannaWhy
} from "./chunks/chunk-KFATZHB2.js";
import {
  RefinedOneFooter,
  RefinedOneHeader,
  RefinedOneHero,
  RefinedOneMenu,
  RefinedOneTestimonials,
  RefinedOneWhy
} from "./chunks/chunk-DYMYTEMM.js";
import {
  Acet3dGallery,
  AcetAuroraHero,
  AcetBentoGrid,
  AcetGlowCards,
  AcetLampHero,
  AcetMovingCards,
  AcetSpotlightHero,
  MagicBorderBeam,
  MagicNumberTicker,
  MagicShimmerCta
} from "./chunks/chunk-M76IHU2F.js";
import {
  BookingForm,
  ChefsTableStory,
  CtaBanner,
  EditorialBentoGallery,
  HeroCoastal,
  KineticMarqueeStrip,
  MenuShowcase,
  MichelinEditorialHero,
  ParallaxStoryHero,
  ScrollObjectStory,
  StickyReserveBar,
  TastingMenuCourses,
  TestimonialStrip,
  Tilt3dShowcase,
  VisitConciergeStrip
} from "./chunks/chunk-FAIOIJEY.js";
import {
  AnteraFooter,
  AnteraHeader,
  AnteraHero,
  AnteraMenu,
  AnteraTestimonials,
  AnteraWhy
} from "./chunks/chunk-KZ5IQITF.js";
import {
  SaffronEmberFooter,
  SaffronEmberHeader,
  SaffronEmberHero,
  SaffronEmberMenu,
  SaffronEmberTestimonials,
  SaffronEmberWhy
} from "./chunks/chunk-OQGN72R4.js";
import {
  KalingapatnamFooter,
  KalingapatnamHeader,
  KalingapatnamHero,
  KalingapatnamMenu,
  KalingapatnamTestimonials,
  KalingapatnamWhy
} from "./chunks/chunk-T7NXYGBA.js";
import {
  LeTosoroFooter,
  LeTosoroHeader,
  LeTosoroHero,
  LeTosoroMenu,
  LeTosoroTestimonials,
  LeTosoroWhy
} from "./chunks/chunk-QTNBV53Q.js";
import {
  SeadockFooter,
  SeadockHeader,
  SeadockHero,
  SeadockMenu,
  SeadockTestimonials,
  SeadockWhy
} from "./chunks/chunk-DBJJQQ6V.js";
import {
  ACETERNITY_CSS,
  AceternityStyleOnce,
  THEME_PRESETS,
  ThemedFooter,
  ThemedHeader,
  ThemedHero,
  ThemedMenu,
  ThemedTestimonials,
  ThemedWhyUs,
  withStyleProps
} from "./chunks/chunk-MR3IEBBT.js";

// src/shared/ThemeProvider.tsx
import { jsx } from "react/jsx-runtime";
function ThemeProvider({
  theme = "antera",
  rootStyles,
  tokens,
  as: Tag = "div",
  className,
  style,
  children
}) {
  const preset = THEME_PRESETS[theme] ?? THEME_PRESETS.antera;
  const overrides = rootStyles ?? tokens;
  const cssVars = {
    "--brand-bg": overrides?.bg ?? preset.bg,
    "--brand-surface": overrides?.surface ?? preset.surface,
    "--brand-primary": overrides?.primary ?? preset.primary,
    "--brand-accent": overrides?.accent ?? preset.accent,
    "--brand-text": overrides?.text ?? preset.text,
    "--brand-muted": overrides?.muted ?? preset.muted,
    "--font-heading": overrides?.fontHeading ?? preset.fontHeading,
    "--font-display": overrides?.fontHeading ?? preset.fontHeading,
    "--font-body": overrides?.fontBody ?? preset.fontBody,
    "--radius-card": overrides?.radiusCard ?? "16px",
    "--radius-button": overrides?.radiusButton ?? "9999px",
    "--section-container-max-width": overrides?.containerMaxWidth ?? "1200px"
  };
  return /* @__PURE__ */ jsx(
    Tag,
    {
      className,
      style: {
        ...cssVars,
        backgroundColor: "var(--brand-bg)",
        color: "var(--brand-text)",
        fontFamily: "var(--font-body)",
        ...style
      },
      children
    }
  );
}
export {
  ACETERNITY_CSS,
  Acet3dGallery,
  AcetAuroraHero,
  AcetBentoGrid,
  AcetGlowCards,
  AcetLampHero,
  AcetMovingCards,
  AcetSpotlightHero,
  AceternityStyleOnce,
  AnteraFooter,
  AnteraHeader,
  AnteraHero,
  AnteraMenu,
  AnteraTestimonials,
  AnteraWhy,
  BookingForm,
  ChefsTableStory,
  CtaBanner,
  EditorialBentoGallery,
  HeroCoastal,
  KalingapatnamFooter,
  KalingapatnamHeader,
  KalingapatnamHero,
  KalingapatnamMenu,
  KalingapatnamTestimonials,
  KalingapatnamWhy,
  KineticMarqueeStrip,
  LeTosoroFooter,
  LeTosoroHeader,
  LeTosoroHero,
  LeTosoroMenu,
  LeTosoroTestimonials,
  LeTosoroWhy,
  MagicBorderBeam,
  MagicNumberTicker,
  MagicShimmerCta,
  MaryadaramannaFooter,
  MaryadaramannaHeader,
  MaryadaramannaHero,
  MaryadaramannaMenu,
  MaryadaramannaTestimonials,
  MaryadaramannaWhy,
  MenuShowcase,
  MichelinEditorialHero,
  ParallaxStoryHero,
  RefinedOneFooter,
  RefinedOneHeader,
  RefinedOneHero,
  RefinedOneMenu,
  RefinedOneTestimonials,
  RefinedOneWhy,
  SaffronEmberFooter,
  SaffronEmberHeader,
  SaffronEmberHero,
  SaffronEmberMenu,
  SaffronEmberTestimonials,
  SaffronEmberWhy,
  ScrollObjectStory,
  SeadockFooter,
  SeadockHeader,
  SeadockHero,
  SeadockMenu,
  SeadockTestimonials,
  SeadockWhy,
  StickyReserveBar,
  THEME_PRESETS,
  TastingMenuCourses,
  TestimonialStrip,
  ThemeProvider,
  ThemedFooter,
  ThemedHeader,
  ThemedHero,
  ThemedMenu,
  ThemedTestimonials,
  ThemedWhyUs,
  Tilt3dShowcase,
  VisitConciergeStrip,
  withStyleProps
};
//# sourceMappingURL=index.js.map
