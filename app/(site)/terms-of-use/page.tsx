import type { Metadata } from 'next'
import PolicyPageLayout, { type PolicySection } from '@/components/PolicyPageLayout'

export const metadata: Metadata = {
  title: 'Terms of Use | ParcelGo Global',
  description: 'Terms of Use for ParcelGo Global — read our terms and conditions.',
  alternates: { canonical: 'https://www.parcelgoglobal.com/terms-of-use' },
  robots: { index: false, follow: false },
}

const SECTIONS: PolicySection[] = [
  {
    icon: 'fas fa-check-circle',
    title: 'Acceptance of Terms',
    content: (
      <p>
        By accessing and using the ParcelGo Global website and services, you accept and agree to be
        bound by these Terms of Use.
      </p>
    ),
  },
  {
    icon: 'fas fa-shipping-fast',
    title: 'Services',
    content: (
      <p>
        ParcelGo Global provides airport lost item recovery and express delivery services. All
        services are subject to availability and our operational capabilities.
      </p>
    ),
  },
  {
    icon: 'fas fa-balance-scale',
    title: 'Limitations of Liability',
    content: (
      <p>
        ParcelGo Global acts as an intermediary between passengers and airport Lost &amp; Found
        departments. We are not liable for items that have already been disposed of by the airport
        or for delays caused by third-party logistics providers.
      </p>
    ),
  },
  {
    icon: 'fas fa-gavel',
    title: 'Governing Law',
    content: (
      <p>
        These terms shall be governed by the laws of India. Disputes shall be subject to the
        jurisdiction of the courts of Mumbai, Maharashtra.
      </p>
    ),
  },
]

export default function TermsOfUsePage() {
  return (
    <PolicyPageLayout
      breadcrumb="Terms of Use"
      titlePrefix="Terms of"
      titleHighlight="Use"
      subtitle="Please read the terms and conditions governing ParcelGo Global services carefully."
      lastUpdated="April 2, 2026"
      sections={SECTIONS}
    />
  )
}
