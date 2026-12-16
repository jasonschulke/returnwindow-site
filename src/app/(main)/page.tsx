import { Faqs } from '@/components/Faqs'
import { Hero } from '@/components/Hero'
import { Pricing } from '@/components/Pricing'
import { PrimaryFeatures } from '@/components/PrimaryFeatures'
import { SecondaryFeatures } from '@/components/SecondaryFeatures'
import { faqs, pageMetadata, pricing, settings } from '@/lib/content'
import { resolveHref, routeFor } from '@/lib/routes'

export const metadata = pageMetadata({ path: '/' })

// Search engine data for the home page only. The FAQ list is built from the
// same FAQ file the page shows, so the two can't drift apart.
const structuredData = [
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: settings.siteName,
    applicationCategory: 'ProductivityApplication',
    operatingSystem: 'Web',
    description: settings.shareDescription,
    url: settings.siteUrl,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.sections.flatMap((section) =>
      section.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    ),
  },
]

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
      <Hero extensionHref={routeFor('chromeExtension').path} />
      <PrimaryFeatures />
      <SecondaryFeatures />
      <Pricing buttonLinks={pricing.plans.map((plan) => resolveHref(plan.buttonLink))} />
      <Faqs />
    </>
  )
}
