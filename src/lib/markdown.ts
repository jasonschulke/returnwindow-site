import { marked } from 'marked'

/** Render one line of CMS text that may use simple Markdown (bold, links,
 * `code`) into HTML. `{email}` becomes the tracking address in code style.
 * Links to other sites open in a new tab. */
export function inlineMarkdown(text: string, email: string) {
  const html = marked.parseInline(text.replaceAll('{email}', `\`${email}\``), {
    async: false,
  }) as string
  return html.replace(
    /<a href="(https?:)/g,
    '<a target="_blank" rel="noopener noreferrer" href="$1',
  )
}
