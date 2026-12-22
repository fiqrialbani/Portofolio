import forms from '@tailwindcss/forms';
import containerQueries from '@tailwindcss/container-queries';

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'ink': '#111111',
        'paper': '#F6F4F0',
        'white': '#FFFFFF',
        'pink': '#FF7D9E',
        'on-pink': '#111111',
        'purple': '#885AC8',
        'on-purple': '#FFFFFF',
        'lime': '#BDD78D',
        'on-lime': '#111111',
        'grid': '#D8D5D0',
        'muted': '#E8E2D9',
        'on-muted': '#111111',
        'surface': '#F6F4F0',
        'on-surface': '#111111',
        'primary': '#885AC8',
        'on-primary': '#FFFFFF',
        'secondary': '#BDD78D',
        'on-secondary': '#111111',
        'tertiary': '#FF7D9E',
        'on-tertiary': '#111111',
      },
      borderRadius: {
        'none': '0px',
        'DEFAULT': '0px',
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '16px',
        'gutter-lg': '24px',
        'gutter-xl': '32px',
        'section': '32px',
        'page-margin': '24px',
      },
      fontFamily: {
        'display': ['"Space Grotesk"', 'sans-serif'],
        'headline': ['"Space Grotesk"', 'sans-serif'],
        'title': ['"Space Grotesk"', 'sans-serif'],
        'body': ['"IBM Plex Mono"', 'sans-serif'],
        'label': ['"IBM Plex Mono"', 'sans-serif'],
      },
      fontSize: {
        'display-lg': ['64px', { lineHeight: '66px', letterSpacing: '-1px', fontWeight: '800' }],
        'display-lg-mobile': ['32px', { lineHeight: '35px', letterSpacing: '-0.5px', fontWeight: '800' }],
        'headline-lg': ['36px', { lineHeight: '40px', letterSpacing: '-0.5px', fontWeight: '800' }],
        'headline-lg-mobile': ['28px', { lineHeight: '32px', letterSpacing: '-0.25px', fontWeight: '800' }],
        'headline-md': ['24px', { lineHeight: '28px', letterSpacing: '0px', fontWeight: '800' }],
        'title-lg': ['20px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '800' }],
        'body-md': ['15px', { lineHeight: '24px', letterSpacing: '0px', fontWeight: '400' }],
        'body-sm': ['13px', { lineHeight: '20px', letterSpacing: '0px', fontWeight: '400' }],
        'label-lg': ['13px', { lineHeight: '16px', letterSpacing: '0.5px', fontWeight: '700' }],
        'label-sm': ['12px', { lineHeight: '14px', letterSpacing: '0.5px', fontWeight: '700' }],
      },
      transitionDuration: {
        'state-change': '120ms',
        'surface-enter': '180ms',
      },
      transitionDelay: {
        'state-change': '0ms',
        'surface-enter': '0ms',
      },
      transitionTimingFunction: {
        'state-change': 'ease-out',
        'surface-enter': 'ease-out',
      },
    },
  },
  plugins: [forms, containerQueries],
};
