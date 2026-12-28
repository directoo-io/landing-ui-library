'use client';
// src/shared/aceternityStyles.ts
import React, { useEffect } from "react";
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
  useEffect(() => {
    if (typeof document === "undefined") return;
    const nodes = document.querySelectorAll(`style[data-style-id="${id}"]`);
    for (let i = 1; i < nodes.length; i++) {
      nodes[i].remove();
    }
  }, [id]);
  return React.createElement("style", { "data-style-id": id }, css);
}
function AceternityStyleOnce() {
  return React.createElement(StyleOnce, { id: STYLE_ID, css: ACETERNITY_CSS });
}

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

// src/shared/themes/leTosoro.tsx
import { useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsx(StyleOnce, { id: "landing-ui-le-tosoro-styles", css: LT_CSS });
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
  const [open, setOpen] = useState(false);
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
  return /* @__PURE__ */ jsxs("div", { className: "lt-scope", children: [
    /* @__PURE__ */ jsx(StyleTag, {}),
    /* @__PURE__ */ jsx("div", { className: "lt-top-strip", children: "Artisanal Kitchen & Roastery \xB7 Freshly Crafted Daily" }),
    /* @__PURE__ */ jsxs("header", { className: "lt-header-wrap", children: [
      /* @__PURE__ */ jsxs("div", { className: "lt-pill-bar", children: [
        /* @__PURE__ */ jsx("nav", { className: "lt-nav-left", children: links.map((l) => /* @__PURE__ */ jsx("a", { href: l.href, children: l.label }, l.href + l.label)) }),
        /* @__PURE__ */ jsxs("a", { href: homeUrl || "#top", className: "lt-brand-center", children: [
          /* @__PURE__ */ jsx("div", { className: "lt-brand-title", children: brandName }),
          tagline && /* @__PURE__ */ jsx("div", { className: "lt-brand-sub", children: tagline })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "lt-nav-right", children: [
          /* @__PURE__ */ jsx("a", { href: ctaUrl, className: "lt-btn-outline", children: ctaLabel }),
          /* @__PURE__ */ jsx("button", { type: "button", className: "lt-burger", "aria-label": "Toggle Menu", onClick: () => setOpen((v) => !v), children: open ? "\u2715" : "\u2630" })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: `lt-mobile-menu ${open ? "is-open" : ""}`, children: links.map((l) => /* @__PURE__ */ jsx("a", { href: l.href, onClick: () => setOpen(false), children: l.label }, l.href + l.label)) })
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
  return /* @__PURE__ */ jsxs("section", { className: "lt-scope lt-hero", children: [
    /* @__PURE__ */ jsx(StyleTag, {}),
    /* @__PURE__ */ jsxs("div", { className: "lt-hero-inner", children: [
      eyebrow && /* @__PURE__ */ jsxs("div", { style: { display: "inline-flex", alignItems: "center", gap: "12px", marginBottom: "16px" }, children: [
        /* @__PURE__ */ jsx("span", { style: { width: "28px", height: "1px", background: "var(--lt-accent)" } }),
        /* @__PURE__ */ jsx("span", { style: { fontSize: "11.5px", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--lt-accent)" }, children: eyebrow }),
        /* @__PURE__ */ jsx("span", { style: { width: "28px", height: "1px", background: "var(--lt-accent)" } })
      ] }),
      /* @__PURE__ */ jsx(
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
      subline && /* @__PURE__ */ jsx(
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
      ctaText && /* @__PURE__ */ jsx("a", { href: ctaUrl, className: "lt-btn-solid", children: ctaText }),
      heroImage && /* @__PURE__ */ jsx("div", { className: "lt-hero-arch", children: /* @__PURE__ */ jsx("img", { src: heroImage, alt: headline }) })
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
  return /* @__PURE__ */ jsxs("section", { id: "why", className: "lt-scope", style: { background: "var(--section-bg, var(--lt-bg))", padding: "4.5rem 1.5rem" }, children: [
    /* @__PURE__ */ jsx(StyleTag, {}),
    /* @__PURE__ */ jsxs("div", { className: "lt-why-split", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("div", { style: { fontSize: "11.5px", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--lt-accent)", marginBottom: "10px" }, children: label }),
        /* @__PURE__ */ jsx("h2", { className: "lt-serif", style: { fontSize: "clamp(2rem, 3.6vw, 2.8rem)", fontStyle: "italic", margin: "0 0 14px", color: "var(--section-heading-color, var(--lt-primary))", lineHeight: 1.1 }, children: title }),
        /* @__PURE__ */ jsx("div", { style: { width: "56px", height: "2px", background: "var(--lt-accent)" } })
      ] }),
      /* @__PURE__ */ jsx("div", { style: { display: "flex", flexDirection: "column", gap: "14px" }, children: cards.map((c, idx) => /* @__PURE__ */ jsxs("article", { className: "lt-why-row", children: [
        /* @__PURE__ */ jsxs("div", { className: "lt-serif", style: { fontSize: "26px", fontWeight: 700, color: "var(--lt-accent)", lineHeight: 1 }, children: [
          "0",
          idx + 1
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h3", { className: "lt-serif", style: { margin: "0 0 4px", fontSize: "1.3rem", color: "var(--section-heading-color, var(--lt-text))" }, children: c.title }),
          /* @__PURE__ */ jsx("p", { style: { margin: 0, color: "var(--lt-muted)", fontSize: "0.94rem", lineHeight: 1.55 }, children: c.description || c.desc })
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
  return /* @__PURE__ */ jsxs("section", { id: "menu", className: "lt-scope", style: { background: "var(--section-bg, var(--lt-bg))", padding: "4.5rem 1.5rem" }, children: [
    /* @__PURE__ */ jsx(StyleTag, {}),
    /* @__PURE__ */ jsxs(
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
          /* @__PURE__ */ jsxs("div", { style: { textAlign: "center", marginBottom: "2.25rem" }, children: [
            /* @__PURE__ */ jsx("h2", { className: "lt-serif", style: { fontSize: "2.35rem", fontStyle: "italic", margin: "0 0 6px", color: "var(--section-heading-color, var(--lt-primary))" }, children: heading }),
            subtitle && /* @__PURE__ */ jsx("p", { style: { margin: 0, color: "var(--lt-muted)", fontSize: "0.95rem" }, children: subtitle })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "lt-ledger-grid", children: items.map((item, idx) => /* @__PURE__ */ jsxs("article", { className: "lt-ledger-item", children: [
            /* @__PURE__ */ jsxs("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px", marginBottom: "4px" }, children: [
              /* @__PURE__ */ jsx("h3", { className: "lt-serif", style: { margin: 0, fontSize: "1.25rem", color: "var(--lt-text)" }, children: item.title || item.name }),
              item.price && /* @__PURE__ */ jsx("span", { style: { fontWeight: 700, color: "var(--lt-primary)", fontSize: "0.98rem", whiteSpace: "nowrap" }, children: item.price })
            ] }),
            /* @__PURE__ */ jsx("p", { style: { margin: 0, color: "var(--lt-muted)", fontSize: "0.9rem", lineHeight: 1.5 }, children: item.description || item.desc })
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
  return /* @__PURE__ */ jsxs("section", { id: "reviews", className: "lt-scope", style: { background: "var(--section-bg, var(--lt-bg))", padding: "4.5rem 1.5rem" }, children: [
    /* @__PURE__ */ jsx(StyleTag, {}),
    /* @__PURE__ */ jsxs("div", { style: { maxWidth: "var(--section-container-max-width, 1080px)", margin: "0 auto" }, children: [
      /* @__PURE__ */ jsx("h2", { className: "lt-serif", style: { fontSize: "2.2rem", fontStyle: "italic", textAlign: "center", margin: "0 0 2rem", color: "var(--section-heading-color, var(--lt-primary))" }, children: heading }),
      featured && /* @__PURE__ */ jsxs(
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
            /* @__PURE__ */ jsx("div", { className: "lt-serif", style: { fontSize: "3rem", lineHeight: 0.6, color: "var(--lt-accent)", marginBottom: "12px" }, children: "\u201C" }),
            /* @__PURE__ */ jsx("p", { className: "lt-serif", style: { fontSize: "1.5rem", fontStyle: "italic", lineHeight: 1.45, margin: "0 auto 14px", maxWidth: "720px" }, children: featured.quote || featured.text }),
            /* @__PURE__ */ jsxs("footer", { style: { fontSize: "0.88rem", fontWeight: 700, color: "var(--lt-primary)" }, children: [
              featured.author || "Guest",
              " ",
              featured.role ? /* @__PURE__ */ jsxs("span", { style: { color: "var(--lt-muted)", fontWeight: 400 }, children: [
                "\xB7 ",
                featured.role
              ] }) : null
            ] })
          ]
        }
      ),
      rest.length > 0 && /* @__PURE__ */ jsx("div", { className: "lt-review-grid", children: rest.map((r, idx) => /* @__PURE__ */ jsxs(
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
            /* @__PURE__ */ jsxs("p", { style: { margin: "0 0 0.75rem", fontStyle: "italic", lineHeight: 1.55 }, children: [
              "\u201C",
              r.quote || r.text,
              "\u201D"
            ] }),
            /* @__PURE__ */ jsxs("footer", { style: { fontSize: "0.84rem", fontWeight: 700, color: "var(--lt-primary)" }, children: [
              r.author || "Guest",
              " ",
              r.role ? /* @__PURE__ */ jsxs("span", { style: { color: "var(--lt-muted)", fontWeight: 400 }, children: [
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
  return /* @__PURE__ */ jsxs(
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
        /* @__PURE__ */ jsx(StyleTag, {}),
        /* @__PURE__ */ jsxs("div", { style: { maxWidth: "var(--section-container-max-width, 960px)", margin: "0 auto" }, children: [
          /* @__PURE__ */ jsx("div", { className: "lt-serif", style: { fontSize: "1.9rem", fontStyle: "italic", fontWeight: 700, color: "var(--lt-primary)" }, children: brandName }),
          address && /* @__PURE__ */ jsx("div", { style: { color: "var(--lt-muted)", fontSize: "0.88rem", marginTop: "6px" }, children: address }),
          /* @__PURE__ */ jsx("div", { style: { display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap", margin: "18px 0", padding: "14px 0", borderTop: "1px solid rgba(74, 44, 24, 0.1)", borderBottom: "1px solid rgba(74, 44, 24, 0.1)" }, children: bookingLinks.map((l) => /* @__PURE__ */ jsx("a", { href: l.href, style: { color: "var(--lt-text)", textDecoration: "none", fontSize: "0.85rem", fontWeight: 600 }, children: l.label }, l.href + l.label)) }),
          /* @__PURE__ */ jsx("div", { style: { color: "var(--lt-muted)", fontSize: "0.8rem" }, children: copyright })
        ] })
      ]
    }
  );
}

// src/shared/themes/seadock.tsx
import { useState as useState2 } from "react";
import { Fragment, jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsxs2(Fragment, { children: [
    /* @__PURE__ */ jsx2(StyleOnce, { id: "landing-ui-platform-layout", css: PLATFORM_LAYOUT_CSS }),
    /* @__PURE__ */ jsx2(StyleOnce, { id: "landing-ui-seadock-styles", css: SD_CSS })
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
  const [open, setOpen] = useState2(false);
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
  return /* @__PURE__ */ jsxs2("header", { className: "sd-scope sd-header", children: [
    /* @__PURE__ */ jsx2(StyleTag2, {}),
    /* @__PURE__ */ jsxs2("div", { className: "sd-header-inner", children: [
      /* @__PURE__ */ jsxs2("a", { href: homeUrl || "#top", className: "sd-brand", children: [
        /* @__PURE__ */ jsx2("div", { className: "sd-diamond", children: /* @__PURE__ */ jsx2("span", { children: brandName.trim().charAt(0).toUpperCase() }) }),
        /* @__PURE__ */ jsxs2("div", { children: [
          /* @__PURE__ */ jsx2("div", { className: "sd-serif", style: { fontSize: "22px", fontWeight: 700, color: "var(--section-heading-color, var(--sd-primary))" }, children: brandName }),
          tagline && /* @__PURE__ */ jsx2("div", { style: { fontSize: "11px", color: "var(--sd-muted)", letterSpacing: "0.1em", textTransform: "uppercase" }, children: tagline })
        ] })
      ] }),
      /* @__PURE__ */ jsx2("nav", { className: "sd-links", children: links.map((l) => /* @__PURE__ */ jsx2("a", { href: l.href, children: l.label }, l.href + l.label)) }),
      /* @__PURE__ */ jsxs2("div", { style: { display: "flex", alignItems: "center", gap: "10px" }, children: [
        /* @__PURE__ */ jsx2("a", { href: ctaUrl, className: "sd-btn", children: ctaLabel }),
        /* @__PURE__ */ jsx2("button", { type: "button", className: "sd-burger", "aria-label": "Toggle Menu", onClick: () => setOpen((v) => !v), children: open ? "\u2715" : "\u2630" })
      ] })
    ] }),
    /* @__PURE__ */ jsx2("div", { className: `sd-mobile-drawer ${open ? "is-open" : ""}`, children: links.map((l) => /* @__PURE__ */ jsx2("a", { href: l.href, onClick: () => setOpen(false), children: l.label }, l.href + l.label)) })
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
  return /* @__PURE__ */ jsxs2("section", { className: "sd-scope sd-hero", children: [
    /* @__PURE__ */ jsx2(StyleTag2, {}),
    /* @__PURE__ */ jsxs2("div", { className: "sd-hero-grid", style: !heroImage ? { gridTemplateColumns: "1fr", maxWidth: "820px" } : void 0, children: [
      /* @__PURE__ */ jsxs2("div", { children: [
        eyebrow && /* @__PURE__ */ jsxs2("div", { style: { display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px", color: "var(--sd-accent)", fontSize: "12px", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase" }, children: [
          /* @__PURE__ */ jsx2("span", { style: { width: "24px", height: "2px", background: "var(--sd-accent)" } }),
          /* @__PURE__ */ jsx2("span", { children: eyebrow })
        ] }),
        /* @__PURE__ */ jsx2(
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
        subline && /* @__PURE__ */ jsx2("p", { style: { fontSize: "var(--section-body-size, 1.06rem)", lineHeight: 1.65, color: "var(--sd-muted)", maxWidth: "540px", margin: "0 0 26px" }, children: subline }),
        /* @__PURE__ */ jsxs2("div", { style: { display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }, children: [
          ctaText && /* @__PURE__ */ jsx2("a", { href: ctaUrl, className: "sd-btn", children: ctaText }),
          /* @__PURE__ */ jsx2("span", { style: { fontSize: "12px", color: "var(--sd-muted)", borderLeft: "1px solid rgba(158, 181, 199, 0.3)", paddingLeft: "14px" }, children: "Fresh Catch Delivered Daily" })
        ] })
      ] }),
      heroImage && /* @__PURE__ */ jsxs2("div", { className: "sd-img-frame", children: [
        /* @__PURE__ */ jsx2("img", { src: heroImage, alt: headline }),
        /* @__PURE__ */ jsx2("div", { className: "sd-catch-tag", children: "Harbor Fresh" })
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
  return /* @__PURE__ */ jsxs2("section", { id: "why", className: "sd-scope", style: { background: "var(--section-bg, var(--sd-bg))", padding: "4.5rem 1.5rem" }, children: [
    /* @__PURE__ */ jsx2(StyleTag2, {}),
    /* @__PURE__ */ jsxs2("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "0 auto" }, children: [
      /* @__PURE__ */ jsx2("div", { style: { fontSize: "11.5px", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--sd-accent)", marginBottom: "8px" }, children: label }),
      /* @__PURE__ */ jsx2("h2", { className: "sd-serif", style: { fontSize: "2.2rem", margin: "0 0 2rem", color: "var(--section-heading-color, var(--sd-text))" }, children: title }),
      /* @__PURE__ */ jsx2("div", { className: "platform-grid", children: cards.map((c, idx) => /* @__PURE__ */ jsxs2("article", { className: "sd-why-tile", children: [
        /* @__PURE__ */ jsx2("div", { style: { width: "44px", height: "44px", flexShrink: 0, border: "1px solid var(--sd-primary)", borderRadius: "4px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.35rem", background: "rgba(224, 178, 81, 0.08)" }, children: c.icon || "\u2693" }),
        /* @__PURE__ */ jsxs2("div", { children: [
          /* @__PURE__ */ jsx2("h3", { className: "sd-serif", style: { margin: "0 0 6px", fontSize: "1.22rem", color: "var(--sd-text)" }, children: c.title }),
          /* @__PURE__ */ jsx2("p", { style: { margin: 0, color: "var(--sd-muted)", fontSize: "0.92rem", lineHeight: 1.55 }, children: c.description || c.desc })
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
  return /* @__PURE__ */ jsxs2("section", { id: "menu", className: "sd-scope", style: { background: "var(--section-bg, var(--sd-bg))", padding: "4.5rem 1.5rem" }, children: [
    /* @__PURE__ */ jsx2(StyleTag2, {}),
    /* @__PURE__ */ jsxs2("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "0 auto" }, children: [
      /* @__PURE__ */ jsxs2("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "12px", marginBottom: "2rem", borderBottom: "1px solid rgba(224, 178, 81, 0.2)", paddingBottom: "1rem" }, children: [
        /* @__PURE__ */ jsxs2("div", { children: [
          /* @__PURE__ */ jsx2("h2", { className: "sd-serif", style: { fontSize: "2.2rem", margin: 0, color: "var(--section-heading-color, var(--sd-text))" }, children: heading }),
          subtitle && /* @__PURE__ */ jsx2("p", { style: { margin: "6px 0 0", color: "var(--sd-muted)" }, children: subtitle })
        ] }),
        /* @__PURE__ */ jsx2("span", { style: { fontSize: "11px", letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--sd-primary)", fontWeight: 700 }, children: "Daily Dockside Selection" })
      ] }),
      /* @__PURE__ */ jsx2("div", { className: "platform-grid", children: items.map((item, idx) => /* @__PURE__ */ jsxs2("article", { className: "sd-menu-card", children: [
        /* @__PURE__ */ jsxs2("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "10px", marginBottom: "10px" }, children: [
          /* @__PURE__ */ jsx2("h3", { className: "sd-serif", style: { margin: 0, fontSize: "1.22rem", color: "var(--sd-text)" }, children: item.title || item.name }),
          item.price && /* @__PURE__ */ jsx2("span", { style: { background: "rgba(224, 178, 81, 0.16)", color: "var(--sd-primary)", padding: "3px 10px", borderRadius: "4px", fontSize: "0.85rem", fontWeight: 800, whiteSpace: "nowrap" }, children: item.price })
        ] }),
        /* @__PURE__ */ jsx2("p", { style: { margin: 0, color: "var(--sd-muted)", fontSize: "0.92rem", lineHeight: 1.55 }, children: item.description || item.desc })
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
  return /* @__PURE__ */ jsxs2("section", { id: "reviews", className: "sd-scope", style: { background: "var(--section-bg, var(--sd-bg))", padding: "4.5rem 1.5rem" }, children: [
    /* @__PURE__ */ jsx2(StyleTag2, {}),
    /* @__PURE__ */ jsxs2("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "0 auto" }, children: [
      /* @__PURE__ */ jsx2("h2", { className: "sd-serif", style: { fontSize: "2.15rem", margin: "0 0 2rem", color: "var(--section-heading-color, var(--sd-text))" }, children: heading }),
      /* @__PURE__ */ jsx2("div", { className: "platform-grid", children: reviews.map((r, idx) => {
        const name = r.author || "Guest";
        return /* @__PURE__ */ jsxs2(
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
              /* @__PURE__ */ jsxs2("div", { children: [
                /* @__PURE__ */ jsx2("div", { style: { color: "var(--sd-primary)", fontSize: "0.85rem", letterSpacing: "0.15em", marginBottom: "10px" }, children: "\u2605\u2605\u2605\u2605\u2605" }),
                /* @__PURE__ */ jsxs2("p", { style: { margin: 0, lineHeight: 1.6, color: "var(--sd-text)" }, children: [
                  "\u201C",
                  r.quote || r.text,
                  "\u201D"
                ] })
              ] }),
              /* @__PURE__ */ jsxs2("footer", { style: { display: "flex", alignItems: "center", gap: "10px", borderTop: "1px solid rgba(158, 181, 199, 0.14)", paddingTop: "12px" }, children: [
                /* @__PURE__ */ jsx2("div", { style: { width: "32px", height: "32px", borderRadius: "999px", background: "rgba(224, 178, 81, 0.18)", color: "var(--sd-primary)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: "0.82rem" }, children: name.charAt(0).toUpperCase() }),
                /* @__PURE__ */ jsxs2("div", { children: [
                  /* @__PURE__ */ jsx2("div", { style: { fontSize: "0.86rem", fontWeight: 700, color: "var(--sd-text)" }, children: name }),
                  r.role && /* @__PURE__ */ jsx2("div", { style: { fontSize: "0.76rem", color: "var(--sd-muted)" }, children: r.role })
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
  return /* @__PURE__ */ jsxs2("footer", { className: "sd-scope", style: { background: "var(--section-bg, #06131f)", borderTop: "2px solid rgba(224, 178, 81, 0.25)", padding: "3rem 1.5rem 2rem" }, children: [
    /* @__PURE__ */ jsx2(StyleTag2, {}),
    /* @__PURE__ */ jsxs2("div", { className: "sd-ftr-grid", children: [
      /* @__PURE__ */ jsxs2("div", { children: [
        /* @__PURE__ */ jsx2("div", { className: "sd-serif", style: { fontSize: "1.5rem", fontWeight: 700, color: "var(--sd-primary)", marginBottom: "8px" }, children: brandName }),
        /* @__PURE__ */ jsx2("p", { style: { margin: 0, color: "var(--sd-muted)", fontSize: "0.88rem", lineHeight: 1.6, maxWidth: "320px" }, children: "Line-caught seafood, raw bar classics, and direct waterfront hospitality." })
      ] }),
      /* @__PURE__ */ jsxs2("div", { children: [
        /* @__PURE__ */ jsx2("div", { style: { fontSize: "11px", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--sd-accent)", fontWeight: 700, marginBottom: "10px" }, children: "Navigate" }),
        /* @__PURE__ */ jsx2("div", { style: { display: "flex", flexDirection: "column", gap: "6px" }, children: bookingLinks.map((l) => /* @__PURE__ */ jsx2("a", { href: l.href, style: { color: "var(--sd-muted)", textDecoration: "none", fontSize: "0.88rem" }, children: l.label }, l.href + l.label)) })
      ] }),
      /* @__PURE__ */ jsxs2("div", { children: [
        /* @__PURE__ */ jsx2("div", { style: { fontSize: "11px", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--sd-accent)", fontWeight: 700, marginBottom: "10px" }, children: "Dockside" }),
        /* @__PURE__ */ jsx2("div", { style: { color: "var(--sd-muted)", fontSize: "0.88rem", lineHeight: 1.6 }, children: address })
      ] })
    ] }),
    /* @__PURE__ */ jsxs2("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "24px auto 0", paddingTop: "16px", borderTop: "1px solid rgba(158, 181, 199, 0.14)", fontSize: "0.8rem", color: "var(--sd-muted)", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }, children: [
      /* @__PURE__ */ jsx2("span", { children: copyright }),
      /* @__PURE__ */ jsx2("span", { children: "Coastal Kitchen" })
    ] })
  ] });
}

// src/shared/themes/maryadaramanna.tsx
import React4, { useState as useState3 } from "react";
import { Fragment as Fragment2, jsx as jsx3, jsxs as jsxs3 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsxs3(Fragment2, { children: [
    /* @__PURE__ */ jsx3(StyleOnce, { id: "landing-ui-platform-layout", css: PLATFORM_LAYOUT_CSS }),
    /* @__PURE__ */ jsx3(StyleOnce, { id: "landing-ui-maryadaramanna-styles", css: MR_CSS })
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
  const [open, setOpen] = useState3(false);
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
  return /* @__PURE__ */ jsxs3("div", { className: "mr-scope", children: [
    /* @__PURE__ */ jsx3(StyleTag3, {}),
    /* @__PURE__ */ jsx3("div", { className: "mr-ribbon-top" }),
    /* @__PURE__ */ jsxs3("header", { className: "mr-header", children: [
      /* @__PURE__ */ jsxs3("div", { className: "mr-header-inner", children: [
        /* @__PURE__ */ jsxs3("a", { href: homeUrl || "#top", style: { display: "inline-flex", alignItems: "center", gap: "12px", textDecoration: "none", color: "inherit" }, children: [
          /* @__PURE__ */ jsx3("div", { className: "mr-crest", children: brandName.trim().charAt(0).toUpperCase() }),
          /* @__PURE__ */ jsxs3("div", { children: [
            /* @__PURE__ */ jsx3("div", { className: "mr-serif", style: { fontSize: "23px", fontWeight: 700, letterSpacing: "0.03em", color: "var(--section-heading-color, var(--mr-primary))" }, children: brandName }),
            tagline && /* @__PURE__ */ jsx3("div", { style: { fontSize: "10.5px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--mr-accent)" }, children: tagline })
          ] })
        ] }),
        /* @__PURE__ */ jsx3("nav", { className: "mr-links", children: links.map((l, idx) => /* @__PURE__ */ jsxs3(React4.Fragment, { children: [
          idx > 0 && /* @__PURE__ */ jsx3("span", { className: "mr-sep", children: "\u25C6" }),
          /* @__PURE__ */ jsx3("a", { href: l.href, children: l.label })
        ] }, l.href + l.label)) }),
        /* @__PURE__ */ jsxs3("div", { style: { display: "flex", alignItems: "center", gap: "10px" }, children: [
          /* @__PURE__ */ jsx3("a", { href: ctaUrl, className: "mr-btn", children: ctaLabel }),
          /* @__PURE__ */ jsx3("button", { type: "button", className: "mr-burger", "aria-label": "Toggle Menu", onClick: () => setOpen((v) => !v), children: open ? "\u2715" : "\u2630" })
        ] })
      ] }),
      /* @__PURE__ */ jsx3("div", { className: `mr-mobile-nav ${open ? "is-open" : ""}`, children: links.map((l) => /* @__PURE__ */ jsx3("a", { href: l.href, onClick: () => setOpen(false), children: l.label }, l.href + l.label)) })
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
  return /* @__PURE__ */ jsxs3("section", { className: "mr-scope", style: { background: "var(--section-bg, var(--mr-bg))", padding: "4rem 1.5rem" }, children: [
    /* @__PURE__ */ jsx3(StyleTag3, {}),
    /* @__PURE__ */ jsxs3("div", { className: "mr-hero-grid", style: !heroImage ? { gridTemplateColumns: "1fr", maxWidth: "840px" } : void 0, children: [
      /* @__PURE__ */ jsxs3("div", { className: "mr-royal-card", children: [
        eyebrow && /* @__PURE__ */ jsxs3("div", { style: { fontSize: "11.5px", fontWeight: 800, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--mr-accent)", marginBottom: "12px" }, children: [
          "\u2726 ",
          eyebrow
        ] }),
        /* @__PURE__ */ jsx3(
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
        subline && /* @__PURE__ */ jsx3("p", { style: { fontSize: "var(--section-body-size, 1.04rem)", lineHeight: 1.65, color: "var(--mr-muted)", margin: "0 0 24px" }, children: subline }),
        ctaText && /* @__PURE__ */ jsx3("a", { href: ctaUrl, className: "mr-btn", children: ctaText })
      ] }),
      heroImage && /* @__PURE__ */ jsx3("div", { style: { borderRadius: "var(--card-radius, 12px)", overflow: "hidden", border: "3px solid var(--mr-accent)", boxShadow: "0 20px 48px rgba(185, 28, 28, 0.14)" }, children: /* @__PURE__ */ jsx3("img", { src: heroImage, alt: headline, style: { width: "100%", height: "380px", objectFit: "cover", display: "block" } }) })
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
  return /* @__PURE__ */ jsxs3("section", { id: "why", className: "mr-scope", style: { background: "var(--section-bg, var(--mr-bg))", padding: "4rem 1.5rem" }, children: [
    /* @__PURE__ */ jsx3(StyleTag3, {}),
    /* @__PURE__ */ jsxs3("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "0 auto" }, children: [
      /* @__PURE__ */ jsxs3("div", { style: { textAlign: "center", marginBottom: "2.5rem" }, children: [
        /* @__PURE__ */ jsx3("div", { style: { fontSize: "11.5px", fontWeight: 800, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--mr-accent)", marginBottom: "6px" }, children: label }),
        /* @__PURE__ */ jsx3("h2", { className: "mr-serif", style: { fontSize: "2.25rem", margin: 0, color: "var(--section-heading-color, var(--mr-primary))" }, children: title })
      ] }),
      /* @__PURE__ */ jsx3("div", { className: "platform-grid", children: cards.map((c, idx) => /* @__PURE__ */ jsxs3("article", { className: "mr-pillar", children: [
        /* @__PURE__ */ jsx3("div", { style: { width: "54px", height: "54px", margin: "0 auto 14px", borderRadius: "999px", background: "rgba(185, 28, 28, 0.08)", border: "1.5px solid var(--mr-accent)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.5rem" }, children: c.icon || "\u2726" }),
        /* @__PURE__ */ jsx3("h3", { className: "mr-serif", style: { margin: "0 0 8px", fontSize: "1.3rem", color: "var(--mr-primary)" }, children: c.title }),
        /* @__PURE__ */ jsx3("p", { style: { margin: 0, color: "var(--mr-muted)", fontSize: "0.94rem", lineHeight: 1.55 }, children: c.description || c.desc })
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
  return /* @__PURE__ */ jsxs3("section", { id: "menu", className: "mr-scope", style: { background: "var(--section-bg, var(--mr-bg))", padding: "4rem 1.5rem" }, children: [
    /* @__PURE__ */ jsx3(StyleTag3, {}),
    /* @__PURE__ */ jsxs3("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "0 auto" }, children: [
      /* @__PURE__ */ jsxs3("div", { style: { marginBottom: "2rem" }, children: [
        /* @__PURE__ */ jsx3("h2", { className: "mr-serif", style: { fontSize: "2.25rem", margin: "0 0 6px", color: "var(--section-heading-color, var(--mr-primary))" }, children: heading }),
        subtitle && /* @__PURE__ */ jsx3("p", { style: { margin: 0, color: "var(--mr-muted)" }, children: subtitle })
      ] }),
      /* @__PURE__ */ jsx3("div", { className: "platform-grid", children: items.map((item, idx) => /* @__PURE__ */ jsxs3("article", { className: "mr-menu-row", children: [
        /* @__PURE__ */ jsxs3("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", marginBottom: "8px" }, children: [
          /* @__PURE__ */ jsx3("h3", { className: "mr-serif", style: { margin: 0, fontSize: "1.25rem", color: "var(--mr-text)" }, children: item.title || item.name }),
          item.price && /* @__PURE__ */ jsx3("span", { style: { background: "rgba(217, 119, 6, 0.14)", color: "var(--mr-primary)", padding: "3px 10px", borderRadius: "6px", fontWeight: 800, fontSize: "0.88rem" }, children: item.price })
        ] }),
        /* @__PURE__ */ jsx3("p", { style: { margin: 0, color: "var(--mr-muted)", fontSize: "0.92rem", lineHeight: 1.55 }, children: item.description || item.desc })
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
  return /* @__PURE__ */ jsxs3("section", { id: "reviews", className: "mr-scope", style: { background: "var(--section-bg, var(--mr-bg))", padding: "4rem 1.5rem" }, children: [
    /* @__PURE__ */ jsx3(StyleTag3, {}),
    /* @__PURE__ */ jsxs3("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "0 auto" }, children: [
      /* @__PURE__ */ jsx3("h2", { className: "mr-serif", style: { fontSize: "2.2rem", textAlign: "center", margin: "0 0 2rem", color: "var(--section-heading-color, var(--mr-primary))" }, children: heading }),
      /* @__PURE__ */ jsx3("div", { className: "platform-grid", children: reviews.map((r, idx) => /* @__PURE__ */ jsxs3(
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
            /* @__PURE__ */ jsx3("div", { style: { height: "4px", background: "linear-gradient(90deg, #b91c1c, #d97706)" } }),
            /* @__PURE__ */ jsxs3("div", { style: { padding: "1.6rem 1.4rem" }, children: [
              /* @__PURE__ */ jsxs3("p", { style: { margin: "0 0 1rem", fontStyle: "italic", lineHeight: 1.6 }, children: [
                "\u201C",
                r.quote || r.text,
                "\u201D"
              ] }),
              /* @__PURE__ */ jsxs3("footer", { style: { fontSize: "0.85rem", fontWeight: 700, color: "var(--mr-primary)" }, children: [
                "\u2014 ",
                r.author || "Guest",
                " \u2014",
                r.role ? /* @__PURE__ */ jsx3("div", { style: { color: "var(--mr-muted)", fontWeight: 400, marginTop: "2px" }, children: r.role }) : null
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
  return /* @__PURE__ */ jsxs3("footer", { className: "mr-scope", style: { background: "var(--section-bg, #7f1d1d)", color: "#fff8f0", padding: "2.75rem 1.5rem 1.75rem" }, children: [
    /* @__PURE__ */ jsx3(StyleTag3, {}),
    /* @__PURE__ */ jsxs3("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "0 auto", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "1.25rem", paddingBottom: "1.5rem", borderBottom: "1px solid rgba(255, 248, 240, 0.2)" }, children: [
      /* @__PURE__ */ jsxs3("div", { children: [
        /* @__PURE__ */ jsx3("div", { className: "mr-serif", style: { fontSize: "1.65rem", fontWeight: 700, color: "#fde68a" }, children: brandName }),
        address && /* @__PURE__ */ jsx3("div", { style: { fontSize: "0.86rem", color: "rgba(255, 248, 240, 0.8)", marginTop: "4px" }, children: address })
      ] }),
      /* @__PURE__ */ jsx3("div", { style: { display: "flex", alignItems: "center", gap: "18px", flexWrap: "wrap" }, children: bookingLinks.map((l) => /* @__PURE__ */ jsx3("a", { href: l.href, style: { color: "#fff8f0", textDecoration: "none", fontSize: "0.85rem", fontWeight: 600 }, children: l.label }, l.href + l.label)) })
    ] }),
    /* @__PURE__ */ jsxs3("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "1rem auto 0", fontSize: "0.8rem", color: "rgba(255, 248, 240, 0.72)", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }, children: [
      /* @__PURE__ */ jsx3("span", { children: copyright }),
      /* @__PURE__ */ jsx3("span", { children: "Royal Heritage Kitchen" })
    ] })
  ] });
}

// src/shared/themes/refinedOne.tsx
import { useState as useState4 } from "react";
import { Fragment as Fragment3, jsx as jsx4, jsxs as jsxs4 } from "react/jsx-runtime";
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
  return /* @__PURE__ */ jsxs4(Fragment3, { children: [
    /* @__PURE__ */ jsx4(StyleOnce, { id: "landing-ui-platform-layout", css: PLATFORM_LAYOUT_CSS }),
    /* @__PURE__ */ jsx4(StyleOnce, { id: "landing-ui-refined-one-styles", css: RO_CSS })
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
  const [open, setOpen] = useState4(false);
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
  return /* @__PURE__ */ jsxs4("header", { className: "ro-scope ro-header", children: [
    /* @__PURE__ */ jsx4(StyleTag4, {}),
    /* @__PURE__ */ jsxs4("div", { className: "ro-header-inner", children: [
      /* @__PURE__ */ jsxs4("a", { href: homeUrl || "#top", className: "ro-wordmark", children: [
        /* @__PURE__ */ jsx4("span", { className: "ro-dot" }),
        /* @__PURE__ */ jsxs4("div", { children: [
          /* @__PURE__ */ jsx4("span", { style: { fontWeight: 700, fontSize: "15px", letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--section-heading-color, var(--ro-text))" }, children: brandName }),
          tagline && /* @__PURE__ */ jsx4("div", { style: { fontSize: "10px", color: "var(--ro-muted)", letterSpacing: "0.08em" }, children: tagline })
        ] })
      ] }),
      /* @__PURE__ */ jsxs4("div", { style: { display: "flex", alignItems: "center", gap: "24px" }, children: [
        /* @__PURE__ */ jsx4("nav", { className: "ro-links", children: links.map((l) => /* @__PURE__ */ jsx4("a", { href: l.href, children: l.label }, l.href + l.label)) }),
        /* @__PURE__ */ jsx4("a", { href: ctaUrl, className: "ro-btn", children: ctaLabel }),
        /* @__PURE__ */ jsx4("button", { type: "button", className: "ro-burger", "aria-label": "Toggle Menu", onClick: () => setOpen((v) => !v), children: open ? "\u2715" : "\u2630" })
      ] })
    ] }),
    /* @__PURE__ */ jsx4("div", { className: `ro-mobile-drawer ${open ? "is-open" : ""}`, children: links.map((l) => /* @__PURE__ */ jsx4("a", { href: l.href, onClick: () => setOpen(false), children: l.label }, l.href + l.label)) })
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
  return /* @__PURE__ */ jsxs4("section", { className: "ro-scope", style: { background: "var(--section-bg, var(--ro-bg))", padding: "4.5rem 1.5rem", borderBottom: "1px solid rgba(255,255,255,0.08)" }, children: [
    /* @__PURE__ */ jsx4(StyleTag4, {}),
    /* @__PURE__ */ jsxs4("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "0 auto" }, children: [
      eyebrow && /* @__PURE__ */ jsxs4("div", { style: { display: "inline-flex", alignItems: "center", gap: "8px", padding: "4px 12px", border: "1px solid rgba(255,255,255,0.14)", borderRadius: "999px", fontSize: "11px", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--ro-primary)", marginBottom: "20px" }, children: [
        /* @__PURE__ */ jsx4("span", { className: "ro-dot" }),
        /* @__PURE__ */ jsx4("span", { children: eyebrow })
      ] }),
      /* @__PURE__ */ jsx4(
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
      /* @__PURE__ */ jsxs4("div", { style: { display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "20px", paddingTop: "20px", borderTop: "1px solid rgba(255,255,255,0.12)" }, children: [
        subline && /* @__PURE__ */ jsx4("p", { style: { margin: 0, fontSize: "var(--section-body-size, 1.05rem)", lineHeight: 1.6, color: "var(--ro-muted)", maxWidth: "580px" }, children: subline }),
        ctaText && /* @__PURE__ */ jsxs4("a", { href: ctaUrl, className: "ro-btn", children: [
          ctaText,
          " \u2192"
        ] })
      ] }),
      heroImage && /* @__PURE__ */ jsx4("div", { style: { marginTop: "32px", borderRadius: "var(--card-radius, 10px)", overflow: "hidden", border: "1px solid rgba(255,255,255,0.12)" }, children: /* @__PURE__ */ jsx4("img", { src: heroImage, alt: headline, style: { width: "100%", height: "380px", objectFit: "cover", display: "block" } }) })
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
  return /* @__PURE__ */ jsxs4("section", { id: "why", className: "ro-scope", style: { background: "var(--section-bg, var(--ro-bg))", padding: "4.5rem 1.5rem" }, children: [
    /* @__PURE__ */ jsx4(StyleTag4, {}),
    /* @__PURE__ */ jsxs4("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "0 auto" }, children: [
      /* @__PURE__ */ jsx4("div", { style: { fontSize: "11px", fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--ro-accent)", marginBottom: "8px" }, children: label }),
      /* @__PURE__ */ jsx4("h2", { className: "ro-serif", style: { fontSize: "2.15rem", margin: "0 0 2rem", color: "var(--section-heading-color, var(--ro-text))" }, children: title }),
      /* @__PURE__ */ jsx4("div", { className: "ro-bento", children: cards.map((c, idx) => /* @__PURE__ */ jsxs4("article", { className: "ro-bento-cell", children: [
        /* @__PURE__ */ jsxs4("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" }, children: [
          /* @__PURE__ */ jsxs4("span", { style: { fontFamily: "monospace", fontSize: "13px", fontWeight: 700, color: "var(--ro-primary)" }, children: [
            "0",
            idx + 1
          ] }),
          /* @__PURE__ */ jsx4("span", { style: { width: "24px", height: "1px", background: "rgba(255,255,255,0.2)" } })
        ] }),
        /* @__PURE__ */ jsx4("h3", { style: { margin: "0 0 8px", fontSize: "1.15rem", fontWeight: 700, color: "var(--ro-text)" }, children: c.title }),
        /* @__PURE__ */ jsx4("p", { style: { margin: 0, color: "var(--ro-muted)", fontSize: "0.92rem", lineHeight: 1.58 }, children: c.description || c.desc })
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
  return /* @__PURE__ */ jsxs4("section", { id: "menu", className: "ro-scope", style: { background: "var(--section-bg, var(--ro-bg))", padding: "4.5rem 1.5rem" }, children: [
    /* @__PURE__ */ jsx4(StyleTag4, {}),
    /* @__PURE__ */ jsxs4("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "0 auto" }, children: [
      /* @__PURE__ */ jsxs4("div", { style: { marginBottom: "2rem" }, children: [
        /* @__PURE__ */ jsx4("h2", { className: "ro-serif", style: { fontSize: "2.15rem", margin: "0 0 6px", color: "var(--section-heading-color, var(--ro-text))" }, children: heading }),
        subtitle && /* @__PURE__ */ jsx4("p", { style: { margin: 0, color: "var(--ro-muted)" }, children: subtitle })
      ] }),
      /* @__PURE__ */ jsx4("div", { className: "ro-menu-grid", children: items.map((item, idx) => /* @__PURE__ */ jsxs4(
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
            /* @__PURE__ */ jsxs4("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "12px" }, children: [
              /* @__PURE__ */ jsx4("h3", { style: { margin: 0, fontSize: "1.08rem", fontWeight: 700, color: "var(--ro-text)" }, children: item.title || item.name }),
              item.price && /* @__PURE__ */ jsx4("span", { style: { fontFamily: "monospace", fontWeight: 700, fontSize: "0.95rem", color: "var(--ro-primary)" }, children: item.price })
            ] }),
            /* @__PURE__ */ jsx4("p", { style: { margin: 0, color: "var(--ro-muted)", fontSize: "0.9rem", lineHeight: 1.5 }, children: item.description || item.desc })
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
  return /* @__PURE__ */ jsxs4("section", { id: "reviews", className: "ro-scope", style: { background: "var(--section-bg, var(--ro-bg))", padding: "4.5rem 1.5rem" }, children: [
    /* @__PURE__ */ jsx4(StyleTag4, {}),
    /* @__PURE__ */ jsxs4("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "0 auto" }, children: [
      /* @__PURE__ */ jsx4("h2", { className: "ro-serif", style: { fontSize: "2.1rem", margin: "0 0 2rem", color: "var(--section-heading-color, var(--ro-text))" }, children: heading }),
      /* @__PURE__ */ jsx4("div", { className: "platform-grid", children: reviews.map((r, idx) => /* @__PURE__ */ jsxs4(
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
            /* @__PURE__ */ jsxs4("p", { style: { margin: "0 0 1rem", lineHeight: 1.6, color: "var(--ro-text)" }, children: [
              "\u201C",
              r.quote || r.text,
              "\u201D"
            ] }),
            /* @__PURE__ */ jsxs4("footer", { style: { fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--ro-muted)" }, children: [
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
  return /* @__PURE__ */ jsxs4("footer", { className: "ro-scope", style: { background: "var(--section-bg, #090d14)", borderTop: "1px solid rgba(255,255,255,0.1)", padding: "3rem 1.5rem 2rem" }, children: [
    /* @__PURE__ */ jsx4(StyleTag4, {}),
    /* @__PURE__ */ jsxs4("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "0 auto", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: "2rem", paddingBottom: "2rem", borderBottom: "1px solid rgba(255,255,255,0.08)" }, children: [
      /* @__PURE__ */ jsxs4("div", { children: [
        /* @__PURE__ */ jsx4("div", { style: { fontSize: "1.25rem", fontWeight: 800, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--ro-text)" }, children: brandName }),
        address && /* @__PURE__ */ jsx4("div", { style: { fontSize: "0.86rem", color: "var(--ro-muted)", marginTop: "8px" }, children: address })
      ] }),
      /* @__PURE__ */ jsx4("div", { style: { display: "flex", gap: "20px", flexWrap: "wrap" }, children: bookingLinks.map((l) => /* @__PURE__ */ jsx4("a", { href: l.href, style: { color: "var(--ro-muted)", textDecoration: "none", fontSize: "0.84rem", textTransform: "uppercase", letterSpacing: "0.08em" }, children: l.label }, l.href + l.label)) })
    ] }),
    /* @__PURE__ */ jsxs4("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "1.25rem auto 0", fontSize: "0.78rem", color: "var(--ro-muted)", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px" }, children: [
      /* @__PURE__ */ jsx4("span", { children: copyright }),
      /* @__PURE__ */ jsx4("span", { style: { fontFamily: "monospace" }, children: "DIRECT ORDERING ENABLED" })
    ] })
  ] });
}

// src/shared/themePresets.tsx
import { jsx as jsx5, jsxs as jsxs5 } from "react/jsx-runtime";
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
  if (themeKey === "le-tosoro") return /* @__PURE__ */ jsx5(LeTosoroHeader, { ...headerProps });
  if (themeKey === "seadock") return /* @__PURE__ */ jsx5(SeadockHeader, { ...headerProps });
  if (themeKey === "maryadaramanna") return /* @__PURE__ */ jsx5(MaryadaramannaHeader, { ...headerProps });
  if (themeKey === "refined-one") return /* @__PURE__ */ jsx5(RefinedOneHeader, { ...headerProps });
  const t = THEME_PRESETS[themeKey] || THEME_PRESETS.antera;
  const bookingLinks = appendBookingLinks([], {
    basePath,
    enableTableBooking,
    enableCateringBooking,
    enableFranchiseBooking
  });
  return /* @__PURE__ */ jsx5(
    "header",
    {
      style: {
        background: `var(--section-bg, ${t.bg})`,
        color: `var(--brand-text, ${t.text})`,
        borderBottom: `1px solid color-mix(in srgb, ${t.text} 12%, transparent)`,
        padding: "1rem 1.5rem",
        fontFamily: `var(--section-font-family, ${t.fontBody})`
      },
      children: /* @__PURE__ */ jsxs5(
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
            /* @__PURE__ */ jsxs5("a", { href: homeUrl || "#top", style: { textDecoration: "none", color: "inherit" }, children: [
              /* @__PURE__ */ jsx5(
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
              tagline && /* @__PURE__ */ jsx5("div", { style: { fontSize: "0.75rem", color: t.muted }, children: tagline })
            ] }),
            /* @__PURE__ */ jsxs5("div", { style: { display: "flex", alignItems: "center", gap: "1.25rem", flexWrap: "wrap" }, children: [
              bookingLinks.length > 0 && /* @__PURE__ */ jsx5("nav", { style: { display: "flex", alignItems: "center", gap: "1rem" }, children: bookingLinks.map((l) => /* @__PURE__ */ jsx5(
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
              /* @__PURE__ */ jsx5(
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
  if (themeKey === "le-tosoro") return /* @__PURE__ */ jsx5(LeTosoroHero, { ...heroProps });
  if (themeKey === "seadock") return /* @__PURE__ */ jsx5(SeadockHero, { ...heroProps });
  if (themeKey === "maryadaramanna") return /* @__PURE__ */ jsx5(MaryadaramannaHero, { ...heroProps });
  if (themeKey === "refined-one") return /* @__PURE__ */ jsx5(RefinedOneHero, { ...heroProps });
  const t = THEME_PRESETS[themeKey] || THEME_PRESETS.antera;
  return /* @__PURE__ */ jsx5(
    "section",
    {
      style: {
        background: `var(--section-bg, ${t.bg})`,
        color: `var(--brand-text, ${t.text})`,
        padding: "4.5rem 1.5rem",
        fontFamily: `var(--section-font-family, ${t.fontBody})`
      },
      children: /* @__PURE__ */ jsxs5(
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
            /* @__PURE__ */ jsxs5("div", { children: [
              eyebrow && /* @__PURE__ */ jsx5(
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
              /* @__PURE__ */ jsx5(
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
              subline && /* @__PURE__ */ jsx5(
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
              ctaText && /* @__PURE__ */ jsx5(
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
            heroImage && /* @__PURE__ */ jsx5("div", { style: { borderRadius: "var(--radius-card, 1rem)", overflow: "hidden" }, children: /* @__PURE__ */ jsx5("img", { src: heroImage, alt: headline, style: { width: "100%", height: "360px", objectFit: "cover", display: "block" } }) })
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
  if (themeKey === "le-tosoro") return /* @__PURE__ */ jsx5(LeTosoroWhy, { ...whyProps });
  if (themeKey === "seadock") return /* @__PURE__ */ jsx5(SeadockWhy, { ...whyProps });
  if (themeKey === "maryadaramanna") return /* @__PURE__ */ jsx5(MaryadaramannaWhy, { ...whyProps });
  if (themeKey === "refined-one") return /* @__PURE__ */ jsx5(RefinedOneWhy, { ...whyProps });
  const t = THEME_PRESETS[themeKey] || THEME_PRESETS.antera;
  return /* @__PURE__ */ jsxs5(
    "section",
    {
      style: {
        background: `var(--section-bg, ${t.bg})`,
        color: `var(--brand-text, ${t.text})`,
        padding: "4rem 1.5rem",
        fontFamily: `var(--section-font-family, ${t.fontBody})`
      },
      children: [
        /* @__PURE__ */ jsx5(StyleOnce, { id: "landing-ui-platform-layout", css: PLATFORM_LAYOUT_CSS }),
        /* @__PURE__ */ jsxs5("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "0 auto" }, children: [
          /* @__PURE__ */ jsx5("div", { style: { fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: t.accent, marginBottom: "0.5rem" }, children: label }),
          /* @__PURE__ */ jsx5(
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
          /* @__PURE__ */ jsx5("div", { className: "platform-grid", children: cards.map((c, idx) => /* @__PURE__ */ jsxs5(
            "article",
            {
              style: {
                background: `var(--brand-surface, ${t.surface})`,
                borderRadius: "var(--radius-card, 1rem)",
                padding: "1.5rem",
                border: `1px solid var(--card-border, color-mix(in srgb, ${t.text} 12%, transparent))`
              },
              children: [
                /* @__PURE__ */ jsx5("div", { style: { fontSize: "1.5rem", marginBottom: "0.75rem" }, children: c.icon || "\u2726" }),
                /* @__PURE__ */ jsx5("h3", { style: { margin: "0 0 0.5rem 0", fontFamily: t.fontHeading, fontSize: "1.25rem" }, children: c.title }),
                /* @__PURE__ */ jsx5("p", { style: { margin: 0, color: t.muted, fontSize: "0.95rem", lineHeight: 1.55 }, children: c.description || c.desc })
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
  if (themeKey === "le-tosoro") return /* @__PURE__ */ jsx5(LeTosoroMenu, { ...menuProps });
  if (themeKey === "seadock") return /* @__PURE__ */ jsx5(SeadockMenu, { ...menuProps });
  if (themeKey === "maryadaramanna") return /* @__PURE__ */ jsx5(MaryadaramannaMenu, { ...menuProps });
  if (themeKey === "refined-one") return /* @__PURE__ */ jsx5(RefinedOneMenu, { ...menuProps });
  const t = THEME_PRESETS[themeKey] || THEME_PRESETS.antera;
  return /* @__PURE__ */ jsx5(
    "section",
    {
      id: "menu",
      style: {
        background: `var(--section-bg, ${t.bg})`,
        color: `var(--brand-text, ${t.text})`,
        padding: "4rem 1.5rem",
        fontFamily: `var(--section-font-family, ${t.fontBody})`
      },
      children: /* @__PURE__ */ jsxs5("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "0 auto" }, children: [
        /* @__PURE__ */ jsx5(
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
        subtitle && /* @__PURE__ */ jsx5("p", { style: { margin: "0 0 2rem 0", color: t.muted }, children: subtitle }),
        /* @__PURE__ */ jsx5("div", { className: "platform-grid", children: items.map((item, idx) => /* @__PURE__ */ jsxs5(
          "article",
          {
            style: {
              background: `var(--brand-surface, ${t.surface})`,
              borderRadius: "var(--radius-card, 1rem)",
              padding: "1.5rem",
              border: `1px solid var(--card-border, color-mix(in srgb, ${t.text} 12%, transparent))`
            },
            children: [
              /* @__PURE__ */ jsxs5("div", { style: { display: "flex", justifyContent: "space-between", gap: "8px", marginBottom: "0.5rem" }, children: [
                /* @__PURE__ */ jsx5("h3", { style: { margin: 0, fontFamily: t.fontHeading, fontSize: "1.2rem" }, children: item.title || item.name }),
                item.price && /* @__PURE__ */ jsx5("span", { style: { fontWeight: 700, color: t.primary }, children: item.price })
              ] }),
              /* @__PURE__ */ jsx5("p", { style: { margin: 0, color: t.muted, fontSize: "0.92rem", lineHeight: 1.55 }, children: item.description || item.desc })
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
  if (themeKey === "le-tosoro") return /* @__PURE__ */ jsx5(LeTosoroTestimonials, { ...reviewProps });
  if (themeKey === "seadock") return /* @__PURE__ */ jsx5(SeadockTestimonials, { ...reviewProps });
  if (themeKey === "maryadaramanna") return /* @__PURE__ */ jsx5(MaryadaramannaTestimonials, { ...reviewProps });
  if (themeKey === "refined-one") return /* @__PURE__ */ jsx5(RefinedOneTestimonials, { ...reviewProps });
  const t = THEME_PRESETS[themeKey] || THEME_PRESETS.antera;
  return /* @__PURE__ */ jsx5(
    "section",
    {
      style: {
        background: `var(--section-bg, ${t.bg})`,
        color: `var(--brand-text, ${t.text})`,
        padding: "4rem 1.5rem",
        fontFamily: `var(--section-font-family, ${t.fontBody})`
      },
      children: /* @__PURE__ */ jsxs5("div", { style: { maxWidth: "var(--section-container-max-width, 1200px)", margin: "0 auto" }, children: [
        /* @__PURE__ */ jsx5(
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
        /* @__PURE__ */ jsx5("div", { className: "platform-grid", children: reviews.map((r, idx) => /* @__PURE__ */ jsxs5(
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
              /* @__PURE__ */ jsxs5("p", { style: { margin: "0 0 1rem 0", fontStyle: "italic", lineHeight: 1.6 }, children: [
                "\u201C",
                r.quote || r.text,
                "\u201D"
              ] }),
              /* @__PURE__ */ jsxs5("footer", { style: { fontSize: "0.85rem", fontWeight: 700, color: t.primary }, children: [
                r.author || "Guest",
                " ",
                r.role ? /* @__PURE__ */ jsxs5("span", { style: { color: t.muted, fontWeight: 400 }, children: [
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
  if (themeKey === "le-tosoro") return /* @__PURE__ */ jsx5(LeTosoroFooter, { ...footerProps });
  if (themeKey === "seadock") return /* @__PURE__ */ jsx5(SeadockFooter, { ...footerProps });
  if (themeKey === "maryadaramanna") return /* @__PURE__ */ jsx5(MaryadaramannaFooter, { ...footerProps });
  if (themeKey === "refined-one") return /* @__PURE__ */ jsx5(RefinedOneFooter, { ...footerProps });
  const t = THEME_PRESETS[themeKey] || THEME_PRESETS.antera;
  const bookingLinks = appendBookingLinks([], {
    basePath,
    enableTableBooking,
    enableCateringBooking,
    enableFranchiseBooking
  });
  return /* @__PURE__ */ jsx5(
    "footer",
    {
      style: {
        background: `var(--section-bg, ${t.surface})`,
        color: `var(--brand-text, ${t.text})`,
        padding: "2.5rem 1.5rem",
        borderTop: `1px solid color-mix(in srgb, ${t.text} 12%, transparent)`,
        fontFamily: `var(--section-font-family, ${t.fontBody})`
      },
      children: /* @__PURE__ */ jsxs5(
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
            /* @__PURE__ */ jsxs5("div", { children: [
              /* @__PURE__ */ jsx5("strong", { style: { fontFamily: t.fontHeading, fontSize: "1.1rem", color: t.primary }, children: brandName }),
              /* @__PURE__ */ jsx5("div", { style: { color: t.muted, marginTop: "0.25rem" }, children: copyright })
            ] }),
            bookingLinks.length > 0 && /* @__PURE__ */ jsx5("div", { style: { display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }, children: bookingLinks.map((l) => /* @__PURE__ */ jsx5("a", { href: l.href, style: { color: t.muted, textDecoration: "none" }, children: l.label }, l.href)) }),
            address && /* @__PURE__ */ jsx5("div", { style: { color: t.muted }, children: address })
          ]
        }
      )
    }
  );
}

// src/shared/withStyleProps.tsx
import { jsx as jsx6 } from "react/jsx-runtime";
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
      return /* @__PURE__ */ jsx6(Wrapped, { ...rest });
    }
    const styleVars = resolveStyleVars(rootStyles, cardStyles, styleOverrides);
    const mergedStyle = {
      ...styleVars,
      ...style,
      ...styles
    };
    return /* @__PURE__ */ jsx6("div", { className, style: mergedStyle, children: /* @__PURE__ */ jsx6(Wrapped, { ...rest }) });
  };
  StyledComponent.displayName = displayName || Wrapped.displayName || Wrapped.name || "StyledComponent";
  return StyledComponent;
}

export {
  appendBookingLinks,
  PLATFORM_LAYOUT_CSS,
  ACETERNITY_CSS,
  StyleOnce,
  AceternityStyleOnce,
  THEME_PRESETS,
  ThemedHeader,
  ThemedHero,
  ThemedWhyUs,
  ThemedMenu,
  ThemedTestimonials,
  ThemedFooter,
  withStyleProps
};
//# sourceMappingURL=chunk-PBWTAIL3.js.map
