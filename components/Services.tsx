import type { CSSProperties } from 'react'
import { Eyes } from './Eyes'
import { FactIcon, type FactIconName } from './icons'

type Service = { title: string; blurb: string; icon: FactIconName }

const SERVICES: Service[] = [
  {
    title: 'FiveM Script Architecture',
    blurb: 'Custom ESX, QBCore & Qbox resources with 0.00ms idle overhead and responsive NUI.',
    icon: 'api',
  },
  {
    title: 'Discord Bot Systems',
    blurb: 'Automated moderation, whitelist routing, tickets & real-time MySQL game sync.',
    icon: 'play',
  },
  {
    title: 'Web Portals & Security',
    blurb: 'Dark-mode community websites, safezone systems & Tebex store integrations.',
    icon: 'cloud',
  },
]

const STEPS = [
  { title: 'Understand', blurb: 'Server needs, player flow, and what “zero-lag done” looks like.' },
  { title: 'Architect', blurb: 'Data model, NUI events, Discord sync, and anti-cheat checks first.' },
  { title: 'Build & optimize', blurb: 'Clean Lua, TypeScript, and React profiled down to 0.00ms idle.' },
  { title: 'Ship & support', blurb: 'Deploy to production servers, monitor logs, and iterate fast.' },
]

/** what I can help with, plus how a piece of work usually goes */
export function Services() {
  return (
    <>
      <div className="svc">
        <div className="svc-hot reveal">
          <Eyes className="svc-eyes" />
          <p className="svc-kicker">Things I can help you with</p>
          <p className="svc-big">
            Think.
            <br />
            Design.
            <br />
            Build. <span>Ship.</span>
          </p>
          <a className="svc-cta" href="#contact">
            Start a conversation →
          </a>
        </div>
        {SERVICES.map((s, i) => (
          <article key={s.title} className="svc-tile reveal" style={{ '--i': i } as CSSProperties}>
            <span className="svc-icon">
              <FactIcon name={s.icon} />
            </span>
            <h3>{s.title}</h3>
            <p>{s.blurb}</p>
          </article>
        ))}
      </div>

      <ol className="steps">
        {STEPS.map((s, i) => (
          <li key={s.title} className="step reveal" style={{ '--i': i } as CSSProperties}>
            <span className="step-n">{i + 1}</span>
            <h3>{s.title}</h3>
            <p>{s.blurb}</p>
            {i === STEPS.length - 1 && (
              <span className="step-flag" aria-hidden>
                <FactIcon name="award" />
              </span>
            )}
          </li>
        ))}
      </ol>
    </>
  )
}
