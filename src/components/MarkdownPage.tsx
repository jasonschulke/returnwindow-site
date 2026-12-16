import { Container } from '@/components/Container'
import { type MarkdownPage as Page } from '@/lib/pages'

// Shared layout for the Markdown pages (privacy, terms, refund).
// The page text lives in src/content/pages and is edited in the CMS.
export function MarkdownPage({ page }: { page: Page }) {
  return (
    <section className="py-20 sm:py-32">
      <Container>
        <div className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-medium tracking-tight text-gray-900 sm:text-4xl">
            {page.title}
          </h1>
          <p className="mt-4 text-sm text-gray-500">
            Last updated: {page.lastUpdated}
          </p>
          <div
            className="mt-12 text-gray-600 [&_a]:text-emerald-700 [&_a]:underline [&_a:hover]:text-emerald-600 [&_h2]:mt-12 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-gray-900 [&_h2:first-child]:mt-0 [&_h3]:mt-6 [&_h3]:text-lg [&_h3]:font-medium [&_h3]:text-gray-900 [&_li]:mt-2 [&_li_ul]:mt-2 [&_p]:mt-4 [&_strong]:font-semibold [&_strong]:text-gray-900 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6"
            dangerouslySetInnerHTML={{ __html: page.html }}
          />
        </div>
      </Container>
    </section>
  )
}
