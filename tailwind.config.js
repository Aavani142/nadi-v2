/** @type {import('tailwindcss').Config} */
const v = (name) => `rgb(var(--c-${name}) / <alpha-value>)`
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class', // never applied: the site uses one fixed brand theme
  theme: {
    extend: {
      colors: {
        /* NADI institutional palette — UNDP-inspired, built around the NADI logo blue.
           One deep institutional blue, warm off-white & white grounds, soft greys and a muted blue.
           Older token names (forest / mustard / terracotta) are kept as ALIASES into this blue system
           so every component follows the same restrained palette. */
        ivory: '#F7F5EF', // warm ivory ground
        cream: '#EFEBE0', // deeper ivory surface
        sand: '#DAD4C4', // rule / placeholder
        ink: '#212D34', // body text
        navy: { DEFAULT: v('navy'), deep: v('navy-deep') }, // institutional dark sections (lifted slightly in dark mode)
        /* Theme-aware semantic tokens — values live in src/index.css (:root + prefers-color-scheme: dark) */
        page: v('page'), // page ground
        surface: v('surface'), // secondary ground
        paper: v('paper'), // raised surfaces: panels, cards
        tint: v('tint'), // pale brand-blue ground
        line: v('line'), // rules, placeholders
        fg: v('fg'), // body text
        heading: v('heading'), // headings on page grounds
        accent: v('accent'), // brand blue as text/accents on page grounds
        /* Festival accents — used selectively (event categories, frames, highlights). Same in both themes. */
        sun: '#E9D47E', ochre: '#E9D47E', aqua: '#A8D8D0', sage: '#B8C5B2', rose: '#E99A91',
        coral: '#E99A91',
        leaf: '#1E9E62',
        berry: '#C23B7A',
        sky: '#3F7290',
        blue: {
          DEFAULT: '#164B72', // Nadi blue
          wave: '#164B72',
          mist: '#A8D8D0',
          haze: '#EFEBE0',
          deep: '#183D31',
          night: '#10291F',
        },
        // aliases → blue system
        forest: { DEFAULT: '#183D31', deep: '#10291F', light: '#B8C5B2' },
        mustard: { DEFAULT: '#E9D47E', light: '#F2E4A6' }, // light muted blue: CTAs & accents on dark grounds
        terracotta: { DEFAULT: '#A84E42', deep: '#8C3F35' }, // eyebrows & accents on light grounds
        // Legacy tokens kept so pre-existing (unused) components still compile
        nadi: {
          deep: '#175B91', royal: '#216FA5', cream: '#FFFBEA', off: '#F8F7F1',
          sky: '#D8ECF5', navy: '#172E45', yellow: '#F3CE68', coral: '#EF8875',
          cyan: '#4FC8F0', mint: '#8DF0B0', orange: '#FF7A3D', pink: '#F59BD0', blue: '#2B3FD1',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Jost Variable"', 'Jost', 'system-ui', 'sans-serif'],
        body: ['"Jost Variable"', 'Jost', 'system-ui', 'sans-serif'],
        display: ['"Jost Variable"', 'Jost', 'system-ui', 'sans-serif'],
        mono: ['"Jost Variable"', 'Jost', 'system-ui', 'sans-serif'],
      },
      maxWidth: { frame: '1440px' },
      transitionTimingFunction: { out: 'cubic-bezier(0.22, 1, 0.36, 1)', inout: 'cubic-bezier(0.76, 0, 0.24, 1)' },
    },
  },
  plugins: [],
}
