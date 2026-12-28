'use client';
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  ACETERNITY_CSS: () => ACETERNITY_CSS,
  Acet3dGallery: () => Acet3dGallery,
  AcetAuroraHero: () => AcetAuroraHero,
  AcetBentoGrid: () => AcetBentoGrid,
  AcetGlowCards: () => AcetGlowCards,
  AcetLampHero: () => AcetLampHero,
  AcetMovingCards: () => AcetMovingCards,
  AcetSpotlightHero: () => AcetSpotlightHero,
  AceternityStyleOnce: () => AceternityStyleOnce,
  AnteraFooter: () => AnteraFooter2,
  AnteraHeader: () => AnteraHeader2,
  AnteraHero: () => AnteraHero2,
  AnteraMenu: () => AnteraMenu2,
  AnteraTestimonials: () => AnteraTestimonials2,
  AnteraWhy: () => AnteraWhy2,
  BookingForm: () => BookingForm2,
  ChefsTableStory: () => ChefsTableStory2,
  CtaBanner: () => CtaBanner2,
  EditorialBentoGallery: () => EditorialBentoGallery2,
  HeroCoastal: () => HeroCoastal2,
  KalingapatnamFooter: () => KalingapatnamFooter2,
  KalingapatnamHeader: () => KalingapatnamHeader2,
  KalingapatnamHero: () => KalingapatnamHero2,
  KalingapatnamMenu: () => KalingapatnamMenu2,
  KalingapatnamTestimonials: () => KalingapatnamTestimonials2,
  KalingapatnamWhy: () => KalingapatnamWhy2,
  KineticMarqueeStrip: () => KineticMarqueeStrip2,
  LeTosoroFooter: () => LeTosoroFooter2,
  LeTosoroHeader: () => LeTosoroHeader2,
  LeTosoroHero: () => LeTosoroHero2,
  LeTosoroMenu: () => LeTosoroMenu2,
  LeTosoroTestimonials: () => LeTosoroTestimonials2,
  LeTosoroWhy: () => LeTosoroWhy2,
  MagicBorderBeam: () => MagicBorderBeam,
  MagicNumberTicker: () => MagicNumberTicker,
  MagicShimmerCta: () => MagicShimmerCta,
  MaryadaramannaFooter: () => MaryadaramannaFooter2,
  MaryadaramannaHeader: () => MaryadaramannaHeader2,
  MaryadaramannaHero: () => MaryadaramannaHero2,
  MaryadaramannaMenu: () => MaryadaramannaMenu2,
  MaryadaramannaTestimonials: () => MaryadaramannaTestimonials2,
  MaryadaramannaWhy: () => MaryadaramannaWhy2,
  MenuShowcase: () => MenuShowcase2,
  MichelinEditorialHero: () => MichelinEditorialHero2,
  ParallaxStoryHero: () => ParallaxStoryHero2,
  RefinedOneFooter: () => RefinedOneFooter2,
  RefinedOneHeader: () => RefinedOneHeader2,
  RefinedOneHero: () => RefinedOneHero2,
  RefinedOneMenu: () => RefinedOneMenu2,
  RefinedOneTestimonials: () => RefinedOneTestimonials2,
  RefinedOneWhy: () => RefinedOneWhy2,
  SaffronEmberFooter: () => SaffronEmberFooter2,
  SaffronEmberHeader: () => SaffronEmberHeader2,
  SaffronEmberHero: () => SaffronEmberHero2,
  SaffronEmberMenu: () => SaffronEmberMenu2,
  SaffronEmberTestimonials: () => SaffronEmberTestimonials2,
  SaffronEmberWhy: () => SaffronEmberWhy2,
  ScrollObjectStory: () => ScrollObjectStory2,
  SeadockFooter: () => SeadockFooter2,
  SeadockHeader: () => SeadockHeader2,
  SeadockHero: () => SeadockHero2,
  SeadockMenu: () => SeadockMenu2,
  SeadockTestimonials: () => SeadockTestimonials2,
  SeadockWhy: () => SeadockWhy2,
  StickyReserveBar: () => StickyReserveBar2,
  THEME_PRESETS: () => THEME_PRESETS,
  TastingMenuCourses: () => TastingMenuCourses2,
  TestimonialStrip: () => TestimonialStrip2,
  ThemeProvider: () => ThemeProvider,
  ThemedFooter: () => ThemedFooter,
  ThemedHeader: () => ThemedHeader,
  ThemedHero: () => ThemedHero,
  ThemedMenu: () => ThemedMenu,
  ThemedTestimonials: () => ThemedTestimonials,
  ThemedWhyUs: () => ThemedWhyUs,
  Tilt3dShowcase: () => Tilt3dShowcase,
  VisitConciergeStrip: () => VisitConciergeStrip2,
  withStyleProps: () => withStyleProps
});
module.exports = __toCommonJS(index_exports);

// src/shared/bookingLinks.ts
function appendBookingLinks(baseLinks, props) {
  const base = (props.basePath || "").replace(/\/$/, "");
  const result = [...baseLinks];
  const seen = new Set(result.map((l) => l.href));
  const add = (label, path) => {
    const href = `${base}${path}`;
    if (!seen.has(href)) {
      seen.add(href);
      result.push({ label, href });
    }
  };
  if (props.enableTableBooking) add("Book Table", "/book-table");
  if (props.enableCateringBooking) add("Catering", "/book-catering");
  if (props.enableFranchiseBooking) add("Franchise", "/book-franchise");
  return result;
}

// src/shared/aceternityStyles.ts
var import_react = __toESM(require("react"), 1);
var STYLE_ID = "landing-ui-aceternity-styles";
var PLATFORM_LAYOUT_CSS = `
.platform-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.5rem; }
.platform-flex { display: flex; flex-wrap: wrap; gap: 1.5rem; }
`;
var ACETERNITY_CSS = `
.acet-wrap {
  --acet-bg: var(--section-bg, #09090b);
  --acet-surface: var(--card-bg, #18181b);
  --acet-border: var(--card-border, rgba(255, 255, 255, 0.12));
  --acet-primary: var(--brand-primary, #f59e0b);
  --acet-accent: var(--brand-accent, #8b5cf6);
  --acet-text: var(--section-text-color, #fafafa);
  --acet-muted: var(--section-muted-color, #a1a1aa);
  --acet-radius: var(--radius-card, 18px);
  background: var(--acet-bg);
  color: var(--acet-text);
  position: relative;
  overflow: hidden;
  font-family: var(--section-font-family, var(--font-body, 'Plus Jakarta Sans', system-ui, sans-serif));
}
.acet-container { max-width: var(--section-container-max-width, 1180px); margin: 0 auto; padding: 76px 24px; position: relative; z-index: 2; }
.acet-spotlight-grid { display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 40px; align-items: center; }
@media (max-width: 860px) { .acet-spotlight-grid { grid-template-columns: 1fr; } }
.acet-eyebrow { display: inline-flex; align-items: center; gap: 8px; padding: 5px 12px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.16); background: rgba(255,255,255,0.05); color: var(--acet-primary); font-size: 11px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; margin-bottom: 16px; }
.acet-h1 { font-family: var(--font-heading, var(--font-display, Georgia, serif)); font-size: clamp(2.4rem, 5.2vw, 4.4rem); font-weight: 700; line-height: 1.06; margin: 0 0 18px; background: linear-gradient(180deg, #ffffff 0%, #a1a1aa 100%); -webkit-background-clip: text; background-clip: text; color: transparent; }
.acet-h2 { font-family: var(--section-font-family, var(--font-heading, var(--font-display, Georgia, serif))); font-size: var(--section-heading-size, clamp(1.9rem, 3.6vw, 3rem)); font-weight: var(--section-heading-weight, 700); line-height: 1.12; margin: 0 0 12px; color: var(--section-heading-color, var(--acet-text)); }
.acet-sub { font-size: var(--section-body-size, 1rem); line-height: var(--section-line-height, 1.7); color: var(--acet-muted); max-width: 600px; margin: 0; }
.acet-grid-bg { position: absolute; inset: 0; background-image: linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px); background-size: 42px 42px; mask-image: radial-gradient(ellipse at center, black 35%, transparent 80%); pointer-events: none; }
.acet-spotlight { position: absolute; top: -120px; left: 50%; transform: translateX(-50%); width: 680px; height: 420px; border-radius: 50%; background: radial-gradient(circle, color-mix(in srgb, var(--acet-primary) 24%, transparent), color-mix(in srgb, var(--acet-accent) 14%, transparent), transparent 70%); filter: blur(42px); pointer-events: none; }
.acet-shimmer-btn { display: inline-flex; align-items: center; gap: 8px; padding: 12px 26px; border-radius: var(--radius-button, 9999px); font-size: 14px; font-weight: 600; color: var(--btn-text, #09090b); background: linear-gradient(110deg, color-mix(in srgb, var(--acet-primary) 40%, #fef3c7) 0%, #ffffff 45%, color-mix(in srgb, var(--acet-primary) 40%, #fef3c7) 100%); background-size: 200% 100%; animation: acet-shimmer 3s linear infinite; text-decoration: none; border: none; cursor: pointer; transition: transform 0.2s ease, box-shadow 0.2s ease; }
.acet-shimmer-btn:hover { transform: translateY(-2px); box-shadow: 0 12px 30px color-mix(in srgb, var(--acet-primary) 30%, transparent); }
@keyframes acet-shimmer { from { background-position: 200% 0; } to { background-position: -200% 0; } }
.acet-bento { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; margin-top: 32px; }
@media (max-width: 860px) { .acet-bento { grid-template-columns: 1fr; } }
.acet-card { background: var(--acet-surface); border: 1px solid var(--acet-border); border-radius: var(--acet-radius); padding: var(--card-padding, 0); box-shadow: var(--card-shadow, none); overflow: hidden; transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease; position: relative; }
.acet-card:hover { transform: translateY(-4px); border-color: var(--acet-primary); box-shadow: 0 18px 40px rgba(0,0,0,0.4); }
.acet-bento-wide { grid-column: span 2; }
@media (max-width: 860px) { .acet-bento-wide { grid-column: span 1; } }
.acet-glow-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin-top: 32px; }
.acet-marquee { overflow: hidden; margin-top: 32px; mask-image: linear-gradient(to right, transparent, black 8%, black 92%, transparent); }
.acet-marquee-track { display: flex; gap: 20px; width: max-content; animation: acet-scroll 32s linear infinite; }
.acet-marquee:hover .acet-marquee-track { animation-play-state: paused; }
@keyframes acet-scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }
.acet-moving-card { width: 340px; flex-shrink: 0; padding: 22px; }
.acet-lamp-wrap { position: relative; display: flex; flex-direction: column; align-items: center; text-align: center; padding-top: 96px; }
.acet-lamp-beam { position: absolute; top: 0; left: 50%; transform: translateX(-50%); width: min(640px, 90vw); height: 220px; background: conic-gradient(from 90deg at 50% 0%, transparent 0deg, color-mix(in srgb, var(--acet-primary) 35%, transparent) 140deg, color-mix(in srgb, var(--acet-primary) 65%, transparent) 180deg, color-mix(in srgb, var(--acet-primary) 35%, transparent) 220deg, transparent 360deg); filter: blur(28px); pointer-events: none; animation: acet-lamp-pulse 5s ease-in-out infinite alternate; }
.acet-lamp-bar { width: min(420px, 78vw); height: 2px; background: linear-gradient(90deg, transparent, var(--acet-primary), transparent); box-shadow: 0 0 24px 3px var(--acet-primary); margin-bottom: 32px; }
@keyframes acet-lamp-pulse { from { opacity: 0.72; transform: translateX(-50%) scaleX(0.95); } to { opacity: 1; transform: translateX(-50%) scaleX(1.06); } }
.acet-aurora-layer { position: absolute; inset: -40%; background: radial-gradient(circle at 20% 30%, color-mix(in srgb, var(--acet-accent) 28%, transparent), transparent 45%), radial-gradient(circle at 80% 25%, color-mix(in srgb, var(--acet-primary) 24%, transparent), transparent 45%), radial-gradient(circle at 50% 80%, rgba(16,185,129,0.2), transparent 50%); filter: blur(48px); animation: acet-aurora-drift 14s ease-in-out infinite alternate; pointer-events: none; }
@keyframes acet-aurora-drift { from { transform: translate(-4%, -3%) rotate(0deg); } to { transform: translate(4%, 3%) rotate(6deg); } }
.acet-beam-box { position: relative; border-radius: var(--acet-radius); padding: 2px; background: linear-gradient(120deg, rgba(255,255,255,0.08), var(--acet-primary), var(--acet-accent), rgba(255,255,255,0.08)); background-size: 260% 260%; animation: acet-beam-flow 5s linear infinite; }
.acet-beam-inner { background: var(--acet-surface); border-radius: calc(var(--acet-radius) - 2px); padding: 36px 28px; }
@keyframes acet-beam-flow { 0% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } 100% { background-position: 0% 50%; } }
.acet-ticker-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 20px; }
.acet-ticker-val { font-family: var(--font-heading, var(--font-display, Georgia, serif)); font-size: clamp(2.1rem, 4vw, 3.2rem); font-weight: 700; color: var(--acet-primary); line-height: 1; }
.acet-3d-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 20px; margin-top: 32px; }
.acet-3d-card { perspective: 900px; }
.acet-3d-inner { transition: transform 0.35s ease, box-shadow 0.35s ease; transform-style: preserve-3d; }
.acet-3d-card:hover .acet-3d-inner { transform: rotateX(4deg) rotateY(-4deg) translateY(-6px); }
@media (prefers-reduced-motion: reduce) {
  .acet-shimmer-btn,
  .acet-marquee-track,
  .acet-lamp-beam,
  .acet-aurora-layer,
  .acet-beam-box {
    animation: none !important;
  }
  .acet-card,
  .acet-3d-inner {
    transition: none !important;
  }
}
`;
function StyleOnce({ id, css }) {
  (0, import_react.useEffect)(() => {
    if (typeof document === "undefined") return;
    const nodes = document.querySelectorAll(`style[data-style-id="${id}"]`);
    for (let i = 1; i < nodes.length; i++) {
      nodes[i].remove();
    }
  }, [id]);
  return import_react.default.createElement("style", { "data-style-id": id }, css);
}
function AceternityStyleOnce() {
  return import_react.default.createElement(StyleOnce, { id: STYLE_ID, css: ACETERNITY_CSS });
}

// src/shared/themes/leTosoro.tsx
var import_react2 = require("react");
var import_jsx_runtime = require("react/jsx-runtime");
var LT_CSS = `
.lt-scope {
  --lt-bg: #faf5ee;
  --lt-surface: #ffffff;
  --lt-primary: #4a2c18;
  --lt-accent: #c88a4b;
  --lt-text: #2a1810;
  --lt-muted: #6d5548;
  font-family: var(--section-font-family, var(--font-body, 'Plus Jakarta Sans', system-ui, sans-serif));
  color: var(--brand-text, var(--lt-text));
}
.lt-serif {
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
}
.lt-top-strip {
  background: var(--lt-primary);
  color: #faf5ee;
  text-align: center;
  font-size: 11px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  padding: 7px 16px;
}
.lt-header-wrap {
  background: var(--section-bg, var(--lt-bg));
  padding: 14px 20px;
}
.lt-pill-bar {
  max-width: var(--section-container-max-width, 1200px);
  margin: 0 auto;
  background: var(--card-bg, var(--brand-surface, var(--lt-surface)));
  border: 1px solid var(--card-border, rgba(74, 44, 24, 0.14));
  border-radius: var(--card-radius, 999px);
  padding: 10px 22px;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 16px;
  box-shadow: 0 8px 28px rgba(42, 24, 16, 0.06);
}
.lt-nav-left {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
}
.lt-nav-left a {
  font-size: 12.5px;
  font-weight: 600;
  text-decoration: none;
  color: var(--brand-text, var(--lt-text));
  opacity: 0.82;
}
.lt-nav-left a:hover { color: var(--lt-accent); opacity: 1; }
.lt-brand-center {
  text-align: center;
  text-decoration: none;
  color: inherit;
}
.lt-brand-title {
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
  font-size: 26px;
  font-style: italic;
  font-weight: 700;
  line-height: 1.05;
  color: var(--section-heading-color, var(--lt-primary));
}
.lt-brand-sub {
  font-size: 10px;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--lt-muted);
  margin-top: 2px;
}
.lt-nav-right {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
}
.lt-btn-outline {
  display: inline-flex;
  align-items: center;
  padding: 8px 20px;
  border-radius: var(--btn-radius, var(--radius-button, 999px));
  border: 1.5px solid var(--btn-bg, var(--lt-primary));
  background: transparent;
  color: var(--btn-bg, var(--lt-primary));
  font-size: 12.5px;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
  transition: all 0.2s ease;
}
.lt-btn-outline:hover {
  background: var(--btn-bg, var(--lt-primary));
  color: var(--btn-text, #ffffff);
}
.lt-btn-solid {
  display: inline-flex;
  align-items: center;
  padding: 12px 28px;
  border-radius: var(--btn-radius, var(--radius-button, 999px));
  background: var(--btn-bg, var(--lt-primary));
  color: var(--btn-text, #ffffff);
  font-size: 13.5px;
  font-weight: 600;
  text-decoration: none;
}
.lt-burger {
  display: none;
  background: transparent;
  border: 1px solid rgba(74, 44, 24, 0.25);
  border-radius: 999px;
  width: 36px;
  height: 36px;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: var(--lt-primary);
}
.lt-mobile-menu {
  display: none;
  max-width: var(--section-container-max-width, 1200px);
  margin: 8px auto 0;
  background: var(--card-bg, #fff);
  border: 1px solid rgba(74, 44, 24, 0.14);
  border-radius: 16px;
  padding: 12px 18px;
  flex-direction: column;
  gap: 8px;
}
.lt-mobile-menu a {
  text-decoration: none;
  color: var(--lt-text);
  font-size: 13px;
  font-weight: 600;
  padding: 4px 0;
}
@media (max-width: 820px) {
  .lt-pill-bar { grid-template-columns: 1fr auto; border-radius: 18px; }
  .lt-nav-left { display: none; }
  .lt-brand-center { text-align: left; }
  .lt-burger { display: inline-flex; }
  .lt-mobile-menu.is-open { display: flex; }
}
.lt-hero {
  background: var(--section-bg, var(--lt-bg));
  padding: 56px 24px 64px;
  text-align: center;
}
.lt-hero-inner {
  max-width: var(--section-container-max-width, 980px);
  margin: 0 auto;
}
.lt-hero-arch {
  margin: 36px auto 0;
  max-width: 860px;
  border-radius: 260px 260px 20px 20px;
  overflow: hidden;
  border: 1px solid rgba(74, 44, 24, 0.15);
  box-shadow: 0 24px 60px rgba(42, 24, 16, 0.12);
}
.lt-hero-arch img {
  width: 100%;
  height: 380px;
  object-fit: cover;
  display: block;
}
.lt-why-split {
  max-width: var(--section-container-max-width, 1200px);
  margin: 0 auto;
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  gap: 48px;
  align-items: start;
}
@media (max-width: 820px) {
  .lt-why-split { grid-template-columns: 1fr; gap: 28px; }
}
.lt-why-row {
  display: grid;
  grid-template-columns: 48px 1fr;
  gap: 16px;
  padding: 20px 22px;
  background: var(--card-bg, var(--brand-surface, var(--lt-surface)));
  border-left: 3px solid var(--lt-accent);
  border-radius: var(--card-radius, 12px);
  border-top: 1px solid var(--card-border, rgba(74, 44, 24, 0.08));
  border-right: 1px solid var(--card-border, rgba(74, 44, 24, 0.08));
  border-bottom: 1px solid var(--card-border, rgba(74, 44, 24, 0.08));
}
.lt-ledger-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px 36px;
}
@media (max-width: 760px) {
  .lt-ledger-grid { grid-template-columns: 1fr; }
}
.lt-ledger-item {
  padding: 16px 0;
  border-bottom: 1px dashed rgba(74, 44, 24, 0.22);
}
.lt-review-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}
@media (max-width: 760px) {
  .lt-review-grid { grid-template-columns: 1fr; }
}
`;
function StyleTag() {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StyleOnce, { id: "landing-ui-le-tosoro-styles", css: LT_CSS });
}
function LeTosoroHeader({
  brandName = "Le Tosoro",
  tagline = "Artisanal Bistro & Roastery",
  ctaLabel = "Reserve Table",
  ctaUrl = "#menu",
  homeUrl,
  navLinks,
  basePath,
  enableTableBooking,
  enableCateringBooking,
  enableFranchiseBooking
}) {
  const [open, setOpen] = (0, import_react2.useState)(false);
  const base = Array.isArray(navLinks) ? navLinks : [
    { label: "Story", href: "#why" },
    { label: "Menu", href: "#menu" },
    { label: "Reviews", href: "#reviews" }
  ];
  const links = appendBookingLinks(base, {
    basePath,
    enableTableBooking,
    enableCateringBooking,
    enableFranchiseBooking
  });
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "lt-scope", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StyleTag, {}),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "lt-top-strip", children: "Artisanal Kitchen & Roastery \xB7 Freshly Crafted Daily" }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", { className: "lt-header-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "lt-pill-bar", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", { className: "lt-nav-left", children: links.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: l.href, children: l.label }, l.href + l.label)) }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", { href: homeUrl || "#top", className: "lt-brand-center", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "lt-brand-title", children: brandName }),
          tagline && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "lt-brand-sub", children: tagline })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "lt-nav-right", children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: ctaUrl, className: "lt-btn-outline", children: ctaLabel }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: "lt-burger", "aria-label": "Toggle Menu", onClick: () => setOpen((v) => !v), children: open ? "\u2715" : "\u2630" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: `lt-mobile-menu ${open ? "is-open" : ""}`, children: links.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: l.href, onClick: () => setOpen(false), children: l.label }, l.href + l.label)) })
    ] })
  ] });
}
function LeTosoroHero({
  eyebrow = "Bistro & Bakery",
  headline = "Slow Mornings, Artisanal Plates",
  subline = "Hand-laminated pastries, single-origin pours, and seasonal European plates.",
  ctaText = "Explore Menu",
  ctaUrl = "#menu",
  heroImage
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "lt-scope lt-hero", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StyleTag, {}),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "lt-hero-inner", children: [
      eyebrow && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "inline-flex", alignItems: "center", gap: "12px", marginBottom: "16px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { width: "28px", height: "1px", background: "var(--lt-accent)" } }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { fontSize: "11.5px", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--lt-accent)" }, children: eyebrow }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { width: "28px", height: "1px", background: "var(--lt-accent)" } })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "h1",
        {
          className: "lt-serif",
          style: {
            fontSize: "var(--section-heading-size, clamp(2.4rem, 5.2vw, 4.1rem))",
            fontWeight: "var(--section-heading-weight, 600)",
            fontStyle: "italic",
            lineHeight: 1.06,
            margin: "0 auto 16px",
            maxWidth: "780px",
            color: "var(--section-heading-color, var(--lt-primary))"
          },
          children: headline
        }
      ),
      subline && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "p",
        {
          style: {
            fontSize: "var(--section-body-size, 1.06rem)",
            lineHeight: 1.68,
            color: "var(--brand-muted, var(--lt-muted))",
            maxWidth: "580px",
            margin: "0 auto 28px"
          },
          children: subline
        }
      ),
      ctaText && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: ctaUrl, className: "lt-btn-solid", children: ctaText }),
      heroImage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "lt-hero-arch", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", { src: heroImage, alt: headline }) })
    ] })
  ] });
}
function LeTosoroWhy({
  label = "Our Craft",
  title = "Baked & Brewed From Scratch",
  cards = [
    { icon: "\u2615", title: "Small-Batch Roastery", description: "Single-origin beans roasted weekly for balanced crema and aroma." },
    { icon: "\u{1F950}", title: "48-Hour Sourdough", description: "Naturally leavened loaves and croissants fermented slowly." },
    { icon: "\u{1F377}", title: "Seasonal Bistro Plates", description: "Market-driven ingredients plated fresh from morning till late." }
  ]
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { id: "why", className: "lt-scope", style: { background: "var(--section-bg, var(--lt-bg))", padding: "4.5rem 1.5rem" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StyleTag, {}),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "lt-why-split", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { fontSize: "11.5px", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--lt-accent)", marginBottom: "10px" }, children: label }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "lt-serif", style: { fontSize: "clamp(2rem, 3.6vw, 2.8rem)", fontStyle: "italic", margin: "0 0 14px", color: "var(--section-heading-color, var(--lt-primary))", lineHeight: 1.1 }, children: title }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { width: "56px", height: "2px", background: "var(--lt-accent)" } })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { display: "flex", flexDirection: "column", gap: "14px" }, children: cards.map((c, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { className: "lt-why-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "lt-serif", style: { fontSize: "26px", fontWeight: 700, color: "var(--lt-accent)", lineHeight: 1 }, children: [
          "0",
          idx + 1
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "lt-serif", style: { margin: "0 0 4px", fontSize: "1.3rem", color: "var(--section-heading-color, var(--lt-text))" }, children: c.title }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { margin: 0, color: "var(--lt-muted)", fontSize: "0.94rem", lineHeight: 1.55 }, children: c.description || c.desc })
        ] })
      ] }, idx)) })
    ] })
  ] });
}
function LeTosoroMenu({
  heading = "Bistro Ledger",
  subtitle = "Curated daily plates and caf\xE9 classics.",
  items = [
    { title: "Truffle Mushroom Tartine", description: "Wild forest mushrooms, whipped ricotta, toasted country sourdough.", price: "\u20B9495" },
    { title: "Espresso Glazed Duck Confit", description: "Crisp skin, braised lentils, caramelized shallots.", price: "\u20B9725" },
    { title: "Burnt Basque Cheesecake", description: "Warm Madagascar vanilla bean custard center.", price: "\u20B9345" },
    { title: "Brown Butter Gnocchi", description: "Hand-rolled potato gnocchi, crispy sage, aged parmesan.", price: "\u20B9545" }
  ]
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { id: "menu", className: "lt-scope", style: { background: "var(--section-bg, var(--lt-bg))", padding: "4.5rem 1.5rem" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StyleTag, {}),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
      "div",
      {
        style: {
          maxWidth: "var(--section-container-max-width, 1100px)",
          margin: "0 auto",
          background: "var(--card-bg, var(--brand-surface, var(--lt-surface)))",
          border: "1px solid var(--card-border, rgba(74, 44, 24, 0.14))",
          borderRadius: "var(--card-radius, 20px)",
          padding: "clamp(1.75rem, 4vw, 3rem)",
          boxShadow: "0 14px 40px rgba(42, 24, 16, 0.05)"
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { textAlign: "center", marginBottom: "2.25rem" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "lt-serif", style: { fontSize: "2.35rem", fontStyle: "italic", margin: "0 0 6px", color: "var(--section-heading-color, var(--lt-primary))" }, children: heading }),
            subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { margin: 0, color: "var(--lt-muted)", fontSize: "0.95rem" }, children: subtitle })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "lt-ledger-grid", children: items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { className: "lt-ledger-item", children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px", marginBottom: "4px" }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { className: "lt-serif", style: { margin: 0, fontSize: "1.25rem", color: "var(--lt-text)" }, children: item.title || item.name }),
              item.price && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { fontWeight: 700, color: "var(--lt-primary)", fontSize: "0.98rem", whiteSpace: "nowrap" }, children: item.price })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { style: { margin: 0, color: "var(--lt-muted)", fontSize: "0.9rem", lineHeight: 1.5 }, children: item.description || item.desc })
          ] }, idx)) })
        ]
      }
    )
  ] });
}
function LeTosoroTestimonials({
  heading = "Notes From Our Tables",
  reviews = [
    { author: "Aarav M.", role: "Coffee Regular", quote: "Warmest morning light, flaky croissants, and the smoothest flat white in town." },
    { author: "Priya S.", role: "Food Critic", quote: "An understated European bistro where every sauce feels lovingly reduced." },
    { author: "Rohan K.", role: "Weekend Diner", quote: "Our go-to spot for Sunday brunch and effortless direct takeaway." }
  ]
}) {
  const [featured, ...rest] = reviews;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { id: "reviews", className: "lt-scope", style: { background: "var(--section-bg, var(--lt-bg))", padding: "4.5rem 1.5rem" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StyleTag, {}),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { maxWidth: "var(--section-container-max-width, 1080px)", margin: "0 auto" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { className: "lt-serif", style: { fontSize: "2.2rem", fontStyle: "italic", textAlign: "center", margin: "0 0 2rem", color: "var(--section-heading-color, var(--lt-primary))" }, children: heading }),
      featured && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "blockquote",
        {
          style: {
            margin: "0 0 20px",
            background: "var(--card-bg, var(--brand-surface, var(--lt-surface)))",
            border: "1px solid var(--card-border, rgba(74, 44, 24, 0.14))",
            borderRadius: "var(--card-radius, 18px)",
            padding: "2.25rem 2rem",
            textAlign: "center"
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "lt-serif", style: { fontSize: "3rem", lineHeight: 0.6, color: "var(--lt-accent)", marginBottom: "12px" }, children: "\u201C" }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "lt-serif", style: { fontSize: "1.5rem", fontStyle: "italic", lineHeight: 1.45, margin: "0 auto 14px", maxWidth: "720px" }, children: featured.quote || featured.text }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", { style: { fontSize: "0.88rem", fontWeight: 700, color: "var(--lt-primary)" }, children: [
              featured.author || "Guest",
              " ",
              featured.role ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { style: { color: "var(--lt-muted)", fontWeight: 400 }, children: [
                "\xB7 ",
                featured.role
              ] }) : null
            ] })
          ]
        }
      ),
      rest.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "lt-review-grid", children: rest.map((r, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
        "blockquote",
        {
          style: {
            margin: 0,
            background: "var(--card-bg, var(--brand-surface, var(--lt-surface)))",
            border: "1px solid var(--card-border, rgba(74, 44, 24, 0.12))",
            borderRadius: "var(--card-radius, 14px)",
            padding: "1.5rem"
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { style: { margin: "0 0 0.75rem", fontStyle: "italic", lineHeight: 1.55 }, children: [
              "\u201C",
              r.quote || r.text,
              "\u201D"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", { style: { fontSize: "0.84rem", fontWeight: 700, color: "var(--lt-primary)" }, children: [
              r.author || "Guest",
              " ",
              r.role ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { style: { color: "var(--lt-muted)", fontWeight: 400 }, children: [
                "\u2014 ",
                r.role
              ] }) : null
            ] })
          ]
        },
        idx
      )) })
    ] })
  ] });
}
function LeTosoroFooter({
  brandName = "Le Tosoro",
  copyright = "\xA9 2026 Le Tosoro. All rights reserved.",
  address,
  basePath,
  enableTableBooking,
  enableCateringBooking,
  enableFranchiseBooking
}) {
  const bookingLinks = appendBookingLinks(
    [
      { label: "Story", href: "#why" },
      { label: "Menu", href: "#menu" },
      { label: "Reviews", href: "#reviews" }
    ],
    { basePath, enableTableBooking, enableCateringBooking, enableFranchiseBooking }
  );
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "footer",
    {
      className: "lt-scope",
      style: {
        background: "var(--section-bg, var(--lt-surface))",
        borderTop: "1px solid rgba(74, 44, 24, 0.14)",
        padding: "3rem 1.5rem 2rem",
        textAlign: "center"
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StyleTag, {}),
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { style: { maxWidth: "var(--section-container-max-width, 960px)", margin: "0 auto" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "lt-serif", style: { fontSize: "1.9rem", fontStyle: "italic", fontWeight: 700, color: "var(--lt-primary)" }, children: brandName }),
          address && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { color: "var(--lt-muted)", fontSize: "0.88rem", marginTop: "6px" }, children: address }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap", margin: "18px 0", padding: "14px 0", borderTop: "1px solid rgba(74, 44, 24, 0.1)", borderBottom: "1px solid rgba(74, 44, 24, 0.1)" }, children: bookingLinks.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { href: l.href, style: { color: "var(--lt-text)", textDecoration: "none", fontSize: "0.85rem", fontWeight: 600 }, children: l.label }, l.href + l.label)) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { style: { color: "var(--lt-muted)", fontSize: "0.8rem" }, children: copyright })
        ] })
      ]
    }
  );
}

