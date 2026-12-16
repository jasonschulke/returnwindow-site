import { type MetadataRoute } from 'next'

import { settings } from '@/lib/content'

export const dynamic = 'force-static'

// Add new pages here when you create them.
const paths = [
  '/',
  '/pricing/',
  '/get-started/',
  '/extensions/chrome/',
  '/extensions/chrome/setup/',
  '/privacy/',
  '/terms/',
  '/refund/',
]

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: new URL(path, settings.siteUrl).toString() }))
}
