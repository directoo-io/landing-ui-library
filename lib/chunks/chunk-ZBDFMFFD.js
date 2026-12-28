'use client';
import {
  AceternityStyleOnce,
  withStyleProps
} from "./chunk-PBWTAIL3.js";

// src/components/acet-3d-gallery/index.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function ParallaxGallerySection({
  label = "Our Space",
  title = "3D Perspective Gallery",
  items = []
}) {
  return /* @__PURE__ */ jsxs("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ jsx(AceternityStyleOnce, {}),
    /* @__PURE__ */ jsxs("div", { className: "acet-container", children: [
      /* @__PURE__ */ jsx("span", { className: "acet-eyebrow", children: label }),
      /* @__PURE__ */ jsx("h2", { className: "acet-h2", children: title }),
      /* @__PURE__ */ jsx("div", { className: "acet-3d-grid", children: items.slice(0, 8).map((item, idx) => /* @__PURE__ */ jsx("div", { className: "acet-3d-card", children: /* @__PURE__ */ jsxs("div", { className: "acet-card acet-3d-inner", children: [
        (item.image || item.src) && /* @__PURE__ */ jsx("div", { style: { aspectRatio: "4 / 3", overflow: "hidden" }, children: /* @__PURE__ */ jsx("img", { src: item.image || item.src, alt: item.label || item.title || "", style: { width: "100%", height: "100%", objectFit: "cover", display: "block" } }) }),
        /* @__PURE__ */ jsx("div", { style: { padding: 14, fontSize: 13, fontWeight: 700, color: "var(--acet-text)" }, children: item.label || item.title })
      ] }) }, idx)) })
    ] })
  ] });
}

// src/components/acet-aurora-hero/index.tsx
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
function AuroraHero({
  eyebrow = "Rooftop & Kitchen",
  headline = "Evenings lit by aurora & flavour.",
  subline = "From wood-fired pizzas and Asian wok classics to freshly brewed coffee under the stars.",
  ctaText = "Explore Menu",
  ctaUrl = "#menu"
}) {
  return /* @__PURE__ */ jsxs2("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ jsx2(AceternityStyleOnce, {}),
    /* @__PURE__ */ jsx2("div", { className: "acet-aurora-layer", "aria-hidden": "true" }),
    /* @__PURE__ */ jsxs2("div", { className: "acet-container", style: { textAlign: "center", paddingTop: 64, paddingBottom: 64 }, children: [
      /* @__PURE__ */ jsxs2("span", { className: "acet-eyebrow", children: [
        "\u2726 ",
        eyebrow
      ] }),
      /* @__PURE__ */ jsx2("h1", { className: "acet-h1", style: { maxWidth: 820, marginInline: "auto" }, children: headline }),
      /* @__PURE__ */ jsx2("p", { className: "acet-sub", style: { marginInline: "auto", marginBottom: 30 }, children: subline }),
      /* @__PURE__ */ jsxs2("a", { href: ctaUrl, className: "acet-shimmer-btn", children: [
        ctaText,
        " \u2192"
      ] })
    ] })
  ] });
}

// src/components/acet-bento-grid/index.tsx
import { jsx as jsx3, jsxs as jsxs3 } from "react/jsx-runtime";
function BentoGridSection({
  label = "Featured Collection",
  title = "Explore our signature highlights",
  subtitle = "Asymmetric Bento Grid built for dishes, spaces, or features.",
  items = []
}) {
  return /* @__PURE__ */ jsxs3("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ jsx3(AceternityStyleOnce, {}),
    /* @__PURE__ */ jsxs3("div", { className: "acet-container", children: [
      /* @__PURE__ */ jsx3("span", { className: "acet-eyebrow", children: label }),
      /* @__PURE__ */ jsx3("h2", { className: "acet-h2", children: title }),
      subtitle && /* @__PURE__ */ jsx3("p", { className: "acet-sub", children: subtitle }),
      /* @__PURE__ */ jsx3("div", { className: "acet-bento", children: items.slice(0, 6).map((item, idx) => {
        const isWide = idx === 0 || idx === 3;
        return /* @__PURE__ */ jsxs3("div", { className: `acet-card ${isWide ? "acet-bento-wide" : ""}`, style: { display: "flex", flexDirection: "column" }, children: [
          item.image && /* @__PURE__ */ jsxs3("div", { style: { height: isWide ? 240 : 190, overflow: "hidden", position: "relative" }, children: [
            /* @__PURE__ */ jsx3("img", { src: item.image, alt: item.name || item.title || "", style: { width: "100%", height: "100%", objectFit: "cover", display: "block" } }),
            item.badge && /* @__PURE__ */ jsx3("span", { style: { position: "absolute", top: 12, left: 12, padding: "4px 10px", borderRadius: 999, background: "rgba(9,9,11,0.82)", color: "var(--acet-primary)", fontSize: 11, fontWeight: 700 }, children: item.badge })
          ] }),
          /* @__PURE__ */ jsxs3("div", { style: { padding: 20 }, children: [
            /* @__PURE__ */ jsx3("h3", { style: { margin: "0 0 6px", fontSize: "1.15rem", fontWeight: 700, color: "var(--acet-text)" }, children: item.name || item.title }),
            (item.desc || item.description) && /* @__PURE__ */ jsx3("p", { style: { margin: 0, fontSize: 14, lineHeight: 1.55, color: "var(--acet-muted)" }, children: item.desc || item.description })
          ] })
        ] }, idx);
      }) })
    ] })
  ] });
}

