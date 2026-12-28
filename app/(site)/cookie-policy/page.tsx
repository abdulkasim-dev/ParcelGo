import type { Metadata } from 'next'
import PolicyPageLayout, { type PolicySection } from '@/components/PolicyPageLayout'

export const metadata: Metadata = {
  title: 'Cookie Policy | ParcelGo Global',
  description: 'Cookie Policy for ParcelGo Global — how we use cookies on our website.',
  alternates: { canonical: 'https://www.parcelgoglobal.com/cookie-policy' },
  robots: { index: false, follow: false },
}

const SECTIONS: PolicySection[] = [
  {
    icon: 'fas fa-cookie-bite',
    title: 'What Are Cookies',
    content: (
      <p>
        Cookies are small text files stored on your device when you visit our website. They help us
        analyze traffic and improve your experience.
      </p>
    ),
  },
  {
    icon: 'fas fa-layer-group',
    title: 'Types of Cookies We Use',
    content: (
      <p>
        We use essential cookies (required for the website to function) and analytics cookies (to
        understand how visitors use the site, via Google Analytics).
      </p>
    ),
  },
  {
    icon: 'fas fa-sliders-h',
    title: 'Managing Cookies',
    content: (
      <p>
        You can control cookies through your browser settings. Disabling cookies may affect the
        functionality of our website.
      </p>
    ),
  },
]

export default function CookiePolicyPage() {
  return (
    <PolicyPageLayout
      breadcrumb="Cookie Policy"
      titlePrefix="Cookie"
      titleHighlight="Policy"
      subtitle="Learn how ParcelGo Global uses cookies to keep our site fast and reliable."
      lastUpdated="April 2, 2026"
      sections={SECTIONS}
    />
  )
}
