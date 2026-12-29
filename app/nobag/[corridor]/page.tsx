import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { NOBAG_CORRIDORS, getNobagCorridorBySlug } from '@/data/nobag-corridors'

export async function generateStaticParams() {
  return NOBAG_CORRIDORS.map((c) => ({ corridor: c.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ corridor: string }>
}): Promise<Metadata> {
  const { corridor: slug } = await params
  const corridor = getNobagCorridorBySlug(slug)
  if (!corridor) return {}

  const canonical = `https://www.parcelgoglobal.com/nobag/${corridor.slug}`
  return {
    title: corridor.metaTitle,
    description: corridor.metaDesc,
    alternates: { canonical },
    openGraph: {
      title: corridor.metaTitle,
      description: corridor.metaDesc,
      url: canonical,
      type: 'website',
      siteName: 'ParcelGo Global',
    },
    twitter: {
      card: 'summary_large_image',
      title: corridor.metaTitle,
      description: corridor.metaDesc,
    },
    robots: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  }
}

export default async function NobagCorridorPage({
  params,
}: {
  params: Promise<{ corridor: string }>
}) {
  const { corridor: slug } = await params
  const corridor = getNobagCorridorBySlug(slug)
  if (!corridor) notFound()

  const canonical = `https://www.parcelgoglobal.com/nobag/${corridor.slug}`
  const related = corridor.relatedSlugs
    .map((s) => getNobagCorridorBySlug(s))
    .filter((c): c is NonNullable<typeof c> => Boolean(c))

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.parcelgoglobal.com/' },
          { '@type': 'ListItem', position: 2, name: 'NoBag by ParcelGo', item: 'https://www.parcelgoglobal.com/nobag' },
          { '@type': 'ListItem', position: 3, name: corridor.h1, item: canonical },
        ],
      },
      {
        '@type': 'Service',
        '@id': `${canonical}#service`,
        name: `NoBag by ParcelGo — ${corridor.h1}`,
        serviceType: 'Airport-to-destination luggage delivery',
        description: corridor.metaDesc,
        url: canonical,
        provider: {
          '@type': 'Organization',
          name: 'ParcelGo Global',
          url: 'https://www.parcelgoglobal.com/',
          telephone: '+91-89763-23555',
        },
        areaServed: { '@type': 'Country', name: 'India' },
      },
      {
        '@type': 'FAQPage',
        mainEntity: corridor.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Top Bar */}
      <div className="bg-[#071d49] text-white text-center py-2.5 px-4 text-xs sm:text-sm">
        NoBag by ParcelGo · You fly to India. Your bags take the road ahead.
      </div>

      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/nobag" className="font-bold text-[#071d49] tracking-tight text-lg">
            NoBag <span className="text-slate-500 font-medium text-sm">by ParcelGo</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600">
            <a href="#how-it-works" className="hover:text-[#071d49]">How it works</a>
            <a href="#handover-details" className="hover:text-[#071d49]">Handover &amp; coverage</a>
            <a href="#faq" className="hover:text-[#071d49]">FAQs</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href={`/nobag?stage=plan&corridor=${corridor.slug}#book`}
              className="inline-flex items-center justify-center rounded-full bg-[#071d49] text-white px-5 py-2.5 text-sm font-bold hover:bg-[#0c2d67] transition-colors"
            >
              Check my route
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="bg-gradient-to-br from-[#06183d] via-[#0b2a61] to-[#0d4388] text-white py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="text-xs sm:text-sm text-blue-200 mb-6">
              <Link href="/" className="hover:text-white">Home</Link>
              <span className="mx-2">›</span>
              <Link href="/nobag" className="hover:text-white">NoBag</Link>
              <span className="mx-2">›</span>
              <span>{corridor.tierLabel}</span>
            </div>

            <div className="grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <span className="inline-block px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-extrabold tracking-widest uppercase mb-5">
                  {corridor.eyebrow}
                </span>
                <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight mb-5">
                  {corridor.h1}
                </h1>
                <p className="text-lg text-blue-100 leading-relaxed mb-8 max-w-2xl">
                  {corridor.lead}
                </p>

                <div className="flex flex-wrap gap-3">
                  <Link
                    href={`/nobag?stage=plan&corridor=${corridor.slug}#book`}
                    className="inline-flex items-center justify-center rounded-full bg-white text-[#071d49] px-6 py-3.5 text-sm sm:text-base font-extrabold hover:bg-blue-50 transition-colors"
                  >
                    Plan ahead — Check my route →
                  </Link>
                  <Link
                    href={`/nobag?stage=arrived&corridor=${corridor.slug}#book`}
                    className="inline-flex items-center justify-center rounded-full border border-white/40 text-white px-6 py-3.5 text-sm sm:text-base font-bold hover:bg-white/10 transition-colors"
                  >
                    I have arrived — Check availability
                  </Link>
                </div>

                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-blue-200 font-semibold">
                  <span>✓ Post-customs handover only</span>
                  <span>✓ Authorised ParcelGo staff</span>
                  <span>✓ Verified PIN-code serviceability</span>
                </div>
              </div>

              <aside className="lg:col-span-5 bg-white text-slate-900 rounded-3xl p-6 sm:p-8 shadow-2xl">
                <div className="text-xs font-extrabold uppercase tracking-widest text-blue-700 mb-2">
                  Route Snapshot
                </div>
                <h2 className="text-xl font-bold text-[#071d49] mb-4">
                  Airport-to-destination service
                </h2>
                <dl className="space-y-3 text-sm border-t border-b border-slate-200 py-4 mb-5">
                  <div>
                    <dt className="text-slate-500 text-xs uppercase font-bold">Passenger Origin</dt>
                    <dd className="font-semibold text-slate-900">{corridor.originLabel}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500 text-xs uppercase font-bold">Indian Arrival Handover</dt>
                    <dd className="font-semibold text-slate-900">{corridor.arrivalAirport}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500 text-xs uppercase font-bold">Onward Delivery</dt>
                    <dd className="font-semibold text-slate-900">{corridor.destinationLabel}</dd>
                  </div>
                </dl>
                <p className="text-xs text-slate-600 mb-4">
                  No origin-country pickup or airline baggage interception. Handover occurs strictly after you collect your bags and complete customs.
                </p>
                <a
                  href={`https://wa.me/918976323555?text=${encodeURIComponent(`Hi ParcelGo, I want to check NoBag availability for ${corridor.h1}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center rounded-full bg-emerald-600 text-white px-5 py-3 text-sm font-bold hover:bg-emerald-700 transition-colors"
                >
                  WhatsApp Arrival Support
                </a>
              </aside>
            </div>
          </div>
        </section>

        {/* 4-Step Sequence */}
        <section id="how-it-works" className="py-16 bg-slate-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mb-10">
              <div className="text-xs font-extrabold uppercase tracking-widest text-blue-700 mb-2">
                Operating Sequence
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#071d49] tracking-tight">
                Four steps from arrival to onward delivery
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { n: '01', title: 'Land in India', desc: 'Arrive at your approved Indian gateway airport with your checked luggage.' },
                { n: '02', title: 'Collect & clear customs', desc: 'Collect your bags from the carousel and complete all required airline and customs formalities.' },
                { n: '03', title: 'Authorised handover', desc: 'Hand eligible bags to authorised ParcelGo staff at the approved airport collection point.' },
                { n: '04', title: 'Continue your journey', desc: 'Travel onward light while ParcelGo delivers your bags to your destination address.' },
              ].map((step) => (
                <div key={step.n} className="bg-white border border-slate-200 rounded-2xl p-6">
                  <div className="text-xs font-black tracking-widest text-blue-700 mb-3">{step.n}</div>
                  <h3 className="text-lg font-bold text-[#071d49] mb-2">{step.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Corridor-Specific Operational Content */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mb-10">
              <div className="text-xs font-extrabold uppercase tracking-widest text-blue-700 mb-2">
                Corridor Guidance
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#071d49] tracking-tight mb-4">
                {corridor.uniqueSectionTitle}
              </h2>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                {corridor.uniqueSectionIntro}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {corridor.uniquePoints.map((pt) => (
                <div key={pt.title} className="border border-slate-200 rounded-2xl p-6 bg-white shadow-sm">
                  <h3 className="text-lg font-bold text-[#071d49] mb-2">{pt.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{pt.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Handover & Coverage Details */}
        <section id="handover-details" className="py-16 bg-slate-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10">
              <div className="text-xs font-extrabold uppercase tracking-widest text-blue-700 mb-2">
                Serviceability &amp; Safeguards
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071d49] mb-6">
                Handover procedure, hours &amp; delivery coverage
              </h2>

              <div className="grid sm:grid-cols-2 gap-6 text-sm">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-xs font-bold uppercase text-slate-500 mb-1">Arrival Airport</div>
                  <div className="font-semibold text-slate-900">{corridor.handoverInfo.airport}</div>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-xs font-bold uppercase text-slate-500 mb-1">Handover Point</div>
                  <div className="font-semibold text-slate-900">{corridor.handoverInfo.collectionPoint}</div>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-xs font-bold uppercase text-slate-500 mb-1">Operating Windows</div>
                  <div className="font-semibold text-slate-900">{corridor.handoverInfo.operatingHours}</div>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <div className="text-xs font-bold uppercase text-slate-500 mb-1">Indicative Transit Range</div>
                  <div className="font-semibold text-slate-900">{corridor.handoverInfo.transitRange}</div>
                </div>
              </div>

              <p className="mt-6 text-xs sm:text-sm text-slate-600">
                <strong>Compliance note:</strong> {corridor.handoverInfo.coverageNote} All shipments are subject to identity verification, contents screening, prohibited-items rules, and applicable customs/regulatory requirements.
              </p>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section id="faq" className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <div className="text-xs font-extrabold uppercase tracking-widest text-blue-700 mb-2">
              FAQs
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#071d49] mb-8">
              Common questions for this corridor
            </h2>
            <div className="divide-y divide-slate-200 border-t border-b border-slate-200">
              {corridor.faqs.map((faq, idx) => (
                <details key={faq.q} open={idx === 0} className="py-5 group">
                  <summary className="cursor-pointer font-bold text-[#071d49] text-base sm:text-lg list-none flex items-center justify-between gap-4">
                    <span>{faq.q}</span>
                    <span className="text-blue-700 font-normal text-xl">+</span>
                  </summary>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Internal Links to Related Corridors */}
        {related.length > 0 && (
          <section className="py-12 bg-slate-50 border-t border-slate-200">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
              <h2 className="text-xl font-extrabold text-[#071d49] mb-5">
                Related NoBag corridors &amp; guides
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {related.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/nobag/${rel.slug}`}
                    className="block p-4 rounded-2xl bg-white border border-slate-200 hover:border-blue-600 transition-colors"
                  >
                    <div className="text-[11px] font-bold uppercase tracking-wider text-blue-700 mb-1">
                      {rel.tierLabel}
                    </div>
                    <div className="font-bold text-sm text-[#071d49]">{rel.h1}</div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="bg-[#061632] text-slate-300 py-10 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
          <div>
            © 2026 ParcelGo Global · NoBag by ParcelGo · +91 89763 23555 · corporate@parcelgoglobal.com
          </div>
          <div className="flex gap-5">
            <Link href="/nobag" className="hover:text-white">NoBag Home</Link>
            <Link href="/privacy-policy" className="hover:text-white">Privacy</Link>
            <Link href="/terms-of-use" className="hover:text-white">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}



