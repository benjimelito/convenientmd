/**
 * SystemMiner Tailwind Theme Extension
 * Extracted from: https://convenientmd.com/
 * Generated: 2026-04-30T17:33:31.039Z
 * 
 * Usage: Merge this into your tailwind.config.ts extend section
 * These reference the CSS variables for single-source-of-truth
 */

export const systemMinerTheme = {
  colors: {
    'sm-brand-primary': 'var(--sm-color-brand-primary)',
    'sm-brand-background': 'var(--sm-color-brand-background)',
    'sm-brand-textprimary': 'var(--sm-color-brand-textprimary)',
    'sm-brand-secondary': 'var(--sm-color-brand-secondary)',
    'sm-rgb-0-0-0': 'var(--sm-color-rgb-0-0-0)',
    'sm-rgb-245-245-245': 'var(--sm-color-rgb-245-245-245)',
    'sm-rgb-255-255-255': 'var(--sm-color-rgb-255-255-255)',
    'sm-rgba-0-0-0-0-3': 'var(--sm-color-rgba-0-0-0-0-3)',
    'sm-e23701': 'var(--sm-color-e23701)',
    'sm-rgb-229-227-223': 'var(--sm-color-rgb-229-227-223)',
    'sm-rgb-26-115-232': 'var(--sm-color-rgb-26-115-232)',
    'sm-rgb-230-230-230': 'var(--sm-color-rgb-230-230-230)',
  },
  fontFamily: {
    'sm-family-1': 'var(--sm-font-family-1)',
    'sm-family-3': 'var(--sm-font-family-3)',
    'sm-family-4': 'var(--sm-font-family-4)',
    'sm-family-5': 'var(--sm-font-family-5)',
    'sm-family-10': 'var(--sm-font-family-10)',
    'sm-family-14': 'var(--sm-font-family-14)',
  },
  fontSize: {
    'sm-size-7': 'var(--sm-font-size-7)',
    'sm-size-11': 'var(--sm-font-size-11)',
    'sm-size-15': 'var(--sm-font-size-15)',
    'sm-size-16': 'var(--sm-font-size-16)',
    'sm-size-17': 'var(--sm-font-size-17)',
    'sm-size-18': 'var(--sm-font-size-18)',
  },
  spacing: {
    'sm-xs': 'var(--sm-spacing-xs)',
    'sm-xs-1': 'var(--sm-spacing-xs-1)',
    'sm-sm': 'var(--sm-spacing-sm)',
    'sm-sm-3': 'var(--sm-spacing-sm-3)',
    'sm-xs-4': 'var(--sm-spacing-xs-4)',
    'sm-md': 'var(--sm-spacing-md)',
    'sm-xs-6': 'var(--sm-spacing-xs-6)',
    'sm-md-7': 'var(--sm-spacing-md-7)',
    'sm-xs-8': 'var(--sm-spacing-xs-8)',
  },
  borderRadius: {
    'sm-radius-1': 'var(--sm-radius-1)',
    'sm-radius-2': 'var(--sm-radius-2)',
    'sm-radius-3': 'var(--sm-radius-3)',
    'sm-radius-4': 'var(--sm-radius-4)',
    'sm-radius-5': 'var(--sm-radius-5)',
    'sm-radius-7': 'var(--sm-radius-7)',
  },
  boxShadow: {
    'shadow-6': 'var(--sm-shadow-6)',
  },
};

// Usage in tailwind.config.ts:
// import { systemMinerTheme } from './path/to/theme-extend';
// export default {
//   theme: {
//     extend: {
//       ...systemMinerTheme,
//     },
//   },
// };
