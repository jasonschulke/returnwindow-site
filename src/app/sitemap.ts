import { type MetadataRoute } from 'next'

import { settings } from '@/lib/content'
import { routes } from '@/lib/routes'

export const dynamic = 'force-static'

// The home page plus every page at its current address (old addresses are
// left out, since they only send visitors on).
export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', ...routes.map((route) => route.path)].map((path) => ({
    url: new URL(path, settings.siteUrl).toString(),
  }))
}