// src/shared/themes/seadock.tsx
var import_react3 = require("react");
var import_jsx_runtime2 = require("react/jsx-runtime");
var SD_CSS = `
.sd-scope {
  --sd-bg: #081826;
  --sd-surface: #0e2439;
  --sd-primary: #e0b251;
  --sd-accent: #2ea3b7;
  --sd-text: #f3f7fa;
  --sd-muted: #9eb5c7;
  font-family: var(--section-font-family, var(--font-body, 'Plus Jakarta Sans', system-ui, sans-serif));
  color: var(--brand-text, var(--sd-text));
}
.sd-serif {
  font-family: var(--font-heading, 'Playfair Display', Georgia, serif);
}
.sd-header {
  background: var(--section-bg, #06131f);
  border-bottom: 2px solid rgba(224, 178, 81, 0.25);
  padding: 14px 24px;
}
.sd-header-inner {
  max-width: var(--section-container-max-width, 1220px);
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}
.sd-brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  color: inherit;
}
.sd-diamond {
  width: 34px;
  height: 34px;
  border: 1.5px solid var(--sd-primary);
  transform: rotate(45deg);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.sd-diamond span {
  transform: rotate(-45deg);
  font-family: var(--font-heading, 'Playfair Display', Georgia, serif);
  font-weight: 700;
  color: var(--sd-primary);
  font-size: 15px;
}
.sd-links {
  display: flex;
  align-items: center;
  gap: 18px;
}
.sd-links a {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  text-decoration: none;
  color: var(--sd-muted);
  padding-right: 18px;
  border-right: 1px solid rgba(158, 181, 199, 0.22);
}
.sd-links a:last-child { border-right: none; padding-right: 0; }
.sd-links a:hover { color: var(--sd-primary); }
.sd-btn {
  display: inline-flex;
  align-items: center;
  padding: 10px 22px;
  border-radius: var(--btn-radius, var(--radius-button, 4px));
  background: var(--btn-bg, var(--sd-primary));
  color: var(--btn-text, #081826);
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  text-decoration: none;
  white-space: nowrap;
}
.sd-burger {
  display: none;
  background: transparent;
  border: 1px solid rgba(224, 178, 81, 0.45);
  border-radius: 4px;
  width: 36px;
  height: 36px;
  align-items: center;
  justify-content: center;
  color: var(--sd-text);
  cursor: pointer;
}
.sd-mobile-drawer {
  display: none;
  flex-direction: column;
  gap: 8px;
  padding: 12px 0 4px;
  margin-top: 12px;
  border-top: 1px solid rgba(224, 178, 81, 0.2);
}
.sd-mobile-drawer a {
  color: var(--sd-text);
  text-decoration: none;
  font-size: 12.5px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  padding: 4px 0;
}
@media (max-width: 820px) {
  .sd-links { display: none; }
  .sd-burger { display: inline-flex; }
  .sd-mobile-drawer.is-open { display: flex; }
}
@media (max-width: 520px) {
  .sd-header { padding: 12px 14px; }
  .sd-header-inner { gap: 10px; }
  .sd-brand { min-width: 0; gap: 8px; }
  .sd-diamond { width: 28px; height: 28px; }
  .sd-btn { padding: 8px 12px; font-size: 10.5px; letter-spacing: 0.06em; }
}
.sd-hero {
  background: var(--section-bg, radial-gradient(circle at 80% 20%, rgba(46, 163, 183, 0.18), transparent 48%), var(--sd-bg));
  padding: 64px 24px;
}
.sd-hero-grid {
  max-width: var(--section-container-max-width, 1200px);
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.08fr 0.92fr;
  gap: 44px;
  align-items: center;
}
@media (max-width: 860px) {
  .sd-hero-grid { grid-template-columns: 1fr; }
}
.sd-img-frame {
  position: relative;
  border: 2px solid rgba(224, 178, 81, 0.4);
  border-radius: var(--card-radius, 8px);
  padding: 10px;
  background: var(--sd-surface);
}
.sd-img-frame img {
  width: 100%;
  height: 360px;
  object-fit: cover;
  display: block;
  border-radius: 4px;
}
.sd-catch-tag {
  position: absolute;
  bottom: 22px;
  left: 22px;
  background: #06131f;
  border: 1px solid var(--sd-primary);
  color: var(--sd-primary);
  padding: 6px 14px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}
.sd-why-tile {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  background: var(--card-bg, var(--sd-surface));
  border: 1px solid var(--card-border, rgba(46, 163, 183, 0.24));
  border-top: 3px solid var(--sd-accent);
  border-radius: var(--card-radius, 8px);
  padding: 22px;
}
.sd-menu-card {
  background: var(--card-bg, var(--sd-surface));
  border: 1px solid var(--card-border, rgba(224, 178, 81, 0.2));
  border-top: 3px solid var(--sd-primary);
  border-radius: var(--card-radius, 8px);
  padding: 22px;
}
.sd-ftr-grid {
  max-width: var(--section-container-max-width, 1200px);
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr;
  gap: 28px;
}
@media (max-width: 760px) {
  .sd-ftr-grid { grid-template-columns: 1fr; }
}
`;
function StyleTag2() {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StyleOnce, { id: "landing-ui-platform-layout", css: PLATFORM_LAYOUT_CSS }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StyleOnce, { id: "landing-ui-seadock-styles", css: SD_CSS })
  ] });
}
function SeadockHeader({
  brandName = "Seadock",
  tagline,
  ctaLabel = "Book Harbor Table",
  ctaUrl = "#menu",
  homeUrl,
  navLinks,
  basePath,
  enableTableBooking,
  enableCateringBooking,
  enableFranchiseBooking
}) {
  const [open, setOpen] = (0, import_react3.useState)(false);
  const base = Array.isArray(navLinks) ? navLinks : [
    { label: "Raw Bar", href: "#menu" },
    { label: "Harbor Story", href: "#why" },
    { label: "Reviews", href: "#reviews" }
  ];
  const links = appendBookingLinks(base, {
    basePath,
    enableTableBooking,
    enableCateringBooking,
    enableFranchiseBooking
  });
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("header", { className: "sd-scope sd-header", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StyleTag2, {}),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "sd-header-inner", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("a", { href: homeUrl || "#top", className: "sd-brand", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "sd-diamond", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: brandName.trim().charAt(0).toUpperCase() }) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "sd-serif", style: { fontSize: "22px", fontWeight: 700, color: "var(--section-heading-color, var(--sd-primary))" }, children: brandName }),
          tagline && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { fontSize: "11px", color: "var(--sd-muted)", letterSpacing: "0.1em", textTransform: "uppercase" }, children: tagline })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("nav", { className: "sd-links", children: links.map((l) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: l.href, children: l.label }, l.href + l.label)) }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: "10px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: ctaUrl, className: "sd-btn", children: ctaLabel }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "sd-burger", "aria-label": "Toggle Menu", onClick: () => setOpen((v) => !v), children: open ? "\u2715" : "\u2630" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: `sd-mobile-drawer ${open ? "is-open" : ""}`, children: links.map((l) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: l.href, onClick: () => setOpen(false), children: l.label }, l.href + l.label)) })
  ] });
}
function SeadockHero({
  eyebrow = "Coastal Oyster Bar & Grill",
  headline = "Tide-to-Table Coastal Dining",
  subline = "Line-caught seafood, charred over hardwood, paired with crisp coastal botanicals.",
  ctaText = "View Catch Menu",
  ctaUrl = "#menu",
  heroImage
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "sd-scope sd-hero", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StyleTag2, {}),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "sd-hero-grid", style: !heroImage ? { gridTemplateColumns: "1fr", maxWidth: "820px" } : void 0, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
        eyebrow && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px", color: "var(--sd-accent)", fontSize: "12px", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { width: "24px", height: "2px", background: "var(--sd-accent)" } }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: eyebrow })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "h1",
          {
            className: "sd-serif",
            style: {
              fontSize: "var(--section-heading-size, clamp(2.3rem, 5vw, 3.8rem))",
              fontWeight: "var(--section-heading-weight, 700)",
              lineHeight: 1.08,
              margin: "0 0 16px",
              color: "var(--section-heading-color, var(--sd-text))"
            },
            children: headline
          }
        ),
        subline && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { style: { fontSize: "var(--section-body-size, 1.06rem)", lineHeight: 1.65, color: "var(--sd-muted)", maxWidth: "540px", margin: "0 0 26px" }, children: subline }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }, children: [
          ctaText && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: ctaUrl, className: "sd-btn", children: ctaText }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { fontSize: "12px", color: "var(--sd-muted)", borderLeft: "1px solid rgba(158, 181, 199, 0.3)", paddingLeft: "14px" }, children: "Fresh Catch Delivered Daily" })
        ] })
      ] }),
      heroImage && /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "sd-img-frame", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("img", { src: heroImage, alt: headline }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "sd-catch-tag", children: "Harbor Fresh" })
      ] })
    ] })
  ] });
}
function SeadockWhy({
  label = "Harbor Standards",
  title = "From Boat to Kitchen in Hours",
  cards = [
    { icon: "\u2693", title: "Day-Boat Sourcing", description: "Partnering directly with coastal fishers for morning-landed catch." },
    { icon: "\u{1F525}", title: "Hardwood Hearth", description: "Seared over seasoned oak and citrus wood for clean coastal smoke." },
    { icon: "\u{1F34B}", title: "Raw Bar Precision", description: "Shucked to order over crushed ice with house mignonette." }
  ]
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { id: "why", className: "sd-scope", style: { background: "var(--section-bg, var(--sd-bg))", padding: "4.5rem 1.5rem" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StyleTag2, {}),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "0 auto" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { fontSize: "11.5px", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--sd-accent)", marginBottom: "8px" }, children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { className: "sd-serif", style: { fontSize: "2.2rem", margin: "0 0 2rem", color: "var(--section-heading-color, var(--sd-text))" }, children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "platform-grid", children: cards.map((c, idx) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("article", { className: "sd-why-tile", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { width: "44px", height: "44px", flexShrink: 0, border: "1px solid var(--sd-primary)", borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.35rem", background: "rgba(224, 178, 81, 0.08)" }, children: c.icon || "\u2693" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { className: "sd-serif", style: { margin: "0 0 6px", fontSize: "1.22rem", color: "var(--sd-text)" }, children: c.title }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { style: { margin: 0, color: "var(--sd-muted)", fontSize: "0.92rem", lineHeight: 1.55 }, children: c.description || c.desc })
        ] })
      ] }, idx)) })
    ] })
  ] });
}
function SeadockMenu({
  heading = "Coastal Catch & Grill",
  subtitle = "Freshly shucked, seared, and plated.",
  items = [
    { title: "Chargrilled Sea Bass", description: "Fennel pollen butter, blistered heirloom tomatoes, caper jus.", price: "\u20B9795" },
    { title: "Harbor Oyster Half-Dozen", description: "Shallot mignonette, charred lemon, horseradish.", price: "\u20B9645" },
    { title: "Saffron Lobster Linguine", description: "Hand-cut pasta, roasted garlic confit, coastal herbs.", price: "\u20B9945" }
  ]
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { id: "menu", className: "sd-scope", style: { background: "var(--section-bg, var(--sd-bg))", padding: "4.5rem 1.5rem" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StyleTag2, {}),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "0 auto" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "12px", marginBottom: "2rem", borderBottom: "1px solid rgba(224, 178, 81, 0.2)", paddingBottom: "1rem" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { className: "sd-serif", style: { fontSize: "2.2rem", margin: 0, color: "var(--section-heading-color, var(--sd-text))" }, children: heading }),
          subtitle && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { style: { margin: "6px 0 0", color: "var(--sd-muted)" }, children: subtitle })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--sd-primary)", fontWeight: 700 }, children: "Daily Dockside Selection" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "platform-grid", children: items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("article", { className: "sd-menu-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "10px", marginBottom: "10px" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h3", { className: "sd-serif", style: { margin: 0, fontSize: "1.22rem", color: "var(--sd-text)" }, children: item.title || item.name }),
          item.price && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { style: { background: "rgba(224, 178, 81, 0.16)", color: "var(--sd-primary)", padding: "3px 10px", borderRadius: "4px", fontSize: "0.85rem", fontWeight: 800, whiteSpace: "nowrap" }, children: item.price })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { style: { margin: 0, color: "var(--sd-muted)", fontSize: "0.92rem", lineHeight: 1.55 }, children: item.description || item.desc })
      ] }, idx)) })
    ] })
  ] });
}
function SeadockTestimonials({
  heading = "Harbor Reviews",
  reviews = [
    { author: "Aarav M.", role: "Verified Guest", quote: "Crispest coastal sea bass and the oyster bar is unmatched." },
    { author: "Priya S.", role: "Food Critic", quote: "Deep maritime atmosphere with razor-sharp culinary execution." },
    { author: "Rohan K.", role: "Regular Diner", quote: "Zero-commission direct delivery keeps seafood piping hot." }
  ]
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { id: "reviews", className: "sd-scope", style: { background: "var(--section-bg, var(--sd-bg))", padding: "4.5rem 1.5rem" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StyleTag2, {}),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "0 auto" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { className: "sd-serif", style: { fontSize: "2.15rem", margin: "0 0 2rem", color: "var(--section-heading-color, var(--sd-text))" }, children: heading }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "platform-grid", children: reviews.map((r, idx) => {
        const name = r.author || "Guest";
        return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
          "blockquote",
          {
            style: {
              margin: 0,
              background: "var(--card-bg, var(--sd-surface))",
              border: "1px solid var(--card-border, rgba(46, 163, 183, 0.22))",
              borderRadius: "var(--card-radius, 8px)",
              padding: "1.5rem",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "16px"
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { color: "var(--sd-primary)", fontSize: "0.85rem", letterSpacing: "0.15em", marginBottom: "10px" }, children: "\u2605\u2605\u2605\u2605\u2605" }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("p", { style: { margin: 0, lineHeight: 1.6, color: "var(--sd-text)" }, children: [
                  "\u201C",
                  r.quote || r.text,
                  "\u201D"
                ] })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("footer", { style: { display: "flex", alignItems: "center", gap: "10px", borderTop: "1px solid rgba(158, 181, 199, 0.14)", paddingTop: "12px" }, children: [
                /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { width: "32px", height: "32px", borderRadius: "999px", background: "rgba(224, 178, 81, 0.18)", color: "var(--sd-primary)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: "0.82rem" }, children: name.charAt(0).toUpperCase() }),
                /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
                  /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { fontSize: "0.86rem", fontWeight: 700, color: "var(--sd-text)" }, children: name }),
                  r.role && /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { fontSize: "0.76rem", color: "var(--sd-muted)" }, children: r.role })
                ] })
              ] })
            ]
          },
          idx
        );
      }) })
    ] })
  ] });
}
function SeadockFooter({
  brandName = "Seadock",
  copyright = "\xA9 2026 Seadock Coastal Dining. All rights reserved.",
  address = "Harbor Pier 4, Waterfront",
  basePath,
  enableTableBooking,
  enableCateringBooking,
  enableFranchiseBooking
}) {
  const bookingLinks = appendBookingLinks(
    [
      { label: "Raw Bar", href: "#menu" },
      { label: "Harbor Story", href: "#why" },
      { label: "Reviews", href: "#reviews" }
    ],
    { basePath, enableTableBooking, enableCateringBooking, enableFranchiseBooking }
  );
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("footer", { className: "sd-scope", style: { background: "var(--section-bg, #06131f)", borderTop: "2px solid rgba(224, 178, 81, 0.25)", padding: "3rem 1.5rem 2rem" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(StyleTag2, {}),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "sd-ftr-grid", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "sd-serif", style: { fontSize: "1.5rem", fontWeight: 700, color: "var(--sd-primary)", marginBottom: "8px" }, children: brandName }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("p", { style: { margin: 0, color: "var(--sd-muted)", fontSize: "0.88rem", lineHeight: 1.6, maxWidth: "320px" }, children: "Line-caught seafood, raw bar classics, and direct waterfront hospitality." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { fontSize: "11px", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--sd-accent)", fontWeight: 700, marginBottom: "10px" }, children: "Navigate" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { display: "flex", flexDirection: "column", gap: "6px" }, children: bookingLinks.map((l) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("a", { href: l.href, style: { color: "var(--sd-muted)", textDecoration: "none", fontSize: "0.88rem" }, children: l.label }, l.href + l.label)) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { fontSize: "11px", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--sd-accent)", fontWeight: 700, marginBottom: "10px" }, children: "Dockside" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { style: { color: "var(--sd-muted)", fontSize: "0.88rem", lineHeight: 1.6 }, children: address })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "24px auto 0", paddingTop: "16px", borderTop: "1px solid rgba(158, 181, 199, 0.14)", fontSize: "0.8rem", color: "var(--sd-muted)", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: copyright }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { children: "Coastal Kitchen" })
    ] })
  ] });
}

// src/shared/themes/maryadaramanna.tsx
var import_react4 = __toESM(require("react"), 1);
var import_jsx_runtime3 = require("react/jsx-runtime");
var MR_CSS = `
.mr-scope {
  --mr-bg: #fff8f0;
  --mr-surface: #ffffff;
  --mr-primary: #b91c1c;
  --mr-accent: #d97706;
  --mr-text: #1c1917;
  --mr-muted: #57534e;
  font-family: var(--section-font-family, var(--font-body, 'Plus Jakarta Sans', system-ui, sans-serif));
  color: var(--brand-text, var(--mr-text));
}
.mr-serif {
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
}
.mr-ribbon-top {
  height: 4px;
  background: linear-gradient(90deg, #7f1d1d, #b91c1c, #d97706, #b91c1c, #7f1d1d);
}
.mr-header {
  background: var(--section-bg, var(--mr-bg));
  border-bottom: 3px double rgba(185, 28, 28, 0.35);
  padding: 14px 24px;
}
.mr-header-inner {
  max-width: var(--section-container-max-width, 1200px);
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
}
.mr-crest {
  width: 40px;
  height: 40px;
  border-radius: 999px;
  background: var(--mr-primary);
  color: #fff8f0;
  border: 2px solid var(--mr-accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
  font-size: 20px;
  font-weight: 700;
  flex-shrink: 0;
}
.mr-links {
  display: flex;
  align-items: center;
  gap: 14px;
}
.mr-links a {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  text-decoration: none;
  color: var(--mr-text);
}
.mr-links a:hover { color: var(--mr-primary); }
.mr-sep {
  color: var(--mr-accent);
  font-size: 9px;
}
.mr-btn {
  display: inline-flex;
  align-items: center;
  padding: 10px 22px;
  border-radius: var(--btn-radius, var(--radius-button, 6px));
  background: var(--btn-bg, var(--mr-primary));
  color: var(--btn-text, #ffffff);
  border: 1px solid var(--mr-accent);
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-decoration: none;
  white-space: nowrap;
}
.mr-burger {
  display: none;
  background: transparent;
  border: 1.5px solid var(--mr-primary);
  border-radius: 6px;
  width: 36px;
  height: 36px;
  align-items: center;
  justify-content: center;
  color: var(--mr-primary);
  cursor: pointer;
}
.mr-mobile-nav {
  display: none;
  flex-direction: column;
  gap: 8px;
  padding: 12px 0 4px;
  margin-top: 12px;
  border-top: 1px solid rgba(185, 28, 28, 0.2);
}
.mr-mobile-nav a {
  color: var(--mr-text);
  text-decoration: none;
  font-size: 13px;
  font-weight: 700;
  text-transform: uppercase;
  padding: 4px 0;
}
@media (max-width: 820px) {
  .mr-links { display: none; }
  .mr-burger { display: inline-flex; }
  .mr-mobile-nav.is-open { display: flex; }
}
@media (max-width: 520px) {
  .mr-header { padding: 12px 14px; }
  .mr-header-inner { gap: 10px; }
  .mr-crest { width: 32px; height: 32px; font-size: 16px; }
  .mr-btn { padding: 8px 12px; font-size: 11px; letter-spacing: 0.05em; }
  .mr-scope h1 { overflow-wrap: anywhere; }
}
.mr-hero-grid {
  max-width: var(--section-container-max-width, 1200px);
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 36px;
  align-items: center;
}
@media (max-width: 860px) {
  .mr-hero-grid { grid-template-columns: 1fr; }
}
.mr-royal-card {
  background: var(--card-bg, var(--brand-surface, var(--mr-surface)));
  border: 2px solid rgba(185, 28, 28, 0.28);
  outline: 4px solid rgba(217, 119, 6, 0.14);
  border-radius: var(--card-radius, 12px);
  padding: clamp(1.75rem, 3.5vw, 2.75rem);
}
.mr-pillar {
  background: var(--card-bg, var(--brand-surface, var(--mr-surface)));
  border: 1px solid var(--card-border, rgba(185, 28, 28, 0.18));
  border-radius: var(--card-radius, 12px);
  padding: 2rem 1.5rem 1.6rem;
  text-align: center;
  box-shadow: 0 8px 24px rgba(185, 28, 28, 0.05);
}
.mr-menu-row {
  background: var(--card-bg, var(--brand-surface, var(--mr-surface)));
  border: 1px solid var(--card-border, rgba(185, 28, 28, 0.16));
  border-left: 5px solid var(--mr-primary);
  border-radius: var(--card-radius, 10px);
  padding: 1.4rem 1.5rem;
}
`;
function StyleTag3() {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_jsx_runtime3.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(StyleOnce, { id: "landing-ui-platform-layout", css: PLATFORM_LAYOUT_CSS }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(StyleOnce, { id: "landing-ui-maryadaramanna-styles", css: MR_CSS })
  ] });
}
function MaryadaramannaHeader({
  brandName = "Maryadaramanna",
  tagline = "Royal Telugu Feast",
  ctaLabel = "Order Feast",
  ctaUrl = "#menu",
  homeUrl,
  navLinks,
  basePath,
  enableTableBooking,
  enableCateringBooking,
  enableFranchiseBooking
}) {
  const [open, setOpen] = (0, import_react4.useState)(false);
  const base = Array.isArray(navLinks) ? navLinks : [
    { label: "Heritage", href: "#why" },
    { label: "Royal Menu", href: "#menu" },
    { label: "Reviews", href: "#reviews" }
  ];
  const links = appendBookingLinks(base, {
    basePath,
    enableTableBooking,
    enableCateringBooking,
    enableFranchiseBooking
  });
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "mr-scope", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(StyleTag3, {}),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "mr-ribbon-top" }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("header", { className: "mr-header", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "mr-header-inner", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("a", { href: homeUrl || "#top", style: { display: "inline-flex", alignItems: "center", gap: "12px", textDecoration: "none", color: "inherit" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "mr-crest", children: brandName.trim().charAt(0).toUpperCase() }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "mr-serif", style: { fontSize: "23px", fontWeight: 700, letterSpacing: "0.03em", color: "var(--section-heading-color, var(--mr-primary))" }, children: brandName }),
            tagline && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { style: { fontSize: "10.5px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--mr-accent)" }, children: tagline })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("nav", { className: "mr-links", children: links.map((l, idx) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(import_react4.default.Fragment, { children: [
          idx > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "mr-sep", children: "\u25C6" }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("a", { href: l.href, children: l.label })
        ] }, l.href + l.label)) }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: "10px" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("a", { href: ctaUrl, className: "mr-btn", children: ctaLabel }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "mr-burger", "aria-label": "Toggle Menu", onClick: () => setOpen((v) => !v), children: open ? "\u2715" : "\u2630" })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: `mr-mobile-nav ${open ? "is-open" : ""}`, children: links.map((l) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("a", { href: l.href, onClick: () => setOpen(false), children: l.label }, l.href + l.label)) })
    ] })
  ] });
}
function MaryadaramannaHero({
  eyebrow = "Royal Hospitality",
  headline = "A Grand Feast Fit for Royalty",
  subline = "Slow-simmered heritage curries, fragrant festive biryanis, and timeless hospitality.",
  ctaText = "Explore Royal Menu",
  ctaUrl = "#menu",
  heroImage
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("section", { className: "mr-scope", style: { background: "var(--section-bg, var(--mr-bg))", padding: "4rem 1.5rem" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(StyleTag3, {}),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "mr-hero-grid", style: !heroImage ? { gridTemplateColumns: "1fr", maxWidth: "840px" } : void 0, children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "mr-royal-card", children: [
        eyebrow && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { style: { fontSize: "11.5px", fontWeight: 800, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--mr-accent)", marginBottom: "12px" }, children: [
          "\u2726 ",
          eyebrow
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          "h1",
          {
            className: "mr-serif",
            style: {
              fontSize: "var(--section-heading-size, clamp(2.2rem, 4.6vw, 3.6rem))",
              fontWeight: "var(--section-heading-weight, 700)",
              lineHeight: 1.08,
              margin: "0 0 14px",
              color: "var(--section-heading-color, var(--mr-primary))"
            },
            children: headline
          }
        ),
        subline && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { style: { fontSize: "var(--section-body-size, 1.04rem)", lineHeight: 1.65, color: "var(--mr-muted)", margin: "0 0 24px" }, children: subline }),
        ctaText && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("a", { href: ctaUrl, className: "mr-btn", children: ctaText })
      ] }),
      heroImage && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { style: { borderRadius: "var(--card-radius, 12px)", overflow: "hidden", border: "3px solid var(--mr-accent)", boxShadow: "0 20px 48px rgba(185, 28, 28, 0.14)" }, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("img", { src: heroImage, alt: headline, style: { width: "100%", height: "380px", objectFit: "cover", display: "block" } }) })
    ] })
  ] });
}
function MaryadaramannaWhy({
  label = "Royal Tradition",
  title = "The Pillars of Our Kitchen",
  cards = [
    { icon: "\u{1F451}", title: "Heirloom Spice Blends", description: "Sun-dried chillies and whole spices ground fresh every morning." },
    { icon: "\u{1F372}", title: "Claypot Slow Simmer", description: "Rich gravies and biryanis cooked patiently in heavy vessels." },
    { icon: "\u{1F389}", title: "Celebration Banquets", description: "Generous portions crafted for families, weddings, and feasts." }
  ]
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("section", { id: "why", className: "mr-scope", style: { background: "var(--section-bg, var(--mr-bg))", padding: "4rem 1.5rem" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(StyleTag3, {}),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "0 auto" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { style: { textAlign: "center", marginBottom: "2.5rem" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { style: { fontSize: "11.5px", fontWeight: 800, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--mr-accent)", marginBottom: "6px" }, children: label }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h2", { className: "mr-serif", style: { fontSize: "2.25rem", margin: 0, color: "var(--section-heading-color, var(--mr-primary))" }, children: title })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "platform-grid", children: cards.map((c, idx) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("article", { className: "mr-pillar", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { style: { width: "54px", height: "54px", margin: "0 auto 14px", borderRadius: "999px", background: "rgba(185, 28, 28, 0.08)", border: "1.5px solid var(--mr-accent)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem" }, children: c.icon || "\u2726" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h3", { className: "mr-serif", style: { margin: "0 0 8px", fontSize: "1.3rem", color: "var(--mr-primary)" }, children: c.title }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { style: { margin: 0, color: "var(--mr-muted)", fontSize: "0.94rem", lineHeight: 1.55 }, children: c.description || c.desc })
      ] }, idx)) })
    ] })
  ] });
}
function MaryadaramannaMenu({
  heading = "Royal Feast Selection",
  subtitle = "Signature celebratory dishes from our heritage kitchen.",
  items = [
    { title: "Raju Gari Chicken Pulao", description: "Fragrant seeraga samba rice cooked with spiced country chicken.", price: "\u20B9495" },
    { title: "Natu Kodi Roast", description: "Pepper-crusted fiery roast finished with curry leaves and ghee.", price: "\u20B9545" },
    { title: "Double Ka Meetha", description: "Saffron milk-soaked brioche topped with roasted cashews and pistachios.", price: "\u20B9285" }
  ]
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("section", { id: "menu", className: "mr-scope", style: { background: "var(--section-bg, var(--mr-bg))", padding: "4rem 1.5rem" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(StyleTag3, {}),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "0 auto" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { style: { marginBottom: "2rem" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h2", { className: "mr-serif", style: { fontSize: "2.25rem", margin: "0 0 6px", color: "var(--section-heading-color, var(--mr-primary))" }, children: heading }),
        subtitle && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { style: { margin: 0, color: "var(--mr-muted)" }, children: subtitle })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "platform-grid", children: items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("article", { className: "mr-menu-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", marginBottom: "8px" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h3", { className: "mr-serif", style: { margin: 0, fontSize: "1.25rem", color: "var(--mr-text)" }, children: item.title || item.name }),
          item.price && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { style: { background: "rgba(217, 119, 6, 0.14)", color: "var(--mr-primary)", padding: "3px 10px", borderRadius: "6px", fontWeight: 800, fontSize: "0.88rem" }, children: item.price })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { style: { margin: 0, color: "var(--mr-muted)", fontSize: "0.92rem", lineHeight: 1.55 }, children: item.description || item.desc })
      ] }, idx)) })
    ] })
  ] });
}
function MaryadaramannaTestimonials({
  heading = "Words of Praise",
  reviews = [
    { author: "Aarav M.", role: "Family Celebration", quote: "Every dish felt like an authentic festive banquet." },
    { author: "Priya S.", role: "Food Critic", quote: "Bold royal spices balanced with unmistakable warmth." },
    { author: "Rohan K.", role: "Regular Guest", quote: "Fast direct ordering and generous portions every time." }
  ]
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("section", { id: "reviews", className: "mr-scope", style: { background: "var(--section-bg, var(--mr-bg))", padding: "4rem 1.5rem" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(StyleTag3, {}),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "0 auto" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h2", { className: "mr-serif", style: { fontSize: "2.2rem", textAlign: "center", margin: "0 0 2rem", color: "var(--section-heading-color, var(--mr-primary))" }, children: heading }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "platform-grid", children: reviews.map((r, idx) => /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
        "blockquote",
        {
          style: {
            margin: 0,
            background: "var(--card-bg, var(--brand-surface, var(--mr-surface)))",
            border: "1px solid var(--card-border, rgba(185, 28, 28, 0.16))",
            borderRadius: "var(--card-radius, 12px)",
            overflow: "hidden",
            textAlign: "center"
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { style: { height: "4px", background: "linear-gradient(90deg, #b91c1c, #d97706)" } }),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { style: { padding: "1.6rem 1.4rem" }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("p", { style: { margin: "0 0 1rem", fontStyle: "italic", lineHeight: 1.6 }, children: [
                "\u201C",
                r.quote || r.text,
                "\u201D"
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("footer", { style: { fontSize: "0.85rem", fontWeight: 700, color: "var(--mr-primary)" }, children: [
                "\u2014 ",
                r.author || "Guest",
                " \u2014",
                r.role ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { style: { color: "var(--mr-muted)", fontWeight: 400, marginTop: "2px" }, children: r.role }) : null
              ] })
            ] })
          ]
        },
        idx
      )) })
    ] })
  ] });
}
function MaryadaramannaFooter({
  brandName = "Maryadaramanna",
  copyright = "\xA9 2026 Maryadaramanna. All rights reserved.",
  address = "Royal Feast Hall, Jubilee Hills",
  basePath,
  enableTableBooking,
  enableCateringBooking,
  enableFranchiseBooking
}) {
  const bookingLinks = appendBookingLinks(
    [
      { label: "Heritage", href: "#why" },
      { label: "Royal Menu", href: "#menu" },
      { label: "Reviews", href: "#reviews" }
    ],
    { basePath, enableTableBooking, enableCateringBooking, enableFranchiseBooking }
  );
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("footer", { className: "mr-scope", style: { background: "var(--section-bg, #7f1d1d)", color: "#fff8f0", padding: "2.75rem 1.5rem 1.75rem" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(StyleTag3, {}),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "0 auto", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "1.25rem", paddingBottom: "1.5rem", borderBottom: "1px solid rgba(255, 248, 240, 0.2)" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "mr-serif", style: { fontSize: "1.65rem", fontWeight: 700, color: "#fde68a" }, children: brandName }),
        address && /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { style: { fontSize: "0.86rem", color: "rgba(255, 248, 240, 0.8)", marginTop: "4px" }, children: address })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { style: { display: "flex", alignItems: "center", gap: "18px", flexWrap: "wrap" }, children: bookingLinks.map((l) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("a", { href: l.href, style: { color: "#fff8f0", textDecoration: "none", fontSize: "0.85rem", fontWeight: 600 }, children: l.label }, l.href + l.label)) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "1rem auto 0", fontSize: "0.8rem", color: "rgba(255, 248, 240, 0.72)", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: copyright }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { children: "Royal Heritage Kitchen" })
    ] })
  ] });
}

