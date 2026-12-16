'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Container } from '@/components/Container'
import type { SetupContent } from './ChromeSetupView'

/** A line of CMS text already turned into HTML on the server. */
function Html({ html, className }: { html: string; className?: string }) {
  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />
}

// Styles for links and code inside CMS text, matching the original page.
const RICH =
  '[&_a]:font-medium [&_a]:text-emerald-600 [&_a:hover]:text-emerald-500 [&_code]:rounded [&_code]:bg-gray-100 [&_code]:px-2 [&_code]:py-0.5 [&_code]:text-sm [&_code]:font-medium [&_code]:text-emerald-600'
const RICH_GRAY_CODE = '[&_code]:rounded [&_code]:bg-gray-200 [&_code]:px-1 [&_code]:text-sm'
const RICH_PLAIN_CODE = '[&_code]:text-emerald-600'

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

function StepNumber({ number, active = false }: { number: number; active?: boolean }) {
  return (
    <div
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg font-bold ${
        active ? 'bg-emerald-500 text-white' : 'bg-gray-200 text-gray-600'
      }`}
    >
      {number}
    </div>
  )
}

function CopyButton({ text, label, copyLabel }: { text: string; label: string; copyLabel: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="mt-3 rounded-lg border border-gray-200 bg-gray-50 p-3">
      <div className="mb-2 text-xs font-medium uppercase tracking-wide text-gray-500">
        {label}
      </div>
      <div className="flex items-start gap-2">
        <code className="flex-1 break-all rounded bg-white px-3 py-2 text-sm text-gray-800 border border-gray-200">
          {text}
        </code>
        <button
          onClick={handleCopy}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-500 text-white transition-colors hover:bg-emerald-600"
          title={copyLabel}
          aria-label={`${copyLabel} ${label}`}
        >
          {copied ? (
            <CheckIcon className="h-4 w-4" />
          ) : (
            <CopyIcon className="h-4 w-4" />
          )}
        </button>
      </div>
    </div>
  )
}

export function GmailSetup({ content: c }: { content: SetupContent }) {
  const TRACK_EMAIL = c.trackEmail
  const [currentStep, setCurrentStep] = useState(1)
  const [copiedEmail, setCopiedEmail] = useState(false)

  const copyEmail = async () => {
    await navigator.clipboard.writeText(TRACK_EMAIL)
    setCopiedEmail(true)
    setTimeout(() => setCopiedEmail(false), 2000)
  }

  return (
    <section className="py-12 sm:py-20">
      <Container>
        <div className="mx-auto max-w-3xl">
          {/* Header */}
          <div className="mb-8 text-center">
            <Link
              href={c.backHref}
              className="mb-4 inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15,18 9,12 15,6" />
              </svg>
              {c.backLabel}
            </Link>
            <h1 className="text-3xl font-medium tracking-tight text-gray-900 sm:text-4xl">
              {c.heading}
            </h1>
            <p className="mt-4 text-lg text-gray-600">{c.intro}</p>
          </div>

          {/* Progress indicator */}
          <div className="mb-12 flex items-center justify-center gap-2">
            {[1, 2, 3, 4].map((step) => (
              <button
                key={step}
                onClick={() => setCurrentStep(step)}
                aria-label={`Go to step ${step}`}
                aria-current={step === currentStep ? "step" : undefined}
                className={`h-2 w-8 rounded-full transition-colors ${
                  step === currentStep
                    ? 'bg-emerald-500'
                    : step < currentStep
                      ? 'bg-emerald-300'
                      : 'bg-gray-200'
                }`}
              />
            ))}
          </div>

          {/* Steps */}
          <div className="space-y-8">
            {/* Step 1: Enable forwarding */}
            <div
              className={`rounded-2xl border-2 p-6 transition-colors ${
                currentStep === 1 ? 'border-emerald-500 bg-emerald-50/50' : 'border-gray-200 bg-white'
              }`}
            >
              <div className="flex gap-4">
                <StepNumber number={1} active={currentStep === 1} />
                <div className="flex-1">
                  <h2 className="text-xl font-semibold text-gray-900">
                    {c.step1.heading}
                  </h2>
                  <div className="mt-4 space-y-4 text-gray-600">
                    <p>{c.step1.intro}</p>
                    <ol className="list-inside list-decimal space-y-3 pl-2">
                      {c.step1.itemsBefore.map((html) => (
                        <li key={html}>
                          <Html html={html} className={RICH} />
                        </li>
                      ))}
                      <li>
                        {c.step1.emailItem}
                        <div className="mt-2 flex items-center gap-3">
                          <code className="rounded-lg bg-gray-900 px-4 py-2 text-lg font-semibold text-white">
                            {TRACK_EMAIL}
                          </code>
                          <button
                            onClick={copyEmail}
                            className="flex items-center gap-1 rounded-lg bg-emerald-500 px-3 py-2 text-sm font-medium text-white transition-colors hover:bg-emerald-600"
                          >
                            {copiedEmail ? (
                              <>
                                <CheckIcon className="h-4 w-4" />
                                {c.copiedButton}
                              </>
                            ) : (
                              <>
                                <CopyIcon className="h-4 w-4" />
                                {c.copyButton}
                              </>
                            )}
                          </button>
                        </div>
                      </li>
                      {c.step1.itemsAfter.map((html) => (
                        <li key={html}>
                          <Html html={html} className={RICH} />
                        </li>
                      ))}
                    </ol>

                    <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
                      <p className="text-sm text-emerald-800">
                        <Html html={c.step1.note} />
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => setCurrentStep(2)}
                    className="mt-6 rounded-lg bg-emerald-500 px-6 py-2 font-medium text-white transition-colors hover:bg-emerald-600"
                  >
                    {c.step1.nextButton}
                  </button>
                </div>
              </div>
            </div>

            {/* Step 2: Create a filter */}
            <div
              className={`rounded-2xl border-2 p-6 transition-colors ${
                currentStep === 2 ? 'border-emerald-500 bg-emerald-50/50' : 'border-gray-200 bg-white'
              }`}
            >
              <div className="flex gap-4">
                <StepNumber number={2} active={currentStep === 2} />
                <div className="flex-1">
                  <h2 className="text-xl font-semibold text-gray-900">
                    {c.step2.heading}
                  </h2>
                  <div className="mt-4 space-y-4 text-gray-600">
                    <p>{c.step2.intro}</p>

                    <a
                      href={c.gmail.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 rounded-lg bg-gray-900 px-6 py-3 font-medium text-white transition-colors hover:bg-gray-800"
                    >
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                      </svg>
                      {c.step2.gmailButton}
                    </a>

                    <p className="text-sm text-gray-500">{c.step2.buttonNote}</p>

                    <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
                      <p className="text-sm text-blue-800">
                        <Html html={c.step2.note} />
                      </p>
                    </div>

                    <details className="rounded-lg border border-gray-200 bg-gray-50">
                      <summary className="cursor-pointer px-4 py-3 text-sm font-medium text-gray-700">
                        {c.step2.manualLabel}
                      </summary>
                      <div className="border-t border-gray-200 px-4 py-3">
                        <CopyButton text={c.gmail.from} label={c.step2.fromLabel} copyLabel={c.copyButton} />
                        <CopyButton text={c.gmail.hasTheWords} label={c.step2.wordsLabel} copyLabel={c.copyButton} />
                      </div>
                    </details>
                  </div>

                  <div className="mt-6 flex gap-3">
                    <button
                      onClick={() => setCurrentStep(1)}
                      className="rounded-lg border border-gray-300 px-4 py-2 font-medium text-gray-700 transition-colors hover:bg-gray-50"
                    >
                      {c.backButton}
                    </button>
                    <button
                      onClick={() => setCurrentStep(3)}
                      className="rounded-lg bg-emerald-500 px-6 py-2 font-medium text-white transition-colors hover:bg-emerald-600"
                    >
                      {c.step2.nextButton}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3: Set filter action */}
            <div
              className={`rounded-2xl border-2 p-6 transition-colors ${
                currentStep === 3 ? 'border-emerald-500 bg-emerald-50/50' : 'border-gray-200 bg-white'
              }`}
            >
              <div className="flex gap-4">
                <StepNumber number={3} active={currentStep === 3} />
                <div className="flex-1">
                  <h2 className="text-xl font-semibold text-gray-900">
                    {c.step3.heading}
                  </h2>
                  <div className="mt-4 space-y-4 text-gray-600">
                    <p>{c.step3.intro}</p>
                    <ol className="list-inside list-decimal space-y-3 pl-2">
                      {c.step3.items.map((html) => (
                        <li key={html}>
                          <Html html={html} className={RICH} />
                        </li>
                      ))}
                    </ol>

                    <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
                      <p className="text-sm text-emerald-800">
                        <Html html={c.step3.note} />
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex gap-3">
                    <button
                      onClick={() => setCurrentStep(2)}
                      className="rounded-lg border border-gray-300 px-4 py-2 font-medium text-gray-700 transition-colors hover:bg-gray-50"
                    >
                      {c.backButton}
                    </button>
                    <button
                      onClick={() => setCurrentStep(4)}
                      className="rounded-lg bg-emerald-500 px-6 py-2 font-medium text-white transition-colors hover:bg-emerald-600"
                    >
                      {c.step3.nextButton}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 4: Test & finish */}
            <div
              className={`rounded-2xl border-2 p-6 transition-colors ${
                currentStep === 4 ? 'border-emerald-500 bg-emerald-50/50' : 'border-gray-200 bg-white'
              }`}
            >
              <div className="flex gap-4">
                <StepNumber number={4} active={currentStep === 4} />
                <div className="flex-1">
                  <h2 className="text-xl font-semibold text-gray-900">
                    {c.step4.heading}
                  </h2>
                  <div className="mt-4 space-y-4 text-gray-600">
                    <p>{c.step4.intro}</p>
                    <ol className="list-inside list-decimal space-y-3 pl-2">
                      {c.step4.items.map((html) => (
                        <li key={html}>
                          <Html html={html} className={RICH} />
                        </li>
                      ))}
                    </ol>

                    <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
                      <p className="text-sm text-emerald-800">
                        <Html html={c.step4.note} />
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex gap-3">
                    <button
                      onClick={() => setCurrentStep(3)}
                      className="rounded-lg border border-gray-300 px-4 py-2 font-medium text-gray-700 transition-colors hover:bg-gray-50"
                    >
                      {c.backButton}
                    </button>
                    <a
                      href={c.dashboardUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg bg-emerald-500 px-6 py-2 font-medium text-white transition-colors hover:bg-emerald-600"
                    >
                      {c.step4.dashboardButton}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Add more retailers section */}
          <div className="mt-12 rounded-2xl bg-gray-50 p-6">
            <h3 className="text-lg font-semibold text-gray-900">
              {c.moreRetailers.heading}
            </h3>
            <p className="mt-2 text-gray-600">{c.moreRetailers.intro}</p>
            <ol className="mt-3 list-inside list-decimal space-y-2 text-gray-600">
              {c.moreRetailers.items.map((html) => (
                <li key={html}>
                  <Html html={html} className={RICH_GRAY_CODE} />
                </li>
              ))}
            </ol>
            <p className="mt-4 text-sm text-gray-500">
              <Html html={c.moreRetailers.tip} className={RICH_PLAIN_CODE} />
            </p>
          </div>

          {/* Help section */}
          <div className="mt-8 text-center">
            <p className="text-gray-600">
              {c.helpText}{' '}
              <a
                href={`mailto:${c.helpEmail}`}
                className="font-medium text-emerald-600 hover:text-emerald-500"
              >
                {c.helpLinkText}
              </a>{' '}
              {c.helpTextEnd}
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}
