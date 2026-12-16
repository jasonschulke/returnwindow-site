'use client'

import { useState } from 'react'
import clsx from 'clsx'

import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { fill, pricing } from '@/lib/content'

const { plans, founding, labels } = pricing

// Every feature any plan lists, in first-seen order, so the rows line up
// across the plan cards.
const allFeatures = Array.from(new Set(plans.flatMap((plan) => plan.features)))

function CheckIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M9.307 12.248a.75.75 0 1 0-1.114 1.004l1.114-1.004ZM11 15.25l-.557.502a.75.75 0 0 0 1.15-.043L11 15.25Zm4.844-5.041a.75.75 0 0 0-1.188-.918l1.188.918Zm-7.651 3.043 2.25 2.5 1.114-1.004-2.25-2.5-1.114 1.004Zm3.4 2.457 4.25-5.5-1.187-.918-4.25 5.5 1.188.918Z"
        fill="currentColor"
      />
      <circle
        cx="12"
        cy="12"
        r="8.25"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function XIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M6 18L18 6M6 6l12 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

// buttonLinks come in from the server so they can follow renamed page addresses.
export function Pricing({ buttonLinks }: { buttonLinks?: string[] }) {
  const [annual, setAnnual] = useState(true)

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-title"
      className="border-t border-gray-200 py-20 sm:py-32"
    >
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="pricing-title"
            className="text-3xl font-medium tracking-tight text-gray-900"
          >
            {pricing.heading}
          </h2>
          <p className="mt-2 text-lg text-gray-600">{pricing.intro}</p>
        </div>

        {/* Founding Member Banner */}
        {founding.show && (
          <div className="mx-auto mt-8 max-w-xl">
            <div className="rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 p-4 text-center text-white shadow-lg">
              <p className="text-sm font-medium tracking-wide uppercase opacity-90">
                {founding.label}
              </p>
              <p className="mt-1 text-2xl font-bold">
                {fill(labels.spotsLeft, {
                  left: founding.spotsTotal - founding.spotsClaimed,
                  total: founding.spotsTotal,
                  price: founding.price,
                })}
              </p>
              <p className="mt-1 text-sm opacity-90">{founding.note}</p>
            </div>
          </div>
        )}

        {/* Monthly/Annual Toggle */}
        <div className="mt-10 flex justify-center">
          <div className="relative flex rounded-full bg-gray-100 p-1">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              aria-pressed={!annual}
              className={clsx(
                'relative rounded-full px-4 py-2 text-sm font-semibold transition-colors focus:outline-none',
                !annual
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-900'
              )}
            >
              {labels.monthly}
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              aria-pressed={annual}
              className={clsx(
                'relative flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-colors focus:outline-none',
                annual
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-900'
              )}
            >
              {labels.annual}
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-700">
                {pricing.annualSavingsLabel}
              </span>
            </button>
          </div>
        </div>

        <div className="mx-auto mt-12 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-10 lg:max-w-none lg:grid-cols-3">
          {plans.map((plan, planIndex) => (
            <section
              key={plan.name}
              className={clsx(
                'flex flex-col overflow-hidden rounded-3xl p-6 shadow-lg shadow-gray-900/5',
                plan.featured ? 'order-first border-3 border-emerald-500 bg-white lg:order-none' : 'bg-white'
              )}
            >
              {/* Header */}
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">
                  {plan.name}
                </h3>
                {plan.featured && (
                  <span className="rounded-full bg-emerald-500 px-3 py-1 text-xs font-semibold text-white">
                    {labels.popular}
                  </span>
                )}
              </div>

              {/* Price */}
              <div className="mt-5">
                <p className="flex items-baseline text-4xl font-bold tracking-tight text-gray-900">
                  {annual ? plan.annualMonthly : plan.monthly}
                  {(annual ? plan.annualMonthly : plan.monthly) !== '$0' && (
                    <span className="ml-1 text-sm font-normal text-gray-500">
                      {labels.perMonth}
                    </span>
                  )}
                </p>
                <p className="mt-1 h-5 text-sm text-gray-500">
                  {annual && plan.annualTotal !== '$0'
                    ? fill(labels.billedAnnually, { total: plan.annualTotal })
                    : '\u00A0'}
                </p>
              </div>

              {/* Description */}
              <p className="mt-4 h-12 text-sm text-gray-600">
                {plan.description}
              </p>

              {/* Limit box */}
              <div className="mt-6 rounded-lg bg-emerald-50 p-4">
                <p className="text-center text-lg font-semibold text-emerald-600">
                  {plan.limit}
                </p>
                <p className="text-center text-sm text-emerald-600/70">
                  {plan.limitNote}
                </p>
              </div>

              {/* Features - aligned across all cards */}
              <ul role="list" className="mt-6 flex-1 space-y-4 text-sm">
                {allFeatures.map((feature) => {
                  const isIncluded = plan.features.includes(feature)
                  return (
                    <li
                      key={feature}
                      className={clsx(
                        'flex items-center gap-3',
                        isIncluded ? 'text-gray-600' : 'text-gray-500'
                      )}
                    >
                      {isIncluded ? (
                        <CheckIcon className="h-5 w-5 flex-none text-emerald-600" />
                      ) : (
                        <XIcon className="h-5 w-5 flex-none text-gray-300" />
                      )}
                      <span>
                        {isIncluded ? null : (
                          <span className="sr-only">Not included: </span>
                        )}
                        {feature}
                      </span>
                    </li>
                  )
                })}
              </ul>

              <Button
                href={buttonLinks?.[planIndex] ?? plan.buttonLink}
                color="emerald"
                className="mt-6"
              >
                {plan.buttonLabel}
              </Button>
            </section>
          ))}
        </div>
      </Container>
    </section>
  )
}
