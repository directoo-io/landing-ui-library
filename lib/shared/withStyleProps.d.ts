import React from 'react';
import { THEME_PRESETS } from './themePresets.js';
import type { ThemeRootStyles } from './ThemeProvider.js';
export interface CardStyleOverrides {
    bg?: string;
    borderColor?: string;
    radius?: string;
    padding?: string;
    shadow?: string;
}
export interface ComponentStyleOverrides {
    backgroundColor?: string;
    containerRadius?: string;
    containerShadow?: string;
    headingColor?: string;
    headingSize?: string;
    headingWeight?: string;
    eyebrowColor?: string;
    eyebrowSize?: string;
    eyebrowWeight?: string;
    sublineColor?: string;
    sublineSize?: string;
    sublineWeight?: string;
    cardTitleColor?: string;
    cardTitleSize?: string;
    cardTitleWeight?: string;
    cardDescColor?: string;
    cardDescSize?: string;
    cardDescWeight?: string;
    bodyColor?: string;
    textColor?: string;
    bodySize?: string;
    fontFamily?: string;
    lineHeight?: string;
    letterSpacing?: string;
    iconSize?: string;
    iconColor?: string;
    iconBg?: string;
    iconRadius?: string;
    imageWidth?: string;
    imageHeight?: string;
    imageAspectRatio?: string;
    imageFit?: string;
    imageRadius?: string;
    cardBg?: string;
    cardBorderColor?: string;
    cardRadius?: string;
    borderRadius?: string;
    cardPadding?: string;
    cardShadow?: string;
    shadow?: string;
    buttonBg?: string;
    buttonText?: string;
    buttonRadius?: string;
}
export interface ComponentStyleProps {
    /** Inline CSS styles applied to the component root container. */
    styles?: React.CSSProperties;
    /** Standard React inline style alias, merged with `styles`. */
    style?: React.CSSProperties;
    /** Optional CSS class name applied to the component root container. */
    className?: string;
    /** Optional CSS custom property overrides (--brand-*, --font-*, --radius-*) scoped to this component. */
    rootStyles?: ThemeRootStyles;
    /** Optional card-level style overrides (--card-bg, --card-border, --radius-card, --card-padding, --card-shadow). */
    cardStyles?: CardStyleOverrides;
    /** Component- and card-level style overrides (compatible with @platform/core StyleOverrides). */
    styleOverrides?: ComponentStyleOverrides;
}
/**
 * Wraps any UI component so it uniformly accepts `styles`, `style`, `className`,
 * `rootStyles`, `cardStyles`, and `styleOverrides` props across both the npm
 * library build and CDN ESM build.
 */
export declare function withStyleProps<P extends object>(Wrapped: React.ComponentType<P>, displayName?: string): React.ComponentType<P & ComponentStyleProps>;
export { THEME_PRESETS };
