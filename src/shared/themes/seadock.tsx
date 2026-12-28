'use client';

import React, { useState } from 'react';
import { appendBookingLinks, type BookingNavProps } from '../bookingLinks';
import { PLATFORM_LAYOUT_CSS, StyleOnce } from '../aceternityStyles';

const SD_CSS = `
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

function StyleTag() {
  return (
    <>
      <StyleOnce id="landing-ui-platform-layout" css={PLATFORM_LAYOUT_CSS} />
      <StyleOnce id="landing-ui-seadock-styles" css={SD_CSS} />
    </>
  );
}

export function SeadockHeader({
  brandName = 'Seadock',
  tagline,
  ctaLabel = 'Book Harbor Table',
  ctaUrl = '#menu',
  homeUrl,
  navLinks,
  basePath,
  enableTableBooking,
  enableCateringBooking,
  enableFranchiseBooking,
}: {
  brandName?: string;
  tagline?: string;
  ctaLabel?: string;
  ctaUrl?: string;
  homeUrl?: string;
  navLinks?: Array<{ label: string; href: string }>;
} & BookingNavProps) {
  const [open, setOpen] = useState(false);
  const base = Array.isArray(navLinks)
    ? navLinks
    : [
        { label: 'Raw Bar', href: '#menu' },
        { label: 'Harbor Story', href: '#why' },
        { label: 'Reviews', href: '#reviews' },
      ];
  const links = appendBookingLinks(base, {
    basePath,
    enableTableBooking,
    enableCateringBooking,
    enableFranchiseBooking,
  });

  return (
    <header className="sd-scope sd-header">
      <StyleTag />
      <div className="sd-header-inner">
        <a href={homeUrl || '#top'} className="sd-brand">
          <div className="sd-diamond">
            <span>{brandName.trim().charAt(0).toUpperCase()}</span>
          </div>
          <div>
            <div className="sd-serif" style={{ fontSize: '22px', fontWeight: 700, color: 'var(--section-heading-color, var(--sd-primary))' }}>
              {brandName}
            </div>
            {tagline && <div style={{ fontSize: '11px', color: 'var(--sd-muted)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{tagline}</div>}
          </div>
        </a>
        <nav className="sd-links">
          {links.map((l) => (
            <a key={l.href + l.label} href={l.href}>{l.label}</a>
          ))}
        </nav>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <a href={ctaUrl} className="sd-btn">{ctaLabel}</a>
          <button type="button" className="sd-burger" aria-label="Toggle Menu" onClick={() => setOpen((v) => !v)}>
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>
      <div className={`sd-mobile-drawer ${open ? 'is-open' : ''}`}>
        {links.map((l) => (
          <a key={l.href + l.label} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
        ))}
      </div>
    </header>
  );
}

export function SeadockHero({
  eyebrow = 'Coastal Oyster Bar & Grill',
  headline = 'Tide-to-Table Coastal Dining',
  subline = 'Line-caught seafood, charred over hardwood, paired with crisp coastal botanicals.',
  ctaText = 'View Catch Menu',
  ctaUrl = '#menu',
  heroImage,
}: {
  eyebrow?: string;
  headline?: string;
  subline?: string;
  ctaText?: string;
  ctaUrl?: string;
  heroImage?: string;
}) {
  return (
    <section className="sd-scope sd-hero">
      <StyleTag />
      <div className="sd-hero-grid" style={!heroImage ? { gridTemplateColumns: '1fr', maxWidth: '820px' } : undefined}>
        <div>
          {eyebrow && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px', color: 'var(--sd-accent)', fontSize: '12px', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase' }}>
              <span style={{ width: '24px', height: '2px', background: 'var(--sd-accent)' }} />
              <span>{eyebrow}</span>
            </div>
          )}
          <h1
            className="sd-serif"
            style={{
              fontSize: 'var(--section-heading-size, clamp(2.3rem, 5vw, 3.8rem))',
              fontWeight: 'var(--section-heading-weight, 700)' as any,
              lineHeight: 1.08,
              margin: '0 0 16px',
              color: 'var(--section-heading-color, var(--sd-text))',
            }}
          >
            {headline}
          </h1>
          {subline && (
            <p style={{ fontSize: 'var(--section-body-size, 1.06rem)', lineHeight: 1.65, color: 'var(--sd-muted)', maxWidth: '540px', margin: '0 0 26px' }}>
              {subline}
            </p>
          )}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            {ctaText && <a href={ctaUrl} className="sd-btn">{ctaText}</a>}
            <span style={{ fontSize: '12px', color: 'var(--sd-muted)', borderLeft: '1px solid rgba(158, 181, 199, 0.3)', paddingLeft: '14px' }}>
              Fresh Catch Delivered Daily
            </span>
          </div>
        </div>
        {heroImage && (
          <div className="sd-img-frame">
            <img src={heroImage} alt={headline} />
            <div className="sd-catch-tag">Harbor Fresh</div>
          </div>
        )}
      </div>
    </section>
  );
}

export function SeadockWhy({
  label = 'Harbor Standards',
  title = 'From Boat to Kitchen in Hours',
  cards = [
    { icon: '⚓', title: 'Day-Boat Sourcing', description: 'Partnering directly with coastal fishers for morning-landed catch.' },
    { icon: '🔥', title: 'Hardwood Hearth', description: 'Seared over seasoned oak and citrus wood for clean coastal smoke.' },
    { icon: '🍋', title: 'Raw Bar Precision', description: 'Shucked to order over crushed ice with house mignonette.' },
  ],
}: {
  label?: string;
  title?: string;
  cards?: Array<{ icon?: string; title: string; description?: string; desc?: string }>;
}) {
  return (
    <section id="why" className="sd-scope" style={{ background: 'var(--section-bg, var(--sd-bg))', padding: '4.5rem 1.5rem' }}>
      <StyleTag />
      <div style={{ maxWidth: 'var(--section-container-max-width, 1200px)', margin: '0 auto' }}>
        <div style={{ fontSize: '11.5px', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--sd-accent)', marginBottom: '8px' }}>
          {label}
        </div>
        <h2 className="sd-serif" style={{ fontSize: '2.2rem', margin: '0 0 2rem', color: 'var(--section-heading-color, var(--sd-text))' }}>
          {title}
        </h2>
        <div className="platform-grid">
          {cards.map((c, idx) => (
            <article key={idx} className="sd-why-tile">
              <div style={{ width: '44px', height: '44px', flexShrink: 0, border: '1px solid var(--sd-primary)', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.35rem', background: 'rgba(224, 178, 81, 0.08)' }}>
                {c.icon || '⚓'}
              </div>
              <div>
                <h3 className="sd-serif" style={{ margin: '0 0 6px', fontSize: '1.22rem', color: 'var(--sd-text)' }}>{c.title}</h3>
                <p style={{ margin: 0, color: 'var(--sd-muted)', fontSize: '0.92rem', lineHeight: 1.55 }}>{c.description || c.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SeadockMenu({
  heading = 'Coastal Catch & Grill',
  subtitle = 'Freshly shucked, seared, and plated.',
  items = [
    { title: 'Chargrilled Sea Bass', description: 'Fennel pollen butter, blistered heirloom tomatoes, caper jus.', price: '₹795' },
    { title: 'Harbor Oyster Half-Dozen', description: 'Shallot mignonette, charred lemon, horseradish.', price: '₹645' },
    { title: 'Saffron Lobster Linguine', description: 'Hand-cut pasta, roasted garlic confit, coastal herbs.', price: '₹945' },
  ],
}: {
  heading?: string;
  subtitle?: string;
  items?: Array<{ title?: string; name?: string; description?: string; desc?: string; price?: string }>;
}) {
  return (
    <section id="menu" className="sd-scope" style={{ background: 'var(--section-bg, var(--sd-bg))', padding: '4.5rem 1.5rem' }}>
      <StyleTag />
      <div style={{ maxWidth: 'var(--section-container-max-width, 1200px)', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '12px', marginBottom: '2rem', borderBottom: '1px solid rgba(224, 178, 81, 0.2)', paddingBottom: '1rem' }}>
          <div>
            <h2 className="sd-serif" style={{ fontSize: '2.2rem', margin: 0, color: 'var(--section-heading-color, var(--sd-text))' }}>
              {heading}
            </h2>
            {subtitle && <p style={{ margin: '6px 0 0', color: 'var(--sd-muted)' }}>{subtitle}</p>}
          </div>
          <span style={{ fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--sd-primary)', fontWeight: 700 }}>
            Daily Dockside Selection
          </span>
        </div>
        <div className="platform-grid">
          {items.map((item, idx) => (
            <article key={idx} className="sd-menu-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px', marginBottom: '10px' }}>
                <h3 className="sd-serif" style={{ margin: 0, fontSize: '1.22rem', color: 'var(--sd-text)' }}>
                  {item.title || item.name}
                </h3>
                {item.price && (
                  <span style={{ background: 'rgba(224, 178, 81, 0.16)', color: 'var(--sd-primary)', padding: '3px 10px', borderRadius: '4px', fontSize: '0.85rem', fontWeight: 800, whiteSpace: 'nowrap' }}>
                    {item.price}
                  </span>
                )}
              </div>
              <p style={{ margin: 0, color: 'var(--sd-muted)', fontSize: '0.92rem', lineHeight: 1.55 }}>
                {item.description || item.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SeadockTestimonials({
  heading = 'Harbor Reviews',
  reviews = [
    { author: 'Aarav M.', role: 'Verified Guest', quote: 'Crispest coastal sea bass and the oyster bar is unmatched.' },
    { author: 'Priya S.', role: 'Food Critic', quote: 'Deep maritime atmosphere with razor-sharp culinary execution.' },
    { author: 'Rohan K.', role: 'Regular Diner', quote: 'Zero-commission direct delivery keeps seafood piping hot.' },
  ],
}: {
  heading?: string;
  reviews?: Array<{ author?: string; quote?: string; text?: string; role?: string }>;
}) {
  return (
    <section id="reviews" className="sd-scope" style={{ background: 'var(--section-bg, var(--sd-bg))', padding: '4.5rem 1.5rem' }}>
      <StyleTag />
      <div style={{ maxWidth: 'var(--section-container-max-width, 1200px)', margin: '0 auto' }}>
        <h2 className="sd-serif" style={{ fontSize: '2.15rem', margin: '0 0 2rem', color: 'var(--section-heading-color, var(--sd-text))' }}>
          {heading}
        </h2>
        <div className="platform-grid">
          {reviews.map((r, idx) => {
            const name = r.author || 'Guest';
            return (
              <blockquote
                key={idx}
                style={{
                  margin: 0,
                  background: 'var(--card-bg, var(--sd-surface))',
                  border: '1px solid var(--card-border, rgba(46, 163, 183, 0.22))',
                  borderRadius: 'var(--card-radius, 8px)',
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '16px',
                }}
              >
                <div>
                  <div style={{ color: 'var(--sd-primary)', fontSize: '0.85rem', letterSpacing: '0.15em', marginBottom: '10px' }}>★★★★★</div>
                  <p style={{ margin: 0, lineHeight: 1.6, color: 'var(--sd-text)' }}>“{r.quote || r.text}”</p>
                </div>
                <footer style={{ display: 'flex', alignItems: 'center', gap: '10px', borderTop: '1px solid rgba(158, 181, 199, 0.14)', paddingTop: '12px' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '999px', background: 'rgba(224, 178, 81, 0.18)', color: 'var(--sd-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.82rem' }}>
                    {name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--sd-text)' }}>{name}</div>
                    {r.role && <div style={{ fontSize: '0.76rem', color: 'var(--sd-muted)' }}>{r.role}</div>}
                  </div>
                </footer>
              </blockquote>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function SeadockFooter({
  brandName = 'Seadock',
  copyright = '© 2026 Seadock Coastal Dining. All rights reserved.',
  address = 'Harbor Pier 4, Waterfront',
  basePath,
  enableTableBooking,
  enableCateringBooking,
  enableFranchiseBooking,
}: {
  brandName?: string;
  copyright?: string;
  address?: string;
} & BookingNavProps) {
  const bookingLinks = appendBookingLinks(
    [
      { label: 'Raw Bar', href: '#menu' },
      { label: 'Harbor Story', href: '#why' },
      { label: 'Reviews', href: '#reviews' },
    ],
    { basePath, enableTableBooking, enableCateringBooking, enableFranchiseBooking },
  );
  return (
    <footer className="sd-scope" style={{ background: 'var(--section-bg, #06131f)', borderTop: '2px solid rgba(224, 178, 81, 0.25)', padding: '3rem 1.5rem 2rem' }}>
      <StyleTag />
      <div className="sd-ftr-grid">
        <div>
          <div className="sd-serif" style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--sd-primary)', marginBottom: '8px' }}>
            {brandName}
          </div>
          <p style={{ margin: 0, color: 'var(--sd-muted)', fontSize: '0.88rem', lineHeight: 1.6, maxWidth: '320px' }}>
            Line-caught seafood, raw bar classics, and direct waterfront hospitality.
          </p>
        </div>
        <div>
          <div style={{ fontSize: '11px', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--sd-accent)', fontWeight: 700, marginBottom: '10px' }}>
            Navigate
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {bookingLinks.map((l) => (
              <a key={l.href + l.label} href={l.href} style={{ color: 'var(--sd-muted)', textDecoration: 'none', fontSize: '0.88rem' }}>
                {l.label}
              </a>
            ))}
          </div>
        </div>
        <div>
          <div style={{ fontSize: '11px', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--sd-accent)', fontWeight: 700, marginBottom: '10px' }}>
            Dockside
          </div>
          <div style={{ color: 'var(--sd-muted)', fontSize: '0.88rem', lineHeight: 1.6 }}>{address}</div>
        </div>
      </div>
      <div style={{ maxWidth: 'var(--section-container-max-width, 1200px)', margin: '24px auto 0', paddingTop: '16px', borderTop: '1px solid rgba(158, 181, 199, 0.14)', fontSize: '0.8rem', color: 'var(--sd-muted)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
        <span>{copyright}</span>
        <span>Coastal Kitchen</span>
      </div>
    </footer>
  );
}