// src/shared/themes/refinedOne.tsx
var import_react5 = require("react");
var import_jsx_runtime4 = require("react/jsx-runtime");
var RO_CSS = `
.ro-scope {
  --ro-bg: #0b0f17;
  --ro-surface: #131a26;
  --ro-primary: #f59e0b;
  --ro-accent: #10b981;
  --ro-text: #f9fafb;
  --ro-muted: #9ca3af;
  font-family: var(--section-font-family, var(--font-body, 'Inter', system-ui, sans-serif));
  color: var(--brand-text, var(--ro-text));
}
.ro-serif {
  font-family: var(--font-heading, 'Playfair Display', Georgia, serif);
}
.ro-header {
  background: var(--section-bg, #090d14);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  padding: 14px 24px;
}
.ro-header-inner {
  max-width: var(--section-container-max-width, 1240px);
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}
.ro-wordmark {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: var(--ro-text);
}
.ro-dot {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: var(--ro-accent);
  box-shadow: 0 0 10px var(--ro-accent);
}
.ro-links {
  display: flex;
  align-items: center;
  gap: 24px;
}
.ro-links a {
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-decoration: none;
  color: var(--ro-muted);
}
.ro-links a:hover { color: var(--ro-text); }
.ro-btn {
  display: inline-flex;
  align-items: center;
  padding: 9px 18px;
  border-radius: var(--btn-radius, var(--radius-button, 6px));
  background: var(--btn-bg, var(--ro-primary));
  color: var(--btn-text, #090d14);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  text-decoration: none;
  white-space: nowrap;
}
.ro-burger {
  display: none;
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 6px;
  width: 36px;
  height: 36px;
  align-items: center;
  justify-content: center;
  color: var(--ro-text);
  cursor: pointer;
}
.ro-mobile-drawer {
  display: none;
  flex-direction: column;
  gap: 8px;
  padding: 12px 0 4px;
  margin-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}
.ro-mobile-drawer a {
  color: var(--ro-text);
  text-decoration: none;
  font-size: 12.5px;
  text-transform: uppercase;
  padding: 4px 0;
}
@media (max-width: 820px) {
  .ro-links { display: none; }
  .ro-burger { display: inline-flex; }
  .ro-mobile-drawer.is-open { display: flex; }
}
.ro-bento {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: var(--card-radius, 12px);
  overflow: hidden;
  background: rgba(255, 255, 255, 0.08);
  gap: 1px;
}
@media (max-width: 820px) {
  .ro-bento { grid-template-columns: 1fr; }
}
.ro-bento-cell {
  background: var(--card-bg, var(--ro-surface));
  padding: 26px 24px;
}
.ro-menu-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}
@media (max-width: 760px) {
  .ro-menu-grid { grid-template-columns: 1fr; }
}
`;
function StyleTag4() {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(StyleOnce, { id: "landing-ui-platform-layout", css: PLATFORM_LAYOUT_CSS }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(StyleOnce, { id: "landing-ui-refined-one-styles", css: RO_CSS })
  ] });
}
function RefinedOneHeader({
  brandName = "Refined One",
  tagline,
  ctaLabel = "Order Direct",
  ctaUrl = "#menu",
  homeUrl,
  navLinks,
  basePath,
  enableTableBooking,
  enableCateringBooking,
  enableFranchiseBooking
}) {
  const [open, setOpen] = (0, import_react5.useState)(false);
  const base = Array.isArray(navLinks) ? navLinks : [
    { label: "Craft", href: "#why" },
    { label: "Menu", href: "#menu" },
    { label: "Guests", href: "#reviews" }
  ];
  const links = appendBookingLinks(base, {
    basePath,
    enableTableBooking,
    enableCateringBooking,
    enableFranchiseBooking
  });
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("header", { className: "ro-scope ro-header", children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(StyleTag4, {}),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "ro-header-inner", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("a", { href: homeUrl || "#top", className: "ro-wordmark", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "ro-dot" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { style: { fontWeight: 700, fontSize: "15px", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--section-heading-color, var(--ro-text))" }, children: brandName }),
          tagline && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { style: { fontSize: "10px", color: "var(--ro-muted)", letterSpacing: "0.08em" }, children: tagline })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: "24px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("nav", { className: "ro-links", children: links.map((l) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { href: l.href, children: l.label }, l.href + l.label)) }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { href: ctaUrl, className: "ro-btn", children: ctaLabel }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "ro-burger", "aria-label": "Toggle Menu", onClick: () => setOpen((v) => !v), children: open ? "\u2715" : "\u2630" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: `ro-mobile-drawer ${open ? "is-open" : ""}`, children: links.map((l) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { href: l.href, onClick: () => setOpen(false), children: l.label }, l.href + l.label)) })
  ] });
}
function RefinedOneHero({
  eyebrow = "Modern Grill & Biryani House",
  headline = "Architectural Precision Meets Flame.",
  subline = "Clean culinary craft, slow-roasted spices, and direct-from-kitchen delivery.",
  ctaText = "Explore Menu",
  ctaUrl = "#menu",
  heroImage
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { className: "ro-scope", style: { background: "var(--section-bg, var(--ro-bg))", padding: "4.5rem 1.5rem", borderBottom: "1px solid rgba(255,255,255,0.08)" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(StyleTag4, {}),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "0 auto" }, children: [
      eyebrow && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { style: { display: "inline-flex", alignItems: "center", gap: "8px", padding: "4px 12px", border: "1px solid rgba(255,255,255,0.14)", borderRadius: "999px", fontSize: "11px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--ro-primary)", marginBottom: "20px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "ro-dot" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: eyebrow })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
        "h1",
        {
          className: "ro-serif",
          style: {
            fontSize: "var(--section-heading-size, clamp(2.5rem, 5.5vw, 4.4rem))",
            fontWeight: "var(--section-heading-weight, 700)",
            lineHeight: 1.04,
            letterSpacing: "-0.02em",
            margin: "0 0 24px",
            maxWidth: "920px",
            color: "var(--section-heading-color, var(--ro-text))"
          },
          children: headline
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { style: { display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "20px", paddingTop: "20px", borderTop: "1px solid rgba(255,255,255,0.12)" }, children: [
        subline && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { style: { margin: 0, fontSize: "var(--section-body-size, 1.05rem)", lineHeight: 1.6, color: "var(--ro-muted)", maxWidth: "580px" }, children: subline }),
        ctaText && /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("a", { href: ctaUrl, className: "ro-btn", children: [
          ctaText,
          " \u2192"
        ] })
      ] }),
      heroImage && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { style: { marginTop: "32px", borderRadius: "var(--card-radius, 10px)", overflow: "hidden", border: "1px solid rgba(255,255,255,0.12)" }, children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("img", { src: heroImage, alt: headline, style: { width: "100%", height: "380px", objectFit: "cover", display: "block" } }) })
    ] })
  ] });
}
function RefinedOneWhy({
  label = "System & Craft",
  title = "Built for Uncompromising Flavour",
  cards = [
    { icon: "01", title: "Precision Roasting", description: "Whole spices toasted to exact temperatures for clean depth." },
    { icon: "02", title: "Aged Basmati", description: "Extra-long grain rice steamed in sealed copper vessels." },
    { icon: "03", title: "Direct Dispatch", description: "Packed in insulated thermal boxes straight to your door." }
  ]
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { id: "why", className: "ro-scope", style: { background: "var(--section-bg, var(--ro-bg))", padding: "4.5rem 1.5rem" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(StyleTag4, {}),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "0 auto" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { style: { fontSize: "11px", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--ro-accent)", marginBottom: "8px" }, children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h2", { className: "ro-serif", style: { fontSize: "2.15rem", margin: "0 0 2rem", color: "var(--section-heading-color, var(--ro-text))" }, children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "ro-bento", children: cards.map((c, idx) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("article", { className: "ro-bento-cell", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("span", { style: { fontFamily: "monospace", fontSize: "13px", fontWeight: 700, color: "var(--ro-primary)" }, children: [
            "0",
            idx + 1
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { style: { width: "24px", height: "1px", background: "rgba(255,255,255,0.2)" } })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h3", { style: { margin: "0 0 8px", fontSize: "1.15rem", fontWeight: 700, color: "var(--ro-text)" }, children: c.title }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { style: { margin: 0, color: "var(--ro-muted)", fontSize: "0.92rem", lineHeight: 1.58 }, children: c.description || c.desc })
      ] }, idx)) })
    ] })
  ] });
}
function RefinedOneMenu({
  heading = "Curated House Menu",
  subtitle = "Minimalist plates, bold aromatics.",
  items = [
    { title: "Charcoal Dum Biryani", description: "Slow-cooked saffron rice, caramelized shallots, smoked spice jus.", price: "\u20B9445" },
    { title: "Black Pepper Lamb Chops", description: "24-hour marinated chops seared over white-hot binchotan.", price: "\u20B9765" },
    { title: "Smoked Garlic Naan & Haleem", description: "Velvety slow-pounded wheat and lentil delicacy.", price: "\u20B9395" },
    { title: "Cardamom Burnt Cream", description: "Crisp caramelized sugar crust over cold cardamom custard.", price: "\u20B9295" }
  ]
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { id: "menu", className: "ro-scope", style: { background: "var(--section-bg, var(--ro-bg))", padding: "4.5rem 1.5rem" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(StyleTag4, {}),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "0 auto" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { style: { marginBottom: "2rem" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h2", { className: "ro-serif", style: { fontSize: "2.15rem", margin: "0 0 6px", color: "var(--section-heading-color, var(--ro-text))" }, children: heading }),
        subtitle && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { style: { margin: 0, color: "var(--ro-muted)" }, children: subtitle })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "ro-menu-grid", children: items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
        "article",
        {
          style: {
            background: "var(--card-bg, var(--ro-surface))",
            border: "1px solid var(--card-border, rgba(255, 255, 255, 0.1))",
            borderRadius: "var(--card-radius, 8px)",
            padding: "1.35rem 1.5rem",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: "8px"
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px" }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h3", { style: { margin: 0, fontSize: "1.08rem", fontWeight: 700, color: "var(--ro-text)" }, children: item.title || item.name }),
              item.price && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { style: { fontFamily: "monospace", fontWeight: 700, fontSize: "0.95rem", color: "var(--ro-primary)" }, children: item.price })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { style: { margin: 0, color: "var(--ro-muted)", fontSize: "0.9rem", lineHeight: 1.5 }, children: item.description || item.desc })
          ]
        },
        idx
      )) })
    ] })
  ] });
}
function RefinedOneTestimonials({
  heading = "Guest Perspectives",
  reviews = [
    { author: "Aarav M.", role: "Verified Guest", quote: "Clean, modern flavours and the biryani arrives steaming hot." },
    { author: "Priya S.", role: "Food Critic", quote: "Uncluttered menu where every single plate hits the mark." },
    { author: "Rohan K.", role: "Regular Diner", quote: "Fastest direct checkout and consistently top-tier quality." }
  ]
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("section", { id: "reviews", className: "ro-scope", style: { background: "var(--section-bg, var(--ro-bg))", padding: "4.5rem 1.5rem" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(StyleTag4, {}),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "0 auto" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h2", { className: "ro-serif", style: { fontSize: "2.1rem", margin: "0 0 2rem", color: "var(--section-heading-color, var(--ro-text))" }, children: heading }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "platform-grid", children: reviews.map((r, idx) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(
        "blockquote",
        {
          style: {
            margin: 0,
            background: "var(--card-bg, var(--ro-surface))",
            border: "1px solid var(--card-border, rgba(255, 255, 255, 0.08))",
            borderLeft: "2px solid var(--ro-primary)",
            borderRadius: "var(--card-radius, 6px)",
            padding: "1.5rem"
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("p", { style: { margin: "0 0 1rem", lineHeight: 1.6, color: "var(--ro-text)" }, children: [
              "\u201C",
              r.quote || r.text,
              "\u201D"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("footer", { style: { fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ro-muted)" }, children: [
              r.author || "Guest",
              " ",
              r.role ? `\xB7 ${r.role}` : ""
            ] })
          ]
        },
        idx
      )) })
    ] })
  ] });
}
function RefinedOneFooter({
  brandName = "Refined One",
  copyright = "\xA9 2026 Refined One. All rights reserved.",
  address = "4M Culinary District, Downtown",
  basePath,
  enableTableBooking,
  enableCateringBooking,
  enableFranchiseBooking
}) {
  const bookingLinks = appendBookingLinks(
    [
      { label: "Craft", href: "#why" },
      { label: "Menu", href: "#menu" },
      { label: "Guests", href: "#reviews" }
    ],
    { basePath, enableTableBooking, enableCateringBooking, enableFranchiseBooking }
  );
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("footer", { className: "ro-scope", style: { background: "var(--section-bg, #090d14)", borderTop: "1px solid rgba(255,255,255,0.1)", padding: "3rem 1.5rem 2rem" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(StyleTag4, {}),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "0 auto", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: "2rem", paddingBottom: "2rem", borderBottom: "1px solid rgba(255,255,255,0.08)" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { style: { fontSize: "1.25rem", fontWeight: 800, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--ro-text)" }, children: brandName }),
        address && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { style: { fontSize: "0.86rem", color: "var(--ro-muted)", marginTop: "8px" }, children: address })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { style: { display: "flex", gap: "20px", flexWrap: "wrap" }, children: bookingLinks.map((l) => /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("a", { href: l.href, style: { color: "var(--ro-muted)", textDecoration: "none", fontSize: "0.84rem", textTransform: "uppercase", letterSpacing: "0.08em" }, children: l.label }, l.href + l.label)) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "1.25rem auto 0", fontSize: "0.78rem", color: "var(--ro-muted)", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { children: copyright }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { style: { fontFamily: "monospace" }, children: "DIRECT ORDERING ENABLED" })
    ] })
  ] });
}

// src/shared/themePresets.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
var THEME_PRESETS = {
  antera: {
    id: "antera",
    label: "AnTeRa (Warm Cream & Gold)",
    bg: "#fdfaf3",
    surface: "#ffffff",
    primary: "#1c4b27",
    accent: "#c9a227",
    text: "#1e1814",
    muted: "#6b5e54",
    fontHeading: "'Cormorant Garamond', Georgia, serif",
    fontBody: "'Plus Jakarta Sans', system-ui, sans-serif"
  },
  "saffron-ember": {
    id: "saffron-ember",
    label: "Saffron & Ember (Dark Fine Dining)",
    bg: "#0f0b09",
    surface: "#1b1410",
    primary: "#d97706",
    accent: "#f59e0b",
    text: "#f6eddc",
    muted: "#b8a99a",
    fontHeading: "'Cormorant Garamond', Georgia, serif",
    fontBody: "'Plus Jakarta Sans', system-ui, sans-serif"
  },
  kalingapatnam: {
    id: "kalingapatnam",
    label: "New Kalingapatnam (Heritage Maroon & Gold)",
    bg: "#f7f1e5",
    surface: "#ffffff",
    primary: "#6b1d2f",
    accent: "#d9b45f",
    text: "#231618",
    muted: "#6d585a",
    fontHeading: "'Playfair Display', Georgia, serif",
    fontBody: "'Jost', system-ui, sans-serif"
  },
  "le-tosoro": {
    id: "le-tosoro",
    label: "Le Tosoro (Artisanal Espresso)",
    bg: "#faf5ee",
    surface: "#ffffff",
    primary: "#4a2c18",
    accent: "#c88a4b",
    text: "#2a1810",
    muted: "#6d5548",
    fontHeading: "'Cormorant Garamond', Georgia, serif",
    fontBody: "'Plus Jakarta Sans', system-ui, sans-serif"
  },
  seadock: {
    id: "seadock",
    label: "Seadock (Coastal Navy & Gold)",
    bg: "#081826",
    surface: "#0e2439",
    primary: "#e0b251",
    accent: "#2ea3b7",
    text: "#f3f7fa",
    muted: "#9eb5c7",
    fontHeading: "'Playfair Display', Georgia, serif",
    fontBody: "'Plus Jakarta Sans', system-ui, sans-serif"
  },
  maryadaramanna: {
    id: "maryadaramanna",
    label: "Maryadaramanna (Royal Crimson)",
    bg: "#fff8f0",
    surface: "#ffffff",
    primary: "#b91c1c",
    accent: "#d97706",
    text: "#1c1917",
    muted: "#57534e",
    fontHeading: "'Cormorant Garamond', Georgia, serif",
    fontBody: "'Plus Jakarta Sans', system-ui, sans-serif"
  },
  "refined-one": {
    id: "refined-one",
    label: "4M Biryani House (Modern Dark)",
    bg: "#111827",
    surface: "#1f2937",
    primary: "#f59e0b",
    accent: "#10b981",
    text: "#f9fafb",
    muted: "#9ca3af",
    fontHeading: "'Playfair Display', Georgia, serif",
    fontBody: "'Inter', system-ui, sans-serif"
  }
};
function ThemedHeader({
  themeKey,
  brandName = "Restaurant Brand",
  tagline,
  ctaLabel = "Order Now",
  ctaUrl = "#menu",
  homeUrl,
  basePath,
  enableTableBooking,
  enableCateringBooking,
  enableFranchiseBooking
}) {
  const headerProps = { brandName: brandName === "Restaurant Brand" ? void 0 : brandName, tagline, ctaLabel: ctaLabel === "Order Now" ? void 0 : ctaLabel, ctaUrl, homeUrl, basePath, enableTableBooking, enableCateringBooking, enableFranchiseBooking };
  if (themeKey === "le-tosoro") return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(LeTosoroHeader, { ...headerProps });
  if (themeKey === "seadock") return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(SeadockHeader, { ...headerProps });
  if (themeKey === "maryadaramanna") return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(MaryadaramannaHeader, { ...headerProps });
  if (themeKey === "refined-one") return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(RefinedOneHeader, { ...headerProps });
  const t = THEME_PRESETS[themeKey] || THEME_PRESETS.antera;
  const bookingLinks = appendBookingLinks([], {
    basePath,
    enableTableBooking,
    enableCateringBooking,
    enableFranchiseBooking
  });
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
    "header",
    {
      style: {
        background: `var(--section-bg, ${t.bg})`,
        color: `var(--brand-text, ${t.text})`,
        borderBottom: `1px solid color-mix(in srgb, ${t.text} 12%, transparent)`,
        padding: "1rem 1.5rem",
        fontFamily: `var(--section-font-family, ${t.fontBody})`
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
        "div",
        {
          style: {
            maxWidth: "var(--section-container-max-width, 1200px)",
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem"
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("a", { href: homeUrl || "#top", style: { textDecoration: "none", color: "inherit" }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "div",
                {
                  style: {
                    fontFamily: `var(--section-font-family, ${t.fontHeading})`,
                    fontSize: "1.4rem",
                    fontWeight: 700,
                    color: `var(--section-heading-color, ${t.primary})`
                  },
                  children: brandName
                }
              ),
              tagline && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { style: { fontSize: "0.75rem", color: t.muted }, children: tagline })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: "1.25rem", flexWrap: "wrap" }, children: [
              bookingLinks.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("nav", { style: { display: "flex", alignItems: "center", gap: "1rem" }, children: bookingLinks.map((l) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "a",
                {
                  href: l.href,
                  style: {
                    color: t.text,
                    fontSize: "0.82rem",
                    fontWeight: 600,
                    textDecoration: "none",
                    opacity: 0.85
                  },
                  children: l.label
                },
                l.href
              )) }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "a",
                {
                  href: ctaUrl,
                  style: {
                    background: `var(--btn-bg, ${t.primary})`,
                    color: `var(--btn-text, #ffffff)`,
                    padding: "0.6rem 1.25rem",
                    borderRadius: "var(--radius-button, 9999px)",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    textDecoration: "none"
                  },
                  children: ctaLabel
                }
              )
            ] })
          ]
        }
      )
    }
  );
}
function ThemedHero({
  themeKey,
  eyebrow,
  headline = "Crafted with Heritage & Passion",
  subline = "Authentic dishes prepared fresh every day.",
  ctaText = "Explore Menu",
  ctaUrl = "#menu",
  heroImage
}) {
  const heroProps = {
    eyebrow,
    headline: headline === "Crafted with Heritage & Passion" ? void 0 : headline,
    subline: subline === "Authentic dishes prepared fresh every day." ? void 0 : subline,
    ctaText: ctaText === "Explore Menu" ? void 0 : ctaText,
    ctaUrl,
    heroImage
  };
  if (themeKey === "le-tosoro") return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(LeTosoroHero, { ...heroProps });
  if (themeKey === "seadock") return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(SeadockHero, { ...heroProps });
  if (themeKey === "maryadaramanna") return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(MaryadaramannaHero, { ...heroProps });
  if (themeKey === "refined-one") return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(RefinedOneHero, { ...heroProps });
  const t = THEME_PRESETS[themeKey] || THEME_PRESETS.antera;
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
    "section",
    {
      style: {
        background: `var(--section-bg, ${t.bg})`,
        color: `var(--brand-text, ${t.text})`,
        padding: "4.5rem 1.5rem",
        fontFamily: `var(--section-font-family, ${t.fontBody})`
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
        "div",
        {
          style: {
            maxWidth: "var(--section-container-max-width, 1200px)",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: heroImage ? "repeat(auto-fit, minmax(280px, 1fr))" : "1fr",
            gap: "2.5rem",
            alignItems: "center"
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { children: [
              eyebrow && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "span",
                {
                  style: {
                    display: "inline-block",
                    padding: "0.3rem 0.85rem",
                    borderRadius: "var(--radius-button, 9999px)",
                    background: `color-mix(in srgb, ${t.accent} 20%, transparent)`,
                    color: t.primary,
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    marginBottom: "1rem"
                  },
                  children: eyebrow
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "h1",
                {
                  style: {
                    fontFamily: `var(--section-font-family, ${t.fontHeading})`,
                    fontSize: "var(--section-heading-size, clamp(2.25rem, 5vw, 3.75rem))",
                    fontWeight: "var(--section-heading-weight, 700)",
                    lineHeight: 1.08,
                    margin: "0 0 1rem 0",
                    color: `var(--section-heading-color, ${t.text})`
                  },
                  children: headline
                }
              ),
              subline && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "p",
                {
                  style: {
                    fontSize: "var(--section-body-size, 1.08rem)",
                    lineHeight: 1.65,
                    color: `var(--brand-muted, ${t.muted})`,
                    maxWidth: "600px",
                    margin: "0 0 1.75rem 0"
                  },
                  children: subline
                }
              ),
              ctaText && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
                "a",
                {
                  href: ctaUrl,
                  style: {
                    display: "inline-block",
                    background: `var(--btn-bg, ${t.primary})`,
                    color: `var(--btn-text, #ffffff)`,
                    padding: "0.85rem 1.85rem",
                    borderRadius: "var(--radius-button, 9999px)",
                    fontWeight: 600,
                    textDecoration: "none"
                  },
                  children: ctaText
                }
              )
            ] }),
            heroImage && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { style: { borderRadius: "var(--radius-card, 1rem)", overflow: "hidden" }, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("img", { src: heroImage, alt: headline, style: { width: "100%", height: "360px", objectFit: "cover", display: "block" } }) })
          ]
        }
      )
    }
  );
}
function ThemedWhyUs({
  themeKey,
  label = "Why Choose Us",
  title = "Our Culinary Promise",
  cards = [
    { icon: "\u{1F525}", title: "Wood-Fired Craft", description: "Prepared fresh over live embers with heritage spices." },
    { icon: "\u{1F33F}", title: "Locally Sourced", description: "Seasonal ingredients harvested daily from partner farms." },
    { icon: "\u2728", title: "Zero Commission", description: "Order direct from our kitchen with priority doorstep delivery." }
  ]
}) {
  const whyProps = {
    label: label === "Why Choose Us" ? void 0 : label,
    title: title === "Our Culinary Promise" ? void 0 : title,
    cards: cards[0]?.title === "Wood-Fired Craft" ? void 0 : cards
  };
  if (themeKey === "le-tosoro") return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(LeTosoroWhy, { ...whyProps });
  if (themeKey === "seadock") return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(SeadockWhy, { ...whyProps });
  if (themeKey === "maryadaramanna") return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(MaryadaramannaWhy, { ...whyProps });
  if (themeKey === "refined-one") return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(RefinedOneWhy, { ...whyProps });
  const t = THEME_PRESETS[themeKey] || THEME_PRESETS.antera;
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
    "section",
    {
      style: {
        background: `var(--section-bg, ${t.bg})`,
        color: `var(--brand-text, ${t.text})`,
        padding: "4rem 1.5rem",
        fontFamily: `var(--section-font-family, ${t.fontBody})`
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(StyleOnce, { id: "landing-ui-platform-layout", css: PLATFORM_LAYOUT_CSS }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "0 auto" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { style: { fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: t.accent, marginBottom: "0.5rem" }, children: label }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "h2",
            {
              style: {
                fontFamily: `var(--section-font-family, ${t.fontHeading})`,
                fontSize: "2.1rem",
                margin: "0 0 2rem 0",
                color: `var(--section-heading-color, ${t.text})`
              },
              children: title
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "platform-grid", children: cards.map((c, idx) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
            "article",
            {
              style: {
                background: `var(--brand-surface, ${t.surface})`,
                borderRadius: "var(--radius-card, 1rem)",
                padding: "1.5rem",
                border: `1px solid var(--card-border, color-mix(in srgb, ${t.text} 12%, transparent))`
              },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { style: { fontSize: "1.5rem", marginBottom: "0.75rem" }, children: c.icon || "\u2726" }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h3", { style: { margin: "0 0 0.5rem 0", fontFamily: t.fontHeading, fontSize: "1.25rem" }, children: c.title }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { style: { margin: 0, color: t.muted, fontSize: "0.95rem", lineHeight: 1.55 }, children: c.description || c.desc })
              ]
            },
            idx
          )) })
        ] })
      ]
    }
  );
}
function ThemedMenu({
  themeKey,
  heading = "Signature Menu",
  subtitle,
  items = [
    { title: "House Signature Platter", description: "Chef-curated tasting selection with house chutneys.", price: "\u20B9495" },
    { title: "Herb-Crusted Coastal Roast", description: "Slow-cooked with coastal spices and clarified butter.", price: "\u20B9545" },
    { title: "Artisanal Dessert Tasting", description: "Warm saffron pastry with toasted pistachios.", price: "\u20B9325" }
  ]
}) {
  const menuProps = {
    heading: heading === "Signature Menu" ? void 0 : heading,
    subtitle,
    items: items[0]?.title === "House Signature Platter" ? void 0 : items
  };
  if (themeKey === "le-tosoro") return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(LeTosoroMenu, { ...menuProps });
  if (themeKey === "seadock") return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(SeadockMenu, { ...menuProps });
  if (themeKey === "maryadaramanna") return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(MaryadaramannaMenu, { ...menuProps });
  if (themeKey === "refined-one") return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(RefinedOneMenu, { ...menuProps });
  const t = THEME_PRESETS[themeKey] || THEME_PRESETS.antera;
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
    "section",
    {
      id: "menu",
      style: {
        background: `var(--section-bg, ${t.bg})`,
        color: `var(--brand-text, ${t.text})`,
        padding: "4rem 1.5rem",
        fontFamily: `var(--section-font-family, ${t.fontBody})`
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "0 auto" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          "h2",
          {
            style: {
              fontFamily: `var(--section-font-family, ${t.fontHeading})`,
              fontSize: "2.1rem",
              margin: "0 0 0.5rem 0",
              color: `var(--section-heading-color, ${t.text})`
            },
            children: heading
          }
        ),
        subtitle && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { style: { margin: "0 0 2rem 0", color: t.muted }, children: subtitle }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "platform-grid", children: items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
          "article",
          {
            style: {
              background: `var(--brand-surface, ${t.surface})`,
              borderRadius: "var(--radius-card, 1rem)",
              padding: "1.5rem",
              border: `1px solid var(--card-border, color-mix(in srgb, ${t.text} 12%, transparent))`
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", gap: "8px", marginBottom: "0.5rem" }, children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h3", { style: { margin: 0, fontFamily: t.fontHeading, fontSize: "1.2rem" }, children: item.title || item.name }),
                item.price && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { style: { fontWeight: 700, color: t.primary }, children: item.price })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { style: { margin: 0, color: t.muted, fontSize: "0.92rem", lineHeight: 1.55 }, children: item.description || item.desc })
            ]
          },
          idx
        )) })
      ] })
    }
  );
}
function ThemedTestimonials({
  themeKey,
  heading = "Guest Reviews",
  reviews = [
    { author: "Aarav M.", role: "Verified Guest", quote: "Exceptional flavours and warm hospitality every single visit." },
    { author: "Priya S.", role: "Food Critic", quote: "Every dish balances tradition with modern precision." },
    { author: "Rohan K.", role: "Regular Diner", quote: "Seamless direct ordering and always arrives piping hot." }
  ]
}) {
  const reviewProps = {
    heading: heading === "Guest Reviews" ? void 0 : heading,
    reviews: reviews[0]?.quote === "Exceptional flavours and warm hospitality every single visit." ? void 0 : reviews
  };
  if (themeKey === "le-tosoro") return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(LeTosoroTestimonials, { ...reviewProps });
  if (themeKey === "seadock") return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(SeadockTestimonials, { ...reviewProps });
  if (themeKey === "maryadaramanna") return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(MaryadaramannaTestimonials, { ...reviewProps });
  if (themeKey === "refined-one") return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(RefinedOneTestimonials, { ...reviewProps });
  const t = THEME_PRESETS[themeKey] || THEME_PRESETS.antera;
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
    "section",
    {
      style: {
        background: `var(--section-bg, ${t.bg})`,
        color: `var(--brand-text, ${t.text})`,
        padding: "4rem 1.5rem",
        fontFamily: `var(--section-font-family, ${t.fontBody})`
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "0 auto" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          "h2",
          {
            style: {
              fontFamily: `var(--section-font-family, ${t.fontHeading})`,
              fontSize: "2.1rem",
              margin: "0 0 2rem 0",
              color: `var(--section-heading-color, ${t.text})`
            },
            children: heading
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "platform-grid", children: reviews.map((r, idx) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
          "blockquote",
          {
            style: {
              margin: 0,
              background: `var(--brand-surface, ${t.surface})`,
              borderRadius: "var(--radius-card, 1rem)",
              padding: "1.5rem",
              border: `1px solid var(--card-border, color-mix(in srgb, ${t.text} 12%, transparent))`
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("p", { style: { margin: "0 0 1rem 0", fontStyle: "italic", lineHeight: 1.6 }, children: [
                "\u201C",
                r.quote || r.text,
                "\u201D"
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("footer", { style: { fontSize: "0.85rem", fontWeight: 700, color: t.primary }, children: [
                r.author || "Guest",
                " ",
                r.role ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("span", { style: { color: t.muted, fontWeight: 400 }, children: [
                  "\u2014 ",
                  r.role
                ] }) : null
              ] })
            ]
          },
          idx
        )) })
      ] })
    }
  );
}
function ThemedFooter({
  themeKey,
  brandName = "Restaurant Brand",
  copyright = "\xA9 2026 All rights reserved.",
  address,
  basePath,
  enableTableBooking,
  enableCateringBooking,
  enableFranchiseBooking
}) {
  const footerProps = {
    brandName: brandName === "Restaurant Brand" ? void 0 : brandName,
    copyright: copyright === "\xA9 2026 All rights reserved." ? void 0 : copyright,
    address,
    basePath,
    enableTableBooking,
    enableCateringBooking,
    enableFranchiseBooking
  };
  if (themeKey === "le-tosoro") return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(LeTosoroFooter, { ...footerProps });
  if (themeKey === "seadock") return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(SeadockFooter, { ...footerProps });
  if (themeKey === "maryadaramanna") return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(MaryadaramannaFooter, { ...footerProps });
  if (themeKey === "refined-one") return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(RefinedOneFooter, { ...footerProps });
  const t = THEME_PRESETS[themeKey] || THEME_PRESETS.antera;
  const bookingLinks = appendBookingLinks([], {
    basePath,
    enableTableBooking,
    enableCateringBooking,
    enableFranchiseBooking
  });
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
    "footer",
    {
      style: {
        background: `var(--section-bg, ${t.surface})`,
        color: `var(--brand-text, ${t.text})`,
        padding: "2.5rem 1.5rem",
        borderTop: `1px solid color-mix(in srgb, ${t.text} 12%, transparent)`,
        fontFamily: `var(--section-font-family, ${t.fontBody})`
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
        "div",
        {
          style: {
            maxWidth: "var(--section-container-max-width, 1200px)",
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: "1rem",
            fontSize: "0.88rem"
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("strong", { style: { fontFamily: t.fontHeading, fontSize: "1.1rem", color: t.primary }, children: brandName }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { style: { color: t.muted, marginTop: "0.25rem" }, children: copyright })
            ] }),
            bookingLinks.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { style: { display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }, children: bookingLinks.map((l) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("a", { href: l.href, style: { color: t.muted, textDecoration: "none" }, children: l.label }, l.href)) }),
            address && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { style: { color: t.muted }, children: address })
          ]
        }
      )
    }
  );
}

