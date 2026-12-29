import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { airlines, getAirlineBySlug } from '@/data/airlines'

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
      <div className="hero-gradient pt-20">
        <div className="container-lg py-16 text-white max-w-4xl mx-auto">
          <div className="text-sm text-blue-300 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link><span className="mx-2">›</span>
            <Link href="/airlines" className="hover:text-white transition-colors">Airlines</Link><span className="mx-2">›</span>
            <span className="text-white">{airline.name}</span>
          </div>
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-xs font-bold px-3 py-1.5 rounded-full mb-6 text-blue-200">
            ✈️ Airline Baggage &amp; Cabin Lost Property: {airline.iata} ({airline.baggageSystem})
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Poppins'] mb-6 leading-tight">
            {airline.name} Lost Baggage &amp; Cabin Lost Property Guide
          </h1>
          <p className="text-lg text-blue-100 max-w-3xl leading-relaxed">
            {airline.description}
          </p>
        </div>
      </div>

      <main id="main-content" className="py-12 bg-slate-50">
        <div className="container-lg max-w-4xl mx-auto px-4">
          {/* Quick Contact & Details Grid */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm mb-10">
            <h2 className="text-xl font-bold font-['Poppins'] text-slate-900 mb-6 flex items-center gap-2">
              <i className="fas fa-clipboard-check text-blue-600" />
              Official {airline.name} Baggage Contacts &amp; Resolution Desks
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 text-sm">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-xs text-slate-500 font-semibold block uppercase">Baggage Helpline</span>
                <span className="font-bold text-slate-900 text-base">{airline.baggagePhone}</span>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-xs text-slate-500 font-semibold block uppercase">Tracing System</span>
                <span className="font-bold text-blue-700 text-base">{airline.baggageSystem} (PIR Reference)</span>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-xs text-slate-500 font-semibold block uppercase">Primary Hubs</span>
                <span className="font-semibold text-slate-800 text-xs">{airline.hubAirports.join(', ')}</span>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-100 flex flex-wrap gap-4 items-center justify-between">
              <div className="text-xs text-slate-500">
                Official Tracking Portal:{' '}
                <a href={airline.portalUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline font-semibold">
                  {airline.name} Online Tracing System
                </a>
              </div>
              <a
                href={`https://wa.me/918976323555?text=Hi%20ParcelGo,%20I%20need%20help%20recovering%20my%20baggage%20from%20${encodeURIComponent(airline.name)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-4 py-2 rounded-lg text-xs inline-flex items-center gap-2"
              >
                <i className="fab fa-whatsapp" />
                <span>WhatsApp Baggage Help Desk</span>
              </a>
            </div>
          </div>

          {/* Step-by-Step Claim Process */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm mb-10">
            <h2 className="text-xl font-bold font-['Poppins'] text-slate-900 mb-6">
              How to Claim Delayed Luggage or Cabin-Left Items on {airline.name}
            </h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center shrink-0">1</div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">File a Property Irregularity Report (PIR) Immediately</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    Before exiting the arrivals customs area, visit the {airline.name} Baggage Services counter. You will receive a 10-character reference number (e.g., 5 letters + 5 digits). Keep your baggage claim tag receipt safe.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center shrink-0">2</div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">Cabin-Left Property vs. Checked Luggage</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    If you left an item inside the aircraft cabin (seat pocket, overhead locker), it is inventoried by the local ground handling team. Contact the baggage service office at your arrival airport with your seat number and boarding pass details.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center shrink-0">3</div>
                <div>
                  <h3 className="font-bold text-slate-900 mb-1">Skip the Wait: Authorize Doorstep Courier Delivery</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    When the airline informs you that your bag or item has been recovered at the airport, you are not required to return to the airport. Authorize ParcelGo Global as your proxy. Our courier collects the item directly from the airport terminal office and delivers it to your hotel or residence worldwide.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* FAQs */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm mb-10">
            <h2 className="text-xl font-bold font-['Poppins'] text-slate-900 mb-6">
              Frequently Asked Questions: {airline.name} Baggage
            </h2>
            <div className="space-y-4">
              {airline.faqs.map((faq, i) => (
                <div key={i} className="border-b border-slate-100 pb-4 last:border-none">
                  <h3 className="font-bold text-slate-900 text-sm mb-2">{faq.q}</h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

          {/* NoBag India Arrival Cross-Link */}
          {['air-india', 'united-airlines', 'air-canada', 'emirates', 'qatar-airways', 'delta-air-lines'].includes(airline.slug) && (
            <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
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
          )}

          {/* Bottom CTA */}
          <div className="bg-gradient-to-r from-blue-900 to-indigo-950 text-white rounded-2xl p-8 text-center shadow-lg">
            <h3 className="text-2xl font-bold font-['Poppins'] mb-3">
              Need Us to Collect Your {airline.name} Baggage or Lost Item?
            </h3>
            <p className="text-blue-200 text-sm max-w-xl mx-auto mb-6">
              We handle the airport paperwork, verify bag release from customs custody, and deliver directly to your address with insured express shipping.
            </p>
            <a
              href={`https://wa.me/918976323555?text=Hi%20ParcelGo,%20I%20need%20baggage%20recovery%20for%20${encodeURIComponent(airline.name)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-8 py-3.5 rounded-xl transition-all shadow-md inline-flex items-center gap-2"
            >
              <i className="fab fa-whatsapp text-xl" />
              <span>Request Airport Baggage Pickup</span>
            </a>
          </div>
        </div>
      </main>
    </>
  )
}


