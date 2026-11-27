'use client'

import { useEffect, useState } from 'react'
import { whenPassedUnseen } from '@/lib/passedUnseen'

// The two small client pieces of the web design page. Everything is server-rendered first and stays
// readable without JS: the page's inline script (in WebDesignPage) adds `wd-js` to <html> only once JS
// is running, and only then does the CSS start things hidden or collapsed. No scroll listener anywhere:
// an IntersectionObserver adds a class once, and the CSS does the moving over time.

/** Fade-and-rise entrances. Each `.wd-r` element gets `is-in` once, the first time it is properly in
 *  view; one the page jumped past (Contact link, reload lower down) is finished at once. Renders nothing. */
export function WdMotion() {
  useEffect(() => {
    const root = document.documentElement
    const items = Array.from(document.querySelectorAll<HTMLElement>('.wd-r'))
    const stops: Array<() => void> = []
    const show = (el: HTMLElement, instant: boolean) => {
      if (instant) el.classList.add('wd-now')
      el.classList.add('is-in')
    }
    if (typeof IntersectionObserver === 'undefined') {
      items.forEach((el) => show(el, true))
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue
            show(e.target as HTMLElement, false)
            io.unobserve(e.target)
          }
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
      )
      items.forEach((el) => {
        io.observe(el)
        stops.push(
          whenPassedUnseen(el, () => {
            show(el, true)
            io.unobserve(el)
          }),
        )
      })
      stops.push(() => io.disconnect())
    }
    root.classList.add('wd-ready')
    return () => stops.forEach((s) => s())
  }, [])
  return null
}

/** The questions as an accessible accordion: a button per question (aria-expanded / aria-controls) and
 *  a panel that opens by height. All answers are in the HTML from the start (the FAQPage schema says the
 *  same words); without JS they simply show. */
export function WdFaq({ items }: { items: { q: string; a: string }[] }) {
  // one answer open at a time: opening a question closes the last one (his call, 2026-10-26)
  const [open, setOpen] = useState<number | null>(null)
  const toggle = (i: number) => setOpen((prev) => (prev === i ? null : i))
  return (
    <div className="wd-faq">
      {items.map(({ q, a }, i) => {
        const isOpen = open === i
        return (
          // No entrance fade on the questions (his call, 2026-10-28): they are on screen as soon as the
          // section is. The wrapper stays so the item markup is unchanged.
          <div key={q}>
          <div className={`wd-faq-item${isOpen ? ' is-open' : ''}`}>
            <h3>
              <button
                type="button"
                className="wd-faq-q"
                aria-expanded={isOpen}
                aria-controls={`wd-faq-a-${i}`}
                id={`wd-faq-q-${i}`}
                onClick={() => toggle(i)}
              >
                <span>{q}</span>
                <svg className="wd-faq-mark" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                  <path d="M8 3v10M3 8h10" />
                </svg>
              </button>
            </h3>
            <div className="wd-faq-panel" id={`wd-faq-a-${i}`} role="region" aria-labelledby={`wd-faq-q-${i}`}>
              <div className="wd-faq-inner">
                <p>{a}</p>
              </div>
            </div>
          </div>
          </div>
        )
      })}
    </div>
  )
}
