import type { ReactNode } from 'react'

// Line icons for the web design page. Same drawing as the homepage services (32-unit grid, round caps,
// thin stroke set in CSS via `.wd-ic`; the first group is borrowed shape-for-shape from the homepage set
// in sections/Portfolio.tsx). Always decorative: the words beside each one still say the same thing.
export type WdIconName =
  | 'window' | 'spark' | 'flag' | 'refresh'
  | 'clapper' | 'speech' | 'phone'
  | 'eye' | 'clipboard' | 'pen' | 'plane'
  | 'page' | 'layers' | 'compass'
  | 'globe' | 'camera' | 'pagePlus'
  | 'shield' | 'growth'
  | 'bolt' | 'type' | 'key'

const PATHS: Record<WdIconName, ReactNode> = {
  window: (<><rect x="3" y="6" width="26" height="20" rx="1.5" /><path d="M3 11h26M8 15h9M8 19h14M8 23h6" /></>),
  spark: (<><path d="M16 4l2.6 7.4L26 14l-7.4 2.6L16 24l-2.6-7.4L6 14l7.4-2.6z" /><path d="M25 22l1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1z" /></>),
  flag: (<><path d="M7 28V4" /><path d="M7 6h17l-4 5.5 4 5.5H7" /></>),
  refresh: (<><path d="M26 15a10 10 0 0 0-18-4.5L6 13" /><path d="M6 6v7h7" /><path d="M6 17a10 10 0 0 0 18 4.5L26 19" /><path d="M26 26v-7h-7" /></>),
  clapper: (<><rect x="4" y="9" width="24" height="17" rx="1" /><path d="M4 9l4-5h20l-4 5M12 4l-4 5M20 4l-4 5" /><path d="M14 14l6 3.5-6 3.5z" /></>),
  speech: (<><path d="M5 7h22v14H14l-6 5v-5H5z" /><path d="M10 12h12M10 16h8" /></>),
  phone: (<><rect x="10" y="3" width="12" height="26" rx="2.5" /><path d="M14 25.5h4" /></>),
  eye: (<><path d="M2.5 16C6 10 10.5 7 16 7s10 3 13.5 9c-3.5 6-8 9-13.5 9S6 22 2.5 16z" /><circle cx="16" cy="16" r="4.5" /></>),
  clipboard: (<><rect x="6" y="6" width="20" height="23" rx="1.5" /><path d="M12 6V4h8v2M11 14h10M11 19h10M11 24h6" /></>),
  pen: (<><path d="M5 27l1.5-6L21 6.5l4.5 4.5L11 25.5z" /><path d="M18 9.5l4.5 4.5M5 27l5-1.5" /></>),
  plane: (<><path d="M28 4L3 14l9 4 4 9z" /><path d="M12 18L28 4" /></>),
  page: (<><path d="M8 3h11l6 6v20H8z" /><path d="M19 3v6h6M12 16h9M12 21h9" /></>),
  layers: (<><path d="M16 4l13 6.5-13 6.5L3 10.5z" /><path d="M3 16l13 6.5L29 16M3 21.5L16 28l13-6.5" /></>),
  compass: (<><circle cx="16" cy="16" r="12" /><path d="M20.5 11.5l-2.800 6.2-6.2 2.800 2.800-6.2z" /></>),
  globe: (<><circle cx="16" cy="16" r="12" /><ellipse cx="16" cy="16" rx="5" ry="12" /><path d="M4 16h24M6 10h20M6 22h20" /></>),
  camera: (<><path d="M3 10h6l2-3h10l2 3h6v16H3z" /><circle cx="16" cy="17" r="5" /></>),
  pagePlus: (<><path d="M8 3h11l6 6v20H8z" /><path d="M19 3v6h6M16.5 14v9M12 18.5h9" /></>),
  shield: (<><path d="M16 3l11 4v8c0 7-4.5 11-11 14C9.5 26 5 22 5 15V7z" /><path d="M11 15.5l3.5 3.5 6.5-7" /></>),
  growth: (<><path d="M4 27h24" /><path d="M5 21l7-7 5 4 10-11" /><path d="M20 7h7v7" /></>),
  bolt: (<path d="M18 3L6 18h9l-2 11 13-16h-9z" />),
  key: (<><circle cx="10.5" cy="16" r="6" /><path d="M16.5 16H29M24 16v5M28 16v3.5" /><circle cx="10.5" cy="16" r="1.5" /></>),
  type: (<><path d="M6 8V5h20v3M16 5v22M11 27h10" /></>),
}

export function WdIcon({ name }: { name: WdIconName }) {
  return (
    <svg className="wd-ic" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      {PATHS[name]}
    </svg>
  )
}

/** Small glyphs for the include lists, on a 16-unit grid. */
export function WdTick({ kind = 'check' }: { kind?: 'check' | 'plus' }) {
  return (
    <svg className="wd-tick" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      {kind === 'check' ? <path d="M3 8.5l3.5 3.5L13 4.5" /> : <path d="M8 3v10M3 8h10" />}
    </svg>
  )
}

/** The loop for "every month". */
export function WdLoop() {
  return (
    <svg className="wd-tick" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="M13 7.5A5 5 0 0 0 4 5.5L3 7" /><path d="M3 3v4h4" /><path d="M3 8.5a5 5 0 0 0 9 2L13 9" /><path d="M13 13V9H9" />
    </svg>
  )
}
