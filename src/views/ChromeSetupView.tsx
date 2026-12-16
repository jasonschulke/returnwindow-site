import { chromeSetup as c, settings } from '@/lib/content'
import { inlineMarkdown } from '@/lib/markdown'
import { routeFor } from '@/lib/routes'
import { GmailSetup } from './GmailSetup'

const md = (text: string) => inlineMarkdown(text, settings.trackEmail)
const mdList = (items: string[]) => items.map(md)

// Build the Gmail "create filter" link from the retailer list and keywords.
function gmailFilter() {
  const from = c.filter.fromAddresses.join(' OR ')
  const hasTheWords = c.filter.keywords.map((k) => `"${k}"`).join(' OR ')
  const params = new URLSearchParams()
  params.set('from', from)
  params.set('has', hasTheWords)
  return { from, hasTheWords, url: `https://mail.google.com/mail/u/0/#create-filter/${params.toString()}` }
}

function buildContent() {
  return {
    ...c,
    trackEmail: settings.trackEmail,
    helpEmail: settings.helpEmail,
    dashboardUrl: settings.dashboardUrl,
    backHref: routeFor('chromeExtension').path,
    gmail: gmailFilter(),
    step1: {
      ...c.step1,
      itemsBefore: mdList(c.step1.itemsBefore),
      itemsAfter: mdList(c.step1.itemsAfter),
      note: md(c.step1.note),
    },
    step2: { ...c.step2, note: md(c.step2.note) },
    step3: { ...c.step3, items: mdList(c.step3.items), note: md(c.step3.note) },
    step4: { ...c.step4, items: mdList(c.step4.items), note: md(c.step4.note) },
    moreRetailers: {
      ...c.moreRetailers,
      items: mdList(c.moreRetailers.items),
      tip: md(c.moreRetailers.tip),
    },
  }
}

export type SetupContent = ReturnType<typeof buildContent>

export function ChromeSetupView() {
  return <GmailSetup content={buildContent()} />
}
