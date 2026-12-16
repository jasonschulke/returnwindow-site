import { settings } from '@/lib/content'

// The logo image is set in the CMS (Site settings > Logo). The name is shown
// as text next to it, so the image itself needs no alt text.

export function Logomark({ className, ...props }: React.ComponentPropsWithoutRef<'div'>) {
  return (
    <div className={className} {...props}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={settings.logo} alt="" width={40} height={40} className="h-full w-full" />
    </div>
  )
}

export function Logo({ className, ...props }: React.ComponentPropsWithoutRef<'div'>) {
  return (
    <div className={`flex items-center gap-3 shrink-0 ${className || ''}`} {...props}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={settings.logo} alt="" width={40} height={40} className="h-10 w-10 shrink-0" />
      <span className="text-lg font-semibold tracking-tight text-gray-900 whitespace-nowrap">
        {settings.siteName}
      </span>
    </div>
  )
}
