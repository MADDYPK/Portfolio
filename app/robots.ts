import type { MetadataRoute } from 'next'
import { content } from '@/lib/content'

export default function robots(): MetadataRoute.Robots {
  const base = content.website.replace(/\/$/, '')

  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${base}/sitemap.xml`,
  }
}
