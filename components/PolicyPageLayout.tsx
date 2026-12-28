import type { ReactNode } from 'react'
import Link from 'next/link'

export interface PolicySection {
  icon: string
  title: string
  content: ReactNode
}

interface PolicyPageLayoutProps {
  breadcrumb: string
  titlePrefix: string
  titleHighlight: string
  subtitle: string
  lastUpdated: string
  sections: PolicySection[]
}

const POLICY_LINKS = [
  { href: '/privacy-policy', label: 'Privacy Policy', icon: 'fas fa-shield-alt' },
  { href: '/terms-of-use', label: 'Terms of Use', icon: 'fas fa-file-contract' },
  { href: '/cookie-policy', label: 'Cookie Policy', icon: 'fas fa-cookie-bite' },
]

export default function PolicyPageLayout({
  breadcrumb,
  titlePrefix,
  titleHighlight,
  subtitle,
  lastUpdated,
  sections,
}: PolicyPageLayoutProps) {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative pt-16 min-h-[480px] sm:min-h-[540px] lg:min-h-[600px] flex items-center overflow-hidden bg-[#e8f2fd]">
        <img
          src="/Aviation Logistics in the Blue Sky.png"
          alt="ParcelGo aviation logistics in the blue sky"
          fetchPriority="high"
          className="absolute top-16 inset-x-0 bottom-0 w-full h-[calc(100%-4rem)] object-cover object-right"
        />

        <div className="w-full px-5 sm:px-10 lg:px-20 relative z-10 py-12 sm:py-16">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 bg-white/95 border border-blue-100 rounded-full px-4 py-1.5 text-xs font-semibold text-[#04214d] mb-6 shadow-xs">
              <i className="fas fa-home text-[#0055d4]" />
              <Link href="/" className="hover:text-[#0055d4] transition-colors">
                Home
              </Link>
              <span className="text-slate-400">›</span>
              <span>{breadcrumb}</span>
            </div>

            <h1 className="font-['Poppins'] text-4xl sm:text-5xl font-bold text-[#04214d] leading-[1.1] tracking-tight mb-4">
              {titlePrefix}{' '}
              <span className="text-[#0055d4]">{titleHighlight}</span>
            </h1>
            <p className="text-slate-700 font-bold text-sm sm:text-base max-w-md leading-relaxed">
              {subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-4 mt-5">
              <div className="w-14 h-[3px] bg-[#0055d4] rounded-full" />
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#04214d] bg-white/90 border border-blue-100 px-3 py-1 rounded-full">
                <i className="far fa-calendar-alt text-[#0055d4]" />
                Last updated: {lastUpdated}
              </span>
            </div>
          </div>
        </div>
      </section>

      <main id="main-content" className="bg-[#f4f7fe]">
        <section className="py-12 sm:py-16">
          <div className="container-lg max-w-4xl mx-auto space-y-5">
            {/* Policy switcher pills */}
            <div className="flex flex-wrap gap-2.5 pb-2">
              {POLICY_LINKS.map((item) => {
                const isActive = item.label === breadcrumb
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`inline-flex items-center gap-2 text-xs sm:text-sm font-semibold px-4 py-2 rounded-full border transition-all ${
                      isActive
                        ? 'bg-[#04214d] text-white border-[#04214d] shadow-xs'
                        : 'bg-white text-[#04214d] border-blue-100 hover:border-[#0055d4] hover:text-[#0055d4]'
                    }`}
                  >
                    <i className={`${item.icon} text-xs`} />
                    <span>{item.label}</span>
                  </Link>
                )
              })}
            </div>

            {/* Policy sections */}
            {sections.map((section, idx) => (
              <div
                key={section.title}
                className="bg-white border border-blue-100/80 rounded-3xl p-6 sm:p-8 shadow-sm"
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#eef4fc] text-[#0055d4] flex items-center justify-center flex-shrink-0 text-base mt-0.5">
                    <i className={section.icon} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="font-['Poppins'] text-lg sm:text-xl font-bold text-[#04214d] mb-2.5">
                      {idx + 1}. {section.title}
                    </h2>
                    <div className="text-slate-600 text-sm sm:text-[15px] leading-relaxed">
                      {section.content}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* ── CTA BANNER ── */}
            <div className="bg-gradient-to-r from-[#003399] via-[#0044cc] to-[#04214d] rounded-3xl p-7 sm:p-10 text-white shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6 mt-4">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center flex-shrink-0 text-2xl">
                  <i className="fas fa-shield-alt" />
                </div>
                <div className="border-l border-white/25 pl-5">
                  <h3 className="font-['Poppins'] text-xl sm:text-2xl font-bold mb-1">
                    Have questions about our policies?
                  </h3>
                  <p className="text-blue-100 text-xs sm:text-sm">
                    Reach out to our team anytime for clarification or compliance inquiries.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 flex-shrink-0">
                <a
                  href="https://wa.me/918976323555?text=I+have+a+question+about+ParcelGo+policies"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-[#04214d] font-bold text-xs sm:text-sm px-6 py-3 rounded-full transition-colors shadow-sm"
                >
                  <i className="fab fa-whatsapp text-[#0d8a4e] text-base" />
                  <span>WhatsApp Us</span>
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 border border-white/50 hover:border-white text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-full transition-colors hover:bg-white/10"
                >
                  <i className="fas fa-envelope text-xs" />
                  <span>Contact Us</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
