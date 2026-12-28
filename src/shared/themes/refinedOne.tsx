'use client';

import React, { useState } from 'react';
import { appendBookingLinks, type BookingNavProps } from '../bookingLinks';
import { PLATFORM_LAYOUT_CSS, StyleOnce } from '../aceternityStyles';

const RO_CSS = `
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

function StyleTag() {
  return (
    <>
      <StyleOnce id="landing-ui-platform-layout" css={PLATFORM_LAYOUT_CSS} />
      <StyleOnce id="landing-ui-refined-one-styles" css={RO_CSS} />
    </>
  );
}

export function RefinedOneHeader({
  brandName = 'Refined One',
  tagline,
  ctaLabel = 'Order Direct',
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
        { label: 'Craft', href: '#why' },
        { label: 'Menu', href: '#menu' },
        { label: 'Guests', href: '#reviews' },
      ];
  const links = appendBookingLinks(base, {
    basePath,
    enableTableBooking,
    enableCateringBooking,
    enableFranchiseBooking,
  });

  return (
    <header className="ro-scope ro-header">
      <StyleTag />
      <div className="ro-header-inner">
        <a href={homeUrl || '#top'} className="ro-wordmark">
          <span className="ro-dot" />
          <div>
            <span style={{ fontWeight: 700, fontSize: '15px', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--section-heading-color, var(--ro-text))' }}>
              {brandName}
            </span>
            {tagline && <div style={{ fontSize: '10px', color: 'var(--ro-muted)', letterSpacing: '0.08em' }}>{tagline}</div>}
          </div>
        </a>
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <nav className="ro-links">
            {links.map((l) => (
              <a key={l.href + l.label} href={l.href}>{l.label}</a>
            ))}
          </nav>
          <a href={ctaUrl} className="ro-btn">{ctaLabel}</a>
          <button type="button" className="ro-burger" aria-label="Toggle Menu" onClick={() => setOpen((v) => !v)}>
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>
      <div className={`ro-mobile-drawer ${open ? 'is-open' : ''}`}>
        {links.map((l) => (
          <a key={l.href + l.label} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
        ))}
      </div>
    </header>
  );
}

export function RefinedOneHero({
  eyebrow = 'Modern Grill & Biryani House',
  headline = 'Architectural Precision Meets Flame.',
  subline = 'Clean culinary craft, slow-roasted spices, and direct-from-kitchen delivery.',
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
    <section className="ro-scope" style={{ background: 'var(--section-bg, var(--ro-bg))', padding: '4.5rem 1.5rem', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
      <StyleTag />
      <div style={{ maxWidth: 'var(--section-container-max-width, 1200px)', margin: '0 auto' }}>
        {eyebrow && (
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '4px 12px', border: '1px solid rgba(255,255,255,0.14)', borderRadius: '999px', fontSize: '11px', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--ro-primary)', marginBottom: '20px' }}>
            <span className="ro-dot" />
            <span>{eyebrow}</span>
          </div>
        )}
        <h1
          className="ro-serif"
          style={{
            fontSize: 'var(--section-heading-size, clamp(2.5rem, 5.5vw, 4.4rem))',
            fontWeight: 'var(--section-heading-weight, 700)' as any,
            lineHeight: 1.04,
            letterSpacing: '-0.02em',
            margin: '0 0 24px',
            maxWidth: '920px',
            color: 'var(--section-heading-color, var(--ro-text))',
          }}
        >
          {headline}
        </h1>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '20px', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.12)' }}>
          {subline && (
            <p style={{ margin: 0, fontSize: 'var(--section-body-size, 1.05rem)', lineHeight: 1.6, color: 'var(--ro-muted)', maxWidth: '580px' }}>
              {subline}
            </p>
          )}
          {ctaText && <a href={ctaUrl} className="ro-btn">{ctaText} →</a>}
        </div>
        {heroImage && (
          <div style={{ marginTop: '32px', borderRadius: 'var(--card-radius, 10px)', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.12)' }}>
            <img src={heroImage} alt={headline} style={{ width: '100%', height: '380px', objectFit: 'cover', display: 'block' }} />
          </div>
        )}
      </div>
    </section>
  );
}

export function RefinedOneWhy({
  label = 'System & Craft',
  title = 'Built for Uncompromising Flavour',
  cards = [
    { icon: '01', title: 'Precision Roasting', description: 'Whole spices toasted to exact temperatures for clean depth.' },
    { icon: '02', title: 'Aged Basmati', description: 'Extra-long grain rice steamed in sealed copper vessels.' },
    { icon: '03', title: 'Direct Dispatch', description: 'Packed in insulated thermal boxes straight to your door.' },
  ],
}: {
  label?: string;
  title?: string;
  cards?: Array<{ icon?: string; title: string; description?: string; desc?: string }>;
}) {
  return (
    <section id="why" className="ro-scope" style={{ background: 'var(--section-bg, var(--ro-bg))', padding: '4.5rem 1.5rem' }}>
      <StyleTag />
      <div style={{ maxWidth: 'var(--section-container-max-width, 1200px)', margin: '0 auto' }}>
        <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--ro-accent)', marginBottom: '8px' }}>
          {label}
        </div>
        <h2 className="ro-serif" style={{ fontSize: '2.15rem', margin: '0 0 2rem', color: 'var(--section-heading-color, var(--ro-text))' }}>
          {title}
        </h2>
        <div className="ro-bento">
          {cards.map((c, idx) => (
            <article key={idx} className="ro-bento-cell">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
                <span style={{ fontFamily: 'monospace', fontSize: '13px', fontWeight: 700, color: 'var(--ro-primary)' }}>
                  0{idx + 1}
                </span>
                <span style={{ width: '24px', height: '1px', background: 'rgba(255,255,255,0.2)' }} />
              </div>
              <h3 style={{ margin: '0 0 8px', fontSize: '1.15rem', fontWeight: 700, color: 'var(--ro-text)' }}>{c.title}</h3>
              <p style={{ margin: 0, color: 'var(--ro-muted)', fontSize: '0.92rem', lineHeight: 1.58 }}>{c.description || c.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function RefinedOneMenu({
  heading = 'Curated House Menu',
  subtitle = 'Minimalist plates, bold aromatics.',
  items = [
    { title: 'Charcoal Dum Biryani', description: 'Slow-cooked saffron rice, caramelized shallots, smoked spice jus.', price: '₹445' },
    { title: 'Black Pepper Lamb Chops', description: '24-hour marinated chops seared over white-hot binchotan.', price: '₹765' },
    { title: 'Smoked Garlic Naan & Haleem', description: 'Velvety slow-pounded wheat and lentil delicacy.', price: '₹395' },
    { title: 'Cardamom Burnt Cream', description: 'Crisp caramelized sugar crust over cold cardamom custard.', price: '₹295' },
  ],
}: {
  heading?: string;
  subtitle?: string;
  items?: Array<{ title?: string; name?: string; description?: string; desc?: string; price?: string }>;
}) {
  return (
    <section id="menu" className="ro-scope" style={{ background: 'var(--section-bg, var(--ro-bg))', padding: '4.5rem 1.5rem' }}>
      <StyleTag />
      <div style={{ maxWidth: 'var(--section-container-max-width, 1200px)', margin: '0 auto' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h2 className="ro-serif" style={{ fontSize: '2.15rem', margin: '0 0 6px', color: 'var(--section-heading-color, var(--ro-text))' }}>
            {heading}
          </h2>
          {subtitle && <p style={{ margin: 0, color: 'var(--ro-muted)' }}>{subtitle}</p>}
        </div>
        <div className="ro-menu-grid">
          {items.map((item, idx) => (
            <article
              key={idx}
              style={{
                background: 'var(--card-bg, var(--ro-surface))',
                border: '1px solid var(--card-border, rgba(255, 255, 255, 0.1))',
                borderRadius: 'var(--card-radius, 8px)',
                padding: '1.35rem 1.5rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '8px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px' }}>
                <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 700, color: 'var(--ro-text)' }}>{item.title || item.name}</h3>
                {item.price && (
                  <span style={{ fontFamily: 'monospace', fontWeight: 700, fontSize: '0.95rem', color: 'var(--ro-primary)' }}>
                    {item.price}
                  </span>
                )}
              </div>
              <p style={{ margin: 0, color: 'var(--ro-muted)', fontSize: '0.9rem', lineHeight: 1.5 }}>{item.description || item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function RefinedOneTestimonials({
  heading = 'Guest Perspectives',
  reviews = [
    { author: 'Aarav M.', role: 'Verified Guest', quote: 'Clean, modern flavours and the biryani arrives steaming hot.' },
    { author: 'Priya S.', role: 'Food Critic', quote: 'Uncluttered menu where every single plate hits the mark.' },
    { author: 'Rohan K.', role: 'Regular Diner', quote: 'Fastest direct checkout and consistently top-tier quality.' },
  ],
}: {
  heading?: string;
  reviews?: Array<{ author?: string; quote?: string; text?: string; role?: string }>;
}) {
  return (
    <section id="reviews" className="ro-scope" style={{ background: 'var(--section-bg, var(--ro-bg))', padding: '4.5rem 1.5rem' }}>
      <StyleTag />
      <div style={{ maxWidth: 'var(--section-container-max-width, 1200px)', margin: '0 auto' }}>
        <h2 className="ro-serif" style={{ fontSize: '2.1rem', margin: '0 0 2rem', color: 'var(--section-heading-color, var(--ro-text))' }}>
          {heading}
        </h2>
        <div className="platform-grid">
          {reviews.map((r, idx) => (
            <blockquote
              key={idx}
              style={{
                margin: 0,
                background: 'var(--card-bg, var(--ro-surface))',
                border: '1px solid var(--card-border, rgba(255, 255, 255, 0.08))',
                borderLeft: '2px solid var(--ro-primary)',
                borderRadius: 'var(--card-radius, 6px)',
                padding: '1.5rem',
              }}
            >
              <p style={{ margin: '0 0 1rem', lineHeight: 1.6, color: 'var(--ro-text)' }}>“{r.quote || r.text}”</p>
              <footer style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ro-muted)' }}>
                {r.author || 'Guest'} {r.role ? `· ${r.role}` : ''}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

export function RefinedOneFooter({
  brandName = 'Refined One',
  copyright = '© 2026 Refined One. All rights reserved.',
  address = '4M Culinary District, Downtown',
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
      { label: 'Craft', href: '#why' },
      { label: 'Menu', href: '#menu' },
      { label: 'Guests', href: '#reviews' },
    ],
    { basePath, enableTableBooking, enableCateringBooking, enableFranchiseBooking },
  );
  return (
    <footer className="ro-scope" style={{ background: 'var(--section-bg, #090d14)', borderTop: '1px solid rgba(255,255,255,0.1)', padding: '3rem 1.5rem 2rem' }}>
      <StyleTag />
      <div style={{ maxWidth: 'var(--section-container-max-width, 1200px)', margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '2rem', paddingBottom: '2rem', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <div>
          <div style={{ fontSize: '1.25rem', fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--ro-text)' }}>
            {brandName}
          </div>
          {address && <div style={{ fontSize: '0.86rem', color: 'var(--ro-muted)', marginTop: '8px' }}>{address}</div>}
        </div>
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          {bookingLinks.map((l) => (
            <a key={l.href + l.label} href={l.href} style={{ color: 'var(--ro-muted)', textDecoration: 'none', fontSize: '0.84rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              {l.label}
            </a>
          ))}
        </div>
      </div>
      <div style={{ maxWidth: 'var(--section-container-max-width, 1200px)', margin: '1.25rem auto 0', fontSize: '0.78rem', color: 'var(--ro-muted)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
        <span>{copyright}</span>
        <span style={{ fontFamily: 'monospace' }}>DIRECT ORDERING ENABLED</span>
      </div>
    </footer>
  );
}
