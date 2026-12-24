// src/components/chefs-table-story/index.tsx
import { jsx, jsxs } from "react/jsx-runtime";
function ChefsTableStory({
  eyebrow = "The Chef's Philosophy",
  heading,
  quote,
  chefName,
  story,
  ctaLabel = "Inquire for Private Dining",
  ctaUrl = "/book-table"
}) {
  return /* @__PURE__ */ jsxs(
    "div",
    {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
        gap: "2.5rem",
        alignItems: "center"
      },
      children: [
        /* @__PURE__ */ jsxs("div", { children: [
          eyebrow && /* @__PURE__ */ jsx(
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
          /* @__PURE__ */ jsx(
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
          story && /* @__PURE__ */ jsx("p", { style: { margin: "0 0 1.75rem 0", fontSize: "1rem", lineHeight: 1.7, color: "var(--brand-muted, #78716c)" }, children: story }),
          ctaLabel && /* @__PURE__ */ jsx(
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
        /* @__PURE__ */ jsxs(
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
              /* @__PURE__ */ jsxs(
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
              chefName && /* @__PURE__ */ jsx("footer", { style: { fontSize: "0.82rem", fontWeight: 700, letterSpacing: "0.06em", color: "var(--brand-primary, #b45309)" }, children: chefName })
            ]
          }
        )
      ]
    }
  );
}

// src/components/cta-banner/index.tsx
import { jsx as jsx2, jsxs as jsxs2 } from "react/jsx-runtime";
function CtaBanner({
  title,
  subtitle,
  buttonLabel,
  buttonUrl = "/book-table"
}) {
  return /* @__PURE__ */ jsxs2(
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
        /* @__PURE__ */ jsxs2("div", { children: [
          /* @__PURE__ */ jsx2(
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
          subtitle && /* @__PURE__ */ jsx2("p", { style: { margin: 0, opacity: 0.9 }, children: subtitle })
        ] }),
        /* @__PURE__ */ jsx2(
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

// src/components/hero-coastal/index.tsx
import { jsx as jsx3, jsxs as jsxs3 } from "react/jsx-runtime";
function HeroCoastal({
  eyebrow,
  headline,
  subheadline,
  ctaLabel,
  ctaUrl = "#menu",
  imageUrl
}) {
  return /* @__PURE__ */ jsxs3(
    "div",
    {
      style: {
        display: "grid",
        gridTemplateColumns: imageUrl ? "repeat(auto-fit, minmax(280px, 1fr))" : "1fr",
        gap: "2.5rem",
        alignItems: "center",
        padding: "2.5rem 0"
      },
      children: [
        /* @__PURE__ */ jsxs3("div", { children: [
          eyebrow && /* @__PURE__ */ jsx3(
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
          /* @__PURE__ */ jsx3(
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
          subheadline && /* @__PURE__ */ jsx3(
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
          ctaLabel && /* @__PURE__ */ jsx3(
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
        imageUrl && /* @__PURE__ */ jsx3(
          "div",
          {
            style: {
              borderRadius: "var(--radius-card, 1rem)",
              overflow: "hidden",
              boxShadow: "0 20px 40px rgba(0,0,0,0.12)"
            },
            children: /* @__PURE__ */ jsx3(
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

// src/components/menu-showcase/index.tsx
import { jsx as jsx4, jsxs as jsxs4 } from "react/jsx-runtime";
function MenuShowcase({
  heading,
  subtitle,
  items = [],
  gridMode = "grid"
}) {
  const layoutClass = gridMode === "flex" ? "platform-flex" : "platform-grid";
  return /* @__PURE__ */ jsxs4("div", { id: "menu", children: [
    /* @__PURE__ */ jsxs4("div", { style: { marginBottom: "2rem" }, children: [
      /* @__PURE__ */ jsx4(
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
      subtitle && /* @__PURE__ */ jsx4("p", { style: { margin: 0, color: "var(--brand-muted, #78716c)", fontSize: "1rem" }, children: subtitle })
    ] }),
    /* @__PURE__ */ jsx4("div", { className: layoutClass, children: items.map((item, idx) => /* @__PURE__ */ jsxs4(
      "article",
      {
        style: {
          backgroundColor: "var(--brand-surface, #ffffff)",
          borderRadius: "var(--radius-card, 1rem)",
          padding: "1.5rem",
          border: "1px solid color-mix(in srgb, var(--brand-text, #1c1917) 10%, transparent)",
          flex: gridMode === "flex" ? "1 1 260px" : void 0
        },
        children: [
          /* @__PURE__ */ jsxs4("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "8px" }, children: [
            /* @__PURE__ */ jsx4(
              "h3",
              {
                style: {
                  margin: "0 0 0.5rem 0",
                  fontFamily: "var(--font-heading, Georgia, serif)",
                  fontSize: "1.2rem",
                  color: "var(--brand-text, #1c1917)"
                },
                children: item.title
              }
            ),
            item.price && /* @__PURE__ */ jsx4("span", { style: { fontWeight: 700, color: "var(--brand-primary, #b45309)", fontSize: "0.95rem" }, children: item.price })
          ] }),
          /* @__PURE__ */ jsx4("p", { style: { margin: 0, color: "var(--brand-muted, #78716c)", lineHeight: 1.55, fontSize: "0.95rem" }, children: item.description })
        ]
      },
      idx
    )) })
  ] });
}

// src/components/michelin-editorial-hero/index.tsx
import { jsx as jsx5, jsxs as jsxs5 } from "react/jsx-runtime";
function MichelinEditorialHero({
  coordinates = "18.3382\xB0 N, 84.1225\xB0 E \xB7 COASTAL KITCHEN",
  hours = "TUE \u2013 SUN \xB7 18:30 \u2013 23:00",
  eyebrow = "2026 CULINARY SELECTION",
  headline,
  subline,
  primaryCta = "Reserve a Table",
  primaryUrl = "/book-table",
  secondaryCta = "Explore Tasting Menu",
  secondaryUrl = "#tasting-menu"
}) {
  return /* @__PURE__ */ jsx5(
    "section",
    {
      style: {
        background: "var(--section-bg, linear-gradient(160deg, #0d0c0b 0%, #1c1714 55%, #120f0d 100%))",
        color: "#f5efe6",
        padding: "2.5rem 1.5rem 5rem",
        position: "relative",
        overflow: "hidden"
      },
      children: /* @__PURE__ */ jsxs5(
        "div",
        {
          style: {
            maxWidth: "var(--section-container-max-width, 1200px)",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: "4.5rem"
          },
          children: [
            /* @__PURE__ */ jsxs5(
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
                  /* @__PURE__ */ jsx5("span", { children: coordinates }),
                  /* @__PURE__ */ jsx5("span", { children: hours })
                ]
              }
            ),
            /* @__PURE__ */ jsxs5("div", { style: { maxWidth: "820px" }, children: [
              eyebrow && /* @__PURE__ */ jsxs5(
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
              /* @__PURE__ */ jsx5(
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
              subline && /* @__PURE__ */ jsx5(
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
              /* @__PURE__ */ jsxs5("div", { style: { display: "flex", flexWrap: "wrap", gap: "1rem", alignItems: "center" }, children: [
                primaryCta && /* @__PURE__ */ jsx5(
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
                secondaryCta && /* @__PURE__ */ jsxs5(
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
    }
  );
}

// src/components/tasting-menu-courses/index.tsx
import { useState } from "react";
import { jsx as jsx6, jsxs as jsxs6 } from "react/jsx-runtime";
function TastingMenuCourses({
  eyebrow = "Seasonal Chapters",
  heading,
  basePrice = "\u20B93,800 per guest",
  pairingPrice = "\u20B96,200 with Sommelier Pairing",
  courses = []
}) {
  const [withPairing, setWithPairing] = useState(false);
  return /* @__PURE__ */ jsxs6("div", { id: "tasting-menu", style: { padding: "1rem 0" }, children: [
    /* @__PURE__ */ jsxs6(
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
          /* @__PURE__ */ jsxs6("div", { children: [
            eyebrow && /* @__PURE__ */ jsx6(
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
            /* @__PURE__ */ jsx6(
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
          /* @__PURE__ */ jsxs6(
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
                /* @__PURE__ */ jsxs6(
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
                /* @__PURE__ */ jsxs6(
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
    /* @__PURE__ */ jsx6("div", { className: "platform-grid", children: courses.map((course, idx) => /* @__PURE__ */ jsxs6(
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
          /* @__PURE__ */ jsxs6("div", { children: [
            /* @__PURE__ */ jsxs6("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }, children: [
              /* @__PURE__ */ jsxs6("span", { style: { fontFamily: "monospace", fontSize: "0.8rem", fontWeight: 700, color: "var(--brand-primary, #b45309)" }, children: [
                "COURSE ",
                course.chapter
              ] }),
              course.dietary && /* @__PURE__ */ jsx6("span", { style: { fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--brand-muted, #78716c)" }, children: course.dietary })
            ] }),
            /* @__PURE__ */ jsx6(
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
            /* @__PURE__ */ jsx6("p", { style: { margin: 0, fontSize: "0.92rem", lineHeight: 1.6, color: "var(--brand-muted, #78716c)" }, children: course.origin })
          ] }),
          withPairing && /* @__PURE__ */ jsxs6(
            "div",
            {
              style: {
                paddingTop: "0.85rem",
                borderTop: "1px dashed rgba(0,0,0,0.12)",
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
import { jsx as jsx7, jsxs as jsxs7 } from "react/jsx-runtime";
function TestimonialStrip({ heading, reviews = [] }) {
  return /* @__PURE__ */ jsxs7("div", { children: [
    /* @__PURE__ */ jsx7(
      "h2",
      {
        style: {
          fontFamily: "var(--font-heading, Georgia, serif)",
          fontSize: "2rem",
          margin: "0 0 1.5rem 0",
          color: "var(--brand-text, #1c1917)"
        },
        children: heading
      }
    ),
    /* @__PURE__ */ jsx7("div", { className: "platform-grid", children: reviews.map((rev, idx) => /* @__PURE__ */ jsxs7(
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
          /* @__PURE__ */ jsxs7("p", { style: { margin: "0 0 1rem 0", fontStyle: "italic", lineHeight: 1.6, color: "var(--brand-text, #1c1917)" }, children: [
            '"',
            rev.quote,
            '"'
          ] }),
          /* @__PURE__ */ jsxs7("footer", { style: { fontSize: "0.875rem", fontWeight: 600, color: "var(--brand-primary, #b45309)" }, children: [
            rev.author,
            rev.role ? /* @__PURE__ */ jsxs7("span", { style: { color: "var(--brand-muted, #78716c)", fontWeight: 400 }, children: [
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

export {
  ChefsTableStory,
  CtaBanner,
  HeroCoastal,
  MenuShowcase,
  MichelinEditorialHero,
  TastingMenuCourses,
  TestimonialStrip
};
//# sourceMappingURL=chunk-KFMH6DFP.js.map