// src/components/acet-glow-cards/index.tsx
import { jsx as jsx4, jsxs as jsxs4 } from "react/jsx-runtime";
function GlowingCardsSection({
  label = "Why Choose Us",
  title = "Built with precision & care",
  cards = []
}) {
  return /* @__PURE__ */ jsxs4("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ jsx4(AceternityStyleOnce, {}),
    /* @__PURE__ */ jsxs4("div", { className: "acet-container", children: [
      /* @__PURE__ */ jsx4("span", { className: "acet-eyebrow", children: label }),
      /* @__PURE__ */ jsx4("h2", { className: "acet-h2", children: title }),
      /* @__PURE__ */ jsx4("div", { className: "acet-glow-grid", children: cards.map((card, i) => /* @__PURE__ */ jsxs4("div", { className: "acet-card", style: { padding: 24 }, children: [
        /* @__PURE__ */ jsx4("div", { style: { fontSize: 24, marginBottom: 12 }, children: card.icon || "\u2726" }),
        /* @__PURE__ */ jsx4("h3", { style: { margin: "0 0 8px", fontSize: "1.15rem", fontWeight: 700, color: "var(--acet-text)" }, children: card.title }),
        /* @__PURE__ */ jsx4("p", { style: { margin: 0, fontSize: 14, lineHeight: 1.6, color: "var(--acet-muted)" }, children: card.desc || card.description })
      ] }, i)) })
    ] })
  ] });
}

// src/components/acet-lamp-hero/index.tsx
import { jsx as jsx5, jsxs as jsxs5 } from "react/jsx-runtime";
function LampEffectHero({
  eyebrow = "Signature Experience",
  headline = "Dining under a warm spotlight.",
  subline = "Bold flavours, open-air rooftop seating, and handcrafted plates made fresh to order.",
  ctaText = "Order Now",
  ctaUrl = "#menu"
}) {
  return /* @__PURE__ */ jsxs5("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ jsx5(AceternityStyleOnce, {}),
    /* @__PURE__ */ jsx5("div", { className: "acet-lamp-beam", "aria-hidden": "true" }),
    /* @__PURE__ */ jsxs5("div", { className: "acet-container acet-lamp-wrap", children: [
      /* @__PURE__ */ jsx5("div", { className: "acet-lamp-bar", "aria-hidden": "true" }),
      /* @__PURE__ */ jsxs5("span", { className: "acet-eyebrow", children: [
        "\u2726 ",
        eyebrow
      ] }),
      /* @__PURE__ */ jsx5("h1", { className: "acet-h1", style: { maxWidth: 760 }, children: headline }),
      /* @__PURE__ */ jsx5("p", { className: "acet-sub", style: { marginBottom: 28 }, children: subline }),
      /* @__PURE__ */ jsxs5("a", { href: ctaUrl, className: "acet-shimmer-btn", children: [
        ctaText,
        " \u2192"
      ] })
    ] })
  ] });
}

