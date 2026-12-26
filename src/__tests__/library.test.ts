import { describe, expect, it } from 'vitest';
import { appendBookingLinks } from '../shared/bookingLinks';
import { ThemeProvider, THEME_PRESETS, withStyleProps, BookingForm, AnteraHeader } from '../index';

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
});
