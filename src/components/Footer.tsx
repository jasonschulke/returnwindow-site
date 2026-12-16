import Link from 'next/link'

import { Container } from '@/components/Container'
import { Logomark } from '@/components/Logo'
import { settings } from '@/lib/content'

export function Footer() {
  return (
    <footer className="border-t border-gray-200">
      <Container>
        <div className="flex flex-col items-start justify-between gap-y-12 pt-16 pb-6 lg:flex-row lg:items-center lg:py-16">
          <div>
            <Link href="/" className="flex items-center text-gray-900 hover:opacity-80 transition-opacity">
              <Logomark className="h-10 w-10 flex-none" />
              <div className="ml-4">
                <p className="text-base font-semibold">{settings.siteName}</p>
                <p className="mt-1 text-sm">{settings.tagline}</p>
              </div>
            </Link>
            <nav className="mt-11 flex gap-8">
              <Link href="/#features" className="text-sm text-gray-700 hover:text-emerald-600">
                Features
              </Link>
              <Link href="/#how-it-works" className="text-sm text-gray-700 hover:text-emerald-600">
                How it Works
              </Link>
              <Link href="/#pricing" className="text-sm text-gray-700 hover:text-emerald-600">
                Pricing
              </Link>
              <Link href="/#faqs" className="text-sm text-gray-700 hover:text-emerald-600">
                FAQs
              </Link>
            </nav>
          </div>
          <div className="lg:w-80">
            <p className="text-sm font-semibold text-gray-900">
              Start tracking your returns
            </p>
            <p className="mt-2 text-sm text-gray-600">
              Forward your order confirmations to{' '}
              <a href={`mailto:${settings.trackEmail}`} className="text-emerald-700 hover:text-emerald-600">
                {settings.trackEmail}
              </a>
            </p>
          </div>
        </div>
        <div className="flex flex-col items-center border-t border-gray-200 pt-8 pb-12 md:flex-row md:justify-between md:pt-6">
          <div className="flex gap-6 text-sm text-gray-500">
            <Link href="/privacy/" className="hover:text-gray-700">Privacy</Link>
            <Link href="/terms/" className="hover:text-gray-700">Terms</Link>
            <Link href="/refund/" className="hover:text-gray-700">Refunds</Link>
            <a href={`mailto:${settings.helpEmail}`} className="hover:text-gray-700">Contact</a>
          </div>
          <p className="mt-6 text-sm text-gray-500 md:mt-0">
            &copy; {new Date().getFullYear()} {settings.siteName}. All rights reserved.
          </p>
        </div>
        <div className="border-t border-gray-200 py-4">
          {settings.affiliateNote && (
            <p className="text-center text-xs text-gray-500">
              {settings.affiliateNote}
            </p>
          )}
          <p className="text-center text-xs text-gray-500 mt-2">
            Icons by <a href="https://icons8.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-gray-700">Icons8</a>
          </p>
        </div>
      </Container>
    </footer>
  )
}
