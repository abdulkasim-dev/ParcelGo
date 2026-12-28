import type { Metadata } from 'next'
import PolicyPageLayout, { type PolicySection } from '@/components/PolicyPageLayout'

export const metadata: Metadata = {
  title: 'Privacy Policy | ParcelGo Global',
  description: 'Privacy Policy for ParcelGo Global — read our policy on data collection and usage.',
  alternates: { canonical: 'https://www.parcelgoglobal.com/privacy-policy' },
  robots: { index: false, follow: false },
}

const SECTIONS: PolicySection[] = [
  {
    icon: 'fas fa-database',
    title: 'Information We Collect',
    content: (
      <p>
        We collect information you provide directly to us when you contact us via our website,
        WhatsApp, or email, including your name, email address, phone number, and shipment or query
        details.
      </p>
    ),
  },
  {
    icon: 'fas fa-tasks',
    title: 'How We Use Your Information',
    content: (
      <p>
        We use the information we collect to provide, maintain, and improve our services, process
        transactions, respond to your enquiries, and send service-related communications.
      </p>
    ),
  },
  {
    icon: 'fas fa-user-friends',
    title: 'Information Sharing',
    content: (
      <p>
        We do not sell, trade, or otherwise transfer your personally identifiable information to
        outside parties except as necessary to provide our services (e.g., courier partners).
      </p>
    ),
  },
  {
    icon: 'fas fa-lock',
    title: 'Data Security',
    content: (
      <p>
        We implement appropriate security measures to protect your personal information against
        unauthorized access, alteration, disclosure, or destruction.
      </p>
    ),
  },
  {
    icon: 'fas fa-envelope-open-text',
    title: 'Contact',
    content: (
      <p>
        For privacy-related questions, contact us at{' '}
        <a
          href="mailto:corporate@parcelgoglobal.com"
          className="text-[#0055d4] font-semibold hover:underline"
        >
          corporate@parcelgoglobal.com
        </a>
        .
      </p>
    ),
  },
]

export default function PrivacyPolicyPage() {
  return (
    <PolicyPageLayout
      breadcrumb="Privacy Policy"
      titlePrefix="Privacy"
      titleHighlight="Policy"
      subtitle="How ParcelGo Global collects, uses, and protects your personal information."
      lastUpdated="April 2, 2026"
      sections={SECTIONS}
    />
  )
}
