import Link from 'next/link'

import { Container } from '@/components/Container'

// Shown at a page's old address. The browser moves on to the new address
// straight away; the link is there in case it doesn't.
export function Redirect({ to, label }: { to: string; label: string }) {
  return (
    <>
      <meta httpEquiv="refresh" content={`0; url=${to}`} />
      <section className="py-20 sm:py-32">
        <Container className="text-center">
          <p className="text-lg text-gray-600">
            This page has moved to{' '}
            <Link href={to} className="font-medium text-emerald-600 hover:text-emerald-500">
              {label}
            </Link>
            .
          </p>
        </Container>
      </section>
    </>
  )
}
