'use client';

import React, { useState } from 'react';
import { appendBookingLinks, type BookingNavProps } from '../bookingLinks';
import { PLATFORM_LAYOUT_CSS, StyleOnce } from '../aceternityStyles';

const MR_CSS = `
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

function StyleTag() {
  return (
    <>
      <StyleOnce id="landing-ui-platform-layout" css={PLATFORM_LAYOUT_CSS} />
      <StyleOnce id="landing-ui-maryadaramanna-styles" css={MR_CSS} />
    </>
  );
}

export function MaryadaramannaHeader({
  brandName = 'Maryadaramanna',
  tagline = 'Royal Telugu Feast',
  ctaLabel = 'Order Feast',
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
        { label: 'Heritage', href: '#why' },
        { label: 'Royal Menu', href: '#menu' },
        { label: 'Reviews', href: '#reviews' },
      ];
  const links = appendBookingLinks(base, {
    basePath,
    enableTableBooking,
    enableCateringBooking,
    enableFranchiseBooking,
  });

  return (
    <div className="mr-scope">
      <StyleTag />
      <div className="mr-ribbon-top" />
      <header className="mr-header">
        <div className="mr-header-inner">
          <a href={homeUrl || '#top'} style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', textDecoration: 'none', color: 'inherit' }}>
            <div className="mr-crest">{brandName.trim().charAt(0).toUpperCase()}</div>
            <div>
              <div className="mr-serif" style={{ fontSize: '23px', fontWeight: 700, letterSpacing: '0.03em', color: 'var(--section-heading-color, var(--mr-primary))' }}>
                {brandName}
              </div>
              {tagline && <div style={{ fontSize: '10.5px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--mr-accent)' }}>{tagline}</div>}
            </div>
          </a>
          <nav className="mr-links">
            {links.map((l, idx) => (
              <React.Fragment key={l.href + l.label}>
                {idx > 0 && <span className="mr-sep">◆</span>}
                <a href={l.href}>{l.label}</a>
              </React.Fragment>
            ))}
          </nav>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <a href={ctaUrl} className="mr-btn">{ctaLabel}</a>
            <button type="button" className="mr-burger" aria-label="Toggle Menu" onClick={() => setOpen((v) => !v)}>
              {open ? '✕' : '☰'}
            </button>
          </div>
        </div>
        <div className={`mr-mobile-nav ${open ? 'is-open' : ''}`}>
          {links.map((l) => (
            <a key={l.href + l.label} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
        </div>
      </header>
    </div>
  );
}

export function MaryadaramannaHero({
  eyebrow = 'Royal Hospitality',
  headline = 'A Grand Feast Fit for Royalty',
  subline = 'Slow-simmered heritage curries, fragrant festive biryanis, and timeless hospitality.',
  ctaText = 'Explore Royal Menu',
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
    <section className="mr-scope" style={{ background: 'var(--section-bg, var(--mr-bg))', padding: '4rem 1.5rem' }}>
      <StyleTag />
      <div className="mr-hero-grid" style={!heroImage ? { gridTemplateColumns: '1fr', maxWidth: '840px' } : undefined}>
        <div className="mr-royal-card">
          {eyebrow && (
            <div style={{ fontSize: '11.5px', fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--mr-accent)', marginBottom: '12px' }}>
              ✦ {eyebrow}
            </div>
          )}
          <h1
            className="mr-serif"
            style={{
              fontSize: 'var(--section-heading-size, clamp(2.2rem, 4.6vw, 3.6rem))',
              fontWeight: 'var(--section-heading-weight, 700)' as any,
              lineHeight: 1.08,
              margin: '0 0 14px',
              color: 'var(--section-heading-color, var(--mr-primary))',
            }}
          >
            {headline}
          </h1>
          {subline && (
            <p style={{ fontSize: 'var(--section-body-size, 1.04rem)', lineHeight: 1.65, color: 'var(--mr-muted)', margin: '0 0 24px' }}>
              {subline}
            </p>
          )}
          {ctaText && <a href={ctaUrl} className="mr-btn">{ctaText}</a>}
        </div>
        {heroImage && (
          <div style={{ borderRadius: 'var(--card-radius, 12px)', overflow: 'hidden', border: '3px solid var(--mr-accent)', boxShadow: '0 20px 48px rgba(185, 28, 28, 0.14)' }}>
            <img src={heroImage} alt={headline} style={{ width: '100%', height: '380px', objectFit: 'cover', display: 'block' }} />
          </div>
        )}
      </div>
    </section>
  );
}

export function MaryadaramannaWhy({
  label = 'Royal Tradition',
  title = 'The Pillars of Our Kitchen',
  cards = [
    { icon: '👑', title: 'Heirloom Spice Blends', description: 'Sun-dried chillies and whole spices ground fresh every morning.' },
    { icon: '🍲', title: 'Claypot Slow Simmer', description: 'Rich gravies and biryanis cooked patiently in heavy vessels.' },
    { icon: '🎉', title: 'Celebration Banquets', description: 'Generous portions crafted for families, weddings, and feasts.' },
  ],
}: {
  label?: string;
  title?: string;
  cards?: Array<{ icon?: string; title: string; description?: string; desc?: string }>;
}) {
  return (
    <section id="why" className="mr-scope" style={{ background: 'var(--section-bg, var(--mr-bg))', padding: '4rem 1.5rem' }}>
      <StyleTag />
      <div style={{ maxWidth: 'var(--section-container-max-width, 1200px)', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <div style={{ fontSize: '11.5px', fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--mr-accent)', marginBottom: '6px' }}>
            {label}
          </div>
          <h2 className="mr-serif" style={{ fontSize: '2.25rem', margin: 0, color: 'var(--section-heading-color, var(--mr-primary))' }}>
            {title}
          </h2>
        </div>
        <div className="platform-grid">
          {cards.map((c, idx) => (
            <article key={idx} className="mr-pillar">
              <div style={{ width: '54px', height: '54px', margin: '0 auto 14px', borderRadius: '999px', background: 'rgba(185, 28, 28, 0.08)', border: '1.5px solid var(--mr-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
                {c.icon || '✦'}
              </div>
              <h3 className="mr-serif" style={{ margin: '0 0 8px', fontSize: '1.3rem', color: 'var(--mr-primary)' }}>{c.title}</h3>
              <p style={{ margin: 0, color: 'var(--mr-muted)', fontSize: '0.94rem', lineHeight: 1.55 }}>{c.description || c.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MaryadaramannaMenu({
  heading = 'Royal Feast Selection',
  subtitle = 'Signature celebratory dishes from our heritage kitchen.',
  items = [
    { title: 'Raju Gari Chicken Pulao', description: 'Fragrant seeraga samba rice cooked with spiced country chicken.', price: '₹495' },
    { title: 'Natu Kodi Roast', description: 'Pepper-crusted fiery roast finished with curry leaves and ghee.', price: '₹545' },
    { title: 'Double Ka Meetha', description: 'Saffron milk-soaked brioche topped with roasted cashews and pistachios.', price: '₹285' },
  ],
}: {
  heading?: string;
  subtitle?: string;
  items?: Array<{ title?: string; name?: string; description?: string; desc?: string; price?: string }>;
}) {
  return (
    <section id="menu" className="mr-scope" style={{ background: 'var(--section-bg, var(--mr-bg))', padding: '4rem 1.5rem' }}>
      <StyleTag />
      <div style={{ maxWidth: 'var(--section-container-max-width, 1200px)', margin: '0 auto' }}>
        <div style={{ marginBottom: '2rem' }}>
          <h2 className="mr-serif" style={{ fontSize: '2.25rem', margin: '0 0 6px', color: 'var(--section-heading-color, var(--mr-primary))' }}>
            {heading}
          </h2>
          {subtitle && <p style={{ margin: 0, color: 'var(--mr-muted)' }}>{subtitle}</p>}
        </div>
        <div className="platform-grid">
          {items.map((item, idx) => (
            <article key={idx} className="mr-menu-row">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                <h3 className="mr-serif" style={{ margin: 0, fontSize: '1.25rem', color: 'var(--mr-text)' }}>{item.title || item.name}</h3>
                {item.price && (
                  <span style={{ background: 'rgba(217, 119, 6, 0.14)', color: 'var(--mr-primary)', padding: '3px 10px', borderRadius: '6px', fontWeight: 800, fontSize: '0.88rem' }}>
                    {item.price}
                  </span>
                )}
              </div>
              <p style={{ margin: 0, color: 'var(--mr-muted)', fontSize: '0.92rem', lineHeight: 1.55 }}>{item.description || item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MaryadaramannaTestimonials({
  heading = 'Words of Praise',
  reviews = [
    { author: 'Aarav M.', role: 'Family Celebration', quote: 'Every dish felt like an authentic festive banquet.' },
    { author: 'Priya S.', role: 'Food Critic', quote: 'Bold royal spices balanced with unmistakable warmth.' },
    { author: 'Rohan K.', role: 'Regular Guest', quote: 'Fast direct ordering and generous portions every time.' },
  ],
}: {
  heading?: string;
  reviews?: Array<{ author?: string; quote?: string; text?: string; role?: string }>;
}) {
  return (
    <section id="reviews" className="mr-scope" style={{ background: 'var(--section-bg, var(--mr-bg))', padding: '4rem 1.5rem' }}>
      <StyleTag />
      <div style={{ maxWidth: 'var(--section-container-max-width, 1200px)', margin: '0 auto' }}>
        <h2 className="mr-serif" style={{ fontSize: '2.2rem', textAlign: 'center', margin: '0 0 2rem', color: 'var(--section-heading-color, var(--mr-primary))' }}>
          {heading}
        </h2>
        <div className="platform-grid">
          {reviews.map((r, idx) => (
            <blockquote
              key={idx}
              style={{
                margin: 0,
                background: 'var(--card-bg, var(--brand-surface, var(--mr-surface)))',
                border: '1px solid var(--card-border, rgba(185, 28, 28, 0.16))',
                borderRadius: 'var(--card-radius, 12px)',
                overflow: 'hidden',
                textAlign: 'center',
              }}
            >
              <div style={{ height: '4px', background: 'linear-gradient(90deg, #b91c1c, #d97706)' }} />
              <div style={{ padding: '1.6rem 1.4rem' }}>
                <p style={{ margin: '0 0 1rem', fontStyle: 'italic', lineHeight: 1.6 }}>“{r.quote || r.text}”</p>
                <footer style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--mr-primary)' }}>
                  — {r.author || 'Guest'} —
                  {r.role ? <div style={{ color: 'var(--mr-muted)', fontWeight: 400, marginTop: '2px' }}>{r.role}</div> : null}
                </footer>
              </div>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MaryadaramannaFooter({
  brandName = 'Maryadaramanna',
  copyright = '© 2026 Maryadaramanna. All rights reserved.',
  address = 'Royal Feast Hall, Jubilee Hills',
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
      { label: 'Heritage', href: '#why' },
      { label: 'Royal Menu', href: '#menu' },
      { label: 'Reviews', href: '#reviews' },
    ],
    { basePath, enableTableBooking, enableCateringBooking, enableFranchiseBooking },
  );
  return (
    <footer className="mr-scope" style={{ background: 'var(--section-bg, #7f1d1d)', color: '#fff8f0', padding: '2.75rem 1.5rem 1.75rem' }}>
      <StyleTag />
      <div style={{ maxWidth: 'var(--section-container-max-width, 1200px)', margin: '0 auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1.25rem', paddingBottom: '1.5rem', borderBottom: '1px solid rgba(255, 248, 240, 0.2)' }}>
        <div>
          <div className="mr-serif" style={{ fontSize: '1.65rem', fontWeight: 700, color: '#fde68a' }}>{brandName}</div>
          {address && <div style={{ fontSize: '0.86rem', color: 'rgba(255, 248, 240, 0.8)', marginTop: '4px' }}>{address}</div>}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px', flexWrap: 'wrap' }}>
          {bookingLinks.map((l) => (
            <a key={l.href + l.label} href={l.href} style={{ color: '#fff8f0', textDecoration: 'none', fontSize: '0.85rem', fontWeight: 600 }}>
              {l.label}
            </a>
          ))}
        </div>
      </div>
      <div style={{ maxWidth: 'var(--section-container-max-width, 1200px)', margin: '1rem auto 0', fontSize: '0.8rem', color: 'rgba(255, 248, 240, 0.72)', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
        <span>{copyright}</span>
        <span>Royal Heritage Kitchen</span>
      </div>
    </footer>
  );
}