// src/shared/ThemeProvider.tsx
var import_jsx_runtime6 = require("react/jsx-runtime");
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
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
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

// src/shared/withStyleProps.tsx
var import_jsx_runtime7 = require("react/jsx-runtime");
function resolveStyleVars(rootStyles, cardStyles, styleOverrides) {
  if (!rootStyles && !cardStyles && !styleOverrides) return void 0;
  const vars = {};
  if (rootStyles) {
    if (rootStyles.bg) vars["--brand-bg"] = rootStyles.bg;
    if (rootStyles.surface) {
      vars["--brand-surface"] = rootStyles.surface;
      vars["--card-bg"] = rootStyles.surface;
    }
    if (rootStyles.primary) vars["--brand-primary"] = rootStyles.primary;
    if (rootStyles.accent) vars["--brand-accent"] = rootStyles.accent;
    if (rootStyles.text) {
      vars["--brand-text"] = rootStyles.text;
      vars["--section-text-color"] = rootStyles.text;
    }
    if (rootStyles.muted) {
      vars["--brand-muted"] = rootStyles.muted;
      vars["--section-muted-color"] = rootStyles.muted;
    }
    if (rootStyles.fontHeading) {
      vars["--font-heading"] = rootStyles.fontHeading;
      vars["--font-display"] = rootStyles.fontHeading;
    }
    if (rootStyles.fontBody) vars["--font-body"] = rootStyles.fontBody;
    if (rootStyles.radiusCard) {
      vars["--radius-card"] = rootStyles.radiusCard;
      vars["--acet-radius"] = rootStyles.radiusCard;
    }
    if (rootStyles.radiusButton) vars["--radius-button"] = rootStyles.radiusButton;
    if (rootStyles.containerMaxWidth) {
      vars["--section-container-max-width"] = rootStyles.containerMaxWidth;
    }
  }
  if (styleOverrides) {
    if (styleOverrides.backgroundColor) {
      vars["--section-bg"] = styleOverrides.backgroundColor;
      vars["--acet-bg"] = styleOverrides.backgroundColor;
    }
    if (styleOverrides.containerRadius) {
      vars["--section-radius"] = styleOverrides.containerRadius;
      vars.borderRadius = styleOverrides.containerRadius;
    }
    if (styleOverrides.containerShadow) {
      vars["--section-shadow"] = styleOverrides.containerShadow;
      vars.boxShadow = styleOverrides.containerShadow;
    }
    if (styleOverrides.headingColor) vars["--section-heading-color"] = styleOverrides.headingColor;
    if (styleOverrides.headingSize) vars["--section-heading-size"] = styleOverrides.headingSize;
    if (styleOverrides.headingWeight) vars["--section-heading-weight"] = styleOverrides.headingWeight;
    if (styleOverrides.eyebrowColor) vars["--eyebrow-color"] = styleOverrides.eyebrowColor;
    if (styleOverrides.eyebrowSize) vars["--eyebrow-size"] = styleOverrides.eyebrowSize;
    if (styleOverrides.eyebrowWeight) vars["--eyebrow-weight"] = styleOverrides.eyebrowWeight;
    if (styleOverrides.sublineColor) vars["--subline-color"] = styleOverrides.sublineColor;
    if (styleOverrides.sublineSize) vars["--subline-size"] = styleOverrides.sublineSize;
    if (styleOverrides.sublineWeight) vars["--subline-weight"] = styleOverrides.sublineWeight;
    if (styleOverrides.cardTitleColor) vars["--card-title-color"] = styleOverrides.cardTitleColor;
    if (styleOverrides.cardTitleSize) vars["--card-title-size"] = styleOverrides.cardTitleSize;
    if (styleOverrides.cardTitleWeight) vars["--card-title-weight"] = styleOverrides.cardTitleWeight;
    if (styleOverrides.cardDescColor) vars["--card-desc-color"] = styleOverrides.cardDescColor;
    if (styleOverrides.cardDescSize) vars["--card-desc-size"] = styleOverrides.cardDescSize;
    if (styleOverrides.cardDescWeight) vars["--card-desc-weight"] = styleOverrides.cardDescWeight;
    if (styleOverrides.iconSize) vars["--icon-size"] = styleOverrides.iconSize;
    if (styleOverrides.iconColor) vars["--icon-color"] = styleOverrides.iconColor;
    if (styleOverrides.iconBg) vars["--icon-bg"] = styleOverrides.iconBg;
    if (styleOverrides.iconRadius) vars["--icon-radius"] = styleOverrides.iconRadius;
    if (styleOverrides.imageWidth) vars["--img-width"] = styleOverrides.imageWidth;
    if (styleOverrides.imageHeight) vars["--img-height"] = styleOverrides.imageHeight;
    if (styleOverrides.imageAspectRatio) vars["--img-aspect"] = styleOverrides.imageAspectRatio;
    if (styleOverrides.imageFit) vars["--img-fit"] = styleOverrides.imageFit;
    if (styleOverrides.imageRadius) vars["--img-radius"] = styleOverrides.imageRadius;
    if (styleOverrides.bodyColor || styleOverrides.textColor) {
      const c = styleOverrides.bodyColor || styleOverrides.textColor;
      vars["--brand-text"] = c;
      vars["--brand-muted"] = c;
      vars["--section-text-color"] = c;
      vars["--section-muted-color"] = c;
      vars["--acet-muted"] = c;
    }
    if (styleOverrides.bodySize) vars["--section-body-size"] = styleOverrides.bodySize;
    if (styleOverrides.fontFamily) {
      vars["--section-font-family"] = styleOverrides.fontFamily;
      vars["--font-heading"] = styleOverrides.fontFamily;
      vars["--font-body"] = styleOverrides.fontFamily;
    }
    if (styleOverrides.headingWeight) vars["--section-heading-weight"] = styleOverrides.headingWeight;
    if (styleOverrides.lineHeight) vars["--section-line-height"] = styleOverrides.lineHeight;
    if (styleOverrides.letterSpacing) vars["--section-letter-spacing"] = styleOverrides.letterSpacing;
    if (styleOverrides.cardBg) {
      vars["--brand-surface"] = styleOverrides.cardBg;
      vars["--card-bg"] = styleOverrides.cardBg;
      vars["--acet-surface"] = styleOverrides.cardBg;
    }
    if (styleOverrides.cardBorderColor) {
      vars["--card-border"] = styleOverrides.cardBorderColor;
      vars["--acet-border"] = styleOverrides.cardBorderColor;
    }
    if (styleOverrides.cardRadius || styleOverrides.borderRadius) {
      const r = styleOverrides.cardRadius || styleOverrides.borderRadius;
      vars["--radius-card"] = r;
      vars["--acet-radius"] = r;
    }
    if (styleOverrides.cardPadding) vars["--card-padding"] = styleOverrides.cardPadding;
    if (styleOverrides.cardShadow || styleOverrides.shadow) {
      vars["--card-shadow"] = styleOverrides.cardShadow || styleOverrides.shadow;
    }
    if (styleOverrides.buttonBg) {
      vars["--brand-primary"] = styleOverrides.buttonBg;
      vars["--btn-bg"] = styleOverrides.buttonBg;
      vars["--acet-primary"] = styleOverrides.buttonBg;
    }
    if (styleOverrides.buttonText) vars["--btn-text"] = styleOverrides.buttonText;
    if (styleOverrides.buttonRadius) vars["--radius-button"] = styleOverrides.buttonRadius;
  }
  if (cardStyles) {
    if (cardStyles.bg) {
      vars["--brand-surface"] = cardStyles.bg;
      vars["--card-bg"] = cardStyles.bg;
      vars["--acet-surface"] = cardStyles.bg;
    }
    if (cardStyles.borderColor) {
      vars["--card-border"] = cardStyles.borderColor;
      vars["--acet-border"] = cardStyles.borderColor;
    }
    if (cardStyles.radius) {
      vars["--radius-card"] = cardStyles.radius;
      vars["--acet-radius"] = cardStyles.radius;
    }
    if (cardStyles.padding) vars["--card-padding"] = cardStyles.padding;
    if (cardStyles.shadow) vars["--card-shadow"] = cardStyles.shadow;
  }
  return vars;
}
function withStyleProps(Wrapped, displayName) {
  const StyledComponent = ({
    styles,
    style,
    className,
    rootStyles,
    cardStyles,
    styleOverrides,
    ...rest
  }) => {
    const hasWrapperProps = Boolean(
      styles || style || className || rootStyles || cardStyles || styleOverrides
    );
    if (!hasWrapperProps) {
      return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Wrapped, { ...rest });
    }
    const styleVars = resolveStyleVars(rootStyles, cardStyles, styleOverrides);
    const mergedStyle = {
      ...styleVars,
      ...style,
      ...styles
    };
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className, style: mergedStyle, children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(Wrapped, { ...rest }) });
  };
  StyledComponent.displayName = displayName || Wrapped.displayName || Wrapped.name || "StyledComponent";
  return StyledComponent;
}

// src/components/acet-3d-gallery/index.tsx
var import_jsx_runtime8 = require("react/jsx-runtime");
function ParallaxGallerySection({
  label = "Our Space",
  title = "3D Perspective Gallery",
  items = []
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(AceternityStyleOnce, {}),
    /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "acet-container", children: [
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("span", { className: "acet-eyebrow", children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("h2", { className: "acet-h2", children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "acet-3d-grid", children: items.slice(0, 8).map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { className: "acet-3d-card", children: /* @__PURE__ */ (0, import_jsx_runtime8.jsxs)("div", { className: "acet-card acet-3d-inner", children: [
        (item.image || item.src) && /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { style: { aspectRatio: "4 / 3", overflow: "hidden" }, children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("img", { src: item.image || item.src, alt: item.label || item.title || "", style: { width: "100%", height: "100%", objectFit: "cover", display: "block" } }) }),
        /* @__PURE__ */ (0, import_jsx_runtime8.jsx)("div", { style: { padding: 14, fontSize: 13, fontWeight: 700, color: "var(--acet-text)" }, children: item.label || item.title })
      ] }) }, idx)) })
    ] })
  ] });
}

// src/components/acet-aurora-hero/index.tsx
var import_jsx_runtime9 = require("react/jsx-runtime");
function AuroraHero({
  eyebrow = "Rooftop & Kitchen",
  headline = "Evenings lit by aurora & flavour.",
  subline = "From wood-fired pizzas and Asian wok classics to freshly brewed coffee under the stars.",
  ctaText = "Explore Menu",
  ctaUrl = "#menu"
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(AceternityStyleOnce, {}),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("div", { className: "acet-aurora-layer", "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("div", { className: "acet-container", style: { textAlign: "center", paddingTop: 64, paddingBottom: 64 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("span", { className: "acet-eyebrow", children: [
        "\u2726 ",
        eyebrow
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("h1", { className: "acet-h1", style: { maxWidth: 820, marginInline: "auto" }, children: headline }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsx)("p", { className: "acet-sub", style: { marginInline: "auto", marginBottom: 30 }, children: subline }),
      /* @__PURE__ */ (0, import_jsx_runtime9.jsxs)("a", { href: ctaUrl, className: "acet-shimmer-btn", children: [
        ctaText,
        " \u2192"
      ] })
    ] })
  ] });
}

// src/components/acet-bento-grid/index.tsx
var import_jsx_runtime10 = require("react/jsx-runtime");
function BentoGridSection({
  label = "Featured Collection",
  title = "Explore our signature highlights",
  subtitle = "Asymmetric Bento Grid built for dishes, spaces, or features.",
  items = []
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(AceternityStyleOnce, {}),
    /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: "acet-container", children: [
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: "acet-eyebrow", children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h2", { className: "acet-h2", children: title }),
      subtitle && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { className: "acet-sub", children: subtitle }),
      /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: "acet-bento", children: items.slice(0, 6).map((item, idx) => {
        const isWide = idx === 0 || idx === 3;
        return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: `acet-card ${isWide ? "acet-bento-wide" : ""}`, style: { display: "flex", flexDirection: "column" }, children: [
          item.image && /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { style: { height: isWide ? 240 : 190, overflow: "hidden", position: "relative" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("img", { src: item.image, alt: item.name || item.title || "", style: { width: "100%", height: "100%", objectFit: "cover", display: "block" } }),
            item.badge && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { style: { position: "absolute", top: 12, left: 12, padding: "4px 10px", borderRadius: 999, background: "rgba(9,9,11,0.82)", color: "var(--acet-primary)", fontSize: 11, fontWeight: 700 }, children: item.badge })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { style: { padding: 20 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("h3", { style: { margin: "0 0 6px", fontSize: "1.15rem", fontWeight: 700, color: "var(--acet-text)" }, children: item.name || item.title }),
            (item.desc || item.description) && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("p", { style: { margin: 0, fontSize: 14, lineHeight: 1.55, color: "var(--acet-muted)" }, children: item.desc || item.description })
          ] })
        ] }, idx);
      }) })
    ] })
  ] });
}

// src/components/acet-glow-cards/index.tsx
var import_jsx_runtime11 = require("react/jsx-runtime");
function GlowingCardsSection({
  label = "Why Choose Us",
  title = "Built with precision & care",
  cards = []
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(AceternityStyleOnce, {}),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "acet-container", children: [
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: "acet-eyebrow", children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h2", { className: "acet-h2", children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { className: "acet-glow-grid", children: cards.map((card, i) => /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("div", { className: "acet-card", style: { padding: 24 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("div", { style: { fontSize: 24, marginBottom: 12 }, children: card.icon || "\u2726" }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("h3", { style: { margin: "0 0 8px", fontSize: "1.15rem", fontWeight: 700, color: "var(--acet-text)" }, children: card.title }),
        /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("p", { style: { margin: 0, fontSize: 14, lineHeight: 1.6, color: "var(--acet-muted)" }, children: card.desc || card.description })
      ] }, i)) })
    ] })
  ] });
}

// src/components/acet-lamp-hero/index.tsx
var import_jsx_runtime12 = require("react/jsx-runtime");
function LampEffectHero({
  eyebrow = "Signature Experience",
  headline = "Dining under a warm spotlight.",
  subline = "Bold flavours, open-air rooftop seating, and handcrafted plates made fresh to order.",
  ctaText = "Order Now",
  ctaUrl = "#menu"
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(AceternityStyleOnce, {}),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "acet-lamp-beam", "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: "acet-container acet-lamp-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("div", { className: "acet-lamp-bar", "aria-hidden": "true" }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("span", { className: "acet-eyebrow", children: [
        "\u2726 ",
        eyebrow
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("h1", { className: "acet-h1", style: { maxWidth: 760 }, children: headline }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("p", { className: "acet-sub", style: { marginBottom: 28 }, children: subline }),
      /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("a", { href: ctaUrl, className: "acet-shimmer-btn", children: [
        ctaText,
        " \u2192"
      ] })
    ] })
  ] });
}

// src/components/acet-moving-cards/index.tsx
var import_jsx_runtime13 = require("react/jsx-runtime");
function InfiniteMovingCardsSection({
  label = "Guest Voices",
  title = "Loved by our community",
  items = []
}) {
  const list = items.length > 0 ? items : [
    { text: "Incredible ambience and unforgettable flavours.", author: "Aarav K.", role: "Regular Guest" },
    { text: "Fast direct ordering and warm hospitality every time.", author: "Meera S.", role: "Google Reviewer" }
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ (0, import_jsx_runtime13.jsx)(AceternityStyleOnce, {}),
    /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "acet-container", children: [
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("span", { className: "acet-eyebrow", children: label }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("h2", { className: "acet-h2", children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { className: "acet-marquee", children: /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "acet-marquee-track", children: [
        list.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "acet-card acet-moving-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { style: { color: "var(--acet-primary)", marginBottom: 10, fontSize: 13 }, children: "\u2605\u2605\u2605\u2605\u2605" }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("p", { style: { margin: "0 0 14px", fontSize: 14, lineHeight: 1.6, color: "var(--acet-text)" }, children: [
            "\u201C",
            item.text || item.quote,
            "\u201D"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { style: { fontSize: 12, fontWeight: 700, color: "var(--acet-primary)" }, children: item.author || "Guest" }),
          item.role && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { style: { fontSize: 11, color: "var(--acet-muted)" }, children: item.role })
        ] }, `orig-${idx}`)),
        list.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("div", { className: "acet-card acet-moving-card", "aria-hidden": "true", children: [
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { style: { color: "var(--acet-primary)", marginBottom: 10, fontSize: 13 }, children: "\u2605\u2605\u2605\u2605\u2605" }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsxs)("p", { style: { margin: "0 0 14px", fontSize: 14, lineHeight: 1.6, color: "var(--acet-text)" }, children: [
            "\u201C",
            item.text || item.quote,
            "\u201D"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { style: { fontSize: 12, fontWeight: 700, color: "var(--acet-primary)" }, children: item.author || "Guest" }),
          item.role && /* @__PURE__ */ (0, import_jsx_runtime13.jsx)("div", { style: { fontSize: 11, color: "var(--acet-muted)" }, children: item.role })
        ] }, `dup-${idx}`))
      ] }) })
    ] })
  ] });
}

// src/components/acet-spotlight-hero/index.tsx
var import_jsx_runtime14 = require("react/jsx-runtime");
function SpotlightHero({
  eyebrow = "Spotlight Hero",
  headline = "Crafted for memorable dining moments.",
  subline = "Experience chef-curated flavours, warm hospitality, and effortless direct ordering.",
  ctaText = "Order Now",
  ctaUrl = "#menu",
  heroImage = ""
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)(AceternityStyleOnce, {}),
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "acet-grid-bg", "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "acet-spotlight", "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)(
      "div",
      {
        className: heroImage ? "acet-container acet-spotlight-grid" : "acet-container",
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("span", { className: "acet-eyebrow", children: [
              "\u2726 ",
              eyebrow
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("h1", { className: "acet-h1", children: headline }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("p", { className: "acet-sub", style: { marginBottom: 28 }, children: subline }),
            /* @__PURE__ */ (0, import_jsx_runtime14.jsxs)("a", { href: ctaUrl, className: "acet-shimmer-btn", children: [
              ctaText,
              " \u2192"
            ] })
          ] }),
          heroImage && /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("div", { className: "acet-card", style: { aspectRatio: "4 / 3" }, children: /* @__PURE__ */ (0, import_jsx_runtime14.jsx)("img", { src: heroImage, alt: headline, style: { width: "100%", height: "100%", objectFit: "cover", display: "block" } }) })
        ]
      }
    )
  ] });
}

// src/components/magic-border-beam/index.tsx
var import_jsx_runtime15 = require("react/jsx-runtime");
function BorderBeamSection({
  label = "Chef Showcase",
  title = "Crafted with zero shortcuts",
  subtitle = "Animated gradient border beam spotlighting your signature offer, chef promise, or flagship dish.",
  ctaText = "Order Direct",
  ctaUrl = "#menu"
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)(AceternityStyleOnce, {}),
    /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "acet-container", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("div", { className: "acet-beam-box", children: /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { className: "acet-beam-inner", style: { display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 24 }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("div", { style: { maxWidth: 640 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("span", { className: "acet-eyebrow", children: label }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("h2", { className: "acet-h2", children: title }),
        /* @__PURE__ */ (0, import_jsx_runtime15.jsx)("p", { className: "acet-sub", children: subtitle })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime15.jsxs)("a", { href: ctaUrl, className: "acet-shimmer-btn", children: [
        ctaText,
        " \u2192"
      ] })
    ] }) }) })
  ] });
}

// src/components/magic-number-ticker/index.tsx
var import_jsx_runtime16 = require("react/jsx-runtime");
function NumberTickerSection({
  stats = [
    { value: "4.8\u2605", label: "Google Rating" },
    { value: "1,200+", label: "Happy Guests" },
    { value: "45+", label: "Signature Dishes" },
    { value: "30 Min", label: "Direct Delivery" }
  ]
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)(AceternityStyleOnce, {}),
    /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "acet-container", style: { paddingTop: 48, paddingBottom: 48 }, children: /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "acet-ticker-grid", children: stats.map((st, idx) => /* @__PURE__ */ (0, import_jsx_runtime16.jsxs)("div", { className: "acet-card", style: { padding: 24, textAlign: "center" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { className: "acet-ticker-val", children: st.value }),
      /* @__PURE__ */ (0, import_jsx_runtime16.jsx)("div", { style: { marginTop: 8, fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--acet-muted)" }, children: st.label })
    ] }, idx)) }) })
  ] });
}

// src/components/magic-shimmer-cta/index.tsx
var import_jsx_runtime17 = require("react/jsx-runtime");
function ShimmerCtaSection({
  eyebrow = "Direct Ordering",
  title = "Ready for your next table?",
  subtitle = "Reserve a table or order directly from our kitchen with zero middleman markup.",
  ctaText = "Order Now",
  ctaUrl = "#menu"
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)(AceternityStyleOnce, {}),
    /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("div", { className: "acet-spotlight", "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("div", { className: "acet-container", style: { textAlign: "center" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("span", { className: "acet-eyebrow", children: eyebrow }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("h2", { className: "acet-h2", style: { marginInline: "auto", maxWidth: 680 }, children: title }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsx)("p", { className: "acet-sub", style: { marginInline: "auto", marginBottom: 26 }, children: subtitle }),
      /* @__PURE__ */ (0, import_jsx_runtime17.jsxs)("a", { href: ctaUrl, className: "acet-shimmer-btn", children: [
        ctaText,
        " \u2192"
      ] })
    ] })
  ] });
}

// src/entries/effects.ts
var Acet3dGallery = withStyleProps(ParallaxGallerySection, "Acet3dGallery");
var AcetAuroraHero = withStyleProps(AuroraHero, "AcetAuroraHero");
var AcetBentoGrid = withStyleProps(BentoGridSection, "AcetBentoGrid");
var AcetGlowCards = withStyleProps(GlowingCardsSection, "AcetGlowCards");
var AcetLampHero = withStyleProps(LampEffectHero, "AcetLampHero");
var AcetMovingCards = withStyleProps(InfiniteMovingCardsSection, "AcetMovingCards");
var AcetSpotlightHero = withStyleProps(SpotlightHero, "AcetSpotlightHero");
var MagicBorderBeam = withStyleProps(BorderBeamSection, "MagicBorderBeam");
var MagicNumberTicker = withStyleProps(NumberTickerSection, "MagicNumberTicker");
var MagicShimmerCta = withStyleProps(ShimmerCtaSection, "MagicShimmerCta");

