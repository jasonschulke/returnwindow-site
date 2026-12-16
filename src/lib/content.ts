import { type Metadata } from 'next'

import settings from '@/content/settings.json'

export { settings }
export { default as home } from '@/content/home.json'
export { default as pricing } from '@/content/pricing.json'
export { default as faqs } from '@/content/faqs.json'
export { default as navigation } from '@/content/navigation.json'
export { default as getStarted } from '@/content/get-started.json'
export { default as chromeExtension } from '@/content/chrome-extension.json'
export { default as chromeSetup } from '@/content/chrome-setup.json'
export { default as notFound } from '@/content/not-found.json'

/** Replace {name} placeholders in a CMS text with values. */
export function fill(text: string, values: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (match, key) =>
    key in values ? String(values[key]) : match,
  )
}

export type Plan = {
  name: string
  featured: boolean
  description: string
  monthly: string
  annualMonthly: string
  annualTotal: string
  limit: string
  limitNote: string
  buttonLabel: string
  buttonLink: string
  features: string[]
}

/** Build a full metadata object for one page, so every page gets its own
 * canonical URL and keeps the share image (Next replaces, not merges,
 * nested openGraph objects). `path` must end with a slash. */
export function pageMetadata({
  title,
  description,
  path: pagePath,
  keywords,
}: {
  title?: string
  description?: string
  path: string
  keywords?: string[]
}): Metadata {
  const url = new URL(pagePath, settings.siteUrl).toString()
  const shareTitle = title
    ? `${title} | ${settings.siteName}`
    : settings.defaultTitle
  const shareDescription = description ?? settings.shareDescription
  const image = {
    url: settings.shareImage,
    width: 1200,
    height: 630,
    alt: settings.shareImageAlt,
  }
  return {
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      siteName: settings.siteName,
      url,
      title: shareTitle,
      description: shareDescription,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: shareTitle,
      description: shareDescription,
      images: [settings.shareImage],
    },
  }
}
