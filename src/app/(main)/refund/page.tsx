import { MarkdownPage } from '@/components/MarkdownPage'
import { pageMetadata } from '@/lib/content'
import { getPage } from '@/lib/pages'

const page = getPage('refund')

export const metadata = pageMetadata({
  title: page.title,
  description: page.description,
  path: '/refund/',
})

export default function Page() {
  return <MarkdownPage page={page} />
}
