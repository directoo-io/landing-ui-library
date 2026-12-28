'use client';

import React, { useState } from 'react';
import { appendBookingLinks, type BookingNavProps } from '../bookingLinks';
import { StyleOnce } from '../aceternityStyles';

const LT_CSS = `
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
  return <StyleOnce id="landing-ui-le-tosoro-styles" css={LT_CSS} />;
}

export function LeTosoroHeader({
  brandName = 'Le Tosoro',
  tagline = 'Artisanal Bistro & Roastery',
  ctaLabel = 'Reserve Table',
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
        { label: 'Story', href: '#why' },
        { label: 'Menu', href: '#menu' },
        { label: 'Reviews', href: '#reviews' },
      ];
  const links = appendBookingLinks(base, {
    basePath,
    enableTableBooking,
    enableCateringBooking,
    enableFranchiseBooking,
  });

  return (
    <div className="lt-scope">
      <StyleTag />
      <div className="lt-top-strip">Artisanal Kitchen &amp; Roastery · Freshly Crafted Daily</div>
      <header className="lt-header-wrap">
        <div className="lt-pill-bar">
          <nav className="lt-nav-left">
            {links.map((l) => (
              <a key={l.href + l.label} href={l.href}>{l.label}</a>
            ))}
          </nav>
          <a href={homeUrl || '#top'} className="lt-brand-center">
            <div className="lt-brand-title">{brandName}</div>
            {tagline && <div className="lt-brand-sub">{tagline}</div>}
          </a>
          <div className="lt-nav-right">
            <a href={ctaUrl} className="lt-btn-outline">{ctaLabel}</a>
            <button type="button" className="lt-burger" aria-label="Toggle Menu" onClick={() => setOpen((v) => !v)}>
              {open ? '✕' : '☰'}
            </button>
          </div>
        </div>
        <div className={`lt-mobile-menu ${open ? 'is-open' : ''}`}>
          {links.map((l) => (
            <a key={l.href + l.label} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
        </div>
      </header>
    </div>
  );
}

export function LeTosoroHero({
  eyebrow = 'Bistro & Bakery',
  headline = 'Slow Mornings, Artisanal Plates',
  subline = 'Hand-laminated pastries, single-origin pours, and seasonal European plates.',
  ctaText = 'Explore Menu',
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
    <section className="lt-scope lt-hero">
      <StyleTag />
      <div className="lt-hero-inner">
        {eyebrow && (
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <span style={{ width: '28px', height: '1px', background: 'var(--lt-accent)' }} />
            <span style={{ fontSize: '11.5px', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--lt-accent)' }}>
              {eyebrow}
            </span>
            <span style={{ width: '28px', height: '1px', background: 'var(--lt-accent)' }} />
          </div>
        )}
        <h1
          className="lt-serif"
          style={{
            fontSize: 'var(--section-heading-size, clamp(2.4rem, 5.2vw, 4.1rem))',
            fontWeight: 'var(--section-heading-weight, 600)' as any,
            fontStyle: 'italic',
            lineHeight: 1.06,
            margin: '0 auto 16px',
            maxWidth: '780px',
            color: 'var(--section-heading-color, var(--lt-primary))',
          }}
        >
          {headline}
        </h1>
        {subline && (
          <p
            style={{
              fontSize: 'var(--section-body-size, 1.06rem)',
              lineHeight: 1.68,
              color: 'var(--brand-muted, var(--lt-muted))',
              maxWidth: '580px',
              margin: '0 auto 28px',
            }}
          >
            {subline}
          </p>
        )}
        {ctaText && (
          <a href={ctaUrl} className="lt-btn-solid">{ctaText}</a>
        )}
        {heroImage && (
          <div className="lt-hero-arch">
            <img src={heroImage} alt={headline} />
          </div>
        )}
      </div>
    </section>
  );
}

export function LeTosoroWhy({
  label = 'Our Craft',
  title = 'Baked & Brewed From Scratch',
  cards = [
    { icon: '☕', title: 'Small-Batch Roastery', description: 'Single-origin beans roasted weekly for balanced crema and aroma.' },
    { icon: '🥐', title: '48-Hour Sourdough', description: 'Naturally leavened loaves and croissants fermented slowly.' },
    { icon: '🍷', title: 'Seasonal Bistro Plates', description: 'Market-driven ingredients plated fresh from morning till late.' },
  ],
}: {
  label?: string;
  title?: string;
  cards?: Array<{ icon?: string; title: string; description?: string; desc?: string }>;
}) {
  return (
    <section id="why" className="lt-scope" style={{ background: 'var(--section-bg, var(--lt-bg))', padding: '4.5rem 1.5rem' }}>
      <StyleTag />
      <div className="lt-why-split">
        <div>
          <div style={{ fontSize: '11.5px', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--lt-accent)', marginBottom: '10px' }}>
            {label}
          </div>
          <h2 className="lt-serif" style={{ fontSize: 'clamp(2rem, 3.6vw, 2.8rem)', fontStyle: 'italic', margin: '0 0 14px', color: 'var(--section-heading-color, var(--lt-primary))', lineHeight: 1.1 }}>
            {title}
          </h2>
          <div style={{ width: '56px', height: '2px', background: 'var(--lt-accent)' }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {cards.map((c, idx) => (
            <article key={idx} className="lt-why-row">
              <div className="lt-serif" style={{ fontSize: '26px', fontWeight: 700, color: 'var(--lt-accent)', lineHeight: 1 }}>
                0{idx + 1}
              </div>
              <div>
                <h3 className="lt-serif" style={{ margin: '0 0 4px', fontSize: '1.3rem', color: 'var(--section-heading-color, var(--lt-text))' }}>
                  {c.title}
                </h3>
                <p style={{ margin: 0, color: 'var(--lt-muted)', fontSize: '0.94rem', lineHeight: 1.55 }}>
                  {c.description || c.desc}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LeTosoroMenu({
  heading = 'Bistro Ledger',
  subtitle = 'Curated daily plates and café classics.',
  items = [
    { title: 'Truffle Mushroom Tartine', description: 'Wild forest mushrooms, whipped ricotta, toasted country sourdough.', price: '₹495' },
    { title: 'Espresso Glazed Duck Confit', description: 'Crisp skin, braised lentils, caramelized shallots.', price: '₹725' },
    { title: 'Burnt Basque Cheesecake', description: 'Warm Madagascar vanilla bean custard center.', price: '₹345' },
    { title: 'Brown Butter Gnocchi', description: 'Hand-rolled potato gnocchi, crispy sage, aged parmesan.', price: '₹545' },
  ],
}: {
  heading?: string;
  subtitle?: string;
  items?: Array<{ title?: string; name?: string; description?: string; desc?: string; price?: string }>;
}) {
  return (
    <section id="menu" className="lt-scope" style={{ background: 'var(--section-bg, var(--lt-bg))', padding: '4.5rem 1.5rem' }}>
      <StyleTag />
      <div
        style={{
          maxWidth: 'var(--section-container-max-width, 1100px)',
          margin: '0 auto',
          background: 'var(--card-bg, var(--brand-surface, var(--lt-surface)))',
          border: '1px solid var(--card-border, rgba(74, 44, 24, 0.14))',
          borderRadius: 'var(--card-radius, 20px)',
          padding: 'clamp(1.75rem, 4vw, 3rem)',
          boxShadow: '0 14px 40px rgba(42, 24, 16, 0.05)',
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '2.25rem' }}>
          <h2 className="lt-serif" style={{ fontSize: '2.35rem', fontStyle: 'italic', margin: '0 0 6px', color: 'var(--section-heading-color, var(--lt-primary))' }}>
            {heading}
          </h2>
          {subtitle && <p style={{ margin: 0, color: 'var(--lt-muted)', fontSize: '0.95rem' }}>{subtitle}</p>}
        </div>
        <div className="lt-ledger-grid">
          {items.map((item, idx) => (
            <article key={idx} className="lt-ledger-item">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px', marginBottom: '4px' }}>
                <h3 className="lt-serif" style={{ margin: 0, fontSize: '1.25rem', color: 'var(--lt-text)' }}>
                  {item.title || item.name}
                </h3>
                {item.price && (
                  <span style={{ fontWeight: 700, color: 'var(--lt-primary)', fontSize: '0.98rem', whiteSpace: 'nowrap' }}>
                    {item.price}
                  </span>
                )}
              </div>
              <p style={{ margin: 0, color: 'var(--lt-muted)', fontSize: '0.9rem', lineHeight: 1.5 }}>
                {item.description || item.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LeTosoroTestimonials({
  heading = 'Notes From Our Tables',
  reviews = [
    { author: 'Aarav M.', role: 'Coffee Regular', quote: 'Warmest morning light, flaky croissants, and the smoothest flat white in town.' },
    { author: 'Priya S.', role: 'Food Critic', quote: 'An understated European bistro where every sauce feels lovingly reduced.' },
    { author: 'Rohan K.', role: 'Weekend Diner', quote: 'Our go-to spot for Sunday brunch and effortless direct takeaway.' },
  ],
}: {
  heading?: string;
  reviews?: Array<{ author?: string; quote?: string; text?: string; role?: string }>;
}) {
  const [featured, ...rest] = reviews;
  return (
    <section id="reviews" className="lt-scope" style={{ background: 'var(--section-bg, var(--lt-bg))', padding: '4.5rem 1.5rem' }}>
      <StyleTag />
      <div style={{ maxWidth: 'var(--section-container-max-width, 1080px)', margin: '0 auto' }}>
        <h2 className="lt-serif" style={{ fontSize: '2.2rem', fontStyle: 'italic', textAlign: 'center', margin: '0 0 2rem', color: 'var(--section-heading-color, var(--lt-primary))' }}>
          {heading}
        </h2>
        {featured && (
          <blockquote
            style={{
              margin: '0 0 20px',
              background: 'var(--card-bg, var(--brand-surface, var(--lt-surface)))',
              border: '1px solid var(--card-border, rgba(74, 44, 24, 0.14))',
              borderRadius: 'var(--card-radius, 18px)',
              padding: '2.25rem 2rem',
              textAlign: 'center',
            }}
          >
            <div className="lt-serif" style={{ fontSize: '3rem', lineHeight: 0.6, color: 'var(--lt-accent)', marginBottom: '12px' }}>“</div>
            <p className="lt-serif" style={{ fontSize: '1.5rem', fontStyle: 'italic', lineHeight: 1.45, margin: '0 auto 14px', maxWidth: '720px' }}>
              {featured.quote || featured.text}
            </p>
            <footer style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--lt-primary)' }}>
              {featured.author || 'Guest'} {featured.role ? <span style={{ color: 'var(--lt-muted)', fontWeight: 400 }}>· {featured.role}</span> : null}
            </footer>
          </blockquote>
        )}
        {rest.length > 0 && (
          <div className="lt-review-grid">
            {rest.map((r, idx) => (
              <blockquote
                key={idx}
                style={{
                  margin: 0,
                  background: 'var(--card-bg, var(--brand-surface, var(--lt-surface)))',
                  border: '1px solid var(--card-border, rgba(74, 44, 24, 0.12))',
                  borderRadius: 'var(--card-radius, 14px)',
                  padding: '1.5rem',
                }}
              >
                <p style={{ margin: '0 0 0.75rem', fontStyle: 'italic', lineHeight: 1.55 }}>“{r.quote || r.text}”</p>
                <footer style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--lt-primary)' }}>
                  {r.author || 'Guest'} {r.role ? <span style={{ color: 'var(--lt-muted)', fontWeight: 400 }}>— {r.role}</span> : null}
                </footer>
              </blockquote>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export function LeTosoroFooter({
  brandName = 'Le Tosoro',
  copyright = '© 2026 Le Tosoro. All rights reserved.',
  address,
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
      { label: 'Story', href: '#why' },
      { label: 'Menu', href: '#menu' },
      { label: 'Reviews', href: '#reviews' },
    ],
    { basePath, enableTableBooking, enableCateringBooking, enableFranchiseBooking },
  );
  return (
    <footer
      className="lt-scope"
      style={{
        background: 'var(--section-bg, var(--lt-surface))',
        borderTop: '1px solid rgba(74, 44, 24, 0.14)',
        padding: '3rem 1.5rem 2rem',
        textAlign: 'center',
      }}
    >
      <StyleTag />
      <div style={{ maxWidth: 'var(--section-container-max-width, 960px)', margin: '0 auto' }}>
        <div className="lt-serif" style={{ fontSize: '1.9rem', fontStyle: 'italic', fontWeight: 700, color: 'var(--lt-primary)' }}>
          {brandName}
        </div>
        {address && <div style={{ color: 'var(--lt-muted)', fontSize: '0.88rem', marginTop: '6px' }}>{address}</div>}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap', margin: '18px 0', padding: '14px 0', borderTop: '1px solid rgba(74, 44, 24, 0.1)', borderBottom: '1px solid rgba(74, 44, 24, 0.1)' }}>
          {bookingLinks.map((l) => (
            <a key={l.href + l.label} href={l.href} style={{ color: 'var(--lt-text)', textDecoration: 'none', fontSize: '0.85rem', fontWeight: 600 }}>
              {l.label}
            </a>
          ))}
        </div>
        <div style={{ color: 'var(--lt-muted)', fontSize: '0.8rem' }}>{copyright}</div>
      </div>
    </footer>
  );
}
