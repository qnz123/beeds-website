import localFont from 'next/font/local'

// Every web font the site uses, self-hosted (latin subset, woff2, downloaded from Google Fonts
// 2026-11-27). next/font/google fetched these at build time, and Vercel's builders started getting
// font URLs without a file extension back from Google, which breaks the build; files in the repo
// can't. Each export keeps the options the component used before (CSS variable, display, preload).

export const wdInter = localFont({
  src: [
    { path: './inter-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './inter-500-normal.woff2', weight: '500', style: 'normal' },
    { path: './inter-600-normal.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--wd-sans', display: 'swap',
})

export const showcaseInter = localFont({
  src: [
    { path: './inter-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './inter-500-normal.woff2', weight: '500', style: 'normal' },
    { path: './inter-600-normal.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-inter', display: 'swap',
})

export const bodoni = localFont({
  src: [
    { path: './bodoni-moda-400-900-normal.woff2', weight: '400 900', style: 'normal' },
  ],
  display: 'swap',
})

export const reenie = localFont({
  src: [
    { path: './reenie-beanie-400-normal.woff2', weight: '400', style: 'normal' },
  ],
  display: 'swap',
})

export const mono = localFont({
  src: [
    { path: './jetbrains-mono-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './jetbrains-mono-500-normal.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--ic-mono', display: 'swap', preload: false,
})

export const italiana = localFont({
  src: [
    { path: './italiana-400-normal.woff2', weight: '400', style: 'normal' },
  ],
  variable: '--font-italiana', display: 'swap',
})

export const oswald = localFont({
  src: [
    { path: './oswald-700-normal.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-oswald', display: 'swap',
})

export const cormorant = localFont({
  src: [
    { path: './cormorant-garamond-400-italic.woff2', weight: '400', style: 'italic' },
    { path: './cormorant-garamond-500-italic.woff2', weight: '500', style: 'italic' },
    { path: './cormorant-garamond-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './cormorant-garamond-500-normal.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--font-cormorant', display: 'swap',
})

export const archivo = localFont({
  src: [
    { path: './archivo-black-400-normal.woff2', weight: '400', style: 'normal' },
  ],
  variable: '--font-archivo', display: 'swap',
})

export const fraunces = localFont({
  src: [
    { path: './fraunces-300-italic.woff2', weight: '300', style: 'italic' },
    { path: './fraunces-400-italic.woff2', weight: '400', style: 'italic' },
    { path: './fraunces-300-normal.woff2', weight: '300', style: 'normal' },
    { path: './fraunces-400-normal.woff2', weight: '400', style: 'normal' },
  ],
  variable: '--font-fraunces', display: 'swap',
})

export const karla = localFont({
  src: [
    { path: './karla-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './karla-500-normal.woff2', weight: '500', style: 'normal' },
  ],
  variable: '--font-karla', display: 'swap',
})
