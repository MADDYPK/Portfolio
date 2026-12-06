import type { CSSProperties, ReactNode } from 'react'
import { siDiscord, siGithub, siInstagram } from 'simple-icons'
import { content } from '@/lib/content'
import { Globe } from './Globe'
import { LiveClock } from './LiveClock'

const MAIL = 'M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm.8 2 8.2 6 8.2-6H3.8z'
const STORE =
  'M4 7V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1l1.5 4.2a2.5 2.5 0 0 1-2.36 3.3H19v4a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-4H4.86a2.5 2.5 0 0 1-2.36-3.3L4 7zm3 8v4h10v-4H7z'

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden>
    <path d={d} fill="currentColor" />
  </svg>
)

function Tile({
  href,
  className,
  label,
  i,
  children,
}: {
  href: string
  className: string
  label: string
  i: number
  children: ReactNode
}) {
  const external = href.startsWith('http')
  return (
    <a
      className={`tile ${className}`}
      href={href}
      aria-label={label}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      style={{ '--ti': i } as CSSProperties}
    >
      <span className="tile-in">{children}</span>
    </a>
  )
}

/** a tiny night scene for the clock tile: someone at a desk, city out the window */
function NightDesk() {
  return (
    <svg className="nightdesk" viewBox="0 0 160 110" aria-hidden>
      <defs>
        <linearGradient id="nd-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d1b4f" />
          <stop offset="1" stopColor="#5b2a6e" />
        </linearGradient>
      </defs>
      {/* window */}
      <rect x="0" y="0" width="160" height="110" fill="url(#nd-sky)" />
      <circle cx="126" cy="20" r="9" fill="#f3efe2" />
      <circle cx="122" cy="17" r="8" fill="#2a2459" opacity="0.9" />
      {[...Array(14)].map((_, k) => (
        <circle key={k} cx={(k * 37) % 150 + 5} cy={(k * 23) % 40 + 4} r="0.8" fill="#fff" opacity="0.7" />
      ))}
      {/* skyline with lit windows */}
      <path d="M0 70 V48 h14 v-10 h12 v16 h10 V40 h16 v22 h12 V34 h14 v28 h10 V46 h18 v16 h12 V38 h14 v32 h18 V70 Z" fill="#141233" />
      {[18, 30, 44, 60, 78, 96, 112, 132, 146].map((x, k) => (
        <rect key={x} x={x} y={46 + (k % 3) * 6} width="3" height="3" fill="#ffd27a" opacity={0.5 + (k % 2) * 0.4} />
      ))}
      {/* window frame */}
      <path d="M0 0h160v110H0z M53 0v70 M107 0v70" fill="none" stroke="#0b0a1e" strokeWidth="3" />
      {/* desk, monitors glowing red, person from behind */}
      <rect x="0" y="70" width="160" height="40" fill="#0d0c1f" />
      <rect x="34" y="52" width="40" height="24" rx="2" fill="#231d3d" />
      <rect x="37" y="55" width="34" height="18" fill="#e3141e" opacity="0.85" />
      <rect x="86" y="52" width="40" height="24" rx="2" fill="#231d3d" />
      <rect x="89" y="55" width="34" height="18" fill="#3a6df0" opacity="0.8" />
      <g fill="#ffffff" opacity="0.55">
        <rect x="40" y="58" width="16" height="1.6" />
        <rect x="40" y="62" width="24" height="1.6" />
        <rect x="40" y="66" width="12" height="1.6" />
        <rect x="92" y="58" width="22" height="1.6" />
        <rect x="92" y="62" width="14" height="1.6" />
      </g>
      <path d="M62 110 C62 88 70 80 80 80 C90 80 98 88 98 110 Z" fill="#1a1630" />
      <circle cx="80" cy="74" r="9" fill="#1a1630" />
      <path d="M71 71 a9 9 0 0 1 18 0" fill="none" stroke="#e3141e" strokeWidth="2" />
      <rect x="0" y="86" width="160" height="3" fill="#2a2348" />
    </svg>
  )
}

/**
 * "Have an idea? Let's connect" — a bento of link tiles (email, GitHub,
 * Discord, Tebex, Instagram) beside a live clock and a globe pinned to Kerala.
 */
export function Connect() {
  return (
    <>
      <header className="connect-head reveal">
        <h2 className="connect-title">
          Ha<span className="connect-tilt">v</span>e an idea?
        </h2>
        <p className="connect-sub">Let&apos;s connect</p>
      </header>

      <div className="connect reveal">
        <div className="connect-links connect-links--4">
          <Tile href={`mailto:${content.email}`} className="tile--mail tile--l" label={`Email ${content.email}`} i={0}>
            <Icon d={MAIL} />
            <span className="tile-text">{content.email}</span>
            <span className="tile-cta">write to me →</span>
          </Tile>
          <Tile href={content.github} className="tile--l" label="GitHub" i={1}>
            <Icon d={siGithub.path} />
            <span className="tile-text">GitHub</span>
          </Tile>
          <Tile href={content.discordServer} className="tile--l" label={`Discord (${content.discord})`} i={2}>
            <Icon d={siDiscord.path} />
            <span className="tile-text">Discord</span>
          </Tile>
          <Tile href={content.tebexStore} className="tile--r" label="Vertex Tebex Store" i={3}>
            <Icon d={STORE} />
            <span className="tile-text">Tebex</span>
          </Tile>
          <Tile href={content.instagram} className="tile--r" label="Instagram" i={4}>
            <Icon d={siInstagram.path} />
            <span className="tile-text">Instagram</span>
          </Tile>
        </div>

        <div className="connect-info">
          <div className="info-tile">
            <NightDesk />
            <LiveClock className="info-clock" />
            <span className="info-sub">IST · Discord: @{content.discord}</span>
          </div>
          <div className="info-tile">
            <Globe size={112} />
            <span className="info-place">{content.location}</span>
            <span className="status">
              <i aria-hidden /> Open for commissions
            </span>
          </div>
        </div>
      </div>
    </>
  )
}
