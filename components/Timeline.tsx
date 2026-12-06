import type { CSSProperties, ReactNode } from 'react'
import { content } from '@/lib/content'
import { FactIcon } from './icons'

// numbers worth a second glance ("0.00ms", "15+", "1st") get highlighted
const METRIC = /(\d+(?:\.\d+)?ms|\d+\+|1st)/g

function withMetrics(text: string): ReactNode[] {
  return text.split(METRIC).map((part, i) =>
    i % 2 === 1 ? (
      <mark key={i} className="tl-metric">
        {part}
      </mark>
    ) : (
      part
    ),
  )
}

const initials = (name: string) =>
  name
    .replace(/(\/|&|Roleplay|Framework|Scripts)/gi, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()

/**
 * Experience & communities as a vertical timeline: a spine down the middle that
 * fills red as you scroll (TimelineProgress drives --tp), cards alternating
 * either side on wide screens, a single column on phones.
 */
export function Timeline() {
  const items = content.experience.map((r) => ({
    key: r.company,
    period: r.period,
    title: r.title,
    org: r.company,
    where: r.location,
    url: r.url,
    bullets: r.bullets,
    current: /present|founder|active/i.test(r.period),
  }))

  return (
    <ol className="roles tl">
      <li className="tl-rail" role="presentation" aria-hidden>
        <span className="roles-dot" />
      </li>
      {items.map((it, i) => (
        <li
          key={it.key}
          className={`tl-item reveal${it.current ? ' tl-item--now' : ''}`}
          style={{ '--i': i } as CSSProperties}
        >
          <span className="tl-node" aria-hidden>
            <span>{String(i + 1).padStart(2, '0')}</span>
          </span>
          <article className="tl-card">
            <header className="tl-head">
              <span className="tl-logo" aria-hidden>
                {initials(it.org)}
              </span>
              <div className="tl-heading">
                <h3 className="tl-title">{it.title}</h3>
                <p className="tl-org">
                  {it.url ? (
                    <a href={it.url} target="_blank" rel="noreferrer">
                      {it.org} ↗
                    </a>
                  ) : (
                    it.org
                  )}
                </p>
              </div>
            </header>
            <div className="tl-meta">
              <span className="tl-period">
                {it.current && <i className="tl-live" aria-hidden />}
                {it.period}
              </span>
              <span className="tl-where">
                <FactIcon name="pin" />
                {it.where}
              </span>
            </div>
            {it.bullets.length > 0 && (
              <ul className="tl-bullets">
                {it.bullets.map((b) => (
                  <li key={b}>{withMetrics(b)}</li>
                ))}
              </ul>
            )}
          </article>
        </li>
      ))}
    </ol>
  )
}