// src/components/acet-moving-cards/index.tsx
import { jsx as jsx6, jsxs as jsxs6 } from "react/jsx-runtime";
function InfiniteMovingCardsSection({
  label = "Guest Voices",
  title = "Loved by our community",
  items = []
}) {
  const list = items.length > 0 ? items : [
    { text: "Incredible ambience and unforgettable flavours.", author: "Aarav K.", role: "Regular Guest" },
    { text: "Fast direct ordering and warm hospitality every time.", author: "Meera S.", role: "Google Reviewer" }
  ];
  return /* @__PURE__ */ jsxs6("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ jsx6(AceternityStyleOnce, {}),
    /* @__PURE__ */ jsxs6("div", { className: "acet-container", children: [
      /* @__PURE__ */ jsx6("span", { className: "acet-eyebrow", children: label }),
      /* @__PURE__ */ jsx6("h2", { className: "acet-h2", children: title }),
      /* @__PURE__ */ jsx6("div", { className: "acet-marquee", children: /* @__PURE__ */ jsxs6("div", { className: "acet-marquee-track", children: [
        list.map((item, idx) => /* @__PURE__ */ jsxs6("div", { className: "acet-card acet-moving-card", children: [
          /* @__PURE__ */ jsx6("div", { style: { color: "var(--acet-primary)", marginBottom: 10, fontSize: 13 }, children: "\u2605\u2605\u2605\u2605\u2605" }),
          /* @__PURE__ */ jsxs6("p", { style: { margin: "0 0 14px", fontSize: 14, lineHeight: 1.6, color: "var(--acet-text)" }, children: [
            "\u201C",
            item.text || item.quote,
            "\u201D"
          ] }),
          /* @__PURE__ */ jsx6("div", { style: { fontSize: 12, fontWeight: 700, color: "var(--acet-primary)" }, children: item.author || "Guest" }),
          item.role && /* @__PURE__ */ jsx6("div", { style: { fontSize: 11, color: "var(--acet-muted)" }, children: item.role })
        ] }, `orig-${idx}`)),
        list.map((item, idx) => /* @__PURE__ */ jsxs6("div", { className: "acet-card acet-moving-card", "aria-hidden": "true", children: [
          /* @__PURE__ */ jsx6("div", { style: { color: "var(--acet-primary)", marginBottom: 10, fontSize: 13 }, children: "\u2605\u2605\u2605\u2605\u2605" }),
          /* @__PURE__ */ jsxs6("p", { style: { margin: "0 0 14px", fontSize: 14, lineHeight: 1.6, color: "var(--acet-text)" }, children: [
            "\u201C",
            item.text || item.quote,
            "\u201D"
          ] }),
          /* @__PURE__ */ jsx6("div", { style: { fontSize: 12, fontWeight: 700, color: "var(--acet-primary)" }, children: item.author || "Guest" }),
          item.role && /* @__PURE__ */ jsx6("div", { style: { fontSize: 11, color: "var(--acet-muted)" }, children: item.role })
        ] }, `dup-${idx}`))
      ] }) })
    ] })
  ] });
}

// src/components/acet-spotlight-hero/index.tsx
import { jsx as jsx7, jsxs as jsxs7 } from "react/jsx-runtime";
function SpotlightHero({
  eyebrow = "Spotlight Hero",
  headline = "Crafted for memorable dining moments.",
  subline = "Experience chef-curated flavours, warm hospitality, and effortless direct ordering.",
  ctaText = "Order Now",
  ctaUrl = "#menu",
  heroImage = ""
}) {
  return /* @__PURE__ */ jsxs7("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ jsx7(AceternityStyleOnce, {}),
    /* @__PURE__ */ jsx7("div", { className: "acet-grid-bg", "aria-hidden": "true" }),
    /* @__PURE__ */ jsx7("div", { className: "acet-spotlight", "aria-hidden": "true" }),
    /* @__PURE__ */ jsxs7(
      "div",
      {
        className: heroImage ? "acet-container acet-spotlight-grid" : "acet-container",
        children: [
          /* @__PURE__ */ jsxs7("div", { children: [
            /* @__PURE__ */ jsxs7("span", { className: "acet-eyebrow", children: [
              "\u2726 ",
              eyebrow
            ] }),
            /* @__PURE__ */ jsx7("h1", { className: "acet-h1", children: headline }),
            /* @__PURE__ */ jsx7("p", { className: "acet-sub", style: { marginBottom: 28 }, children: subline }),
            /* @__PURE__ */ jsxs7("a", { href: ctaUrl, className: "acet-shimmer-btn", children: [
              ctaText,
              " \u2192"
            ] })
          ] }),
          heroImage && /* @__PURE__ */ jsx7("div", { className: "acet-card", style: { aspectRatio: "4 / 3" }, children: /* @__PURE__ */ jsx7("img", { src: heroImage, alt: headline, style: { width: "100%", height: "100%", objectFit: "cover", display: "block" } }) })
        ]
      }
    )
  ] });
}

