// Page addresses. Each page's address is set in the CMS. When an address
// changes, the page's original address and any listed old addresses become
// redirects, so existing links and bookmarks keep working. Links on the site
// that still point at an old address are pointed at the new one when the
// site is built. Server-side only (reads the policy pages from disk).
import { chromeExtension, chromeSetup, getStarted, pricing } from '@/lib/content'
import { listPages, getPage } from '@/lib/pages'

export type PageKey = 'pricing' | 'getStarted' | 'chromeExtension' | 'chromeSetup' | `policy:${string}`

export type Route = {
  key: PageKey
  label: string
  path: string
  redirects: string[]
}

type RouteFields = { path: string; originalPath?: string; oldPaths?: string[] }

// Addresses the site already uses for other things.
const RESERVED = ['/admin/', '/images/', '/_next/', '/404/']

/** Lower-case the address and make sure it starts and ends with a slash. */
export function normalizePath(value: string) {
  let p = value.trim().toLowerCase()
  if (!p.startsWith('/')) p = `/${p}`
  if (!p.endsWith('/')) p = `${p}/`
  return p.replace(/\/{2,}/g, '/')
}

function checkPath(p: string, where: string) {
  if (!/^\/([a-z0-9-]+\/)+$/.test(p)) {
    throw new Error(
      `${where}: "${p}" is not a valid page address. Use lowercase letters, numbers and dashes, like /my-page/ or /help/my-page/.`,
    )
  }
  if (RESERVED.some((r) => p.startsWith(r))) {
    throw new Error(`${where}: "${p}" is already used by the site. Pick another address.`)
  }
}

function makeRoute(key: PageKey, label: string, fields: RouteFields): Route {
  const path = normalizePath(fields.path)
  checkPath(path, label)
  const redirects = [fields.originalPath, ...(fields.oldPaths ?? [])]
    .filter((p): p is string => Boolean(p && p.trim()))
    .map(normalizePath)
    .filter((p, i, all) => p !== path && all.indexOf(p) === i)
  redirects.forEach((p) => checkPath(p, `${label} (old address)`))
  return { key, label, path, redirects }
}

function buildRoutes(): Route[] {
  const list = [
    makeRoute('pricing', 'Pricing page', pricing.page),
    makeRoute('getStarted', 'Get Started page', getStarted),
    makeRoute('chromeExtension', 'Chrome extension page', chromeExtension),
    makeRoute('chromeSetup', 'Gmail setup guide', chromeSetup),
    ...listPages().map((slug) => {
      const page = getPage(slug)
      return makeRoute(`policy:${slug}`, page.title, page)
    }),
  ]
  // Stop the build if two pages claim the same address, so a mistake in
  // the CMS can't take a page off the live site.
  const owner = new Map<string, string>()
  for (const route of list) {
    for (const p of [route.path, ...route.redirects]) {
      const other = owner.get(p)
      if (other && other !== route.label) {
        throw new Error(`The address "${p}" is used by both "${other}" and "${route.label}".`)
      }
      owner.set(p, route.label)
    }
  }
  return list
}

export const routes = buildRoutes()

export function routeFor(key: PageKey): Route {
  const route = routes.find((r) => r.key === key)
  if (!route) throw new Error(`No page called ${key}`)
  return route
}

/** Find the page, or the redirect, at an address. */
export function lookup(address: string): { route: Route; redirect: boolean } | undefined {
  const p = normalizePath(address)
  for (const route of routes) {
    if (route.path === p) return { route, redirect: false }
    if (route.redirects.includes(p)) return { route, redirect: true }
  }
  return undefined
}

/** Point a link that uses an old page address at the page's current one.
 * Other links (outside sites, sections like /#faqs, the home page) are
 * left as they are. */
export function resolveHref(href: string) {
  if (!href.startsWith('/') || href.startsWith('//') || /[#?]/.test(href) || href === '/') {
    return href
  }
  const found = lookup(href)
  return found?.redirect ? found.route.path : href
}

export function resolveLinks<T extends { href: string }>(links: T[]): T[] {
  return links.map((link) => ({ ...link, href: resolveHref(link.href) }))
}
