'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Container } from '@/components/Container'
import { getStarted, settings } from '@/lib/content'

const EMAIL_ADDRESS = settings.trackEmail
const content = getStarted

// Reminder tag colours, in order (first tag yellow, then orange, then red).
const TAG_COLORS = [
  'bg-yellow-100 text-yellow-800',
  'bg-orange-100 text-orange-800',
  'bg-red-100 text-red-800',
]

/** Show a CMS text, putting the tracking address where it says {email}. */
function WithEmail({ text }: { text: string }) {
  const parts = text.split('{email}')
  return (
    <>
      {parts.map((part, index) => (
        <span key={index}>
          {index > 0 && (
            <code className="rounded bg-gray-100 px-2 py-0.5 text-sm font-medium text-emerald-600">
              {EMAIL_ADDRESS}
            </code>
          )}
          {part}
        </span>
      ))}
    </>
  )
}

function CopyIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  )
}

function CheckIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <polyline points="20,6 9,17 4,12" />
    </svg>
  )
}

function StepNumber({ number }: { number: number }) {
  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-lg font-bold text-white">
      {number}
    </div>
  )
}

export function GetStartedView({ links }: { links: { label: string; href: string }[] }) {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    await navigator.clipboard.writeText(EMAIL_ADDRESS)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="py-20 sm:py-32">
      <Container>
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <h1 className="text-3xl font-medium tracking-tight text-gray-900 sm:text-4xl">
              {content.heading}
            </h1>
            <p className="mt-4 text-lg text-gray-600">{content.intro}</p>
          </div>

          {/* Email Copy Box */}
          <div className="mt-12 rounded-2xl bg-gray-900 p-6 text-center">
            <p className="text-sm font-medium uppercase tracking-wide text-gray-400">
              {content.emailBoxLabel}
            </p>
            <div className="mt-4 flex items-center justify-center gap-3">
              <code className="text-2xl font-bold text-white sm:text-3xl">
                {EMAIL_ADDRESS}
              </code>
              <button
                onClick={copyEmail}
                className="rounded-lg bg-emerald-500 p-2 text-white transition-colors hover:bg-emerald-400"
                title="Copy email address"
                aria-label="Copy email address"
              >
                {copied ? (
                  <CheckIcon className="h-6 w-6" />
                ) : (
                  <CopyIcon className="h-6 w-6" />
                )}
              </button>
            </div>
            {copied && (
              <p className="mt-2 text-sm text-emerald-400" role="status">
                {content.copiedMessage}
              </p>
            )}
          </div>

          {/* Steps */}
          <div className="mt-16 space-y-12">
            {content.steps.map((step, index) => (
              <div key={step.title} className="flex gap-6">
                <StepNumber number={index + 1} />
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">
                    {step.title}
                  </h2>
                  <p className="mt-2 text-gray-600">
                    <WithEmail text={step.text} />
                  </p>
                  {(step.boxTitle || step.boxText) &&
                    (step.boxStyle === 'green' ? (
                      <div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 p-4">
                        <p className="text-sm font-medium text-emerald-800">
                          {step.boxTitle}
                        </p>
                        <p className="mt-1 text-sm text-emerald-700">
                          {step.boxText}
                        </p>
                      </div>
                    ) : (
                      <div className="mt-4 rounded-lg border border-gray-200 bg-gray-50 p-4">
                        <p className="text-sm font-medium text-gray-700">
                          {step.boxTitle}
                        </p>
                        <p className="mt-2 text-sm text-gray-600">
                          {step.boxText}
                        </p>
                      </div>
                    ))}
                  {step.tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {step.tags.map((tag, tagIndex) => (
                        <span
                          key={tag}
                          className={`rounded-full px-3 py-1 text-sm font-medium ${
                            TAG_COLORS[Math.min(tagIndex, TAG_COLORS.length - 1)]
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-16 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 p-8 text-center text-white">
            <h2 className="text-2xl font-bold">{content.cta.heading}</h2>
            <p className="mt-2 opacity-90">{content.cta.text}</p>
            <button
              onClick={copyEmail}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-emerald-600 transition-colors hover:bg-gray-100"
            >
              {copied ? (
                <>
                  <CheckIcon className="h-5 w-5" />
                  {content.cta.copiedLabel}
                </>
              ) : (
                <>
                  <CopyIcon className="h-5 w-5" />
                  {content.cta.buttonLabel}
                </>
              )}
            </button>
          </div>

          {/* FAQ */}
          <div className="mt-16">
            <h2 className="text-2xl font-semibold text-gray-900">
              {content.faqHeading}
            </h2>
            <dl className="mt-8 space-y-8">
              {content.faqs.map((faq) => (
                <div key={faq.question}>
                  <dt className="font-semibold text-gray-900">{faq.question}</dt>
                  <dd className="mt-2 text-gray-600">{faq.answer}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Links */}
          <div className="mt-16 flex justify-center gap-6 text-sm">
            {links.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                className={
                  index === 0
                    ? 'text-emerald-600 hover:text-emerald-500'
                    : 'text-gray-600 hover:text-gray-500'
                }
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
