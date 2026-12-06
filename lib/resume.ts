import { content } from './content'

export type ResumeRow = { label: string; value: string }
export type ResumeEntry = {
  title: string
  subtitle: string
  meta: string
  bullets: string[]
  rows: ResumeRow[]
  notes: string[]
}
export type ResumeSection = {
  title: string
  entries: ResumeEntry[]
  bullets: string[]
  rows: ResumeRow[]
  notes: string[]
}
export type Resume = {
  name: string
  email: string | null
  location: string | null
  links: { href: string; label: string }[]
  sections: ResumeSection[]
}

export const resume: Resume = {
  name: content.name,
  email: content.email,
  location: content.location,
  links: [
    { href: content.website, label: 'maddy.is-a.dev' },
    { href: content.github, label: 'github.com/TRDMADDY' },
    { href: content.tebexStore, label: 'vertex.tebex.io' },
    { href: content.discordServer, label: 'discord.gg/3UfwMR2f57' },
  ],
  sections: [
    {
      title: 'Profile',
      entries: [],
      bullets: [],
      rows: [
        { label: 'Focus', value: `${content.role} · ${content.subRole}` },
        { label: 'Track Record', value: `${content.experienceYears} years experience · ${content.projectsCompleted} projects completed · 0.00ms idle overhead` },
      ],
      notes: [content.bio],
    },
    {
      title: 'Technical Skills',
      entries: [],
      bullets: [],
      rows: [
        { label: 'FiveM & Lua', value: 'Lua, ESX Framework, QBCore, Qbox, ox_inventory, NUI Interfaces, Zero-ms Idle' },
        { label: 'Discord Bots', value: 'Discord.js, Discord API, Webhooks, Whitelist Systems, Ticket Management, Role Sync' },
        { label: 'Web & Frontend', value: 'React, Next.js, JavaScript, TypeScript, Tailwind CSS, Vite, GSAP, HTML5 & CSS3' },
        { label: 'Backend & DB', value: 'Node.js, Express, MySQL, MariaDB, Django, REST APIs, Real-Time Sync' },
        { label: 'Tools', value: 'Git, GitHub, VS Code, Tebex Store, Linux Servers, Postman, Figma' },
      ],
      notes: [],
    },
    {
      title: 'Experience & Communities',
      entries: content.experience.map((r) => ({
        title: r.company,
        subtitle: r.title,
        meta: `${r.location} · ${r.period}`,
        bullets: r.bullets,
        rows: [],
        notes: [],
      })),
      bullets: [],
      rows: [],
      notes: [],
    },
    {
      title: 'Selected Projects',
      entries: [
        {
          title: 'VegaCity Website & Manthrikan Portal',
          subtitle: 'React · Tailwind CSS',
          meta: 'vegacity.in',
          bullets: [
            'Responsive dark-mode web portal and faction lore interface built for India\'s first Cyberpunk FiveM community.',
          ],
          rows: [],
          notes: [],
        },
        {
          title: 'FreeDevHub & FiveM Roleplay Website Template',
          subtitle: 'React · Open Source',
          meta: 'freedevhub.vercel.app · vertexcustoms.vercel.app',
          bullets: [
            'Curated 1500+ free developer tools directory across 60+ categories, plus an open-source FiveM server portal template.',
          ],
          rows: [],
          notes: [],
        },
        {
          title: 'VegaCity Bot, Kalipan Bot & Manthrika Charlie Bot',
          subtitle: 'Discord.js · MySQL · FiveM API',
          meta: 'Discord Automation',
          bullets: [
            'Automated whitelist applications, role sync, ticket systems, anti-spam protection, and unified Discord-to-FiveM coin economies.',
          ],
          rows: [],
          notes: [],
        },
        {
          title: 'Vertex Customs FiveM Script Suite (18+ Releases)',
          subtitle: 'Lua · NUI · ESX / QBCore / Qbox',
          meta: 'vertex.tebex.io',
          bullets: [
            'Commercial and free 0.00ms scripts including TRD PvP Ban, TRD Coupons, TRD Announcements, PedMenu V2, Loading Screen, Safezone, and NameChecker.',
          ],
          rows: [],
          notes: [],
        },
      ],
      bullets: [],
      rows: [],
      notes: [],
    },
  ],
}
