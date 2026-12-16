// Every page except the home page is served from here, at the address set
// for it in the CMS. Old addresses get a page that sends visitors on.
import { type Metadata } from 'next'
import { notFound } from 'next/navigation'

import { MarkdownPage } from '@/components/MarkdownPage'
import { Redirect } from '@/components/Redirect'
import { chromeExtension, chromeSetup, getStarted, pageMetadata, pricing, settings } from '@/lib/content'
import { getPage } from '@/lib/pages'
import { lookup, resolveLinks, routes, type Route } from '@/lib/routes'
import { ChromeExtensionView } from '@/views/ChromeExtensionView'
import { ChromeSetupView } from '@/views/ChromeSetupView'
import { GetStartedView } from '@/views/GetStartedView'
import { PricingView } from '@/views/PricingView'

type Props = { params: Promise<{ slug: string[] }> }

export const dynamicParams = false

export function generateStaticParams() {
  return routes
    .flatMap((route) => [route.path, ...route.redirects])
    .map((path) => ({ slug: path.split('/').filter(Boolean) }))
}

async function find(params: Props['params']) {
  const { slug } = await params
  const found = lookup(`/${slug.join('/')}/`)
  if (!found) notFound()
  return found
}

function metadataFor(route: Route): Metadata {
  const { key, path } = route
  if (key === 'pricing') {
    return pageMetadata({ title: pricing.page.seoTitle, description: pricing.page.seoDescription, path })
  }
  if (key === 'getStarted') {
    return pageMetadata({ title: getStarted.seoTitle, description: getStarted.seoDescription, path })
  }
  if (key === 'chromeExtension') {
    return pageMetadata({
      title: chromeExtension.seoTitle,
      description: chromeExtension.seoDescription,
      keywords: chromeExtension.seoKeywords,
      path,
    })
  }
  if (key === 'chromeSetup') {
    return pageMetadata({ title: chromeSetup.seoTitle, description: chromeSetup.seoDescription, path })
  }
  const page = getPage(key.slice('policy:'.length))
  return pageMetadata({ title: page.title, description: page.description, path })
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { route, redirect } = await find(params)
  if (redirect) {
    return {
      title: route.label,
      robots: { index: false, follow: true },
      alternates: { canonical: new URL(route.path, settings.siteUrl).toString() },
    }
  }
  return metadataFor(route)
}

export default async function Page({ params }: Props) {
  const { route, redirect } = await find(params)
  if (redirect) return <Redirect to={route.path} label={route.label} />
  switch (route.key) {
    case 'pricing':
      return <PricingView />
    case 'getStarted':
      return <GetStartedView links={resolveLinks(getStarted.links)} />
    case 'chromeExtension':
      return <ChromeExtensionView />
    case 'chromeSetup':
      return <ChromeSetupView />
    default:
      return <MarkdownPage page={getPage(route.key.slice('policy:'.length))} />
  }
}
