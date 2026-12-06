import type { MetadataRoute } from 'next'
import { content } from '@/lib/content'

export const dynamic = 'force-static'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${content.name} — ${content.role}`,
    short_name: content.name,
    description: content.tagline,
    start_url: '/',
    display: 'standalone',
    background_color: '#090913',
    theme_color: '#e3141e',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
      {
        src: '/avatar.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  }
}
