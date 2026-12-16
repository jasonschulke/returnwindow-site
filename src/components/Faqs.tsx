'use client'

import { useState } from 'react'
import { Container } from '@/components/Container'
import { faqs, settings } from '@/lib/content'

function ChevronIcon({ className, ...props }: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

export function Faqs() {
  // Sections marked "expanded" in the FAQ file start open.
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    () =>
      new Set(faqs.sections.filter((s) => s.expanded).map((s) => s.title)),
  )

  const toggleSection = (title: string) => {
    setExpandedSections((prev) => {
      const next = new Set(prev)
      if (next.has(title)) {
        next.delete(title)
      } else {
        next.add(title)
      }
      return next
    })
  }

  return (
    <section
      id="faqs"
      aria-labelledby="faqs-title"
      className="border-t border-gray-200 py-20 sm:py-32"
    >
      <Container>
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h2
            id="faqs-title"
            className="text-3xl font-medium tracking-tight text-gray-900"
          >
            {faqs.heading}
          </h2>
          <p className="mt-2 text-lg text-gray-600">
            {faqs.intro}{' '}
            <a
              href={`mailto:${settings.helpEmail}`}
              className="text-emerald-600 underline hover:text-emerald-500"
            >
              {faqs.emailLinkText}
            </a>{' '}
            {faqs.introEnd}
          </p>
        </div>

        {faqs.sections.map((section, sectionIndex) => {
          const isExpanded = expandedSections.has(section.title)
          const panelId = `faq-section-${sectionIndex}`
          return (
            <div key={section.title} className="mt-10 first:mt-12">
              <h3>
              <button
                type="button"
                onClick={() => toggleSection(section.title)}
                className="group flex w-full items-center justify-between rounded-lg bg-gray-50 px-4 py-3 text-left transition-colors hover:bg-gray-100"
                aria-expanded={isExpanded}
                aria-controls={panelId}
              >
                <span className="text-lg font-semibold text-emerald-700">
                  {section.title}
                </span>
                <ChevronIcon
                  className={`h-5 w-5 flex-none text-gray-400 transition-transform duration-200 group-hover:text-gray-600 ${
                    isExpanded ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              </h3>
              <div
                id={panelId}
                aria-hidden={!isExpanded}
                className={`grid transition-all duration-300 ease-in-out ${
                  isExpanded
                    ? 'grid-rows-[1fr] opacity-100'
                    : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <dl className="mt-6 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-10 px-4 pb-4 lg:max-w-none lg:grid-cols-3">
                    {section.faqs.map((faq, index) => (
                      <div key={index}>
                        <dt className="text-base font-semibold text-gray-900">
                          {faq.question}
                        </dt>
                        <dd className="mt-4 text-sm text-gray-700">{faq.answer}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          )
        })}
      </Container>
    </section>
  )
}
