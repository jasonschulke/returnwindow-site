import { chromeSetup, pageMetadata } from '@/lib/content'

export const metadata = pageMetadata({
  title: chromeSetup.seoTitle,
  description: chromeSetup.seoDescription,
  path: '/extensions/chrome/setup/',
})

export default function SetupLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
