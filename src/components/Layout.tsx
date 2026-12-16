import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { navigation } from '@/lib/content'
import { resolveHref, resolveLinks } from '@/lib/routes'

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header
        links={resolveLinks(navigation.headerLinks)}
        waitlistLink={resolveHref(navigation.waitlistLink)}
      />
      <main className="flex-auto">{children}</main>
      <Footer />
    </>
  )
}