// src/components/magic-border-beam/index.tsx
import { jsx as jsx8, jsxs as jsxs8 } from "react/jsx-runtime";
function BorderBeamSection({
  label = "Chef Showcase",
  title = "Crafted with zero shortcuts",
  subtitle = "Animated gradient border beam spotlighting your signature offer, chef promise, or flagship dish.",
  ctaText = "Order Direct",
  ctaUrl = "#menu"
}) {
  return /* @__PURE__ */ jsxs8("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ jsx8(AceternityStyleOnce, {}),
    /* @__PURE__ */ jsx8("div", { className: "acet-container", children: /* @__PURE__ */ jsx8("div", { className: "acet-beam-box", children: /* @__PURE__ */ jsxs8("div", { className: "acet-beam-inner", style: { display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 24 }, children: [
      /* @__PURE__ */ jsxs8("div", { style: { maxWidth: 640 }, children: [
        /* @__PURE__ */ jsx8("span", { className: "acet-eyebrow", children: label }),
        /* @__PURE__ */ jsx8("h2", { className: "acet-h2", children: title }),
        /* @__PURE__ */ jsx8("p", { className: "acet-sub", children: subtitle })
      ] }),
      /* @__PURE__ */ jsxs8("a", { href: ctaUrl, className: "acet-shimmer-btn", children: [
        ctaText,
        " \u2192"
      ] })
    ] }) }) })
  ] });
}

// src/components/magic-number-ticker/index.tsx
import { jsx as jsx9, jsxs as jsxs9 } from "react/jsx-runtime";
function NumberTickerSection({
  stats = [
    { value: "4.8\u2605", label: "Google Rating" },
    { value: "1,200+", label: "Happy Guests" },
    { value: "45+", label: "Signature Dishes" },
    { value: "30 Min", label: "Direct Delivery" }
  ]
}) {
  return /* @__PURE__ */ jsxs9("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ jsx9(AceternityStyleOnce, {}),
    /* @__PURE__ */ jsx9("div", { className: "acet-container", style: { paddingTop: 48, paddingBottom: 48 }, children: /* @__PURE__ */ jsx9("div", { className: "acet-ticker-grid", children: stats.map((st, idx) => /* @__PURE__ */ jsxs9("div", { className: "acet-card", style: { padding: 24, textAlign: "center" }, children: [
      /* @__PURE__ */ jsx9("div", { className: "acet-ticker-val", children: st.value }),
      /* @__PURE__ */ jsx9("div", { style: { marginTop: 8, fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--acet-muted)" }, children: st.label })
    ] }, idx)) }) })
  ] });
}

// src/components/magic-shimmer-cta/index.tsx
import { jsx as jsx10, jsxs as jsxs10 } from "react/jsx-runtime";
function ShimmerCtaSection({
  eyebrow = "Direct Ordering",
  title = "Ready for your next table?",
  subtitle = "Reserve a table or order directly from our kitchen with zero middleman markup.",
  ctaText = "Order Now",
  ctaUrl = "#menu"
}) {
  return /* @__PURE__ */ jsxs10("section", { className: "acet-wrap", children: [
    /* @__PURE__ */ jsx10(AceternityStyleOnce, {}),
    /* @__PURE__ */ jsx10("div", { className: "acet-spotlight", "aria-hidden": "true" }),
    /* @__PURE__ */ jsxs10("div", { className: "acet-container", style: { textAlign: "center" }, children: [
      /* @__PURE__ */ jsx10("span", { className: "acet-eyebrow", children: eyebrow }),
      /* @__PURE__ */ jsx10("h2", { className: "acet-h2", style: { marginInline: "auto", maxWidth: 680 }, children: title }),
      /* @__PURE__ */ jsx10("p", { className: "acet-sub", style: { marginInline: "auto", marginBottom: 26 }, children: subtitle }),
      /* @__PURE__ */ jsxs10("a", { href: ctaUrl, className: "acet-shimmer-btn", children: [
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

export {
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
};
//# sourceMappingURL=chunk-ZBDFMFFD.js.map
