import { pageMetadata } from '@/lib/content'

export const metadata = pageMetadata({
  title: 'Set Up Gmail Forwarding',
  description:
    'Set up a Gmail filter that forwards your order confirmations to Return Window automatically, so every purchase gets tracked.',
  path: '/extensions/chrome/setup/',
})

export default function SetupLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
