import type { CSSProperties } from 'react'
import { TechIcon, type TechIconName } from './icons'

type Tool = { icon: TechIconName; name: string; color: string }
type Group = { name: string; line: string; tools: Tool[]; hot?: boolean }

const GROUPS: Group[] = [
  {
    name: 'FiveM & Lua',
    line: '0.00ms idle scripts & custom NUI',
    hot: true,
    tools: [
      { icon: 'lua', name: 'Lua (ESX / Qbox)', color: '#2c2d72' },
      { icon: 'fivem', name: 'FiveM & NUI', color: '#f40552' },
      { icon: 'javascript', name: 'JavaScript', color: '#f7df1e' },
      { icon: 'mysql', name: 'oxmysql / SQL', color: '#4479a1' },
      { icon: 'html', name: 'NUI HTML/CSS', color: '#e34f26' },
    ],
  },
  {
    name: 'Discord & Bots',
    line: 'whitelist sync, tickets & economies',
    tools: [
      { icon: 'discord', name: 'Discord.js / API', color: '#5865f2' },
      { icon: 'node', name: 'Node.js', color: '#5fa04e' },
      { icon: 'express', name: 'Express / Webhooks', color: '#6b7280' },
      { icon: 'mariadb', name: 'MariaDB Sync', color: '#003545' },
    ],
  },
  {
    name: 'Web & Frontend',
    line: 'fast dark-mode community portals',
    tools: [
      { icon: 'react', name: 'React', color: '#149eca' },
      { icon: 'nextjs', name: 'Next.js', color: '#6b7280' },
      { icon: 'typescript', name: 'TypeScript', color: '#3178c6' },
      { icon: 'tailwind', name: 'Tailwind CSS', color: '#06b6d4' },
      { icon: 'vite', name: 'Vite', color: '#646cff' },
      { icon: 'gsap', name: 'GSAP Motion', color: '#0ae448' },
    ],
  },
  {
    name: 'Backend & Tooling',
    line: 'APIs, servers & daily workflow',
    tools: [
      { icon: 'django', name: 'Django', color: '#092e20' },
      { icon: 'python', name: 'Python', color: '#3776ab' },
      { icon: 'linux', name: 'Linux Servers', color: '#e8a400' },
      { icon: 'git', name: 'Git / GitHub', color: '#f03c2e' },
      { icon: 'postman', name: 'Postman', color: '#ff6c37' },
      { icon: 'figma', name: 'Figma', color: '#f24e1e' },
    ],
  },
]

export function StackBento() {
  return (
    <div className="bento">
      {GROUPS.map((g, gi) => (
        <section
          key={g.name}
          className={`bento-card reveal${g.hot ? ' bento-card--hot' : ''}`}
          style={{ '--gi': gi } as CSSProperties}
        >
          <header className="bento-head">
            <span className="bento-idx">{String(gi + 1).padStart(2, '0')}</span>
            <h3 className="bento-name">{g.name}</h3>
            <p className="bento-line">{g.line}</p>
          </header>
          <ul className="bento-tools">
            {g.tools.map((t) => (
              <li key={t.name} className="tool" style={{ '--brand': t.color } as CSSProperties}>
                <span className="tool-icon">
                  <TechIcon name={t.icon} />
                </span>
                <span className="tool-name">{t.name}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
