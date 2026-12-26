import React from 'react';
import { type BookingNavProps } from '../bookingLinks';
export declare function MaryadaramannaHeader({ brandName, tagline, ctaLabel, ctaUrl, homeUrl, navLinks, basePath, enableTableBooking, enableCateringBooking, enableFranchiseBooking, }: {
    brandName?: string;
    tagline?: string;
    ctaLabel?: string;
    ctaUrl?: string;
    homeUrl?: string;
    navLinks?: Array<{
        label: string;
        href: string;
    }>;
} & BookingNavProps): React.JSX.Element;
export declare function MaryadaramannaHero({ eyebrow, headline, subline, ctaText, ctaUrl, heroImage, }: {
    eyebrow?: string;
    headline?: string;
    subline?: string;
    ctaText?: string;
    ctaUrl?: string;
    heroImage?: string;
}): React.JSX.Element;
export declare function MaryadaramannaWhy({ label, title, cards, }: {
    label?: string;
    title?: string;
    cards?: Array<{
        icon?: string;
        title: string;
        description?: string;
        desc?: string;
    }>;
}): React.JSX.Element;
export declare function MaryadaramannaMenu({ heading, subtitle, items, }: {
    heading?: string;
    subtitle?: string;
    items?: Array<{
        title?: string;
        name?: string;
        description?: string;
        desc?: string;
        price?: string;
    }>;
}): React.JSX.Element;
export declare function MaryadaramannaTestimonials({ heading, reviews, }: {
    heading?: string;
    reviews?: Array<{
        author?: string;
        quote?: string;
        text?: string;
        role?: string;
    }>;
}): React.JSX.Element;
export declare function MaryadaramannaFooter({ brandName, copyright, address, basePath, enableTableBooking, enableCateringBooking, enableFranchiseBooking, }: {
    brandName?: string;
    copyright?: string;
    address?: string;
} & BookingNavProps): React.JSX.Element;
//# sourceMappingURL=maryadaramanna.d.ts.map