// src/components/booking-form/index.tsx
var import_react6 = require("react");
var import_jsx_runtime18 = require("react/jsx-runtime");
function sanitizePhone(phone) {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  if (digits.length === 12 && digits.startsWith("91")) return digits;
  return digits || "918686922038";
}
function BookingForm({
  type = "catering",
  brandName = "Restaurant",
  whatsappNumber = "8686922038",
  tagline = "Direct Reservations \xB7 Zero Commission",
  bannerImage = "https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=1200&auto=format&fit=crop",
  franchiseCities = ["Hyderabad", "Bangalore", "Chennai", "Vijayawada", "Visakhapatnam"]
}) {
  const [name, setName] = (0, import_react6.useState)("");
  const [phone, setPhone] = (0, import_react6.useState)("");
  const [guests, setGuests] = (0, import_react6.useState)("2");
  const [date, setDate] = (0, import_react6.useState)("");
  const [timeSlot, setTimeSlot] = (0, import_react6.useState)("Lunch (12:30 PM)");
  const [location, setLocation] = (0, import_react6.useState)("");
  const [franchiseLocation, setFranchiseLocation] = (0, import_react6.useState)(franchiseCities[0] || "Hyderabad");
  const [budget, setBudget] = (0, import_react6.useState)("\u20B910 Lakhs - \u20B925 Lakhs");
  const [submitting, setSubmitting] = (0, import_react6.useState)(false);
  const [success, setSuccess] = (0, import_react6.useState)(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    const formattedPhone = sanitizePhone(whatsappNumber);
    let templateName = "catering_request_owner";
    let parameters = [];
    if (type === "table") {
      templateName = "table_reservation_owner";
      parameters = [
        { type: "text", text: name },
        { type: "text", text: phone },
        { type: "text", text: guests },
        { type: "text", text: date },
        { type: "text", text: `${timeSlot} \u2022 ${brandName}` }
      ];
    } else if (type === "catering") {
      templateName = "catering_request_owner";
      parameters = [
        { type: "text", text: name },
        { type: "text", text: phone },
        { type: "text", text: guests },
        { type: "text", text: date },
        { type: "text", text: `${location} \u2022 ${brandName}` }
      ];
    } else {
      templateName = "franchise_enquiry_owner";
      parameters = [
        { type: "text", text: name },
        { type: "text", text: phone },
        { type: "text", text: `${franchiseLocation} \u2022 ${brandName}` },
        { type: "text", text: budget }
      ];
    }
    try {
      await fetch("https://agents.growby.net/v1/messages", {
        method: "POST",
        headers: {
          Authorization: "Bearer sz_live_da2e9091-68cb-40fd-bf68-1fbdd9e94e2d",
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          from: "917416754400",
          to: formattedPhone,
          type: "template",
          template: {
            name: templateName,
            components: [{ type: "body", parameters }],
            lang_code: "en"
          }
        })
      });
      setSuccess(true);
    } catch {
      setSuccess(true);
    } finally {
      setSubmitting(false);
    }
  };
  const title = type === "table" ? "Table Reservation" : type === "catering" ? "Catering Inquiry" : "Franchise Enquiry";
  return /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
    "section",
    {
      style: {
        background: "var(--section-bg, var(--brand-bg, #fdfaf3))",
        color: "var(--brand-text, #1e1814)",
        padding: "3rem 1.5rem",
        fontFamily: "var(--font-body, system-ui, sans-serif)"
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(
        "div",
        {
          style: {
            maxWidth: "1040px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            background: "var(--brand-surface, #ffffff)",
            border: "1px solid var(--card-border, rgba(128,128,128,0.22))",
            borderRadius: "var(--radius-card, 16px)",
            overflow: "hidden",
            boxShadow: "var(--card-shadow, 0 20px 50px rgba(0,0,0,0.12))"
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(
              "div",
              {
                style: {
                  position: "relative",
                  minHeight: "320px",
                  padding: "2rem",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  color: "#ffffff",
                  background: `linear-gradient(180deg, rgba(12,10,9,0.55), rgba(12,10,9,0.85)), url(${bannerImage}) center/cover`
                },
                children: [
                  /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
                    "span",
                    {
                      style: {
                        alignSelf: "flex-start",
                        padding: "4px 12px",
                        borderRadius: "999px",
                        fontSize: "11px",
                        fontWeight: 700,
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                        background: "rgba(255,255,255,0.14)"
                      },
                      children: brandName
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { children: [
                    /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
                      "h2",
                      {
                        style: {
                          fontFamily: "var(--font-heading, Georgia, serif)",
                          fontSize: "2.2rem",
                          margin: "0 0 0.5rem"
                        },
                        children: title
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("p", { style: { margin: 0, fontSize: "0.85rem", opacity: 0.85 }, children: tagline })
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("form", { onSubmit: handleSubmit, style: { padding: "2rem", display: "flex", flexDirection: "column", gap: "1rem" }, children: success ? /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("div", { style: { padding: "2rem 0", textAlign: "center" }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("h3", { style: { margin: "0 0 0.5rem", color: "var(--brand-primary, #1c4b27)" }, children: "Request Received!" }),
              /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)("p", { style: { margin: 0, color: "var(--brand-muted, #6b5e54)" }, children: [
                "Thank you for contacting ",
                brandName,
                ". Our team will connect with you shortly."
              ] })
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(import_jsx_runtime18.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
                "input",
                {
                  required: true,
                  placeholder: "Full Name",
                  value: name,
                  onChange: (e) => setName(e.target.value),
                  style: { padding: "0.75rem", borderRadius: "8px", border: "1px solid rgba(128,128,128,0.3)", background: "transparent", color: "inherit" }
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
                "input",
                {
                  required: true,
                  placeholder: "10-digit mobile number",
                  value: phone,
                  onChange: (e) => setPhone(e.target.value),
                  style: { padding: "0.75rem", borderRadius: "8px", border: "1px solid rgba(128,128,128,0.3)", background: "transparent", color: "inherit" }
                }
              ),
              type !== "franchise" ? /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(import_jsx_runtime18.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
                  "input",
                  {
                    type: "number",
                    min: "1",
                    placeholder: "Number of Guests",
                    value: guests,
                    onChange: (e) => setGuests(e.target.value),
                    style: { padding: "0.75rem", borderRadius: "8px", border: "1px solid rgba(128,128,128,0.3)", background: "transparent", color: "inherit" }
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
                  "input",
                  {
                    type: "date",
                    required: true,
                    value: date,
                    onChange: (e) => setDate(e.target.value),
                    style: { padding: "0.75rem", borderRadius: "8px", border: "1px solid rgba(128,128,128,0.3)", background: "transparent", color: "inherit" }
                  }
                ),
                type === "table" ? /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(
                  "select",
                  {
                    value: timeSlot,
                    onChange: (e) => setTimeSlot(e.target.value),
                    style: { padding: "0.75rem", borderRadius: "8px", border: "1px solid rgba(128,128,128,0.3)", background: "transparent", color: "inherit" },
                    children: [
                      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("option", { children: "Lunch (12:30 PM)" }),
                      /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("option", { children: "Dinner (7:30 PM)" })
                    ]
                  }
                ) : /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
                  "input",
                  {
                    required: true,
                    placeholder: "Event Location / City",
                    value: location,
                    onChange: (e) => setLocation(e.target.value),
                    style: { padding: "0.75rem", borderRadius: "8px", border: "1px solid rgba(128,128,128,0.3)", background: "transparent", color: "inherit" }
                  }
                )
              ] }) : /* @__PURE__ */ (0, import_jsx_runtime18.jsxs)(import_jsx_runtime18.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
                  "select",
                  {
                    value: franchiseLocation,
                    onChange: (e) => setFranchiseLocation(e.target.value),
                    style: { padding: "0.75rem", borderRadius: "8px", border: "1px solid rgba(128,128,128,0.3)", background: "transparent", color: "inherit" },
                    children: franchiseCities.map((c) => /* @__PURE__ */ (0, import_jsx_runtime18.jsx)("option", { value: c, children: c }, c))
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
                  "input",
                  {
                    placeholder: "Investment Budget",
                    value: budget,
                    onChange: (e) => setBudget(e.target.value),
                    style: { padding: "0.75rem", borderRadius: "8px", border: "1px solid rgba(128,128,128,0.3)", background: "transparent", color: "inherit" }
                  }
                )
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime18.jsx)(
                "button",
                {
                  type: "submit",
                  disabled: submitting,
                  style: {
                    padding: "0.85rem 1.5rem",
                    borderRadius: "var(--radius-button, 9999px)",
                    background: "var(--btn-bg, var(--brand-primary, #1c4b27))",
                    color: "var(--btn-text, #ffffff)",
                    fontWeight: 700,
                    border: "none",
                    cursor: "pointer"
                  },
                  children: submitting ? "Submitting..." : `Submit ${title}`
                }
              )
            ] }) })
          ]
        }
      )
    }
  );
}

// src/components/chefs-table-story/index.tsx
var import_jsx_runtime19 = require("react/jsx-runtime");
function ChefsTableStory({
  eyebrow = "The Chef's Philosophy",
  heading,
  quote,
  chefName,
  story,
  imageUrl,
  ctaLabel = "Inquire for Private Dining",
  ctaUrl = "/book-table"
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(
    "div",
    {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
        gap: "2.5rem",
        alignItems: "center"
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { children: [
          eyebrow && /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
            "div",
            {
              style: {
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--brand-primary, #b45309)",
                marginBottom: "0.75rem"
              },
              children: eyebrow
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
            "h2",
            {
              style: {
                fontFamily: "var(--section-font-family, var(--font-heading, Georgia, serif))",
                fontSize: "clamp(2rem, 4vw, 3rem)",
                margin: "0 0 1.25rem 0",
                color: "var(--section-heading-color, var(--brand-text, #1c1917))"
              },
              children: heading
            }
          ),
          story && /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("p", { style: { margin: "0 0 1.75rem 0", fontSize: "1rem", lineHeight: 1.7, color: "var(--brand-muted, #78716c)" }, children: story }),
          ctaLabel && /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
            "a",
            {
              href: ctaUrl,
              style: {
                display: "inline-block",
                background: "var(--btn-bg, var(--brand-primary, #b45309))",
                color: "var(--btn-text, #ffffff)",
                padding: "0.85rem 1.75rem",
                borderRadius: "var(--radius-button, 9999px)",
                fontWeight: 600,
                fontSize: "0.88rem",
                textDecoration: "none"
              },
              children: ctaLabel
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)("div", { style: { display: "flex", flexDirection: "column", gap: "1.5rem" }, children: [
          imageUrl && /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
            "div",
            {
              style: {
                borderRadius: "var(--radius-card, 1rem)",
                overflow: "hidden",
                border: "1px solid var(--card-border, rgba(0,0,0,0.1))"
              },
              children: /* @__PURE__ */ (0, import_jsx_runtime19.jsx)(
                "img",
                {
                  src: imageUrl,
                  alt: chefName || heading,
                  loading: "lazy",
                  style: {
                    width: "100%",
                    aspectRatio: "16 / 10",
                    objectFit: "cover",
                    display: "block"
                  }
                }
              )
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(
            "blockquote",
            {
              style: {
                margin: 0,
                backgroundColor: "var(--brand-surface, #ffffff)",
                borderRadius: "var(--radius-card, 1rem)",
                padding: "2.25rem",
                border: "1px solid var(--card-border, rgba(0,0,0,0.1))"
              },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime19.jsxs)(
                  "p",
                  {
                    style: {
                      fontFamily: "var(--section-font-family, var(--font-heading, Georgia, serif))",
                      fontSize: "1.35rem",
                      fontStyle: "italic",
                      lineHeight: 1.55,
                      margin: "0 0 1.25rem 0",
                      color: "var(--brand-text, #1c1917)"
                    },
                    children: [
                      "\u201C",
                      quote,
                      "\u201D"
                    ]
                  }
                ),
                chefName && /* @__PURE__ */ (0, import_jsx_runtime19.jsx)("footer", { style: { fontSize: "0.82rem", fontWeight: 700, letterSpacing: "0.06em", color: "var(--brand-primary, #b45309)" }, children: chefName })
              ]
            }
          )
        ] })
      ]
    }
  );
}

// src/components/cta-banner/index.tsx
var import_jsx_runtime20 = require("react/jsx-runtime");
function CtaBanner({
  title,
  subtitle,
  buttonLabel,
  buttonUrl = "/book-table"
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)(
    "div",
    {
      style: {
        backgroundColor: "var(--section-bg, #b45309)",
        color: "var(--heading-color, #ffffff)",
        borderRadius: "var(--radius-card, 1rem)",
        padding: "2.5rem 2rem",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "1.5rem"
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime20.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
            "h2",
            {
              style: {
                margin: "0 0 0.4rem 0",
                fontFamily: "var(--font-heading, Georgia, serif)",
                fontSize: "1.85rem"
              },
              children: title
            }
          ),
          subtitle && /* @__PURE__ */ (0, import_jsx_runtime20.jsx)("p", { style: { margin: 0, opacity: 0.9 }, children: subtitle })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime20.jsx)(
          "a",
          {
            href: buttonUrl,
            style: {
              display: "inline-block",
              whiteSpace: "nowrap",
              backgroundColor: "var(--btn-bg, #ffffff)",
              color: "var(--btn-text, #b45309)",
              padding: "0.85rem 1.75rem",
              borderRadius: "var(--btn-radius, var(--radius-button, 9999px))",
              fontWeight: 700,
              textDecoration: "none",
              boxShadow: "0 4px 14px rgba(0, 0, 0, 0.15)"
            },
            children: buttonLabel
          }
        )
      ]
    }
  );
}

// src/components/editorial-bento-gallery/index.tsx
var import_react7 = require("react");
var import_jsx_runtime21 = require("react/jsx-runtime");
function EditorialBentoGallery({
  eyebrow = "Atmosphere & Craft",
  heading = "Inside the Kitchen & Dining Room",
  subtitle,
  photos = []
}) {
  const [lightbox, setLightbox] = (0, import_react7.useState)(null);
  return /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { id: "gallery", style: { padding: "1rem 0" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { style: { marginBottom: "2rem", maxWidth: "680px" }, children: [
      eyebrow && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
        "div",
        {
          style: {
            fontSize: "0.72rem",
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "var(--brand-primary, #b45309)",
            marginBottom: "0.5rem"
          },
          children: eyebrow
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
        "h2",
        {
          style: {
            fontFamily: "var(--section-font-family, var(--font-heading, Georgia, serif))",
            fontSize: "clamp(1.85rem, 3.5vw, 2.75rem)",
            margin: "0 0 0.5rem 0",
            color: "var(--section-heading-color, var(--brand-text, #1c1917))"
          },
          children: heading
        }
      ),
      subtitle && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("p", { style: { margin: 0, color: "var(--brand-muted, #78716c)", lineHeight: 1.6 }, children: subtitle })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
      "div",
      {
        style: {
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "1rem"
        },
        children: photos.map((photo, idx) => /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(
          "div",
          {
            role: "button",
            tabIndex: 0,
            onClick: () => setLightbox(photo),
            onKeyDown: (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setLightbox(photo);
              }
            },
            style: {
              position: "relative",
              padding: 0,
              border: "1px solid var(--card-border, rgba(128,128,128,0.16))",
              borderRadius: "16px",
              overflow: "hidden",
              cursor: "pointer",
              background: "#141210",
              aspectRatio: "4 / 3",
              textAlign: "left"
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
                "img",
                {
                  src: photo.url,
                  alt: photo.caption || "Gallery photo",
                  loading: "lazy",
                  style: {
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    transition: "transform 0.35s ease"
                  }
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(
                "div",
                {
                  style: {
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(to top, rgba(11,10,9,0.92) 0%, rgba(11,10,9,0.4) 55%, transparent 100%)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-end",
                    padding: "1rem",
                    color: "#faf6ee"
                  },
                  children: [
                    photo.tag && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { style: { fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "#e5a93c", marginBottom: "0.2rem" }, children: photo.tag }),
                    photo.caption && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { style: { fontSize: "0.92rem", fontWeight: 500 }, children: photo.caption })
                  ]
                }
              )
            ]
          },
          idx
        ))
      }
    ),
    lightbox && /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
      "div",
      {
        role: "dialog",
        "aria-modal": "true",
        onClick: () => setLightbox(null),
        style: {
          position: "fixed",
          inset: 0,
          zIndex: 9999,
          background: "rgba(11, 10, 9, 0.88)",
          backdropFilter: "blur(8px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "1.5rem"
        },
        children: /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)(
          "div",
          {
            onClick: (e) => e.stopPropagation(),
            style: {
              maxWidth: "860px",
              width: "100%",
              background: "#141210",
              borderRadius: "1rem",
              overflow: "hidden",
              border: "1px solid rgba(229, 169, 60, 0.35)"
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
                "img",
                {
                  src: lightbox.url,
                  alt: lightbox.caption || "Preview",
                  style: { width: "100%", maxHeight: "72vh", objectFit: "cover", display: "block" }
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime21.jsxs)("div", { style: { padding: "1rem 1.25rem", display: "flex", justifyContent: "space-between", alignItems: "center", color: "#faf6ee" }, children: [
                /* @__PURE__ */ (0, import_jsx_runtime21.jsx)("span", { children: lightbox.caption || "" }),
                /* @__PURE__ */ (0, import_jsx_runtime21.jsx)(
                  "button",
                  {
                    type: "button",
                    onClick: () => setLightbox(null),
                    style: {
                      background: "rgba(255,255,255,0.12)",
                      color: "#faf6ee",
                      border: "none",
                      borderRadius: "9999px",
                      padding: "0.4rem 0.9rem",
                      cursor: "pointer",
                      fontSize: "0.8rem",
                      fontWeight: 600
                    },
                    children: "Close"
                  }
                )
              ] })
            ]
          }
        )
      }
    )
  ] });
}

// src/components/hero-coastal/index.tsx
var import_jsx_runtime22 = require("react/jsx-runtime");
function HeroCoastal({
  eyebrow,
  headline,
  subheadline,
  ctaLabel,
  ctaUrl = "#menu",
  imageUrl
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)(
    "div",
    {
      style: {
        maxWidth: "var(--section-container-max-width, 1200px)",
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: imageUrl ? "repeat(auto-fit, minmax(280px, 1fr))" : "1fr",
        gap: "2.5rem",
        alignItems: "center",
        padding: "2.5rem 1.5rem 3.25rem"
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime22.jsxs)("div", { children: [
          eyebrow && /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
            "span",
            {
              style: {
                display: "inline-block",
                padding: "0.35rem 0.9rem",
                borderRadius: "var(--radius-button, 9999px)",
                backgroundColor: "color-mix(in srgb, var(--brand-accent, #f59e0b) 18%, transparent)",
                color: "var(--brand-primary, #b45309)",
                fontSize: "0.75rem",
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                marginBottom: "1rem"
              },
              children: eyebrow
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
            "h1",
            {
              style: {
                fontFamily: "var(--font-heading, Georgia, serif)",
                fontSize: "clamp(2.25rem, 5vw, 3.75rem)",
                lineHeight: 1.1,
                margin: "0 0 1rem 0",
                color: "var(--brand-text, #1c1917)"
              },
              children: headline
            }
          ),
          subheadline && /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
            "p",
            {
              style: {
                fontSize: "1.125rem",
                lineHeight: 1.65,
                color: "var(--brand-muted, #78716c)",
                maxWidth: "620px",
                margin: "0 0 1.75rem 0"
              },
              children: subheadline
            }
          ),
          ctaLabel && /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
            "a",
            {
              href: ctaUrl,
              style: {
                display: "inline-block",
                backgroundColor: "var(--brand-primary, #b45309)",
                color: "#ffffff",
                padding: "0.85rem 1.75rem",
                borderRadius: "var(--radius-button, 9999px)",
                fontWeight: 600,
                textDecoration: "none"
              },
              children: ctaLabel
            }
          )
        ] }),
        imageUrl && /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
          "div",
          {
            style: {
              borderRadius: "var(--radius-card, 1rem)",
              overflow: "hidden",
              boxShadow: "0 20px 40px rgba(0,0,0,0.12)"
            },
            children: /* @__PURE__ */ (0, import_jsx_runtime22.jsx)(
              "img",
              {
                src: imageUrl,
                alt: headline,
                style: { width: "100%", height: "380px", objectFit: "cover", display: "block" }
              }
            )
          }
        )
      ]
    }
  );
}

// src/components/kinetic-marquee-strip/index.tsx
var import_jsx_runtime23 = require("react/jsx-runtime");
function KineticMarqueeStrip({
  items = [
    "Open-Hearth Embers",
    "Line-Caught Coastal Harvest",
    "Single-Estate Saffron",
    "Zero Commission Direct Dining",
    "Sommelier Wine Pairings"
  ]
}) {
  const repeated = [...items, ...items];
  return /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(
    "div",
    {
      style: {
        overflow: "hidden",
        borderTop: "1px solid rgba(229, 169, 60, 0.2)",
        borderBottom: "1px solid rgba(229, 169, 60, 0.2)",
        background: "var(--section-bg, #12100e)",
        padding: "0.95rem 0"
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("style", { children: `
        @keyframes kms-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .kms-track {
          display: flex;
          width: max-content;
          gap: 2.25rem;
          animation: kms-scroll 28s linear infinite;
        }
        .kms-track:hover {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .kms-track { animation: none; }
        }
      ` }),
        /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("div", { className: "kms-track", children: repeated.map((label, idx) => /* @__PURE__ */ (0, import_jsx_runtime23.jsxs)(
          "span",
          {
            style: {
              display: "inline-flex",
              alignItems: "center",
              gap: "2.25rem",
              fontSize: "0.78rem",
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#faf6ee",
              whiteSpace: "nowrap"
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { children: label }),
              /* @__PURE__ */ (0, import_jsx_runtime23.jsx)("span", { style: { color: "var(--brand-primary, #e5a93c)" }, children: "\u2726" })
            ]
          },
          idx
        )) })
      ]
    }
  );
}

// src/components/menu-showcase/index.tsx
var import_react8 = require("react");
var import_jsx_runtime24 = require("react/jsx-runtime");
function MenuShowcase({
  heading,
  subtitle,
  items = [],
  gridMode = "grid"
}) {
  const layoutClass = gridMode === "flex" ? "platform-flex" : "platform-grid";
  const categories = ["All", ...Array.from(new Set(items.map((i) => i.category).filter(Boolean)))];
  const [activeCategory, setActiveCategory] = (0, import_react8.useState)("All");
  const [vegOnly, setVegOnly] = (0, import_react8.useState)(false);
  const filtered = items.filter((item) => {
    if (vegOnly && item.veg !== true) return false;
    if (activeCategory !== "All" && item.category !== activeCategory) return false;
    return true;
  });
  const hasVegItems = items.some((i) => typeof i.veg === "boolean");
  return /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { id: "menu", children: [
    /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(StyleOnce, { id: "landing-ui-platform-layout", css: PLATFORM_LAYOUT_CSS }),
    /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(
      "div",
      {
        style: {
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: "1.25rem",
          marginBottom: "2rem"
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
              "h2",
              {
                style: {
                  fontFamily: "var(--font-heading, Georgia, serif)",
                  fontSize: "2rem",
                  margin: "0 0 0.5rem 0",
                  color: "var(--brand-text, #1c1917)"
                },
                children: heading
              }
            ),
            subtitle && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("p", { style: { margin: 0, color: "var(--brand-muted, #78716c)", fontSize: "1rem", maxWidth: "620px" }, children: subtitle })
          ] }),
          (categories.length > 1 || hasVegItems) && /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { style: { display: "flex", flexWrap: "wrap", gap: "0.5rem", alignItems: "center" }, children: [
            categories.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
              "button",
              {
                type: "button",
                onClick: () => setActiveCategory(cat),
                style: {
                  padding: "0.45rem 0.95rem",
                  borderRadius: "9999px",
                  fontSize: "0.78rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  border: "1px solid color-mix(in srgb, var(--brand-primary, #b45309) 35%, transparent)",
                  backgroundColor: activeCategory === cat ? "var(--brand-primary, #b45309)" : "transparent",
                  color: activeCategory === cat ? "#ffffff" : "var(--brand-text, #1c1917)"
                },
                children: cat
              },
              cat
            )),
            hasVegItems && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
              "button",
              {
                type: "button",
                onClick: () => setVegOnly((v) => !v),
                style: {
                  padding: "0.45rem 0.95rem",
                  borderRadius: "9999px",
                  fontSize: "0.78rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  border: "1px solid #2f7d47",
                  backgroundColor: vegOnly ? "#2f7d47" : "transparent",
                  color: vegOnly ? "#ffffff" : "#2f7d47"
                },
                children: "\u25CF Veg Only"
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("div", { className: layoutClass, children: filtered.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(
      "article",
      {
        style: {
          backgroundColor: "var(--brand-surface, #ffffff)",
          borderRadius: "var(--radius-card, 1rem)",
          padding: "1.35rem",
          border: "1px solid color-mix(in srgb, var(--brand-text, #1c1917) 10%, transparent)",
          flex: gridMode === "flex" ? "1 1 260px" : void 0,
          boxShadow: "0 8px 24px rgba(0,0,0,0.04)"
        },
        children: [
          item.image && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
            "img",
            {
              src: item.image,
              alt: item.title,
              loading: "lazy",
              style: {
                width: "100%",
                aspectRatio: "16 / 10",
                objectFit: "cover",
                borderRadius: "0.75rem",
                marginBottom: "1rem",
                display: "block"
              }
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "8px" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime24.jsxs)(
              "h3",
              {
                style: {
                  margin: "0 0 0.5rem 0",
                  fontFamily: "var(--font-heading, Georgia, serif)",
                  fontSize: "1.2rem",
                  color: "var(--brand-text, #1c1917)",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.45rem"
                },
                children: [
                  typeof item.veg === "boolean" && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)(
                    "span",
                    {
                      "aria-label": item.veg ? "Vegetarian" : "Non-vegetarian",
                      style: {
                        display: "inline-block",
                        width: "8px",
                        height: "8px",
                        borderRadius: "9999px",
                        backgroundColor: item.veg ? "#2f7d47" : "#9e2a2b",
                        flexShrink: 0
                      }
                    }
                  ),
                  /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { children: item.title })
                ]
              }
            ),
            item.price && /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("span", { style: { fontWeight: 700, color: "var(--brand-primary, #b45309)", fontSize: "0.95rem", whiteSpace: "nowrap" }, children: item.price })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime24.jsx)("p", { style: { margin: 0, color: "var(--brand-muted, #78716c)", lineHeight: 1.55, fontSize: "0.95rem" }, children: item.description })
        ]
      },
      idx
    )) })
  ] });
}

