'use client'

import { Container } from '@/components/Container'
import { home, settings } from '@/lib/content'

function DashboardIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" {...props}>
      <rect x={4} y={4} width={24} height={24} rx={2} stroke="currentColor" strokeWidth={2} />
      <path d="M4 12H28" stroke="currentColor" strokeWidth={2} />
      <rect x={8} y={16} width={6} height={4} rx={1} fill="currentColor" />
      <rect x={8} y={22} width={10} height={4} rx={1} fill="currentColor" fillOpacity={0.5} />
      <rect x={18} y={16} width={6} height={4} rx={1} fill="currentColor" fillOpacity={0.3} />
    </svg>
  )
}

function EmailIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" {...props}>
      <rect x="4" y="8" width="24" height="16" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M4 10L16 18L28 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function BellIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" {...props}>
      <path d="M16 4C11.5817 4 8 7.58172 8 12V18L6 22H26L24 18V12C24 7.58172 20.4183 4 16 4Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 22V24C12 26.2091 13.7909 28 16 28C18.2091 28 20 26.2091 20 24V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function StoreIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" {...props}>
      <path d="M4 12L8 4H24L28 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 12V28H28V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 12C4 14.2091 5.79086 16 8 16C10.2091 16 12 14.2091 12 12" stroke="currentColor" strokeWidth="2" />
      <path d="M12 12C12 14.2091 13.7909 16 16 16C18.2091 16 20 14.2091 20 12" stroke="currentColor" strokeWidth="2" />
      <path d="M20 12C20 14.2091 21.7909 16 24 16C26.2091 16 28 14.2091 28 12" stroke="currentColor" strokeWidth="2" />
      <rect x="12" y="20" width="8" height="8" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

const icons = {
  EmailIcon,
  DashboardIcon,
  BellIcon,
  StoreIcon,
} as const

const { howItWorks } = home

/** Highlight the tracking address wherever it appears in a step. */
function withTrackEmail(text: string) {
  const parts = text.split(settings.trackEmail)
  return parts.flatMap((part, i) =>
    i === 0
      ? [part]
      : [
          <span key={i} className="text-emerald-400">
            {settings.trackEmail}
          </span>,
          part,
        ],
  )
}

export function PrimaryFeatures() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-title"
      className="scroll-mt-8 bg-gray-900 py-20 sm:py-32"
    >
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="how-it-works-title"
            className="text-3xl font-medium tracking-tight text-white sm:text-4xl"
          >
            {howItWorks.heading}
          </h2>
          <p className="mt-4 text-lg text-gray-400">{howItWorks.intro}</p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {howItWorks.features.map((feature, index) => {
            const Icon =
              icons[feature.icon as keyof typeof icons] ?? icons.EmailIcon
            return (
              <div
                key={feature.name}
                className="relative rounded-2xl bg-gray-800 p-8"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 text-lg font-semibold text-white">
                  {feature.name}
                </h3>
                <p className="mt-2 text-sm text-gray-400">
                  {feature.description}
                </p>
                <div
                  aria-hidden="true"
                  className="absolute -top-3 -left-3 flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-sm font-bold text-white"
                >
                  {index + 1}
                </div>
              </div>
            )
          })}
        </div>

        {/* How it works step-by-step */}
        <div className="mt-20">
          <div className="mx-auto max-w-2xl">
            <div className="relative">
              {/* Connecting line - centered on 64px circles (center at 32px = left-8) */}
              <div className="absolute top-8 bottom-8 left-8 w-0.5 -translate-x-1/2 bg-gray-700" />

              <ol className="space-y-12">
                {howItWorks.steps.map((step, index) => (
                  <li key={step.title} className="relative flex items-start gap-6">
                    <div
                      aria-hidden="true"
                      className="relative z-10 flex h-16 w-16 flex-none items-center justify-center rounded-full bg-emerald-500 text-2xl font-bold text-white"
                    >
                      {index + 1}
                    </div>
                    <div className="pt-3">
                      <h3 className="text-lg font-semibold text-white">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-gray-400">
                        {withTrackEmail(step.description)}
                      </p>
                      {index === 2 && (
                        /* Mini purchase card preview */
                        <div className="mt-4 max-w-xs" aria-hidden="true">
                          <div className="rounded-lg border-l-4 border-amber-500 bg-gray-800/50 p-3">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-medium text-white">
                                Amazon
                              </span>
                              <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-xs font-medium text-amber-400">
                                5 days left
                              </span>
                            </div>
                            <div className="mt-1 text-xs text-gray-400">
                              2 items · $89.99
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
