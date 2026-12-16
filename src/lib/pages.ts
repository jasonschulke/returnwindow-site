import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { marked } from 'marked'

const DIR = path.join(process.cwd(), 'src/content/pages')

export type MarkdownPage = {
  slug: string
  path: string
  originalPath: string
  oldPaths: string[]
  title: string
  description: string
  lastUpdated: string
  html: string
}

/** The file names (without .md) of the policy pages in src/content/pages. */
export function listPages(): string[] {
  return fs
    .readdirSync(DIR)
    .filter((name) => name.endsWith('.md'))
    .map((name) => name.slice(0, -3))
    .sort()
}

/** Read one Markdown page from src/content/pages (edited in the CMS). */
export function getPage(slug: string): MarkdownPage {
  const { data, content } = matter(fs.readFileSync(path.join(DIR, `${slug}.md`), 'utf8'))
  const raw = data.last_updated
  const date = raw instanceof Date ? raw : new Date(`${raw}T00:00:00Z`)
  return {
    slug,
    path: String(data.path ?? `/${slug}/`),
    originalPath: String(data.original_path ?? `/${slug}/`),
    oldPaths: Array.isArray(data.old_paths) ? data.old_paths.map(String) : [],
    title: String(data.title),
    description: String(data.description ?? ''),
    lastUpdated: date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZone: 'UTC',
    }),
    html: marked.parse(content, { async: false }) as string,
  }
}
