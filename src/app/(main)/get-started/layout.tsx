import { pageMetadata } from '@/lib/content'

export const metadata = pageMetadata({
  title: 'Get Started - Track Return Deadlines in 30 Seconds',
  description:
    'Start tracking your purchase return deadlines instantly. No signup required - just forward your order confirmation emails to track@returnwindow.app and get reminded before return windows close.',
  path: '/get-started/',
})

export default function GetStartedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
