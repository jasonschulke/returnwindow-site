import { getStarted, pageMetadata } from '@/lib/content'

export const metadata = pageMetadata({
  title: getStarted.seoTitle,
  description: getStarted.seoDescription,
  path: '/get-started/',
})

export default function GetStartedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
