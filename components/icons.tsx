import {
  siCss,
  siDiscord,
  siDjango,
  siExpress,
  siFigma,
  siFivem,
  siGit,
  siGreensock,
  siHtml5,
  siJavascript,
  siLinux,
  siLua,
  siMariadb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPostman,
  siPython,
  siReact,
  siTailwindcss,
  siTypescript,
  siVite,
} from 'simple-icons'

// line icons for the about-section facts (24px grid, drawn with currentColor)
const FACT_PATHS = {
  pin: (
    <>
      <path d="M12 21s-7-6.1-7-11.4a7 7 0 0 1 14 0C19 14.9 12 21 12 21Z" />
      <circle cx="12" cy="9.6" r="2.6" />
    </>
  ),
  home: (
    <>
      <path d="M3.5 10.5 12 3.5l8.5 7" />
      <path d="M5.5 9v11.5h13V9" />
      <path d="M10 20.5v-5.5h4v5.5" />
    </>
  ),
  work: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2.5" />
      <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7" />
      <path d="M3 12.5h18" />
    </>
  ),
  study: (
    <>
      <path d="m2.5 9 9.5-4.5L21.5 9 12 13.5Z" />
      <path d="M6.5 11v4.6c0 1.5 2.5 2.9 5.5 2.9s5.5-1.4 5.5-2.9V11" />
      <path d="M21.5 9v5.5" />
    </>
  ),
  award: (
    <>
      <path d="M8 4h8v5a4 4 0 0 1-8 0Z" />
      <path d="M8 6H5.2a3 3 0 0 0 3.1 4" />
      <path d="M16 6h2.8a3 3 0 0 1-3.1 4" />
      <path d="M12 13v3.5" />
      <path d="M8.5 20.5h7l-.9-4h-5.2Z" />
    </>
  ),
  api: (
    <>
      <path d="m8 7-5 5 5 5" />
      <path d="m16 7 5 5-5 5" />
      <path d="m13.5 4-3 16" />
    </>
  ),
  play: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="m10 9 5 3-5 3Z" />
    </>
  ),
  cloud: (
    <>
      <path d="M7 18a4.5 4.5 0 0 1-.6-8.96 6 6 0 0 1 11.5-1.4A4.6 4.6 0 0 1 17.5 18Z" />
      <path d="m10 13 2-2 2 2" />
      <path d="M12 11v5" />
    </>
  ),
  phone: (
    <>
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
      <path d="M11 18.5h2" />
    </>
  ),
} as const

export type FactIconName = keyof typeof FACT_PATHS

export function FactIcon({ name }: { name: FactIconName }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {FACT_PATHS[name]}
    </svg>
  )
}

const BRANDS = {
  lua: siLua,
  fivem: siFivem,
  discord: siDiscord,
  react: siReact,
  nextjs: siNextdotjs,
  typescript: siTypescript,
  javascript: siJavascript,
  tailwind: siTailwindcss,
  vite: siVite,
  gsap: siGreensock,
  html: siHtml5,
  css: siCss,
  node: siNodedotjs,
  express: siExpress,
  mysql: siMysql,
  mariadb: siMariadb,
  django: siDjango,
  python: siPython,
  git: siGit,
  linux: siLinux,
  postman: siPostman,
  figma: siFigma,
} as const

export type TechIconName = keyof typeof BRANDS

export function TechIcon({ name }: { name: TechIconName }) {
  const icon = BRANDS[name]
  return (
    <svg viewBox="0 0 24 24" fill={`#${icon.hex}`} aria-hidden>
      <path d={icon.path} />
    </svg>
  )
}
