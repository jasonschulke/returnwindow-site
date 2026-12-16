import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import { marked } from 'marked'

export type MarkdownPage = {
  title: string
  description: string
  lastUpdated: string
  html: string
}

/** Read one Markdown page from src/content/pages (edited in the CMS). */
export function getPage(slug: string): MarkdownPage {
  const file = path.join(process.cwd(), 'src/content/pages', `${slug}.md`)
  const { data, content } = matter(fs.readFileSync(file, 'utf8'))
  const raw = data.last_updated
  const date = raw instanceof Date ? raw : new Date(`${raw}T00:00:00Z`)
  return {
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
