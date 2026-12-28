import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { appendBookingLinks } from '../shared/bookingLinks';
import {
  ThemeProvider,
  THEME_PRESETS,
  withStyleProps,
  BookingForm,
  AnteraHeader,
  AnteraMenu,
  AnteraTestimonials,
  SaffronEmberMenu,
  SaffronEmberTestimonials,
  KalingapatnamHero,
  KalingapatnamMenu,
  TastingMenuCourses,
  AcetMovingCards,
} from '../index';

describe('@directoo/landing-ui-components', () => {
  it('exports ThemeProvider, presets, withStyleProps, and components', () => {
    expect(typeof ThemeProvider).toBe('function');
    expect(typeof withStyleProps).toBe('function');
    expect(typeof BookingForm).toBe('function');
    expect(typeof AnteraHeader).toBe('function');
    expect(THEME_PRESETS.antera.primary).toBe('#1c4b27');
  });

  it('appends tenant-scoped booking links without duplicates', () => {
    const links = appendBookingLinks(
      [{ label: 'Menu', href: '#menu' }],
      {
        basePath: '/modern-ember-reserve',
        enableTableBooking: true,
        enableCateringBooking: true,
        enableFranchiseBooking: false,
      },
    );

    expect(links).toEqual([
      { label: 'Menu', href: '#menu' },
      { label: 'Book Table', href: '/modern-ember-reserve/book-table' },
      { label: 'Catering', href: '/modern-ember-reserve/book-catering' },
    ]);
  });

  it('omits undefined category filter pills and sets aria-pressed', () => {
    const anteraHtml = renderToStaticMarkup(
      React.createElement(AnteraMenu, {
        items: [{ name: 'Dish A' }, { name: 'Dish B', category: 'Starters' }],
      }),
    );
    expect(anteraHtml).not.toContain('>undefined<');
    expect(anteraHtml).toContain('aria-pressed="true"');
    expect(anteraHtml).toContain('aria-pressed="false"');

    const seHtml = renderToStaticMarkup(
      React.createElement(SaffronEmberMenu, {
        items: [{ name: 'Dish A' }, { name: 'Dish B', category: 'Hearth' }],
      }),
    );
    expect(seHtml).not.toContain('>undefined<');
    expect(seHtml).toContain('aria-pressed="true"');

    const kpHtml = renderToStaticMarkup(React.createElement(KalingapatnamMenu, {}));
    expect(kpHtml).toContain('aria-pressed="true"');
  });

  it('clamps out-of-range star ratings without throwing RangeError', () => {
    expect(() =>
      renderToStaticMarkup(
        React.createElement(AnteraTestimonials, {
          testimonials: [
            { text: 'Great', author: 'A', stars: -3 },
            { text: 'Nice', author: 'B', stars: Infinity },
            { text: 'Zero', author: 'C', stars: 0 },
          ],
        }),
      ),
    ).not.toThrow();

    expect(() =>
      renderToStaticMarkup(
        React.createElement(SaffronEmberTestimonials, {
          testimonials: [{ text: 'Great', author: 'A', stars: -1 }],
        }),
      ),
    ).not.toThrow();
  });

  it('does not duplicate pairing copy in TastingMenuCourses', () => {
    const html = renderToStaticMarkup(
      React.createElement(TastingMenuCourses, { heading: 'Autumn Tasting' }),
    );
    expect(html).toContain('+ Wine Pairing · ₹6,200 per guest');
    expect(html).not.toContain('with Sommelier Pairing');
  });

  it('renders all headline lines in KalingapatnamHero', () => {
    const html = renderToStaticMarkup(
      React.createElement(KalingapatnamHero, { headline: 'Line One\nLine Two\nLine Three' }),
    );
    expect(html).toContain('Line One');
    expect(html).toContain('Line Two');
    expect(html).toContain('Line Three');
  });

  it('marks duplicated marquee cards with aria-hidden="true"', () => {
    const html = renderToStaticMarkup(
      React.createElement(AcetMovingCards, { items: [{ text: 'Awesome', author: 'Guest' }] }),
    );
    expect(html).toContain('aria-hidden="true"');
  });
});
