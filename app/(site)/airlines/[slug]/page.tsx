import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { airlines, getAirlineBySlug } from '@/data/airlines'
import { airports } from '@/data/airports'
import FaqAccordion from '@/components/FaqAccordion'

export async function generateStaticParams() {
  return airlines.map(a => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const airline = getAirlineBySlug(slug)
  if (!airline) return {}
  return {
    title: airline.metaTitle,
    description: airline.metaDesc,
    alternates: { canonical: airline.canonical },
    openGraph: {
      title: airline.metaTitle,
      description: airline.metaDesc,
      url: airline.canonical,
    },
    robots: { index: true, follow: true },
  }
}

export default async function AirlinePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const airline = getAirlineBySlug(slug)
  if (!airline) notFound()

  const hubIatas = airline.hubAirports
    .map(h => h.match(/\(([A-Z]{3})\)/)?.[1])
    .filter((code): code is string => Boolean(code))
  const hubAirportPages = airports.filter(a => hubIatas.includes(a.iata))
  const peerAirlines = airlines
    .filter(a => a.slug !== airline.slug)
    .sort((a, b) => Number(b.country === airline.country) - Number(a.country === airline.country))
    .slice(0, 6)

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, item: { '@id': 'https://www.parcelgoglobal.com', name: 'Home' } },
          { '@type': 'ListItem', position: 2, item: { '@id': 'https://www.parcelgoglobal.com/airlines', name: 'Airlines Lost Baggage' } },
          { '@type': 'ListItem', position: 3, item: { '@id': airline.canonical, name: `${airline.name} Lost Baggage & Recovery` } },
        ],
      },
      {
        '@type': 'Service',
        name: `${airline.name} Lost Baggage Retrieval & Worldwide Doorstep Delivery`,
        serviceType: 'Airline Baggage Recovery and Doorstep Courier',
        provider: {
          '@type': 'Organization',
          name: 'ParcelGo Global',
          url: 'https://www.parcelgoglobal.com',
          telephone: '+91-89763-23555',
        },
        description: airline.description,
        areaServed: { '@type': 'Country', name: 'Worldwide' },
      },
      {
        '@type': 'FAQPage',
        mainEntity: airline.faqs.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* ── HERO ── */}
      <section className="relative pt-16 min-h-[480px] sm:min-h-[540px] lg:min-h-[580px] flex items-center overflow-hidden bg-[#04214d]">
        <img
          src="/Sunlit Cargo Aircraft at Modern Airport.png"
          alt={`${airline.name} baggage recovery operations`}
          fetchPriority="high"
          className="absolute top-16 inset-x-0 bottom-0 w-full h-[calc(100%-4rem)] object-cover object-right"
        />

        <div className="w-full px-5 sm:px-10 lg:px-20 relative z-10 py-12 sm:py-16 text-white">
          <div className="max-w-2xl">
            <div className="text-xs sm:text-sm text-slate-200 mb-5">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span className="mx-2">›</span>
              <Link href="/airlines" className="hover:text-white transition-colors">Airlines</Link>
              <span className="mx-2">›</span>
              <span className="text-white font-semibold">{airline.name}</span>
            </div>
            <div className="inline-flex items-center gap-2 bg-[#04214d]/75 border border-white/25 text-xs font-semibold px-3.5 py-1.5 rounded-full mb-5 text-[#ffd60a] backdrop-blur-xs">
              <i className="fas fa-plane text-xs" />
              <span>{airline.iata} · {airline.baggageSystem}</span>
            </div>
            <h1 className="font-['Poppins'] text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.12] tracking-tight mb-4 drop-shadow-sm">
              {airline.name} Lost Baggage &amp; Cabin Lost Property Guide
            </h1>
            <div className="w-14 h-[3px] bg-[#ffd60a] rounded-full mb-5" />
            <p className="text-slate-100 text-sm sm:text-base max-w-xl leading-relaxed mb-7 drop-shadow-sm">
              {airline.description}
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={`https://wa.me/918976323555?text=Hi%20ParcelGo,%20I%20need%20help%20recovering%20my%20baggage%20from%20${encodeURIComponent(airline.name)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#0d8a4e] hover:bg-[#0a7140] text-white font-semibold text-sm px-6 py-3 rounded-lg transition-colors shadow-xs"
              >
                <i className="fab fa-whatsapp text-base" /> WhatsApp Baggage Help Desk
              </a>
              <a
                href={airline.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#ffd60a] hover:bg-[#f5cb00] text-[#04214d] font-bold text-sm px-6 py-3 rounded-lg transition-colors shadow-xs"
              >
                Official Tracing Portal <i className="fas fa-external-link-alt text-xs" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <main id="main-content" className="bg-[#f8fafc]">
        {/* ── OFFICIAL CONTACTS & RESOLUTION DESKS ── */}
        <section className="py-14 sm:py-16">
          <div className="container-lg">
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 border-t-4 border-t-[#0044cc] shadow-sm mb-10">
              <div className="mb-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0044cc] mb-2">Airline Resolution Desk</p>
                <div className="w-10 h-[3px] bg-[#ffd60a] rounded-full mb-3" />
                <h2 className="text-xl sm:text-2xl font-bold font-['Poppins'] text-[#04214d] flex items-center gap-2.5">
                  <i className="fas fa-clipboard-check text-[#0044cc]" />
                  <span>Official {airline.name} Baggage Contacts &amp; Resolution Desks</span>
                </h2>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 text-sm">
                <div className="p-4 bg-[#f4f7fe] rounded-xl border border-blue-100/80">
                  <span className="text-[11px] text-slate-500 font-bold block uppercase tracking-wider mb-1">Baggage Helpline</span>
                  <span className="font-bold text-[#04214d] text-base">{airline.baggagePhone}</span>
                </div>
                <div className="p-4 bg-[#f4f7fe] rounded-xl border border-blue-100/80">
                  <span className="text-[11px] text-slate-500 font-bold block uppercase tracking-wider mb-1">Tracing System</span>
                  <span className="font-bold text-[#0044cc] text-base">{airline.baggageSystem} (PIR Reference)</span>
                </div>
                <div className="p-4 bg-[#f4f7fe] rounded-xl border border-blue-100/80">
                  <span className="text-[11px] text-slate-500 font-bold block uppercase tracking-wider mb-1">Primary Hubs</span>
                  <span className="font-semibold text-[#04214d] text-xs leading-relaxed block">{airline.hubAirports.join(', ')}</span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-100 flex flex-wrap gap-4 items-center justify-between">
                <div className="text-xs text-slate-600">
                  Official Tracking Portal:{' '}
                  <a href={airline.portalUrl} target="_blank" rel="noopener noreferrer" className="text-[#0044cc] hover:underline font-semibold">
                    {airline.name} Online Tracing System
                  </a>
                </div>
                <a
                  href={`https://wa.me/918976323555?text=Hi%20ParcelGo,%20I%20need%20help%20recovering%20my%20baggage%20from%20${encodeURIComponent(airline.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#0d8a4e] hover:bg-[#0a7140] text-white font-semibold px-5 py-2.5 rounded-lg text-xs inline-flex items-center gap-2 transition-colors shadow-xs"
                >
                  <i className="fab fa-whatsapp text-sm" />
                  <span>WhatsApp Baggage Help Desk</span>
                </a>
              </div>
            </div>

            {/* ── STEP-BY-STEP CLAIM PROCESS ── */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-sm mb-10">
              <div className="mb-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0044cc] mb-2">Recovery Process</p>
                <div className="w-10 h-[3px] bg-[#ffd60a] rounded-full mb-3" />
                <h2 className="text-xl sm:text-2xl font-bold font-['Poppins'] text-[#04214d]">
                  How to Claim Delayed Luggage or Cabin-Left Items on {airline.name}
                </h2>
              </div>

              <div className="grid md:grid-cols-3 gap-5">
                <div className="bg-[#eff4fb] rounded-2xl p-5 border border-blue-100/70">
                  <div className="w-9 h-9 rounded-full bg-[#04214d] text-[#ffd60a] font-bold text-sm flex items-center justify-center mb-4">1</div>
                  <h3 className="font-bold text-[#04214d] font-['Poppins'] text-sm mb-2">File a Property Irregularity Report (PIR) Immediately</h3>
                  <p className="text-slate-600 text-xs sm:text-[13px] leading-relaxed">
                    Before exiting the arrivals customs area, visit the {airline.name} Baggage Services counter. You will receive a 10-character reference number (e.g., 5 letters + 5 digits). Keep your baggage claim tag receipt safe.
                  </p>
                </div>

                <div className="bg-[#eff4fb] rounded-2xl p-5 border border-blue-100/70">
                  <div className="w-9 h-9 rounded-full bg-[#04214d] text-[#ffd60a] font-bold text-sm flex items-center justify-center mb-4">2</div>
                  <h3 className="font-bold text-[#04214d] font-['Poppins'] text-sm mb-2">Cabin-Left Property vs. Checked Luggage</h3>
                  <p className="text-slate-600 text-xs sm:text-[13px] leading-relaxed">
                    If you left an item inside the aircraft cabin (seat pocket, overhead locker), it is inventoried by the local ground handling team. Contact the baggage service office at your arrival airport with your seat number and boarding pass details.
                  </p>
                </div>

                <div className="bg-[#eff4fb] rounded-2xl p-5 border border-blue-100/70">
                  <div className="w-9 h-9 rounded-full bg-[#04214d] text-[#ffd60a] font-bold text-sm flex items-center justify-center mb-4">3</div>
                  <h3 className="font-bold text-[#04214d] font-['Poppins'] text-sm mb-2">Skip the Wait: Authorize Doorstep Courier Delivery</h3>
                  <p className="text-slate-600 text-xs sm:text-[13px] leading-relaxed">
                    When the airline informs you that your bag or item has been recovered at the airport, you are not required to return to the airport. Authorize ParcelGo Global as your proxy. Our courier collects the item directly from the airport terminal office and delivers it to your hotel or residence worldwide.
                  </p>
                </div>
              </div>
            </div>

            {/* ── FAQs ── */}
            {airline.faqs.length > 0 && (
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-sm mb-10">
                <div className="grid lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-4">
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0044cc] mb-2">Questions Answered</p>
                    <div className="w-10 h-[3px] bg-[#ffd60a] rounded-full mb-3" />
                    <h2 className="text-xl sm:text-2xl font-bold font-['Poppins'] text-[#04214d] leading-snug">
                      Frequently Asked Questions: {airline.name} Baggage
                    </h2>
                  </div>
                  <div className="lg:col-span-8">
                    <FaqAccordion items={airline.faqs} />
                  </div>
                </div>
              </div>
            )}

            {/* ── HUB AIRPORTS & RELATED AIRLINES CROSS-LINKS ── */}
            {(hubAirportPages.length > 0 || peerAirlines.length > 0) && (
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-sm mb-10 space-y-8">
                {hubAirportPages.length > 0 && (
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0044cc] mb-2">Airport Recovery Desks</p>
                    <div className="w-10 h-[3px] bg-[#ffd60a] rounded-full mb-3" />
                    <h2 className="text-xl sm:text-2xl font-bold font-['Poppins'] text-[#04214d] mb-4">
                      {airline.name} Hub Airports &amp; Lost &amp; Found Guides
                    </h2>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                      {hubAirportPages.map(ap => (
                        <Link
                          key={ap.slug}
                          href={`/airports/${ap.slug}`}
                          className="p-4 rounded-xl border border-slate-200/80 hover:border-[#0044cc] hover:shadow-sm transition-all flex items-center justify-between gap-3 group"
                        >
                          <div className="min-w-0">
                            <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-[#0044cc] mb-1">
                              {ap.iata}
                            </span>
                            <div className="font-bold text-sm text-[#04214d] group-hover:text-[#0044cc] truncate">
                              {ap.name}
                            </div>
                            <div className="text-xs text-slate-500 truncate">{ap.city}, {ap.country}</div>
                          </div>
                          <i className="fas fa-arrow-right text-[#0044cc] text-xs shrink-0" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <h3 className="text-base sm:text-lg font-bold font-['Poppins'] text-[#04214d]">
                      Other Airline Lost Baggage Guides
                    </h3>
                    <Link href="/airlines" className="text-xs font-semibold text-[#0044cc] hover:underline">
                      View all {airlines.length} airlines →
                    </Link>
                  </div>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {peerAirlines.map(peer => (
                      <Link
                        key={peer.slug}
                        href={`/airlines/${peer.slug}`}
                        className="px-4 py-3 rounded-xl border border-slate-200/80 hover:border-[#0044cc] hover:bg-blue-50/40 transition-all flex items-center justify-between gap-2 text-sm"
                      >
                        <span className="font-semibold text-[#04214d] truncate">
                          {peer.name} ({peer.iata})
                        </span>
                        <i className="fas fa-chevron-right text-[10px] text-slate-400 shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ── BOTTOM CTA ── */}
            <div className="relative rounded-3xl overflow-hidden bg-[#04214d] text-white shadow-xl">
              <img
                src="/ParcelGo_Mumbai_Recovery_Banner_8K.png"
                alt={`Request ${airline.name} baggage recovery`}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover object-right-top"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(90deg, #04214d 0%, #04214d 38%, rgba(4, 33, 77, 0.86) 54%, rgba(4, 33, 77, 0.15) 76%, rgba(4, 33, 77, 0) 100%)',
                }}
              />
              <div className="relative z-10 p-8 sm:p-12 lg:p-14 max-w-xl">
                <h2 className="text-2xl sm:text-3xl font-bold font-['Poppins'] mb-3">
                  Need Us to Collect Your {airline.name} Baggage or Lost Item?
                </h2>
                <div className="w-10 h-[3px] bg-[#ffd60a] rounded-full mb-4" />
                <p className="text-slate-200 text-sm sm:text-base mb-7 leading-relaxed">
                  We handle the airport paperwork, verify bag release from customs custody, and deliver directly to your address with insured express shipping.
                </p>
                <a
                  href={`https://wa.me/918976323555?text=Hi%20ParcelGo,%20I%20need%20baggage%20recovery%20for%20${encodeURIComponent(airline.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-[#0d8a4e] hover:bg-[#0a7140] text-white font-semibold text-sm px-6 py-3.5 rounded-lg transition-colors shadow-xs"
                >
                  <i className="fab fa-whatsapp text-base" />
                  <span>Request Airport Baggage Pickup</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* NoBag India Arrival Cross-Link */}
        {['air-india', 'united-airlines', 'air-canada', 'emirates', 'qatar-airways', 'delta-air-lines'].includes(airline.slug) && (
          <section className="py-10 bg-white border-t border-slate-200/60">
            <div className="container-lg max-w-4xl mx-auto px-4">
              <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-widest text-blue-300 mb-1">
                    NoBag by ParcelGo · India Arrivals
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold font-['Poppins'] mb-1">
                    Flying {airline.name} to India with an onward domestic leg?
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
                    If your bags aren&apos;t checked through, collect them after customs at your Indian arrival airport and let ParcelGo deliver eligible bags onward.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5 shrink-0">
                  <Link
                    href={airline.slug === 'air-canada' ? '/nobag/canada-to-india-luggage-delivery' : '/nobag/us-to-india-luggage-delivery'}
                    className="px-4 py-2.5 rounded-xl bg-white text-slate-900 text-xs sm:text-sm font-bold hover:bg-blue-50 transition-colors"
                  >
                    Check NoBag routes →
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
    </>
  )
}