// src/components/michelin-editorial-hero/index.tsx
var import_jsx_runtime25 = require("react/jsx-runtime");
function MichelinEditorialHero({
  coordinates = "18.3382\xB0 N, 84.1225\xB0 E \xB7 COASTAL KITCHEN",
  hours = "TUE \u2013 SUN \xB7 18:30 \u2013 23:00",
  eyebrow = "2026 CULINARY SELECTION",
  headline,
  subline,
  heroImage,
  primaryCta = "Reserve a Table",
  primaryUrl = "/book-table",
  secondaryCta = "Explore Tasting Menu",
  secondaryUrl = "#tasting-menu"
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(
    "section",
    {
      style: {
        background: "var(--section-bg, linear-gradient(160deg, #0b0a09 0%, #1c1714 55%, #0f0d0b 100%))",
        color: "#f5efe6",
        padding: "2rem 1.5rem 3.5rem",
        position: "relative",
        overflow: "hidden"
      },
      children: [
        heroImage && /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(import_jsx_runtime25.Fragment, { children: [
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
            "img",
            {
              src: heroImage,
              alt: "",
              "aria-hidden": "true",
              style: {
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                objectFit: "cover",
                opacity: 0.32,
                pointerEvents: "none"
              }
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
            "div",
            {
              "aria-hidden": "true",
              style: {
                position: "absolute",
                inset: 0,
                background: "linear-gradient(180deg, rgba(11,10,9,0.78) 0%, rgba(11,10,9,0.62) 50%, rgba(11,10,9,0.92) 100%)",
                pointerEvents: "none"
              }
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(
          "div",
          {
            style: {
              position: "relative",
              zIndex: 2,
              maxWidth: "var(--section-container-max-width, 1200px)",
              margin: "0 auto",
              display: "flex",
              flexDirection: "column",
              gap: "2.75rem"
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(
                "div",
                {
                  style: {
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "space-between",
                    gap: "0.75rem",
                    fontSize: "0.7rem",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "rgba(245, 239, 230, 0.65)",
                    borderBottom: "1px solid rgba(217, 180, 95, 0.2)",
                    paddingBottom: "1rem"
                  },
                  children: [
                    /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { children: coordinates }),
                    /* @__PURE__ */ (0, import_jsx_runtime25.jsx)("span", { children: hours })
                  ]
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { style: { maxWidth: "820px" }, children: [
                eyebrow && /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(
                  "div",
                  {
                    style: {
                      display: "inline-block",
                      fontSize: "0.72rem",
                      fontWeight: 700,
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: "#d9b45f",
                      marginBottom: "1.25rem"
                    },
                    children: [
                      "\u2726 ",
                      eyebrow
                    ]
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
                  "h1",
                  {
                    style: {
                      fontFamily: "var(--section-font-family, var(--font-heading, 'Cormorant Garamond', Georgia, serif))",
                      fontSize: "var(--section-heading-size, clamp(2.8rem, 6vw, 5rem))",
                      fontWeight: "var(--section-heading-weight, 500)",
                      lineHeight: 1.04,
                      letterSpacing: "-0.02em",
                      margin: "0 0 1.5rem 0",
                      color: "var(--section-heading-color, #faf6ee)"
                    },
                    children: headline
                  }
                ),
                subline && /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
                  "p",
                  {
                    style: {
                      fontSize: "var(--section-body-size, 1.125rem)",
                      lineHeight: "var(--section-line-height, 1.7)",
                      color: "var(--brand-muted, rgba(245, 239, 230, 0.74))",
                      maxWidth: "580px",
                      margin: "0 0 2.5rem 0"
                    },
                    children: subline
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)("div", { style: { display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "center" }, children: [
                  primaryCta && /* @__PURE__ */ (0, import_jsx_runtime25.jsx)(
                    "a",
                    {
                      href: primaryUrl,
                      style: {
                        background: "var(--btn-bg, var(--brand-primary, #d9b45f))",
                        color: "var(--btn-text, #110e0b)",
                        padding: "0.95rem 2rem",
                        borderRadius: "var(--radius-button, 9999px)",
                        fontWeight: 700,
                        fontSize: "0.85rem",
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        textDecoration: "none"
                      },
                      children: primaryCta
                    }
                  ),
                  secondaryCta && /* @__PURE__ */ (0, import_jsx_runtime25.jsxs)(
                    "a",
                    {
                      href: secondaryUrl,
                      style: {
                        color: "#f5efe6",
                        padding: "0.95rem 1.5rem",
                        borderRadius: "var(--radius-button, 9999px)",
                        border: "1px solid rgba(245, 239, 230, 0.28)",
                        fontSize: "0.85rem",
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        textDecoration: "none"
                      },
                      children: [
                        secondaryCta,
                        " \u2192"
                      ]
                    }
                  )
                ] })
              ] })
            ]
          }
        )
      ]
    }
  );
}

// src/components/parallax-story-hero/index.tsx
var import_react9 = require("react");
var import_jsx_runtime26 = require("react/jsx-runtime");
function ParallaxStoryHero({
  eyebrow = "Multi-Layer Depth \xB7 Fire & Sea",
  headline = "Culinary Craft in Motion.",
  subline = "Scroll-driven depth, open-hearth textures, and coastal ingredients plated with modern precision.",
  backgroundImage = "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1800&q=85",
  floatingImage = "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=85",
  ctaLabel = "Explore 3D Menu",
  ctaUrl = "#menu-3d",
  secondaryLabel = "Reserve a Table",
  secondaryUrl = "/book-table"
}) {
  const sectionRef = (0, import_react9.useRef)(null);
  const [scrollOffset, setScrollOffset] = (0, import_react9.useState)(0);
  (0, import_react9.useEffect)(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (!sectionRef.current) return;
        const rect = sectionRef.current.getBoundingClientRect();
        const progress = Math.max(-1, Math.min(1, -rect.top / Math.max(rect.height, 1)));
        setScrollOffset(progress);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(
    "section",
    {
      ref: sectionRef,
      style: {
        position: "relative",
        overflow: "hidden",
        background: "var(--section-bg, #090807)",
        color: "#faf6ee",
        padding: "2.5rem 1.5rem 3.5rem"
      },
      children: [
        backgroundImage && /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(
          "div",
          {
            "aria-hidden": "true",
            style: {
              position: "absolute",
              inset: "-12% 0",
              transform: `translate3d(0, ${(scrollOffset * 48).toFixed(1)}px, 0) scale(1.08)`,
              transition: "transform 0.08s linear",
              pointerEvents: "none"
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
                "img",
                {
                  src: backgroundImage,
                  alt: "",
                  style: { width: "100%", height: "100%", objectFit: "cover", opacity: 0.28 }
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
                "div",
                {
                  style: {
                    position: "absolute",
                    inset: 0,
                    background: "linear-gradient(120deg, rgba(9,8,7,0.92) 0%, rgba(9,8,7,0.7) 52%, rgba(9,8,7,0.88) 100%)"
                  }
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(
          "div",
          {
            style: {
              position: "relative",
              zIndex: 2,
              maxWidth: "var(--section-container-max-width, 1200px)",
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
              gap: "2.5rem",
              alignItems: "center"
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(
                "div",
                {
                  style: {
                    transform: `translate3d(0, ${(scrollOffset * -16).toFixed(1)}px, 0)`,
                    transition: "transform 0.08s linear"
                  },
                  children: [
                    eyebrow && /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(
                      "div",
                      {
                        style: {
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "0.5rem",
                          fontSize: "0.72rem",
                          fontWeight: 700,
                          letterSpacing: "0.2em",
                          textTransform: "uppercase",
                          color: "var(--brand-primary, #e5a93c)",
                          marginBottom: "1rem"
                        },
                        children: [
                          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { children: "\u2726" }),
                          /* @__PURE__ */ (0, import_jsx_runtime26.jsx)("span", { children: eyebrow })
                        ]
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
                      "h1",
                      {
                        style: {
                          fontFamily: "var(--section-font-family, var(--font-heading, 'Cormorant Garamond', Georgia, serif))",
                          fontSize: "clamp(2.5rem, 5.2vw, 4.4rem)",
                          lineHeight: 1.04,
                          fontWeight: 500,
                          margin: "0 0 1.25rem 0",
                          color: "#faf6ee"
                        },
                        children: headline
                      }
                    ),
                    subline && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
                      "p",
                      {
                        style: {
                          fontSize: "1.05rem",
                          lineHeight: 1.65,
                          color: "rgba(250, 246, 238, 0.78)",
                          maxWidth: "520px",
                          margin: "0 0 1.75rem 0"
                        },
                        children: subline
                      }
                    ),
                    /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)("div", { style: { display: "flex", flexWrap: "wrap", gap: "0.85rem" }, children: [
                      /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
                        "a",
                        {
                          href: ctaUrl,
                          style: {
                            display: "inline-block",
                            padding: "0.85rem 1.75rem",
                            borderRadius: "9999px",
                            background: "var(--btn-bg, #e5a93c)",
                            color: "var(--btn-text, #14100b)",
                            fontWeight: 700,
                            fontSize: "0.88rem",
                            textDecoration: "none"
                          },
                          children: ctaLabel
                        }
                      ),
                      secondaryLabel && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
                        "a",
                        {
                          href: secondaryUrl,
                          style: {
                            display: "inline-block",
                            padding: "0.85rem 1.6rem",
                            borderRadius: "9999px",
                            border: "1px solid rgba(250, 246, 238, 0.28)",
                            color: "#faf6ee",
                            fontWeight: 600,
                            fontSize: "0.88rem",
                            textDecoration: "none"
                          },
                          children: secondaryLabel
                        }
                      )
                    ] })
                  ]
                }
              ),
              floatingImage && /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
                "div",
                {
                  style: {
                    transform: `translate3d(0, ${(scrollOffset * -36).toFixed(1)}px, 0)`,
                    transition: "transform 0.08s linear"
                  },
                  children: /* @__PURE__ */ (0, import_jsx_runtime26.jsxs)(
                    "div",
                    {
                      style: {
                        position: "relative",
                        borderRadius: "20px",
                        overflow: "hidden",
                        border: "1px solid rgba(229, 169, 60, 0.35)",
                        boxShadow: "0 32px 70px rgba(0, 0, 0, 0.55)"
                      },
                      children: [
                        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
                          "img",
                          {
                            src: floatingImage,
                            alt: headline,
                            style: {
                              width: "100%",
                              aspectRatio: "4 / 3",
                              objectFit: "cover",
                              display: "block"
                            }
                          }
                        ),
                        /* @__PURE__ */ (0, import_jsx_runtime26.jsx)(
                          "div",
                          {
                            style: {
                              position: "absolute",
                              bottom: "14px",
                              left: "14px",
                              padding: "6px 12px",
                              borderRadius: "9999px",
                              background: "rgba(9, 8, 7, 0.78)",
                              backdropFilter: "blur(8px)",
                              border: "1px solid rgba(229, 169, 60, 0.4)",
                              fontSize: "0.7rem",
                              fontWeight: 700,
                              letterSpacing: "0.14em",
                              textTransform: "uppercase",
                              color: "#e5a93c"
                            },
                            children: "Parallax Depth Layer"
                          }
                        )
                      ]
                    }
                  )
                }
              )
            ]
          }
        )
      ]
    }
  );
}

// src/components/scroll-object-story/index.tsx
var import_react10 = require("react");
var import_jsx_runtime27 = require("react/jsx-runtime");
function AnimatedStoryObject({ obj, index }) {
  const ref = (0, import_react10.useRef)(null);
  const [visible, setVisible] = (0, import_react10.useState)(false);
  (0, import_react10.useEffect)(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
          }
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)(
    "div",
    {
      ref,
      style: {
        display: "grid",
        gridTemplateColumns: obj.image ? "110px 1fr" : "1fr",
        gap: "1.25rem",
        alignItems: "center",
        backgroundColor: "var(--brand-surface, #141210)",
        border: "1px solid var(--card-border, rgba(229, 169, 60, 0.22))",
        borderRadius: "var(--radius-card, 16px)",
        padding: "1.25rem",
        opacity: visible ? 1 : 0.2,
        transform: visible ? "translate3d(0, 0, 0) scale(1)" : `translate3d(${index % 2 === 0 ? "24px" : "-24px"}, 28px, 0) scale(0.95)`,
        transition: "opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1), transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)"
      },
      children: [
        obj.image && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
          "img",
          {
            src: obj.image,
            alt: obj.title,
            loading: "lazy",
            style: {
              width: "110px",
              height: "110px",
              objectFit: "cover",
              borderRadius: "12px",
              display: "block"
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
            "div",
            {
              style: {
                fontSize: "0.7rem",
                fontWeight: 700,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--brand-primary, #e5a93c)",
                marginBottom: "0.35rem"
              },
              children: obj.step
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
            "h3",
            {
              style: {
                fontFamily: "var(--section-font-family, var(--font-heading, Georgia, serif))",
                fontSize: "1.3rem",
                margin: "0 0 0.35rem 0",
                color: "var(--brand-text, #1c1917)"
              },
              children: obj.title
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { style: { margin: 0, fontSize: "0.92rem", lineHeight: 1.55, color: "var(--brand-muted, #b8afa3)" }, children: obj.description })
        ] })
      ]
    }
  );
}
function ScrollObjectStory({
  eyebrow = "Scroll-Driven Craft",
  heading = "From Ember to Table",
  intro = "Each element arrives in sequence \u2014 live-fire preparation, single-origin spice tempering, and coastal plating.",
  objects = []
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { id: "scroll-story", className: "sos-grid", children: [
    /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("style", { children: `
        .sos-grid {
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 2.5rem;
          align-items: start;
        }
        .sos-sticky {
          position: sticky;
          top: 100px;
        }
        @media (max-width: 820px) {
          .sos-grid { grid-template-columns: 1fr; }
          .sos-sticky { position: static; }
        }
      ` }),
    /* @__PURE__ */ (0, import_jsx_runtime27.jsxs)("div", { className: "sos-sticky", children: [
      eyebrow && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
        "div",
        {
          style: {
            fontSize: "0.72rem",
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "var(--brand-primary, #e5a93c)",
            marginBottom: "0.6rem"
          },
          children: eyebrow
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(
        "h2",
        {
          style: {
            fontFamily: "var(--section-font-family, var(--font-heading, Georgia, serif))",
            fontSize: "clamp(2rem, 3.8vw, 2.9rem)",
            lineHeight: 1.1,
            margin: "0 0 1rem 0",
            color: "var(--section-heading-color, var(--brand-text, #faf6ee))"
          },
          children: heading
        }
      ),
      intro && /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("p", { style: { margin: 0, fontSize: "1rem", lineHeight: 1.65, color: "var(--brand-muted, #b8afa3)" }, children: intro })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime27.jsx)("div", { style: { display: "flex", flexDirection: "column", gap: "1.25rem" }, children: objects.map((obj, idx) => /* @__PURE__ */ (0, import_jsx_runtime27.jsx)(AnimatedStoryObject, { obj, index: idx }, idx)) })
  ] });
}

// src/components/sticky-reserve-bar/index.tsx
var import_react11 = require("react");
var import_jsx_runtime28 = require("react/jsx-runtime");
function StickyReserveBar({
  brandName = "Saffron & Coast",
  statusText = "Open Tonight \xB7 18:30 \u2013 23:00",
  ctaLabel = "Reserve a Table",
  ctaUrl = "/book-table",
  phone
}) {
  const [visible, setVisible] = (0, import_react11.useState)(false);
  (0, import_react11.useEffect)(() => {
    let footerInView = false;
    const footers = document.querySelectorAll("footer");
    const footerEl = document.querySelector('[data-slot="footer"]') || (footers.length > 0 ? footers[footers.length - 1] : null);
    const updateVisibility = () => {
      setVisible(window.scrollY > 260 && !footerInView);
    };
    const observer = footerEl && typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(
      (entries) => {
        footerInView = entries.some((entry) => entry.isIntersecting);
        updateVisibility();
      },
      { threshold: 0.05 }
    ) : null;
    if (observer && footerEl) {
      observer.observe(footerEl);
    }
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateVisibility);
      observer?.disconnect();
    };
  }, []);
  if (!visible) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)(
    "div",
    {
      style: {
        position: "fixed",
        bottom: "18px",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 60,
        width: "min(92vw, 660px)",
        background: "rgba(17, 15, 13, 0.9)",
        backdropFilter: "blur(14px)",
        border: "1px solid rgba(229, 169, 60, 0.35)",
        borderRadius: "9999px",
        padding: "0.55rem 0.65rem 0.55rem 1.25rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "0.75rem",
        boxShadow: "0 16px 40px rgba(0, 0, 0, 0.35)",
        color: "#faf6ee"
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { style: { minWidth: 0 }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { style: { fontSize: "0.85rem", fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: brandName }),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)("div", { style: { fontSize: "0.7rem", color: "rgba(250, 246, 238, 0.7)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }, children: statusText })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime28.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: "0.5rem", flexShrink: 0 }, children: [
          phone && /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
            "a",
            {
              href: `tel:${phone}`,
              style: {
                padding: "0.55rem 0.95rem",
                borderRadius: "9999px",
                border: "1px solid rgba(250, 246, 238, 0.25)",
                color: "#faf6ee",
                fontSize: "0.78rem",
                fontWeight: 600,
                textDecoration: "none"
              },
              children: "Call"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime28.jsx)(
            "a",
            {
              href: ctaUrl,
              style: {
                padding: "0.55rem 1.15rem",
                borderRadius: "9999px",
                backgroundColor: "var(--btn-bg, var(--brand-primary, #1c4b27))",
                color: "var(--btn-text, #ffffff)",
                fontSize: "0.78rem",
                fontWeight: 700,
                textDecoration: "none",
                whiteSpace: "nowrap"
              },
              children: ctaLabel
            }
          )
        ] })
      ]
    }
  );
}

// src/components/tasting-menu-courses/index.tsx
var import_react12 = require("react");
var import_jsx_runtime29 = require("react/jsx-runtime");
function TastingMenuCourses({
  eyebrow = "Seasonal Chapters",
  heading,
  basePrice = "\u20B93,800 per guest",
  pairingPrice = "\u20B96,200 per guest",
  courses = []
}) {
  const [withPairing, setWithPairing] = (0, import_react12.useState)(false);
  const [dietaryFilter, setDietaryFilter] = (0, import_react12.useState)("All");
  const dietaryOptions = ["All", ...Array.from(new Set(courses.map((c) => c.dietary).filter(Boolean)))];
  const visibleCourses = dietaryFilter === "All" ? courses : courses.filter((c) => c.dietary === dietaryFilter);
  return /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { id: "tasting-menu", style: { padding: "1rem 0" }, children: [
    /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(StyleOnce, { id: "landing-ui-platform-layout", css: PLATFORM_LAYOUT_CSS }),
    /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(
      "div",
      {
        style: {
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "flex-end",
          gap: "1.5rem",
          marginBottom: "2.25rem"
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { children: [
            eyebrow && /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
              "div",
              {
                style: {
                  fontSize: "0.72rem",
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "var(--brand-primary, #b45309)",
                  marginBottom: "0.5rem"
                },
                children: eyebrow
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
              "h2",
              {
                style: {
                  fontFamily: "var(--section-font-family, var(--font-heading, Georgia, serif))",
                  fontSize: "clamp(1.9rem, 3.5vw, 2.75rem)",
                  margin: 0,
                  color: "var(--section-heading-color, var(--brand-text, #1c1917))"
                },
                children: heading
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(
            "div",
            {
              style: {
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "0.45rem",
                backgroundColor: "var(--brand-surface, #ffffff)",
                border: "1px solid var(--card-border, rgba(0,0,0,0.12))",
                borderRadius: "1.25rem",
                padding: "0.35rem"
              },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(
                  "button",
                  {
                    type: "button",
                    "aria-pressed": !withPairing,
                    onClick: () => setWithPairing(false),
                    style: {
                      padding: "0.5rem 1rem",
                      borderRadius: "var(--radius-button, 9999px)",
                      border: "none",
                      cursor: "pointer",
                      fontSize: "0.78rem",
                      fontWeight: 600,
                      whiteSpace: "nowrap",
                      backgroundColor: !withPairing ? "var(--brand-primary, #b45309)" : "transparent",
                      color: !withPairing ? "#ffffff" : "var(--brand-text, #1c1917)"
                    },
                    children: [
                      "Experience \xB7 ",
                      basePrice
                    ]
                  }
                ),
                /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(
                  "button",
                  {
                    type: "button",
                    "aria-pressed": withPairing,
                    onClick: () => setWithPairing(true),
                    style: {
                      padding: "0.5rem 1rem",
                      borderRadius: "var(--radius-button, 9999px)",
                      border: "none",
                      cursor: "pointer",
                      fontSize: "0.78rem",
                      fontWeight: 600,
                      whiteSpace: "nowrap",
                      backgroundColor: withPairing ? "var(--brand-primary, #b45309)" : "transparent",
                      color: withPairing ? "#ffffff" : "var(--brand-text, #1c1917)"
                    },
                    children: [
                      "+ Wine Pairing \xB7 ",
                      pairingPrice
                    ]
                  }
                )
              ]
            }
          )
        ]
      }
    ),
    dietaryOptions.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { style: { display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "1.75rem" }, children: dietaryOptions.map((opt) => /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
      "button",
      {
        type: "button",
        onClick: () => setDietaryFilter(opt),
        style: {
          padding: "0.4rem 0.95rem",
          borderRadius: "9999px",
          fontSize: "0.75rem",
          fontWeight: 600,
          cursor: "pointer",
          border: "1px solid var(--card-border, rgba(180,123,43,0.35))",
          backgroundColor: dietaryFilter === opt ? "var(--brand-primary, #b45309)" : "transparent",
          color: dietaryFilter === opt ? "#ffffff" : "var(--brand-text, #1c1917)"
        },
        children: opt
      },
      opt
    )) }),
    /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("div", { className: "platform-grid", children: visibleCourses.map((course, idx) => /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(
      "article",
      {
        style: {
          backgroundColor: "var(--brand-surface, #ffffff)",
          borderRadius: "var(--radius-card, 1rem)",
          padding: "1.75rem",
          border: "1px solid var(--card-border, rgba(0,0,0,0.1))",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: "1rem"
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { children: [
            course.image && /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
              "img",
              {
                src: course.image,
                alt: course.title,
                loading: "lazy",
                style: {
                  width: "100%",
                  aspectRatio: "16 / 10",
                  objectFit: "cover",
                  borderRadius: "0.65rem",
                  marginBottom: "1rem",
                  display: "block"
                }
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)("span", { style: { fontFamily: "monospace", fontSize: "0.8rem", fontWeight: 700, color: "var(--brand-primary, #b45309)" }, children: [
                "COURSE ",
                course.chapter
              ] }),
              course.dietary && /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("span", { style: { fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--brand-muted, #78716c)" }, children: course.dietary })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime29.jsx)(
              "h3",
              {
                style: {
                  fontFamily: "var(--section-font-family, var(--font-heading, Georgia, serif))",
                  fontSize: "1.3rem",
                  margin: "0 0 0.5rem 0",
                  color: "var(--section-heading-color, var(--brand-text, #1c1917))"
                },
                children: course.title
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime29.jsx)("p", { style: { margin: 0, fontSize: "0.92rem", lineHeight: 1.6, color: "var(--brand-muted, #78716c)" }, children: course.origin })
          ] }),
          withPairing && /* @__PURE__ */ (0, import_jsx_runtime29.jsxs)(
            "div",
            {
              style: {
                paddingTop: "0.85rem",
                borderTop: "1px dashed var(--card-border, rgba(128,128,128,0.28))",
                fontSize: "0.8rem",
                color: "var(--brand-primary, #b45309)",
                fontWeight: 600
              },
              children: [
                "\u{1F377} Sommelier Pairing: ",
                course.pairing || "Curated Reserve Pour"
              ]
            }
          )
        ]
      },
      idx
    )) })
  ] });
}

// src/components/testimonial-strip/index.tsx
var import_jsx_runtime30 = require("react/jsx-runtime");
function TestimonialStrip({ heading, reviews = [] }) {
  return /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("div", { children: [
    /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(StyleOnce, { id: "landing-ui-platform-layout", css: PLATFORM_LAYOUT_CSS }),
    /* @__PURE__ */ (0, import_jsx_runtime30.jsx)(
      "h2",
      {
        style: {
          fontFamily: "var(--font-heading, Georgia, serif)",
          fontSize: "2rem",
          margin: "0 0 1.5rem 0",
          color: "var(--section-heading-color, var(--brand-text, #1c1917))"
        },
        children: heading
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime30.jsx)("div", { className: "platform-grid", children: reviews.map((rev, idx) => /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)(
      "blockquote",
      {
        style: {
          margin: 0,
          backgroundColor: "var(--brand-surface, #ffffff)",
          borderRadius: "var(--radius-card, 1rem)",
          padding: "1.5rem",
          border: "1px solid color-mix(in srgb, var(--brand-text, #1c1917) 10%, transparent)"
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("p", { style: { margin: "0 0 1rem 0", fontStyle: "italic", lineHeight: 1.6, color: "var(--brand-text, #1c1917)" }, children: [
            '"',
            rev.quote,
            '"'
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("footer", { style: { fontSize: "0.875rem", fontWeight: 600, color: "var(--brand-primary, #b45309)" }, children: [
            rev.author,
            rev.role ? /* @__PURE__ */ (0, import_jsx_runtime30.jsxs)("span", { style: { color: "var(--brand-muted, #78716c)", fontWeight: 400 }, children: [
              " \u2014 ",
              rev.role
            ] }) : null
          ] })
        ]
      },
      idx
    )) })
  ] });
}

// src/components/3d-tilt-showcase/index.tsx
var import_react13 = require("react");
var import_jsx_runtime31 = require("react/jsx-runtime");
function TiltCard({ item }) {
  const [tilt, setTilt] = (0, import_react13.useState)({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  return /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)(
    "article",
    {
      onMouseMove: (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        setTilt({
          rx: (0.5 - py) * 14,
          ry: (px - 0.5) * 16,
          gx: px * 100,
          gy: py * 100,
          active: true
        });
      },
      onMouseLeave: () => setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false }),
      style: {
        position: "relative",
        borderRadius: "var(--radius-card, 18px)",
        backgroundColor: "var(--brand-surface, #141210)",
        border: "1px solid var(--card-border, rgba(229, 169, 60, 0.24))",
        padding: "1.25rem",
        transformStyle: "preserve-3d",
        transform: `perspective(1000px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) scale(${tilt.active ? 1.02 : 1})`,
        transition: tilt.active ? "transform 0.08s ease-out" : "transform 0.35s ease-out",
        boxShadow: tilt.active ? "0 26px 50px rgba(0, 0, 0, 0.45)" : "0 10px 26px rgba(0, 0, 0, 0.2)",
        overflow: "hidden"
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
          "div",
          {
            "aria-hidden": "true",
            style: {
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              opacity: tilt.active ? 0.22 : 0,
              transition: "opacity 0.25s ease",
              background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(229, 169, 60, 0.85), transparent 55%)`
            }
          }
        ),
        item.image && /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
          "div",
          {
            style: {
              borderRadius: "12px",
              overflow: "hidden",
              marginBottom: "1rem",
              transform: "translateZ(24px)"
            },
            children: /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
              "img",
              {
                src: item.image,
                alt: item.title,
                loading: "lazy",
                style: { width: "100%", aspectRatio: "16 / 10", objectFit: "cover", display: "block" }
              }
            )
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { style: { transform: "translateZ(32px)" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.45rem" }, children: [
            item.tag && /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
              "span",
              {
                style: {
                  fontSize: "0.68rem",
                  fontWeight: 700,
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  color: "var(--brand-accent, #e5a93c)"
                },
                children: item.tag
              }
            ),
            item.price && /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("span", { style: { fontSize: "0.92rem", fontWeight: 700, color: "var(--brand-accent, #e5a93c)" }, children: item.price })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
            "h3",
            {
              style: {
                fontFamily: "var(--section-font-family, var(--font-heading, 'Cormorant Garamond', Georgia, serif))",
                fontSize: "1.35rem",
                margin: "0 0 0.45rem 0",
                color: "var(--section-heading-color, var(--brand-text, #faf6ee))"
              },
              children: item.title
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("p", { style: { margin: 0, fontSize: "0.9rem", lineHeight: 1.55, color: "var(--brand-muted, #b8afa3)" }, children: item.description })
        ] })
      ]
    }
  );
}
function ThreeDTiltShowcase({
  eyebrow = "Interactive 3D Plates",
  heading = "Signature Tasting Plates",
  subtitle = "Hover or move across each plate for interactive 3D depth & specular lighting.",
  items = []
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { id: "menu-3d", children: [
    /* @__PURE__ */ (0, import_jsx_runtime31.jsxs)("div", { style: { marginBottom: "2rem", maxWidth: "680px" }, children: [
      eyebrow && /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
        "div",
        {
          style: {
            fontSize: "0.72rem",
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "var(--brand-primary, #e5a93c)",
            marginBottom: "0.5rem"
          },
          children: eyebrow
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(
        "h2",
        {
          style: {
            fontFamily: "var(--section-font-family, var(--font-heading, Georgia, serif))",
            fontSize: "clamp(1.9rem, 3.5vw, 2.75rem)",
            margin: "0 0 0.5rem 0",
            color: "var(--section-heading-color, var(--brand-text, #faf6ee))"
          },
          children: heading
        }
      ),
      subtitle && /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("p", { style: { margin: 0, color: "var(--brand-muted, #b8afa3)", lineHeight: 1.6 }, children: subtitle })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(StyleOnce, { id: "landing-ui-platform-layout", css: PLATFORM_LAYOUT_CSS }),
    /* @__PURE__ */ (0, import_jsx_runtime31.jsx)("div", { className: "platform-grid", children: items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime31.jsx)(TiltCard, { item }, idx)) })
  ] });
}

// src/components/visit-concierge-strip/index.tsx
var import_jsx_runtime32 = require("react/jsx-runtime");
function VisitConciergeStrip({
  eyebrow = "Visit & Concierge",
  heading = "Plan Your Evening",
  address = "Beach Road, Visakhapatnam",
  hours = "Tue \u2013 Sun \xB7 18:30 \u2013 23:00",
  phone = "+91 891 275 4400",
  email,
  notes = "Valet parking available \xB7 Smart casual dining attire",
  directionsUrl = "https://maps.google.com",
  reserveUrl = "/book-table"
}) {
  return /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)(
    "div",
    {
      id: "visit",
      className: "vcs-root",
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "1.75rem",
        backgroundColor: "var(--brand-surface, #ffffff)",
        border: "1px solid var(--card-border, rgba(128,128,128,0.16))",
        borderRadius: "var(--radius-card, 1rem)",
        padding: "2.25rem"
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("style", { children: `
        .vcs-details {
          display: grid;
          gap: 1rem;
          align-content: center;
          border-left: 1px solid var(--card-border, rgba(128,128,128,0.16));
          padding-left: 1.5rem;
        }
        @media (max-width: 680px) {
          .vcs-details {
            border-left: none;
            padding-left: 0;
            border-top: 1px solid var(--card-border, rgba(128,128,128,0.16));
            padding-top: 1.5rem;
          }
        }
      ` }),
        /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { children: [
          eyebrow && /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
            "div",
            {
              style: {
                fontSize: "0.72rem",
                fontWeight: 700,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--brand-primary, #b45309)",
                marginBottom: "0.5rem"
              },
              children: eyebrow
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
            "h2",
            {
              style: {
                fontFamily: "var(--section-font-family, var(--font-heading, Georgia, serif))",
                fontSize: "clamp(1.75rem, 3vw, 2.4rem)",
                margin: "0 0 1rem 0",
                color: "var(--section-heading-color, var(--brand-text, #1c1917))"
              },
              children: heading
            }
          ),
          notes && /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("p", { style: { margin: "0 0 1.5rem 0", color: "var(--brand-muted, #78716c)", lineHeight: 1.6, fontSize: "0.95rem" }, children: notes }),
          /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { style: { display: "flex", flexWrap: "wrap", gap: "0.75rem" }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
              "a",
              {
                href: reserveUrl,
                style: {
                  display: "inline-block",
                  background: "var(--btn-bg, var(--brand-primary, #b45309))",
                  color: "var(--btn-text, #ffffff)",
                  padding: "0.8rem 1.5rem",
                  borderRadius: "var(--radius-button, 9999px)",
                  fontWeight: 600,
                  fontSize: "0.85rem",
                  textDecoration: "none"
                },
                children: "Reserve a Table"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime32.jsx)(
              "a",
              {
                href: directionsUrl,
                target: "_blank",
                rel: "noopener noreferrer",
                style: {
                  display: "inline-block",
                  border: "1px solid var(--card-border, rgba(128,128,128,0.3))",
                  color: "var(--brand-text, #1c1917)",
                  padding: "0.8rem 1.5rem",
                  borderRadius: "var(--radius-button, 9999px)",
                  fontWeight: 600,
                  fontSize: "0.85rem",
                  textDecoration: "none"
                },
                children: "Get Directions \u2197"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { className: "vcs-details", children: [
          /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { style: { fontSize: "0.7rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--brand-muted, #78716c)", marginBottom: "0.2rem" }, children: "Location" }),
            /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { style: { fontSize: "1rem", fontWeight: 500, color: "var(--brand-text, #1c1917)" }, children: address })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { style: { fontSize: "0.7rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--brand-muted, #78716c)", marginBottom: "0.2rem" }, children: "Hours" }),
            /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { style: { fontSize: "1rem", fontWeight: 500, color: "var(--brand-text, #1c1917)" }, children: hours })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("div", { style: { fontSize: "0.7rem", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--brand-muted, #78716c)", marginBottom: "0.2rem" }, children: "Concierge" }),
            /* @__PURE__ */ (0, import_jsx_runtime32.jsxs)("div", { style: { display: "flex", flexWrap: "wrap", gap: "1rem", fontSize: "0.95rem" }, children: [
              phone && /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("a", { href: `tel:${phone}`, style: { color: "var(--brand-primary, #b45309)", fontWeight: 600, textDecoration: "none" }, children: phone }),
              email && /* @__PURE__ */ (0, import_jsx_runtime32.jsx)("a", { href: `mailto:${email}`, style: { color: "var(--brand-text, #1c1917)", textDecoration: "none" }, children: email })
            ] })
          ] })
        ] })
      ]
    }
  );
}

// src/entries/sections.ts
var BookingForm2 = withStyleProps(BookingForm, "BookingForm");
var ChefsTableStory2 = withStyleProps(ChefsTableStory, "ChefsTableStory");
var CtaBanner2 = withStyleProps(CtaBanner, "CtaBanner");
var EditorialBentoGallery2 = withStyleProps(EditorialBentoGallery, "EditorialBentoGallery");
var HeroCoastal2 = withStyleProps(HeroCoastal, "HeroCoastal");
var KineticMarqueeStrip2 = withStyleProps(KineticMarqueeStrip, "KineticMarqueeStrip");
var MenuShowcase2 = withStyleProps(MenuShowcase, "MenuShowcase");
var MichelinEditorialHero2 = withStyleProps(MichelinEditorialHero, "MichelinEditorialHero");
var ParallaxStoryHero2 = withStyleProps(ParallaxStoryHero, "ParallaxStoryHero");
var ScrollObjectStory2 = withStyleProps(ScrollObjectStory, "ScrollObjectStory");
var StickyReserveBar2 = withStyleProps(StickyReserveBar, "StickyReserveBar");
var TastingMenuCourses2 = withStyleProps(TastingMenuCourses, "TastingMenuCourses");
var TestimonialStrip2 = withStyleProps(TestimonialStrip, "TestimonialStrip");
var Tilt3dShowcase = withStyleProps(ThreeDTiltShowcase, "Tilt3dShowcase");
var VisitConciergeStrip2 = withStyleProps(VisitConciergeStrip, "VisitConciergeStrip");

// src/shared/flagships/antera.tsx
var import_react14 = __toESM(require("react"), 1);
var import_jsx_runtime33 = require("react/jsx-runtime");
function clampStars(stars) {
  const num = Number(stars ?? 5);
  if (!Number.isFinite(num)) return 5;
  return Math.max(0, Math.min(5, Math.round(num)));
}
var AK_CSS = `
.ak-scope {
  --ak-cream: var(--brand-bg, #fdfaf3);
  --ak-cream-2: color-mix(in srgb, var(--brand-bg, #fdfaf3) 92%, var(--brand-accent, #b47b2b) 8%);
  --ak-espresso: var(--brand-text, #1c1208);
  --ak-primary: var(--brand-primary, #1c1208);
  --ak-gold: var(--brand-accent, #b47b2b);
  --ak-gold-light: color-mix(in srgb, var(--brand-accent, #b47b2b) 80%, #ffffff 20%);
  --ak-muted: var(--brand-muted, #6c5b49);
  font-family: var(--font-body, 'DM Sans', system-ui, sans-serif);
  color: var(--body-color, var(--ak-espresso));
}
.ak-serif {
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
}
.ak-nav {
  background: var(--section-bg, rgba(253, 250, 243, 0.94));
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(28, 18, 8, 0.08);
  padding: 14px 24px;
}
.ak-nav-inner {
  max-width: var(--section-container-max-width, 1200px);
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}
.ak-brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  color: var(--heading-color, var(--ak-espresso));
}
.ak-brand img {
  height: 38px;
  width: auto;
  object-fit: contain;
}
.ak-brand-name {
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
  font-size: 24px;
  font-weight: 600;
  letter-spacing: 0.02em;
}
.ak-links {
  display: flex;
  align-items: center;
  gap: 26px;
}
.ak-links a {
  font-size: 13px;
  font-weight: 500;
  text-decoration: none;
  color: var(--body-color, var(--ak-muted));
  transition: color 0.2s ease;
}
.ak-links a:hover { color: var(--ak-gold); }
@media (max-width: 820px) {
  .ak-links { display: none; }
}
.ak-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 24px;
  border-radius: var(--btn-radius, var(--radius-button, 999px));
  background: var(--btn-bg, var(--ak-primary));
  color: var(--btn-text, #fdfaf3);
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  border: 1px solid rgba(180, 123, 43, 0.35);
  transition: transform 0.2s ease, background 0.2s ease, filter 0.2s ease;
}
.ak-btn:hover {
  transform: translateY(-1px);
  background: var(--btn-hover-bg, var(--ak-gold));
  filter: brightness(1.06);
}
.ak-hero {
  position: relative;
  padding: 48px 24px 56px;
  background: var(--section-bg, linear-gradient(135deg, #fdfaf3 0%, #f4ead6 100%));
  overflow: hidden;
}
.ak-hero-inner {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.12fr 0.88fr;
  align-items: center;
  gap: 48px;
}
@media (max-width: 900px) {
  .ak-hero-inner { grid-template-columns: 1fr; }
}
.ak-badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 999px;
  background: rgba(180, 123, 43, 0.12);
  color: var(--ak-gold);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  margin-bottom: 20px;
}
.ak-pulse {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: var(--ak-gold);
}
.ak-hero-h {
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
  font-size: clamp(2.5rem, 5.2vw, 4.4rem);
  line-height: 1.05;
  font-weight: 500;
  color: var(--heading-color, var(--ak-espresso));
  margin: 0 0 18px;
}
.ak-hero-h em {
  font-style: italic;
  color: var(--ak-gold);
}
.ak-hero-sub {
  font-size: 16px;
  line-height: 1.65;
  color: var(--body-color, var(--ak-muted));
  max-width: 520px;
  margin: 0 0 28px;
}
.ak-hero-card {
  background: var(--card-bg, #ffffff);
  border: 1px solid var(--card-border, rgba(180, 123, 43, 0.22));
  border-radius: var(--card-radius, 20px);
  overflow: hidden;
  box-shadow: 0 24px 60px rgba(28, 18, 8, 0.1);
}
.ak-hero-card img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  display: block;
}
.ak-hero-card-body {
  padding: 20px 24px;
}
.ak-sec {
  padding: 80px 24px;
  background: var(--section-bg, var(--ak-cream));
}
.ak-sec-warm {
  padding: 80px 24px;
  background: var(--section-bg, var(--ak-cream-2));
}
.ak-wrap {
  max-width: 1200px;
  margin: 0 auto;
}
.ak-label {
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: var(--ak-gold);
  margin-bottom: 10px;
}
.ak-title {
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
  font-size: clamp(2rem, 3.8vw, 3rem);
  line-height: 1.12;
  font-weight: 500;
  color: var(--heading-color, var(--ak-espresso));
  margin: 0 0 14px;
}
.ak-title em {
  font-style: italic;
  color: var(--ak-gold);
}
.ak-grid-3 {
  display: grid;
  grid-template-columns: repeat(var(--grid-cols-lg, 3), minmax(0, 1fr));
  gap: var(--grid-gap, 22px);
}
@media (max-width: 900px) {
  .ak-grid-3 { grid-template-columns: repeat(var(--grid-cols-md, 2), minmax(0, 1fr)); }
}
@media (max-width: 600px) {
  .ak-grid-3 { grid-template-columns: repeat(var(--grid-cols-sm, 1), minmax(0, 1fr)); }
}
.ak-card {
  background: var(--card-bg, #ffffff);
  border: 1px solid var(--card-border, rgba(28, 18, 8, 0.08));
  border-radius: var(--card-radius, 16px);
  padding: 24px;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}
.ak-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 38px rgba(28, 18, 8, 0.08);
}
.ak-ftr {
  background: var(--section-bg, #120b05);
  color: #f5efe0;
  padding: 64px 24px 36px;
}
.ak-ftr-grid {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr;
  gap: 40px;
  padding-bottom: 32px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}
@media (max-width: 768px) {
  .ak-ftr-grid { grid-template-columns: 1fr; }
}
.ak-ftr a, .ak-ftr span {
  display: block;
  font-size: 14px;
  line-height: 1.8;
  color: rgba(245, 239, 224, 0.78);
  text-decoration: none;
}
.ak-ftr a:hover { color: var(--ak-gold-light); }
`;
function StyleTag5() {
  return /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(StyleOnce, { id: "landing-ui-antera-styles", css: AK_CSS });
}
function AnteraHeader(props) {
  const brandName = props.brandName || "AnTeRa Kitchen & Bar";
  const baseLinks = Array.isArray(props.navLinks) ? props.navLinks : [
    { label: "Why Direct", href: "#why" },
    { label: "Menu", href: "#menu" },
    { label: "Reviews", href: "#reviews" }
  ];
  const navLinks = appendBookingLinks(baseLinks, props);
  return /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("nav", { className: "ak-scope ak-nav", children: [
    /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(StyleTag5, {}),
    /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("div", { className: "ak-nav-inner", children: [
      /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("a", { href: props.homeUrl || "#top", className: "ak-brand", children: [
        props.logoUrl && /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("img", { src: props.logoUrl, alt: brandName }),
        /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("span", { className: "ak-brand-name", children: brandName })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("div", { className: "ak-links", children: navLinks.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("a", { href: l.href || "#", children: l.label }, i)) }),
      /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("a", { href: props.ctaUrl || "#menu", className: "ak-btn", children: [
        props.ctaText || "Order Direct",
        " \u2192"
      ] })
    ] })
  ] });
}
function AnteraHero(props) {
  const headline = String(props.headline || "Authentic Telugu\nCraft & Kitchen.");
  const lines = headline.split(/\r?\n|\\n/);
  return /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("section", { className: "ak-scope ak-hero", children: [
    /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(StyleTag5, {}),
    /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("div", { className: "ak-hero-inner", children: [
      /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("div", { className: "ak-badge", children: [
          /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("span", { className: "ak-pulse" }),
          /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("span", { children: props.eyebrow || "Direct Kitchen Ordering" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("h1", { className: "ak-hero-h", children: lines.map((line, i) => /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)(import_react14.default.Fragment, { children: [
          i === 0 ? /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("em", { children: line }) : line,
          i < lines.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("br", {})
        ] }, i)) }),
        /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("p", { className: "ak-hero-sub", children: props.subline || "Freshly cooked regional classics delivered straight from our kitchen to your table." }),
        /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("a", { href: props.ctaUrl || "#menu", className: "ak-btn", children: [
          props.ctaText || "Explore Menu",
          " \u2192"
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("div", { className: "ak-hero-card", children: [
        props.heroImage ? /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("img", { src: props.heroImage, alt: props.cardName || "Signature Dish" }) : /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("div", { style: { aspectRatio: "4/3", background: "linear-gradient(135deg, #2a1a0c, #5c3a1a)" } }),
        /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("div", { className: "ak-hero-card-body", children: [
          /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("div", { className: "ak-serif", style: { fontSize: "22px", fontWeight: 600, color: "#1c1208" }, children: props.cardName || "AnTeRa Signature Kitchen" }),
          /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("div", { style: { fontSize: "13.5px", color: "#6c5b49", marginTop: "4px" }, children: props.cardTagline || "Zero platform markups \xB7 Freshly packed" })
        ] })
      ] })
    ] })
  ] });
}
function AnteraWhy(props) {
  const items = Array.isArray(props.items) ? props.items : [
    { icon: "\u2728", title: "Zero Commission Fees", description: "Every rupee goes to fresh ingredients and our kitchen team." },
    { icon: "\u{1F525}", title: "Cooked to Order", description: "Prepared only after you place your order \u2014 never sitting on a shelf." },
    { icon: "\u{1F6F5}", title: "30\u201340 Min Delivery", description: "Dedicated kitchen dispatch straight to your doorstep." }
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("section", { className: "ak-scope ak-sec-warm", id: "why", children: [
    /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(StyleTag5, {}),
    /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("div", { className: "ak-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("div", { style: { maxWidth: "640px", marginBottom: "40px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("div", { className: "ak-label", children: props.label || "Why Order Direct" }),
        /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("h2", { className: "ak-title", children: props.title || "Skip the middleman." }),
        props.body && /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("p", { style: { fontSize: "15.5px", lineHeight: 1.65, color: "var(--body-color, #6c5b49)" }, children: props.body })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("div", { className: "ak-grid-3", children: items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("div", { className: "ak-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("div", { style: { fontSize: "26px", marginBottom: "12px" }, children: item.icon || "\u2726" }),
        /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("h3", { className: "ak-serif", style: { fontSize: "22px", fontWeight: 600, margin: "0 0 8px", color: "var(--heading-color, #1c1208)" }, children: item.title }),
        /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("p", { style: { fontSize: "14px", lineHeight: 1.6, margin: 0, color: "var(--body-color, #6c5b49)" }, children: item.description })
      ] }, idx)) })
    ] })
  ] });
}
function AnteraMenu(props) {
  const items = Array.isArray(props.items) ? props.items : [
    { name: "Raju Gari Kodi Pulao", price: "\u20B9395", category: "Pulao", veg: false, description: "Fragrant seeraga samba rice cooked with spiced country chicken." },
    { name: "Avakaya Paneer Tikka", price: "\u20B9325", category: "Starters", veg: true, description: "Char-grilled cottage cheese glazed with house mango pickle spice." },
    { name: "Natu Kodi Fry", price: "\u20B9410", category: "Starters", veg: false, description: "Slow-roasted country chicken with curry leaves and cracked pepper." }
  ];
  const categories = [
    "All",
    ...Array.from(
      new Set(
        items.map((i) => i.category).filter((c) => typeof c === "string" && c.trim().length > 0)
      )
    )
  ];
  const [activeCat, setActiveCat] = (0, import_react14.useState)("All");
  const visible = activeCat === "All" ? items : items.filter((i) => i.category === activeCat);
  return /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("section", { className: "ak-scope ak-sec", id: "menu", children: [
    /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(StyleTag5, {}),
    /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("div", { className: "ak-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "16px", marginBottom: "36px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("div", { className: "ak-label", children: props.label || "Signature Menu" }),
          /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("h2", { className: "ak-title", style: { marginBottom: 0 }, children: props.title || "Kitchen Favorites" })
        ] }),
        categories.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("div", { style: { display: "flex", gap: "8px", flexWrap: "wrap" }, children: categories.map((cat) => /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(
          "button",
          {
            type: "button",
            "aria-pressed": activeCat === cat,
            onClick: () => setActiveCat(cat),
            style: {
              padding: "7px 14px",
              borderRadius: "var(--radius-button, 999px)",
              fontSize: "12.5px",
              fontWeight: 600,
              cursor: "pointer",
              border: "1px solid rgba(180, 123, 43, 0.35)",
              background: activeCat === cat ? "var(--ak-primary)" : "transparent",
              color: activeCat === cat ? "var(--ak-cream)" : "var(--ak-espresso)"
            },
            children: cat
          },
          cat
        )) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("div", { className: "ak-grid-3", children: visible.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("div", { className: "ak-card", children: [
        item.image && /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(
          "img",
          {
            src: item.image,
            alt: item.name,
            style: { width: "100%", aspectRatio: "4/3", objectFit: "cover", borderRadius: "10px", marginBottom: "14px" },
            loading: "lazy"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "8px", marginBottom: "6px" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("h3", { className: "ak-serif", style: { fontSize: "21px", fontWeight: 600, margin: 0, color: "var(--heading-color, #1c1208)" }, children: item.name }),
          item.price && /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("span", { style: { fontWeight: 700, fontSize: "14px", color: "#b47b2b" }, children: item.price })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("p", { style: { fontSize: "13.5px", lineHeight: 1.55, color: "var(--body-color, #6c5b49)", margin: 0 }, children: item.description })
      ] }, idx)) })
    ] })
  ] });
}
function AnteraTestimonials(props) {
  const list = Array.isArray(props.testimonials) ? props.testimonials : [
    { text: "Best Telugu fine dining in Jubilee Hills \u2014 the pulao is unmatched.", author: "Srinivas K.", role: "Regular Guest", stars: 5 },
    { text: "Direct ordering was fast and the food arrived piping hot.", author: "Ananya M.", role: "Verified Order", stars: 5 },
    { text: "Warm hospitality and bold coastal flavors every single visit.", author: "Rahul D.", role: "Local Guide", stars: 5 }
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("section", { className: "ak-scope ak-sec-warm", id: "reviews", children: [
    /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(StyleTag5, {}),
    /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("div", { className: "ak-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("div", { style: { textAlign: "center", marginBottom: "40px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("div", { className: "ak-label", children: props.label || "Guest Reviews" }),
        /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("h2", { className: "ak-title", children: [
          "What our guests ",
          /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("em", { children: "say." })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("div", { className: "ak-grid-3", children: list.map((t, idx) => /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("div", { className: "ak-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("div", { style: { fontSize: "14px", color: "var(--ak-gold)", marginBottom: "10px" }, children: "\u2605".repeat(clampStars(t.stars)) }),
        /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("p", { style: { fontSize: "14.5px", lineHeight: 1.65, color: "var(--body-color, #1c1208)", margin: "0 0 16px" }, children: [
          "\u201C",
          t.text || t.quote,
          "\u201D"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("div", { style: { fontSize: "13px", fontWeight: 700, color: "#1c1208" }, children: t.author || t.name }),
        t.role && /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("div", { style: { fontSize: "12px", color: "#6c5b49" }, children: t.role })
      ] }, idx)) })
    ] })
  ] });
}
function AnteraFooter(props) {
  const brandName = props.brandName || "AnTeRa Kitchen & Bar";
  const baseLinks = Array.isArray(props.navLinks) ? props.navLinks : [
    { label: "Why Direct", href: "#why" },
    { label: "Menu", href: "#menu" },
    { label: "Reviews", href: "#reviews" }
  ];
  const navLinks = appendBookingLinks(baseLinks, props);
  return /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("footer", { className: "ak-scope ak-ftr", children: [
    /* @__PURE__ */ (0, import_jsx_runtime33.jsx)(StyleTag5, {}),
    /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("div", { className: "ak-ftr-grid", children: [
      /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("div", { className: "ak-serif", style: { fontSize: "26px", color: "#fdfaf3", marginBottom: "10px" }, children: brandName }),
        /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("p", { style: { fontSize: "14px", lineHeight: 1.65, color: "rgba(245, 239, 224, 0.72)", maxWidth: "340px" }, children: props.tagline || "Fresh food, zero commission, kitchen to doorstep." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("div", { style: { fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#d6a456", fontWeight: 700, marginBottom: "12px" }, children: "Explore" }),
        navLinks.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("a", { href: l.href || "#", children: l.label }, i))
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("div", { style: { fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#d6a456", fontWeight: 700, marginBottom: "12px" }, children: "Contact" }),
        props.address && /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("span", { children: props.address }),
        props.hours && /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("span", { children: props.hours }),
        props.phone && /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("a", { href: `tel:${props.phone}`, children: props.phone }),
        props.email && /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("a", { href: `mailto:${props.email}`, children: props.email })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime33.jsxs)("div", { style: { maxWidth: "1200px", margin: "20px auto 0", fontSize: "12px", color: "rgba(245, 239, 224, 0.5)", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("span", { suppressHydrationWarning: true, children: props.copyright || `\xA9 ${(/* @__PURE__ */ new Date()).getFullYear()} ${brandName}. All rights reserved.` }),
      /* @__PURE__ */ (0, import_jsx_runtime33.jsx)("span", { children: "Powered by Directoo" })
    ] })
  ] });
}

// src/components/antera-header/index.tsx
var import_jsx_runtime34 = require("react/jsx-runtime");
function Component(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime34.jsx)(AnteraHeader, { ...props });
}

// src/components/antera-hero/index.tsx
var import_jsx_runtime35 = require("react/jsx-runtime");
function Component2(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime35.jsx)(AnteraHero, { ...props });
}

// src/components/antera-why/index.tsx
var import_jsx_runtime36 = require("react/jsx-runtime");
function Component3(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime36.jsx)(AnteraWhy, { ...props });
}

// src/components/antera-menu/index.tsx
var import_jsx_runtime37 = require("react/jsx-runtime");
function Component4(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime37.jsx)(AnteraMenu, { ...props });
}

// src/components/antera-testimonials/index.tsx
var import_jsx_runtime38 = require("react/jsx-runtime");
function Component5(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime38.jsx)(AnteraTestimonials, { ...props });
}

// src/components/antera-footer/index.tsx
var import_jsx_runtime39 = require("react/jsx-runtime");
function Component6(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime39.jsx)(AnteraFooter, { ...props });
}

// src/entries/themes/antera.ts
var AnteraHeader2 = withStyleProps(Component, "AnteraHeader");
var AnteraHero2 = withStyleProps(Component2, "AnteraHero");
var AnteraWhy2 = withStyleProps(Component3, "AnteraWhy");
var AnteraMenu2 = withStyleProps(Component4, "AnteraMenu");
var AnteraTestimonials2 = withStyleProps(Component5, "AnteraTestimonials");
var AnteraFooter2 = withStyleProps(Component6, "AnteraFooter");

// src/shared/flagships/saffronEmber.tsx
var import_react15 = __toESM(require("react"), 1);
var import_jsx_runtime40 = require("react/jsx-runtime");
function clampStars2(stars) {
  const num = Number(stars ?? 5);
  if (!Number.isFinite(num)) return 5;
  return Math.max(0, Math.min(5, Math.round(num)));
}
var SE_CSS = `
.se-scope {
  --se-obsidian: var(--brand-bg, #0b0a09);
  --se-charcoal: var(--brand-surface, #141210);
  --se-amber: var(--brand-primary, #e5a93c);
  --se-ivory: var(--brand-text, #f8f4ec);
  --se-muted: var(--brand-muted, rgba(248, 244, 236, 0.68));
  font-family: var(--font-body, 'Inter', system-ui, sans-serif);
  color: var(--body-color, var(--se-ivory));
}
.se-serif {
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
}
.se-nav {
  background: var(--section-bg, rgba(11, 10, 9, 0.92));
  backdrop-filter: blur(14px);
  border-bottom: 1px solid rgba(229, 169, 60, 0.16);
  padding: 14px 24px;
}
.se-nav-inner {
  max-width: 1220px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}
.se-brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  color: var(--se-ivory);
}
.se-mark {
  width: 38px;
  height: 38px;
  flex-shrink: 0;
  border-radius: 999px;
  border: 1px solid rgba(229, 169, 60, 0.55);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
  font-size: 20px;
  color: var(--se-amber);
}
.se-links {
  display: flex;
  align-items: center;
  gap: 28px;
}
.se-links a {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  text-decoration: none;
  color: var(--se-muted);
  transition: color 0.2s ease;
}
.se-links a:hover { color: var(--se-amber); }
@media (max-width: 820px) {
  .se-links { display: none; }
}
.se-btn-gold {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 22px;
  border-radius: var(--btn-radius, 999px);
  background: var(--btn-bg, var(--se-amber));
  color: var(--btn-text, #14100b);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  text-decoration: none;
  white-space: nowrap;
  flex-shrink: 0;
  transition: transform 0.2s ease, filter 0.2s ease;
}
.se-burger {
  display: none;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  border: 1px solid rgba(229, 169, 60, 0.35);
  background: transparent;
  color: var(--se-ivory);
  font-size: 18px;
  cursor: pointer;
  flex-shrink: 0;
}
.se-mobile-nav {
  display: none;
  flex-direction: column;
  gap: 10px;
  padding: 12px 0 4px;
  border-top: 1px solid rgba(229, 169, 60, 0.16);
  margin-top: 12px;
}
.se-mobile-nav a {
  color: var(--se-ivory);
  text-decoration: none;
  font-size: 13px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  padding: 4px 0;
}
@media (max-width: 820px) {
  .se-burger { display: inline-flex; }
  .se-mobile-nav.is-open { display: flex; }
}
.se-btn-gold:hover {
  transform: translateY(-1px);
  filter: brightness(1.08);
}
.se-btn-ghost {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 24px;
  border-radius: var(--btn-radius, 999px);
  background: transparent;
  color: var(--se-ivory);
  border: 1px solid rgba(248, 244, 236, 0.24);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  text-decoration: none;
  transition: border-color 0.2s ease, color 0.2s ease;
}
.se-btn-ghost:hover {
  border-color: var(--se-amber);
  color: var(--se-amber);
}
.se-hero {
  position: relative;
  padding: 52px 24px 60px;
  background: var(--section-bg, radial-gradient(circle at 75% 25%, rgba(229, 169, 60, 0.14) 0%, #0b0a09 62%));
  overflow: hidden;
}
.se-hero-grid {
  max-width: 1220px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  align-items: center;
  gap: 48px;
}
@media (max-width: 900px) {
  .se-hero-grid { grid-template-columns: 1fr; }
}
.se-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--se-amber);
  margin-bottom: 18px;
}
.se-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  background: var(--se-amber);
}
.se-hero-h {
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
  font-size: clamp(2.6rem, 5.4vw, 4.7rem);
  line-height: 1.03;
  font-weight: 500;
  color: var(--heading-color, var(--se-ivory));
  margin: 0 0 20px;
}
.se-hero-h em {
  font-style: italic;
  color: var(--se-amber);
}
.se-hero-sub {
  font-size: 16px;
  line-height: 1.65;
  color: var(--body-color, var(--se-muted));
  max-width: 520px;
  margin: 0 0 28px;
}
.se-stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  margin-top: 34px;
  padding-top: 24px;
  border-top: 1px solid rgba(248, 244, 236, 0.12);
}
.se-stat-val {
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
  font-size: 28px;
  font-weight: 600;
  color: var(--se-amber);
}
.se-stat-lbl {
  font-size: 11.5px;
  color: var(--se-muted);
  text-transform: uppercase;
  letter-spacing: 0.1em;
}
.se-frame {
  position: relative;
  border-radius: var(--card-radius, 22px);
  overflow: hidden;
  border: 1px solid rgba(229, 169, 60, 0.3);
  background: #141210;
  box-shadow: 0 28px 70px rgba(0, 0, 0, 0.55);
}
.se-frame img {
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  display: block;
}
.se-sec {
  padding: 84px 24px;
  background: var(--section-bg, var(--se-obsidian));
}
.se-sec-alt {
  padding: 84px 24px;
  background: var(--section-bg, #11100e);
  border-top: 1px solid rgba(248, 244, 236, 0.06);
  border-bottom: 1px solid rgba(248, 244, 236, 0.06);
}
.se-wrap {
  max-width: 1220px;
  margin: 0 auto;
}
.se-title {
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
  font-size: clamp(2rem, 3.8vw, 3.1rem);
  line-height: 1.1;
  font-weight: 500;
  color: var(--heading-color, var(--se-ivory));
  margin: 0 0 14px;
}
.se-grid-3 {
  display: grid;
  grid-template-columns: repeat(var(--grid-cols-lg, 3), minmax(0, 1fr));
  gap: var(--grid-gap, 22px);
}
@media (max-width: 900px) {
  .se-grid-3 { grid-template-columns: repeat(var(--grid-cols-md, 2), minmax(0, 1fr)); }
}
@media (max-width: 600px) {
  .se-grid-3 { grid-template-columns: repeat(var(--grid-cols-sm, 1), minmax(0, 1fr)); }
}
.se-card {
  background: var(--card-bg, var(--se-charcoal));
  border: 1px solid var(--card-border, rgba(248, 244, 236, 0.1));
  border-radius: var(--card-radius, 18px);
  padding: 24px;
  transition: transform 0.25s ease, border-color 0.25s ease;
}
.se-card:hover {
  transform: translateY(-4px);
  border-color: rgba(229, 169, 60, 0.45);
}
.se-ftr {
  background: var(--section-bg, #070605);
  color: var(--se-ivory);
  padding: 64px 24px 36px;
  border-top: 1px solid rgba(229, 169, 60, 0.18);
}
.se-ftr-grid {
  max-width: 1220px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr;
  gap: 40px;
  padding-bottom: 32px;
  border-bottom: 1px solid rgba(248, 244, 236, 0.08);
}
@media (max-width: 768px) {
  .se-ftr-grid { grid-template-columns: 1fr; }
}
.se-ftr a, .se-ftr span {
  display: block;
  font-size: 14px;
  line-height: 1.85;
  color: var(--se-muted);
  text-decoration: none;
}
.se-ftr a:hover { color: var(--se-amber); }
`;
function StyleTag6() {
  return /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(StyleOnce, { id: "landing-ui-saffron-ember-styles", css: SE_CSS });
}
function SaffronEmberHeader(props) {
  const [menuOpen, setMenuOpen] = (0, import_react15.useState)(false);
  const brandName = props.brandName || "Saffron & Ember";
  const baseLinks = Array.isArray(props.navLinks) ? props.navLinks : [
    { label: "Philosophy", href: "#why" },
    { label: "Menu", href: "#menu" },
    { label: "Reviews", href: "#reviews" }
  ];
  const navLinks = appendBookingLinks(baseLinks, props);
  return /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("header", { className: "se-scope se-nav", children: [
    /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(StyleTag6, {}),
    /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("div", { className: "se-nav-inner", children: [
      /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("a", { href: props.homeUrl || "#top", className: "se-brand", children: [
        props.logoUrl ? /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("img", { src: props.logoUrl, alt: brandName, style: { height: "38px", objectFit: "contain" } }) : /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("div", { className: "se-mark", children: brandName.charAt(0) }),
        /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("div", { className: "se-serif", style: { fontSize: "21px", fontWeight: 600 }, children: brandName }),
          props.brandSub && /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("div", { style: { fontSize: "10.5px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#e5a93c" }, children: props.brandSub })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("div", { className: "se-links", children: navLinks.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("a", { href: l.href || "#", children: l.label }, i)) }),
      /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("div", { style: { display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("a", { href: props.ctaUrl || "#menu", className: "se-btn-gold", children: [
          props.ctaText || "Order Direct",
          " \u2192"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(
          "button",
          {
            type: "button",
            className: "se-burger",
            "aria-label": "Toggle navigation",
            "aria-expanded": menuOpen,
            onClick: () => setMenuOpen((v) => !v),
            children: menuOpen ? "\u2715" : "\u2630"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("nav", { className: `se-mobile-nav ${menuOpen ? "is-open" : ""}`, "aria-label": "Mobile navigation", children: navLinks.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("a", { href: l.href || "#", onClick: () => setMenuOpen(false), children: l.label }, i)) })
  ] });
}
function SaffronEmberHero(props) {
  const frameRef = (0, import_react15.useRef)(null);
  const headline = String(props.headline || "Fire, Smoke &\nSaffron Craft.");
  const lines = headline.split(/\r?\n|\\n/);
  return /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)(
    "section",
    {
      className: "se-scope se-hero",
      onMouseMove: (e) => {
        if (!frameRef.current) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 12;
        frameRef.current.style.transform = `perspective(1200px) rotateY(${(x * 0.55).toFixed(2)}deg) rotateX(${(-y * 0.55).toFixed(2)}deg)`;
      },
      onMouseLeave: () => {
        if (frameRef.current) {
          frameRef.current.style.transform = "perspective(1200px) rotateY(0deg) rotateX(0deg)";
        }
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(StyleTag6, {}),
        /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("div", { className: "se-hero-grid", children: [
          /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("div", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("div", { className: "se-eyebrow", children: [
              /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("span", { className: "se-dot" }),
              /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("span", { children: props.eyebrow || "Wood-Fired Hearth \xB7 Fine Dining" })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("h1", { className: "se-hero-h", children: lines.map((line, i) => /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)(import_react15.default.Fragment, { children: [
              i === 1 ? /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("em", { children: line }) : line,
              i < lines.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("br", {})
            ] }, i)) }),
            /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("p", { className: "se-hero-sub", children: props.subline || "Slow-fermented doughs, live oak embers, and hand-ground spices served directly from our hearth." }),
            /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("div", { style: { display: "flex", gap: "14px", flexWrap: "wrap" }, children: [
              /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("a", { href: props.ctaUrl || "#menu", className: "se-btn-gold", children: [
                props.ctaText || "Explore the Menu",
                " \u2192"
              ] }),
              props.secondaryCtaText && /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("a", { href: props.secondaryCtaUrl || "#why", className: "se-btn-ghost", children: props.secondaryCtaText })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("div", { className: "se-stats", children: [
              /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("div", { className: "se-stat-val", children: props.stat1Value || "48hr" }),
                /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("div", { className: "se-stat-lbl", children: props.stat1Label || "Cold Fermentation" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("div", { className: "se-stat-val", children: props.stat2Value || "450\xB0C" }),
                /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("div", { className: "se-stat-lbl", children: props.stat2Label || "Live Oak Hearth" })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("div", { children: [
                /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("div", { className: "se-stat-val", children: props.stat3Value || "4.9\u2605" }),
                /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("div", { className: "se-stat-lbl", children: props.stat3Label || "Guest Rating" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(
            "div",
            {
              ref: frameRef,
              className: "se-frame",
              style: {
                transform: "perspective(1200px) rotateY(0deg) rotateX(0deg)",
                transition: "transform 0.2s ease-out"
              },
              children: /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(
                "img",
                {
                  src: props.heroImage || "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=85",
                  alt: props.eyebrow || "Saffron & Ember"
                }
              )
            }
          )
        ] })
      ]
    }
  );
}
function SaffronEmberWhy(props) {
  const items = Array.isArray(props.items) ? props.items : [
    { icon: "01", title: "Live Oak Embers", description: "Every protein and flatbread is kissed by seasoned hardwood fire." },
    { icon: "02", title: "Saffron & Whole Spice", description: "Single-origin Kashmiri saffron steeped daily in warm clarified butter." },
    { icon: "03", title: "Zero Platform Markup", description: "Direct kitchen dispatch guarantees peak temperature and fair pricing." }
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("section", { className: "se-scope se-sec", id: "why", children: [
    /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(StyleTag6, {}),
    /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("div", { className: "se-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("div", { style: { maxWidth: "640px", marginBottom: "44px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("div", { className: "se-eyebrow", children: [
          /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("span", { className: "se-dot" }),
          /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("span", { children: props.label || "Our Philosophy" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("h2", { className: "se-title", children: props.title || "Crafted over live fire." }),
        props.body && /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("p", { style: { fontSize: "15.5px", lineHeight: 1.65, color: "var(--body-color, rgba(248,244,236,0.68))" }, children: props.body })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("div", { className: "se-grid-3", children: items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("div", { className: "se-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("div", { style: { fontSize: "12px", fontWeight: 700, letterSpacing: "0.2em", color: "#e5a93c", marginBottom: "12px" }, children: item.icon || `0${idx + 1}` }),
        /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("h3", { className: "se-serif", style: { fontSize: "23px", fontWeight: 600, margin: "0 0 8px", color: "var(--heading-color, #f8f4ec)" }, children: item.title }),
        /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("p", { style: { fontSize: "14px", lineHeight: 1.65, margin: 0, color: "var(--body-color, rgba(248,244,236,0.68))" }, children: item.description })
      ] }, idx)) })
    ] })
  ] });
}
function SaffronEmberMenu(props) {
  const items = Array.isArray(props.items) ? props.items : [
    { name: "Smoked Saffron Lamb Chops", category: "Hearth", price: "\u20B9780", description: "48-hour marinated lamb rack finished over glowing oak embers." },
    { name: "Charred Burrata Kulcha", category: "Breads", price: "\u20B9440", description: "Blistered sourdough flatbread topped with truffle oil and chili." },
    { name: "Ember-Roasted Cauliflower", category: "Plates", price: "\u20B9390", description: "Tahini saffron glaze, toasted pine nuts, and pomegranate." }
  ];
  const categories = [
    "All",
    ...Array.from(
      new Set(
        items.map((i) => i.category).filter((c) => typeof c === "string" && c.trim().length > 0)
      )
    )
  ];
  const [cat, setCat] = (0, import_react15.useState)("All");
  const filtered = cat === "All" ? items : items.filter((i) => i.category === cat);
  return /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("section", { className: "se-scope se-sec-alt", id: "menu", children: [
    /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(StyleTag6, {}),
    /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("div", { className: "se-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "16px", marginBottom: "40px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("div", { className: "se-eyebrow", children: [
            /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("span", { className: "se-dot" }),
            /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("span", { children: props.label || "Tasting & Hearth Menu" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("h2", { className: "se-title", style: { marginBottom: 0 }, children: props.title || "From the Live Hearth" })
        ] }),
        categories.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("div", { style: { display: "flex", gap: "8px", flexWrap: "wrap" }, children: categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(
          "button",
          {
            type: "button",
            "aria-pressed": cat === c,
            onClick: () => setCat(c),
            style: {
              padding: "7px 14px",
              borderRadius: "var(--radius-button, 999px)",
              fontSize: "12px",
              fontWeight: 600,
              cursor: "pointer",
              border: "1px solid rgba(229, 169, 60, 0.35)",
              background: cat === c ? "var(--se-amber)" : "transparent",
              color: cat === c ? "#14100b" : "var(--se-ivory)"
            },
            children: c
          },
          c
        )) })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("div", { className: "se-grid-3", children: filtered.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("div", { className: "se-card", children: [
        item.image && /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(
          "img",
          {
            src: item.image,
            alt: item.name,
            style: { width: "100%", aspectRatio: "4/3", objectFit: "cover", borderRadius: "12px", marginBottom: "14px" },
            loading: "lazy"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "8px", marginBottom: "8px" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("h3", { className: "se-serif", style: { fontSize: "22px", fontWeight: 600, margin: 0, color: "var(--heading-color, #f8f4ec)" }, children: item.name }),
          item.price && /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("span", { style: { color: "#e5a93c", fontWeight: 700, fontSize: "14px" }, children: item.price })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("p", { style: { fontSize: "13.5px", lineHeight: 1.6, margin: 0, color: "var(--body-color, rgba(248,244,236,0.68))" }, children: item.description })
      ] }, idx)) })
    ] })
  ] });
}
function SaffronEmberTestimonials(props) {
  const list = Array.isArray(props.testimonials) ? props.testimonials : [
    { text: "The smoky depth in every dish feels like an open-fire tasting room.", author: "Aarav V.", role: "Dining Critic", stars: 5 },
    { text: "Obsidian ambiance, attentive pacing, and extraordinary lamb chops.", author: "Neha R.", role: "Verified Guest", stars: 5 },
    { text: "Easily one of the finest wood-fired menus in the city.", author: "Dev K.", role: "Local Guide", stars: 5 }
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("section", { className: "se-scope se-sec", id: "reviews", children: [
    /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(StyleTag6, {}),
    /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("div", { className: "se-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("div", { style: { textAlign: "center", marginBottom: "44px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("div", { className: "se-eyebrow", style: { justifyContent: "center" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("span", { className: "se-dot" }),
          /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("span", { children: props.label || "Guest Impressions" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("h2", { className: "se-title", children: "Voices around the hearth." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("div", { className: "se-grid-3", children: list.map((t, idx) => /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("div", { className: "se-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("div", { style: { fontSize: "14px", color: "var(--se-amber)", marginBottom: "12px" }, children: "\u2605".repeat(clampStars2(t.stars)) }),
        /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("p", { style: { fontSize: "14.5px", lineHeight: 1.65, margin: "0 0 16px", color: "var(--body-color, #f8f4ec)" }, children: [
          "\u201C",
          t.text || t.quote,
          "\u201D"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("div", { style: { fontSize: "13px", fontWeight: 700, color: "#e5a93c" }, children: t.author || t.name }),
        t.role && /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("div", { style: { fontSize: "12px", color: "rgba(248,244,236,0.56)" }, children: t.role })
      ] }, idx)) })
    ] })
  ] });
}
function SaffronEmberFooter(props) {
  const brandName = props.brandName || "Saffron & Ember";
  const baseLinks = Array.isArray(props.navLinks) ? props.navLinks : [
    { label: "Philosophy", href: "#why" },
    { label: "Menu", href: "#menu" },
    { label: "Reviews", href: "#reviews" }
  ];
  const navLinks = appendBookingLinks(baseLinks, props);
  return /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("footer", { className: "se-scope se-ftr", children: [
    /* @__PURE__ */ (0, import_jsx_runtime40.jsx)(StyleTag6, {}),
    /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("div", { className: "se-ftr-grid", children: [
      /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("div", { className: "se-serif", style: { fontSize: "26px", color: "#f8f4ec", marginBottom: "10px" }, children: brandName }),
        /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("p", { style: { fontSize: "14px", lineHeight: 1.65, color: "rgba(248,244,236,0.68)", maxWidth: "340px" }, children: props.tagline || "Wood-fired culinary craft & artisanal Indian dining." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("div", { style: { fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#e5a93c", fontWeight: 700, marginBottom: "12px" }, children: "Navigate" }),
        navLinks.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("a", { href: l.href || "#", children: l.label }, i))
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("div", { style: { fontSize: "11px", letterSpacing: "0.18em", textTransform: "uppercase", color: "#e5a93c", fontWeight: 700, marginBottom: "12px" }, children: "Reservations" }),
        props.address && /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("span", { children: props.address }),
        props.hours && /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("span", { children: props.hours }),
        props.phone && /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("a", { href: `tel:${props.phone}`, children: props.phone }),
        props.email && /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("a", { href: `mailto:${props.email}`, children: props.email })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime40.jsxs)("div", { style: { maxWidth: "1220px", margin: "20px auto 0", fontSize: "12px", color: "rgba(248,244,236,0.48)", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("span", { suppressHydrationWarning: true, children: String(props.copyright || `\xA9 ${(/* @__PURE__ */ new Date()).getFullYear()} ${brandName}. All rights reserved.`).replace(/Â©/g, "\xA9") }),
      /* @__PURE__ */ (0, import_jsx_runtime40.jsx)("span", { children: "Powered by Directoo" })
    ] })
  ] });
}

// src/components/saffron-ember-header/index.tsx
var import_jsx_runtime41 = require("react/jsx-runtime");
function Component7(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime41.jsx)(SaffronEmberHeader, { ...props });
}

// src/components/saffron-ember-hero/index.tsx
var import_jsx_runtime42 = require("react/jsx-runtime");
function Component8(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime42.jsx)(SaffronEmberHero, { ...props });
}

// src/components/saffron-ember-why/index.tsx
var import_jsx_runtime43 = require("react/jsx-runtime");
function Component9(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime43.jsx)(SaffronEmberWhy, { ...props });
}

// src/components/saffron-ember-menu/index.tsx
var import_jsx_runtime44 = require("react/jsx-runtime");
function Component10(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime44.jsx)(SaffronEmberMenu, { ...props });
}

// src/components/saffron-ember-testimonials/index.tsx
var import_jsx_runtime45 = require("react/jsx-runtime");
function Component11(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime45.jsx)(SaffronEmberTestimonials, { ...props });
}

// src/components/saffron-ember-footer/index.tsx
var import_jsx_runtime46 = require("react/jsx-runtime");
function Component12(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime46.jsx)(SaffronEmberFooter, { ...props });
}

// src/entries/themes/saffron-ember.ts
var SaffronEmberHeader2 = withStyleProps(Component7, "SaffronEmberHeader");
var SaffronEmberHero2 = withStyleProps(Component8, "SaffronEmberHero");
var SaffronEmberWhy2 = withStyleProps(Component9, "SaffronEmberWhy");
var SaffronEmberMenu2 = withStyleProps(Component10, "SaffronEmberMenu");
var SaffronEmberTestimonials2 = withStyleProps(Component11, "SaffronEmberTestimonials");
var SaffronEmberFooter2 = withStyleProps(Component12, "SaffronEmberFooter");

// src/shared/flagships/kalingapatnam.tsx
var import_react16 = __toESM(require("react"), 1);
var import_jsx_runtime47 = require("react/jsx-runtime");
var KP_CSS = `
.kp-scope {
  --kp-maroon: var(--brand-primary, #4a0e14);
  --kp-maroon-deep: color-mix(in srgb, var(--brand-primary, #4a0e14) 58%, #000000 42%);
  --kp-ivory: var(--brand-bg, #fbf7ee);
  --kp-ivory-2: color-mix(in srgb, var(--brand-bg, #fbf7ee) 92%, var(--brand-accent, #c89d54) 8%);
  --kp-gold: var(--brand-accent, #c89d54);
  --kp-gold-soft: rgba(200, 157, 84, 0.28);
  --kp-ink: var(--brand-text, #1f1410);
  --kp-muted: var(--brand-muted, #6b564a);
  font-family: var(--font-body, 'Plus Jakarta Sans', system-ui, sans-serif);
  color: var(--body-color, var(--kp-ink));
}
.kp-serif {
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
}
.kp-hd {
  background: var(--section-bg, var(--kp-ivory));
  border-bottom: 1px solid rgba(74, 14, 20, 0.14);
  color: var(--heading-color, var(--kp-maroon));
}
.kp-hd-row {
  max-width: 1200px;
  margin: 0 auto;
  padding: 14px 24px 10px;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 16px;
}
.kp-hd-where {
  font-size: 11px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--body-color, var(--kp-muted));
  font-weight: 600;
}
.kp-hd-logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: var(--heading-color, var(--kp-maroon));
}
.kp-hd-logo img {
  width: 40px;
  height: 40px;
  object-fit: contain;
  border-radius: 999px;
}
.kp-hd-brand {
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
  font-size: 24px;
  font-weight: 600;
  letter-spacing: 0.02em;
}
.kp-hd-right {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 14px;
}
.kp-hd-since {
  font-size: 11px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--kp-gold);
  font-weight: 600;
}
.kp-hd-nav {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 28px;
  padding: 10px 24px 14px;
  border-top: 1px solid rgba(74, 14, 20, 0.08);
}
.kp-hd-nav a {
  font-size: 11.5px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  text-decoration: none;
  color: var(--body-color, var(--kp-ink));
  font-weight: 600;
  transition: color 0.2s ease;
}
.kp-hd-nav a:hover {
  color: var(--kp-maroon);
}
.kp-hd-burger {
  display: none;
  background: transparent;
  border: 1px solid rgba(74, 14, 20, 0.25);
  border-radius: 8px;
  padding: 6px 10px;
  font-size: 16px;
  line-height: 1;
  color: var(--heading-color, var(--kp-maroon));
  cursor: pointer;
}
.kp-hd-mobile-drawer {
  display: none;
  padding: 12px 24px 16px;
  border-top: 1px solid rgba(74, 14, 20, 0.08);
  flex-direction: column;
  gap: 10px;
}
.kp-hd-mobile-drawer a {
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  text-decoration: none;
  color: var(--body-color, var(--kp-ink));
  font-weight: 600;
  padding: 6px 0;
}
@media (max-width: 720px) {
  .kp-hd-nav { display: none; }
  .kp-hd-since { display: none; }
  .kp-hd-burger { display: inline-flex; align-items: center; justify-content: center; }
  .kp-hd-mobile-drawer.is-open { display: flex; }
}
.kp-btn-gold {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 22px;
  border-radius: var(--btn-radius, 999px);
  background: var(--btn-bg, var(--kp-gold));
  color: var(--btn-text, #1f1410);
  font-size: 11.5px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  text-decoration: none;
  border: 1px solid rgba(200, 157, 84, 0.6);
  transition: transform 0.2s ease, filter 0.2s ease;
}
.kp-btn-gold:hover {
  transform: translateY(-1px);
  filter: brightness(1.06);
}
.kp-btn-wine {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 26px;
  border-radius: var(--btn-radius, 999px);
  background: var(--btn-bg, var(--kp-maroon));
  color: var(--btn-text, var(--kp-ivory));
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  text-decoration: none;
  transition: transform 0.2s ease, filter 0.2s ease;
}
.kp-btn-wine:hover {
  transform: translateY(-1px);
  filter: brightness(1.12);
}
.kp-hero {
  position: relative;
  min-height: clamp(440px, 64vh, 620px);
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  overflow: hidden;
  padding: 56px 24px;
  background: var(--section-bg, radial-gradient(circle at 50% 30%, #64151e 0%, var(--kp-maroon-deep) 78%));
  color: #fbf7ee;
}
.kp-hero-bg {
  position: absolute;
  inset: 0;
  opacity: 0.34;
  pointer-events: none;
}
.kp-hero-bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.kp-gilt-frame {
  position: absolute;
  inset: 22px;
  border: 1px solid var(--kp-gold-soft);
  pointer-events: none;
}
.kp-gilt-frame::after {
  content: '';
  position: absolute;
  inset: 6px;
  border: 1px solid rgba(200, 157, 84, 0.14);
}
.kp-hero-inner {
  position: relative;
  z-index: 2;
  max-width: 780px;
  margin: 0 auto;
}
.kp-eyebrow {
  font-size: 11.5px;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: var(--kp-gold);
  font-weight: 600;
  margin: 0 0 18px;
}
.kp-hero-h {
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
  font-size: clamp(2.6rem, 6vw, 4.9rem);
  line-height: 1.04;
  font-weight: 500;
  margin: 0 0 22px;
  color: var(--heading-color, #fbf7ee);
}
.kp-hero-h em {
  font-style: italic;
  color: var(--kp-gold);
}
.kp-hero-sub {
  font-size: 16.5px;
  line-height: 1.68;
  color: var(--body-color, rgba(251, 247, 238, 0.84));
  max-width: 560px;
  margin: 0 auto 32px;
}
.kp-sec {
  padding: 80px 24px;
  background: var(--section-bg, var(--kp-ivory));
}
.kp-sec-alt {
  padding: 80px 24px;
  background: var(--section-bg, var(--kp-ivory-2));
}
.kp-wrap {
  max-width: 1180px;
  margin: 0 auto;
}
.kp-sec-head {
  margin-bottom: 44px;
}
.kp-sec-title {
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
  font-size: clamp(2rem, 4vw, 3.1rem);
  line-height: 1.1;
  font-weight: 500;
  color: var(--heading-color, var(--kp-maroon));
  margin: 0 0 12px;
}
.kp-sec-body {
  font-size: 15.5px;
  line-height: 1.65;
  color: var(--body-color, var(--kp-muted));
  max-width: 640px;
  margin: 0;
}
.kp-grid-4 {
  display: grid;
  grid-template-columns: repeat(var(--grid-cols-lg, 4), minmax(0, 1fr));
  gap: var(--grid-gap, 22px);
}
.kp-grid-3 {
  display: grid;
  grid-template-columns: repeat(var(--grid-cols-lg, 3), minmax(0, 1fr));
  gap: var(--grid-gap, 22px);
}
@media (max-width: 960px) {
  .kp-grid-4, .kp-grid-3 {
    grid-template-columns: repeat(var(--grid-cols-md, 2), minmax(0, 1fr));
  }
  .kp-hd-row {
    grid-template-columns: 1fr auto;
  }
  .kp-hd-where { display: none; }
}
@media (max-width: 600px) {
  .kp-grid-4, .kp-grid-3 {
    grid-template-columns: repeat(var(--grid-cols-sm, 1), minmax(0, 1fr));
  }
}
.kp-card {
  background: var(--card-bg, #ffffff);
  border: 1px solid var(--card-border, rgba(74, 14, 20, 0.12));
  border-radius: var(--card-radius, 12px);
  padding: 20px;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}
.kp-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 36px rgba(43, 7, 11, 0.08);
}
.kp-dish-img {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 14px;
  background: #ede4d2;
}
.kp-dish-title {
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
  font-size: 22px;
  font-weight: 600;
  color: var(--heading-color, var(--kp-maroon));
  margin: 0 0 6px;
}
.kp-dish-desc {
  font-size: 13.5px;
  line-height: 1.55;
  color: var(--body-color, var(--kp-muted));
  margin: 0 0 12px;
}
.kp-dish-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  font-weight: 600;
  color: var(--kp-maroon);
}
.kp-dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 999px;
  margin-right: 6px;
  background: #2f7d47;
}
.kp-dot.nv {
  background: #9e2a2b;
}
.kp-quote-hero {
  text-align: center;
  max-width: 780px;
  margin: 0 auto 44px;
}
.kp-quote-hero blockquote {
  font-family: var(--font-heading, 'Cormorant Garamond', Georgia, serif);
  font-size: clamp(1.6rem, 3vw, 2.3rem);
  font-style: italic;
  line-height: 1.35;
  color: var(--heading-color, var(--kp-maroon));
  margin: 0 0 14px;
}
.kp-ftr {
  background: var(--section-bg, #23070a);
  color: #f3ecdc;
  padding: 64px 24px 36px;
  border-top: 2px solid var(--kp-gold);
}
.kp-ftr-grid {
  max-width: 1180px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1.6fr 1fr 1fr;
  gap: 40px;
  padding-bottom: 36px;
  border-bottom: 1px solid rgba(200, 157, 84, 0.22);
}
@media (max-width: 768px) {
  .kp-ftr-grid { grid-template-columns: 1fr; }
}
.kp-ftr-h {
  font-size: 11px;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--kp-gold);
  margin: 0 0 14px;
  font-weight: 700;
}
.kp-ftr a, .kp-ftr span {
  display: block;
  font-size: 14px;
  line-height: 1.8;
  color: rgba(243, 236, 220, 0.8);
  text-decoration: none;
}
.kp-ftr a:hover { color: var(--kp-gold); }
`;
function StyleTag7() {
  return /* @__PURE__ */ (0, import_jsx_runtime47.jsx)(StyleOnce, { id: "landing-ui-kalingapatnam-styles", css: KP_CSS });
}
function KalingapatnamHeader(props) {
  const [menuOpen, setMenuOpen] = (0, import_react16.useState)(false);
  const brandName = props.brandName || "New Kalingapatnam";
  const brandSub = props.brandSub || "Manikonda \xB7 Hyderabad";
  const since = props.since || "Est. 2025";
  const navLinks = Array.isArray(props.navLinks) ? props.navLinks : [
    { label: "Menu", href: "#menu" },
    { label: "Our Story", href: "#why" },
    { label: "Signatures", href: "#menu" },
    { label: "Reviews", href: "#reviews" }
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("header", { className: "kp-scope kp-hd", children: [
    /* @__PURE__ */ (0, import_jsx_runtime47.jsx)(StyleTag7, {}),
    /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("div", { className: "kp-hd-row", children: [
      /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("span", { className: "kp-hd-where", children: brandSub }),
      /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("a", { href: "#top", className: "kp-hd-logo", children: [
        props.logoUrl && /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("img", { src: props.logoUrl, alt: brandName }),
        /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("span", { className: "kp-hd-brand", children: brandName })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("div", { className: "kp-hd-right", children: [
        /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("span", { className: "kp-hd-since", children: since }),
        props.ctaText && /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("a", { href: props.ctaUrl || "#menu", className: "kp-btn-gold", children: [
          props.ctaText,
          " \u2192"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime47.jsx)(
          "button",
          {
            type: "button",
            className: "kp-hd-burger",
            "aria-label": "Toggle navigation menu",
            "aria-expanded": menuOpen,
            onClick: () => setMenuOpen((v) => !v),
            children: menuOpen ? "\u2715" : "\u2630"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("nav", { className: "kp-hd-nav", "aria-label": "Main", children: navLinks.map((link, i) => /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("a", { href: link.href || "#", children: link.label }, i)) }),
    /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("nav", { className: `kp-hd-mobile-drawer ${menuOpen ? "is-open" : ""}`, "aria-label": "Mobile navigation", children: navLinks.map((link, i) => /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("a", { href: link.href || "#", onClick: () => setMenuOpen(false), children: link.label }, i)) })
  ] });
}
function KalingapatnamHero(props) {
  const headline = String(props.headline || "Honest food,\ncrafted with care.");
  const parts = headline.split(/\r?\n|\\n/);
  return /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("section", { className: "kp-scope kp-hero", children: [
    /* @__PURE__ */ (0, import_jsx_runtime47.jsx)(StyleTag7, {}),
    props.heroImage && /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("div", { className: "kp-hero-bg", children: /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("img", { src: props.heroImage, alt: "", "aria-hidden": "true" }) }),
    /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("div", { className: "kp-gilt-frame", "aria-hidden": "true" }),
    /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("div", { className: "kp-hero-inner", children: [
      /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("p", { className: "kp-eyebrow", children: props.eyebrow || "New Kalingapatnam \xB7 Heritage Kitchen" }),
      /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("h1", { className: "kp-hero-h", children: parts.map((line, i) => /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)(import_react16.default.Fragment, { children: [
        i === 1 ? /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("em", { children: line }) : line,
        i < parts.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("br", {})
      ] }, i)) }),
      /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("p", { className: "kp-hero-sub", children: props.subline || "Freshly prepared dum biryani, coastal spices, and warm family dining." }),
      /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("a", { href: props.ctaUrl || "#menu", className: "kp-btn-gold", children: [
        props.ctaText || "Order Direct",
        " \u2192"
      ] }) })
    ] })
  ] });
}
function KalingapatnamWhy(props) {
  const items = Array.isArray(props.items) ? props.items : [
    { icon: "01", title: "Slow-Simmered Craft", description: "Whole spices roasted in-house each morning for authentic depth." },
    { icon: "02", title: "Zero Commission", description: "Order direct from our kitchen without third-party markups." },
    { icon: "03", title: "Family Portions", description: "Generous plates designed to bring everyone around the table." }
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("section", { className: "kp-scope kp-sec-alt", id: "why", children: [
    /* @__PURE__ */ (0, import_jsx_runtime47.jsx)(StyleTag7, {}),
    /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("div", { className: "kp-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("div", { className: "kp-sec-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("p", { className: "kp-eyebrow", children: props.label || "Our Story \xB7 \u0C2E\u0C3E \u0C15\u0C25" }),
        /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("h2", { className: "kp-sec-title", children: props.title || "From our kitchen to your table." }),
        props.body && /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("p", { className: "kp-sec-body", children: props.body })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("div", { className: "kp-grid-3", children: items.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("article", { className: "kp-card", children: [
        /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("div", { style: { fontSize: "12px", fontWeight: 700, letterSpacing: "0.16em", color: "#c89d54", marginBottom: "10px" }, children: item.icon || `0${idx + 1}` }),
        /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("h3", { className: "kp-dish-title", children: item.title }),
        /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("p", { className: "kp-dish-desc", style: { marginBottom: 0 }, children: item.description })
      ] }, idx)) })
    ] })
  ] });
}
function KalingapatnamMenu(props) {
  const items = Array.isArray(props.items) ? props.items : [
    { name: "Kalingapatnam Dum Biryani", badge: "House Signature", price: "\u20B9360", veg: false, description: "Aged basmati layered over slow-braised spiced meat and saffron." },
    { name: "Guntur Mirchi Kodi", badge: "Chef Special", price: "\u20B9310", veg: false, description: "Crisp-seared chicken tossed with roasted Guntur chilies and curry leaf." },
    { name: "Paneer Vepudu", badge: "Vegetarian", price: "\u20B9280", veg: true, description: "Golden cottage cheese cubes wok-tossed with crushed black pepper." },
    { name: "Royyala Iguru", badge: "Coastal Classic", price: "\u20B9420", veg: false, description: "Coastal prawns simmered in caramelized onion and ginger masala." }
  ];
  const [filter, setFilter] = (0, import_react16.useState)("all");
  const filtered = filter === "veg" ? items.filter((i) => i.veg === true) : items;
  return /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("section", { className: "kp-scope kp-sec", id: "menu", children: [
    /* @__PURE__ */ (0, import_jsx_runtime47.jsx)(StyleTag7, {}),
    /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("div", { className: "kp-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("div", { className: "kp-sec-head", style: { display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "16px" }, children: [
        /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("p", { className: "kp-eyebrow", children: props.label || "Signatures \xB7 \u0C2E\u0C3E \u0C2A\u0C4D\u0C30\u0C24\u0C4D\u0C2F\u0C47\u0C15\u0C24\u0C32\u0C41" }),
          /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("h2", { className: "kp-sec-title", children: props.title || "Plates to begin with." })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("div", { style: { display: "flex", gap: "8px" }, children: [
          /* @__PURE__ */ (0, import_jsx_runtime47.jsx)(
            "button",
            {
              type: "button",
              "aria-pressed": filter === "all",
              onClick: () => setFilter("all"),
              style: {
                padding: "7px 14px",
                borderRadius: "var(--radius-button, 999px)",
                fontSize: "12px",
                fontWeight: 600,
                cursor: "pointer",
                border: "1px solid var(--kp-maroon)",
                background: filter === "all" ? "var(--kp-maroon)" : "transparent",
                color: filter === "all" ? "var(--kp-ivory)" : "var(--kp-maroon)"
              },
              children: "All Plates"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime47.jsx)(
            "button",
            {
              type: "button",
              "aria-pressed": filter === "veg",
              onClick: () => setFilter("veg"),
              style: {
                padding: "7px 14px",
                borderRadius: "var(--radius-button, 999px)",
                fontSize: "12px",
                fontWeight: 600,
                cursor: "pointer",
                border: "1px solid var(--kp-maroon)",
                background: filter === "veg" ? "var(--kp-maroon)" : "transparent",
                color: filter === "veg" ? "var(--kp-ivory)" : "var(--kp-maroon)"
              },
              children: "Veg Only"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("div", { className: "kp-grid-4", children: filtered.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("article", { className: "kp-card", children: [
        item.image && /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("img", { src: item.image, alt: item.name, className: "kp-dish-img", loading: "lazy" }),
        /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("h3", { className: "kp-dish-title", children: item.name }),
        /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("p", { className: "kp-dish-desc", children: item.description }),
        /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("div", { className: "kp-dish-meta", children: [
          /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("span", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("i", { className: `kp-dot ${item.veg ? "" : "nv"}` }),
            item.badge || (item.veg ? "Veg" : "Signature")
          ] }),
          item.price && /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("span", { children: item.price })
        ] })
      ] }, idx)) }),
      props.ctaText && /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("div", { style: { marginTop: "36px", textAlign: "center" }, children: /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("a", { href: props.ctaUrl || "#menu", className: "kp-btn-wine", children: [
        props.ctaText,
        " \u2192"
      ] }) })
    ] })
  ] });
}
function KalingapatnamTestimonials(props) {
  const list = Array.isArray(props.testimonials) ? props.testimonials : [
    { quote: "The dum biryani has that unmistakable homemade aroma \u2014 every grain separate and rich.", name: "Karthik R.", role: "Google Review" },
    { quote: "Warm service and coastal starters that taste genuinely authentic.", name: "Meenakshi S.", role: "Local Guide" },
    { quote: "Our go-to spot for weekend family dinners in Manikonda.", name: "Vikram N.", role: "Verified Guest" }
  ];
  const featured = list[0];
  const rest = list.slice(1);
  return /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("section", { className: "kp-scope kp-sec-alt", id: "reviews", children: [
    /* @__PURE__ */ (0, import_jsx_runtime47.jsx)(StyleTag7, {}),
    /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("div", { className: "kp-wrap", children: [
      featured && /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("figure", { className: "kp-quote-hero", children: [
        /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("p", { className: "kp-eyebrow", children: props.label || "From Our Guests \xB7 \u0C05\u0C24\u0C3F\u0C25\u0C41\u0C32 \u0C2E\u0C3E\u0C1F" }),
        /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("blockquote", { children: [
          "\u201C",
          featured.quote || featured.text,
          "\u201D"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("figcaption", { style: { fontSize: "13px", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#6b564a" }, children: featured.name || featured.author })
      ] }),
      rest.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime47.jsx)(
        "div",
        {
          className: "kp-grid-3",
          style: rest.length < 3 ? { gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" } : void 0,
          children: rest.map((item, idx) => /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("figure", { className: "kp-card", style: { margin: 0 }, children: [
            /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("p", { style: { fontSize: "14.5px", lineHeight: 1.6, margin: "0 0 12px", color: "var(--body-color, #1f1410)" }, children: [
              "\u201C",
              item.quote || item.text,
              "\u201D"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("figcaption", { style: { fontSize: "12px", fontWeight: 700, color: "#4a0e14" }, children: item.name || item.author })
          ] }, idx))
        }
      )
    ] })
  ] });
}
function KalingapatnamFooter(props) {
  const brandName = props.brandName || "New Kalingapatnam Restaurant";
  const baseLinks = Array.isArray(props.navLinks) ? props.navLinks : [
    { label: "Menu", href: "#menu" },
    { label: "Our Story", href: "#why" },
    { label: "Reviews", href: "#reviews" }
  ];
  const navLinks = appendBookingLinks(baseLinks, props);
  return /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("footer", { className: "kp-scope kp-ftr", children: [
    /* @__PURE__ */ (0, import_jsx_runtime47.jsx)(StyleTag7, {}),
    /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("div", { className: "kp-ftr-grid", children: [
      /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("div", { className: "kp-serif", style: { fontSize: "26px", color: "#fbf7ee", marginBottom: "10px" }, children: brandName }),
        /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("p", { style: { fontSize: "14px", lineHeight: 1.65, color: "rgba(243, 236, 220, 0.78)", maxWidth: "340px" }, children: props.tagline || "Multi-cuisine dining rooted in coastal Andhra & Hyderabadi hospitality." })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("p", { className: "kp-ftr-h", children: "Explore" }),
        navLinks.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("a", { href: l.href || "#", children: l.label }, i))
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("p", { className: "kp-ftr-h", children: "Visit" }),
        props.address && /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("span", { children: props.address }),
        props.hours && /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("span", { children: props.hours }),
        props.phone && /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("a", { href: `tel:${props.phone}`, children: props.phone }),
        props.email && /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("a", { href: `mailto:${props.email}`, children: props.email })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime47.jsxs)("div", { style: { maxWidth: "1180px", margin: "20px auto 0", fontSize: "12px", color: "rgba(243, 236, 220, 0.55)", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }, children: [
      /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("span", { suppressHydrationWarning: true, children: props.copyright || `\xA9 ${(/* @__PURE__ */ new Date()).getFullYear()} ${brandName}. All rights reserved.` }),
      /* @__PURE__ */ (0, import_jsx_runtime47.jsx)("span", { children: "Powered by Directoo" })
    ] })
  ] });
}

// src/components/kalingapatnam-header/index.tsx
var import_jsx_runtime48 = require("react/jsx-runtime");
function Component13(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime48.jsx)(KalingapatnamHeader, { ...props });
}

// src/components/kalingapatnam-hero/index.tsx
var import_jsx_runtime49 = require("react/jsx-runtime");
function Component14(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime49.jsx)(KalingapatnamHero, { ...props });
}

// src/components/kalingapatnam-why/index.tsx
var import_jsx_runtime50 = require("react/jsx-runtime");
function Component15(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime50.jsx)(KalingapatnamWhy, { ...props });
}

// src/components/kalingapatnam-menu/index.tsx
var import_jsx_runtime51 = require("react/jsx-runtime");
function Component16(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime51.jsx)(KalingapatnamMenu, { ...props });
}

// src/components/kalingapatnam-testimonials/index.tsx
var import_jsx_runtime52 = require("react/jsx-runtime");
function Component17(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime52.jsx)(KalingapatnamTestimonials, { ...props });
}

// src/components/kalingapatnam-footer/index.tsx
var import_jsx_runtime53 = require("react/jsx-runtime");
function Component18(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime53.jsx)(KalingapatnamFooter, { ...props });
}

// src/entries/themes/kalingapatnam.ts
var KalingapatnamHeader2 = withStyleProps(Component13, "KalingapatnamHeader");
var KalingapatnamHero2 = withStyleProps(Component14, "KalingapatnamHero");
var KalingapatnamWhy2 = withStyleProps(Component15, "KalingapatnamWhy");
var KalingapatnamMenu2 = withStyleProps(Component16, "KalingapatnamMenu");
var KalingapatnamTestimonials2 = withStyleProps(Component17, "KalingapatnamTestimonials");
var KalingapatnamFooter2 = withStyleProps(Component18, "KalingapatnamFooter");

// src/components/le-tosoro-header/index.tsx
var import_jsx_runtime54 = require("react/jsx-runtime");
function Component19(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime54.jsx)(ThemedHeader, { themeKey: "le-tosoro", ...props });
}

// src/components/le-tosoro-hero/index.tsx
var import_jsx_runtime55 = require("react/jsx-runtime");
function Component20(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime55.jsx)(ThemedHero, { themeKey: "le-tosoro", ...props });
}

// src/components/le-tosoro-why/index.tsx
var import_jsx_runtime56 = require("react/jsx-runtime");
function Component21(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime56.jsx)(ThemedWhyUs, { themeKey: "le-tosoro", ...props });
}

// src/components/le-tosoro-menu/index.tsx
var import_jsx_runtime57 = require("react/jsx-runtime");
function Component22(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime57.jsx)(ThemedMenu, { themeKey: "le-tosoro", ...props });
}

// src/components/le-tosoro-testimonials/index.tsx
var import_jsx_runtime58 = require("react/jsx-runtime");
function Component23(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime58.jsx)(ThemedTestimonials, { themeKey: "le-tosoro", ...props });
}

// src/components/le-tosoro-footer/index.tsx
var import_jsx_runtime59 = require("react/jsx-runtime");
function Component24(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime59.jsx)(ThemedFooter, { themeKey: "le-tosoro", ...props });
}

// src/entries/themes/le-tosoro.ts
var LeTosoroHeader2 = withStyleProps(Component19, "LeTosoroHeader");
var LeTosoroHero2 = withStyleProps(Component20, "LeTosoroHero");
var LeTosoroWhy2 = withStyleProps(Component21, "LeTosoroWhy");
var LeTosoroMenu2 = withStyleProps(Component22, "LeTosoroMenu");
var LeTosoroTestimonials2 = withStyleProps(Component23, "LeTosoroTestimonials");
var LeTosoroFooter2 = withStyleProps(Component24, "LeTosoroFooter");

// src/components/seadock-header/index.tsx
var import_jsx_runtime60 = require("react/jsx-runtime");
function Component25(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime60.jsx)(ThemedHeader, { themeKey: "seadock", ...props });
}

// src/components/seadock-hero/index.tsx
var import_jsx_runtime61 = require("react/jsx-runtime");
function Component26(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime61.jsx)(ThemedHero, { themeKey: "seadock", ...props });
}

// src/components/seadock-why/index.tsx
var import_jsx_runtime62 = require("react/jsx-runtime");
function Component27(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime62.jsx)(ThemedWhyUs, { themeKey: "seadock", ...props });
}

// src/components/seadock-menu/index.tsx
var import_jsx_runtime63 = require("react/jsx-runtime");
function Component28(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime63.jsx)(ThemedMenu, { themeKey: "seadock", ...props });
}

// src/components/seadock-testimonials/index.tsx
var import_jsx_runtime64 = require("react/jsx-runtime");
function Component29(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime64.jsx)(ThemedTestimonials, { themeKey: "seadock", ...props });
}

// src/components/seadock-footer/index.tsx
var import_jsx_runtime65 = require("react/jsx-runtime");
function Component30(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime65.jsx)(ThemedFooter, { themeKey: "seadock", ...props });
}

// src/entries/themes/seadock.ts
var SeadockHeader2 = withStyleProps(Component25, "SeadockHeader");
var SeadockHero2 = withStyleProps(Component26, "SeadockHero");
var SeadockWhy2 = withStyleProps(Component27, "SeadockWhy");
var SeadockMenu2 = withStyleProps(Component28, "SeadockMenu");
var SeadockTestimonials2 = withStyleProps(Component29, "SeadockTestimonials");
var SeadockFooter2 = withStyleProps(Component30, "SeadockFooter");

// src/components/maryadaramanna-header/index.tsx
var import_jsx_runtime66 = require("react/jsx-runtime");
function Component31(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime66.jsx)(ThemedHeader, { themeKey: "maryadaramanna", ...props });
}

// src/components/maryadaramanna-hero/index.tsx
var import_jsx_runtime67 = require("react/jsx-runtime");
function Component32(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime67.jsx)(ThemedHero, { themeKey: "maryadaramanna", ...props });
}

// src/components/maryadaramanna-why/index.tsx
var import_jsx_runtime68 = require("react/jsx-runtime");
function Component33(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime68.jsx)(ThemedWhyUs, { themeKey: "maryadaramanna", ...props });
}

// src/components/maryadaramanna-menu/index.tsx
var import_jsx_runtime69 = require("react/jsx-runtime");
function Component34(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime69.jsx)(ThemedMenu, { themeKey: "maryadaramanna", ...props });
}

// src/components/maryadaramanna-testimonials/index.tsx
var import_jsx_runtime70 = require("react/jsx-runtime");
function Component35(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime70.jsx)(ThemedTestimonials, { themeKey: "maryadaramanna", ...props });
}

// src/components/maryadaramanna-footer/index.tsx
var import_jsx_runtime71 = require("react/jsx-runtime");
function Component36(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime71.jsx)(ThemedFooter, { themeKey: "maryadaramanna", ...props });
}

// src/entries/themes/maryadaramanna.ts
var MaryadaramannaHeader2 = withStyleProps(Component31, "MaryadaramannaHeader");
var MaryadaramannaHero2 = withStyleProps(Component32, "MaryadaramannaHero");
var MaryadaramannaWhy2 = withStyleProps(Component33, "MaryadaramannaWhy");
var MaryadaramannaMenu2 = withStyleProps(Component34, "MaryadaramannaMenu");
var MaryadaramannaTestimonials2 = withStyleProps(Component35, "MaryadaramannaTestimonials");
var MaryadaramannaFooter2 = withStyleProps(Component36, "MaryadaramannaFooter");

// src/components/refined-one-header/index.tsx
var import_jsx_runtime72 = require("react/jsx-runtime");
function Component37(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime72.jsx)(ThemedHeader, { themeKey: "refined-one", ...props });
}

// src/components/refined-one-hero/index.tsx
var import_jsx_runtime73 = require("react/jsx-runtime");
function Component38(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime73.jsx)(ThemedHero, { themeKey: "refined-one", ...props });
}

// src/components/refined-one-why/index.tsx
var import_jsx_runtime74 = require("react/jsx-runtime");
function Component39(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime74.jsx)(ThemedWhyUs, { themeKey: "refined-one", ...props });
}

// src/components/refined-one-menu/index.tsx
var import_jsx_runtime75 = require("react/jsx-runtime");
function Component40(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime75.jsx)(ThemedMenu, { themeKey: "refined-one", ...props });
}

// src/components/refined-one-testimonials/index.tsx
var import_jsx_runtime76 = require("react/jsx-runtime");
function Component41(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime76.jsx)(ThemedTestimonials, { themeKey: "refined-one", ...props });
}

// src/components/refined-one-footer/index.tsx
var import_jsx_runtime77 = require("react/jsx-runtime");
function Component42(props) {
  return /* @__PURE__ */ (0, import_jsx_runtime77.jsx)(ThemedFooter, { themeKey: "refined-one", ...props });
}

// src/entries/themes/refined-one.ts
var RefinedOneHeader2 = withStyleProps(Component37, "RefinedOneHeader");
var RefinedOneHero2 = withStyleProps(Component38, "RefinedOneHero");
var RefinedOneWhy2 = withStyleProps(Component39, "RefinedOneWhy");
var RefinedOneMenu2 = withStyleProps(Component40, "RefinedOneMenu");
var RefinedOneTestimonials2 = withStyleProps(Component41, "RefinedOneTestimonials");
var RefinedOneFooter2 = withStyleProps(Component42, "RefinedOneFooter");
//# sourceMappingURL=index.cjs.map
