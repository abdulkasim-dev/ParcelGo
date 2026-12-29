import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { airports, getAirportBySlug } from '@/data/airports'
import FaqAccordion from '@/components/FaqAccordion'

// ✅ SSG — pre-render all 17 airport pages at build time
export async function generateStaticParams() {
  return airports.map(a => ({ slug: a.slug }))
}

// ✅ Per-airport metadata — title, description, canonical, OG all in raw HTML
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const airport = getAirportBySlug(slug)
  if (!airport) return {}
  return {
    title: airport.metaTitle,
    description: airport.metaDesc,
    alternates: { canonical: airport.canonical },
    openGraph: {
      title: airport.metaTitle,
      description: airport.metaDesc,
      url: airport.canonical,
    },
    robots: { index: true, follow: true },
  }
}

export default async function AirportPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const airport = getAirportBySlug(slug)
  if (!airport) notFound()

  // Find 6 connected / relevant airports in the same country or region for deep crawl equity
  const sameCountryAirports = airports.filter(a => a.slug !== airport.slug && a.country === airport.country)
  const sameRegionAirports = airports.filter(a => a.slug !== airport.slug && a.region === airport.region && a.country !== airport.country)
  const globalHubs = airports.filter(a => a.slug !== airport.slug && ['delhi', 'mumbai', 'singapore', 'dubai', 'london-heathrow', 'tokyo-haneda', 'new-york-jfk'].includes(a.slug))
  
  const relatedAirports = [...sameCountryAirports, ...sameRegionAirports, ...globalHubs]
    .filter((a, idx, arr) => arr.findIndex(x => x.slug === a.slug) === idx)
    .slice(0, 6)

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, item: { '@id': 'https://www.parcelgoglobal.com', name: 'Home' } },
          { '@type': 'ListItem', position: 2, item: { '@id': 'https://www.parcelgoglobal.com/airports', name: 'Airport Lost & Found' } },
          { '@type': 'ListItem', position: 3, item: { '@id': airport.canonical, name: `${airport.name} Lost & Found` } },
        ],
      },
      {
        '@type': 'Service',
        '@id': airport.schema.serviceId,
        name: airport.schema.serviceName,
        url: airport.canonical,
        description: airport.description,
        provider: { '@type': 'Organization', name: 'ParcelGo Global', url: 'https://www.parcelgoglobal.com/', telephone: '+91-89763-23555' },
        areaServed: airport.schema.areaServed,
      },
      {
        '@type': 'LocalBusiness',
        '@id': `${airport.canonical}#localbusiness`,
        name: `ParcelGo Global ${airport.city} Airport Lost & Found Recovery`,
        image: 'https://www.parcelgoglobal.com/og-image.png',
        telephone: '+91-89763-23555',
        url: airport.canonical,
        address: {
          '@type': 'PostalAddress',
          addressLocality: airport.city,
          addressCountry: {
            'India': 'IN',
            'Singapore': 'SG',
            'UAE': 'AE',
            'United Kingdom': 'GB',
            'France': 'FR',
            'Hong Kong': 'HK',
            'Germany': 'DE',
            'Netherlands': 'NL',
          }[airport.country] || airport.country,
          ...(airport.partnerAddress ? { streetAddress: airport.partnerAddress } : {}),
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: airport.faqs.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  }

  return (
    <>
      {/* ✅ JSON-LD rendered server-side — Google reads it instantly */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      {/* Hero */}
      <div className="hero-gradient pt-20">
        <div className="container-lg py-16 text-white">
          {/* Breadcrumb */}
          <div className="text-sm text-blue-300 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span className="mx-2">›</span>
            <Link href="/airports" className="hover:text-white transition-colors">Airport Lost & Found</Link>
            <span className="mx-2">›</span>
            <span>{airport.name}</span>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-sm font-semibold px-4 py-2 rounded-full mb-6">
                <span className="text-xl font-['Poppins']">{airport.iata}</span>
                · {airport.city}, {airport.country}
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Poppins'] mb-4 leading-tight">
                {airport.name} Lost & Found
              </h1>
              <p className="text-blue-100 text-lg mb-6 leading-relaxed">{airport.description}</p>
              <div className="flex flex-wrap gap-4">
                <a href={`https://wa.me/918976323555?text=I+lost+an+item+at+${encodeURIComponent(airport.name)}+(${airport.iata})+and+need+help`} target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-base px-8 py-4">
                  <i className="fab fa-whatsapp text-xl" /> WhatsApp for Immediate Help
                </a>
                <a href="tel:+918976323555" className="btn-outline-white text-base px-8 py-4">
                  <i className="fas fa-phone" /> Call Us
                </a>
              </div>
            </div>

            {/* Airport Contact Card */}
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-6 space-y-4">
              <h3 className="font-bold text-lg font-['Poppins']">Airport Lost & Found Contact</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <i className="fas fa-building text-blue-300 w-5 text-center" />
                  <span className="text-sm text-blue-100">{airport.fullName}</span>
                </div>
                <div className="flex items-center gap-3">
                  <i className="fas fa-tag text-blue-300 w-5 text-center" />
                  <span className="text-sm font-bold">{airport.iata} — {airport.city}</span>
                </div>
                {airport.phone && (
                  <div className="flex items-center gap-3">
                    <i className="fas fa-phone text-blue-300 w-5 text-center" />
                    <a href={`tel:${airport.phone.replace(/\s/g, '')}`} className="text-sm text-blue-200 hover:text-white transition-colors">{airport.phone}</a>
                  </div>
                )}
                {airport.email && (
                  <div className="flex items-center gap-3">
                    <i className="fas fa-envelope text-blue-300 w-5 text-center" />
                    <a href={`mailto:${airport.email}`} className="text-sm text-blue-200 hover:text-white transition-colors truncate">{airport.email}</a>
                  </div>
                )}
                {airport.partnerAddress && (
                  <div className="flex items-start gap-3">
                    <i className="fas fa-map-marker-alt text-blue-300 w-5 text-center mt-1" />
                    <span className="text-xs text-blue-100 leading-normal">
                      <strong>Local Partner Hub:</strong><br />
                      {airport.partnerAddress}
                    </span>
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <i className="fas fa-clock text-blue-300 w-5 text-center" />
                  <span className="text-sm text-blue-100">Items held for ~{airport.holdDays} days</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <main id="main-content">
        {/* Urgency warning */}
        <div className="bg-amber-500 text-slate-900 py-3 px-4 text-center">
          <p className="text-sm font-bold">
            ⏰ Items at {airport.name} are typically held for only {airport.holdDays} days before disposal. Act immediately.
          </p>
        </div>

        {/* How ParcelGo Helps */}
        <section className="section">
          <div className="container-lg">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <p className="section-label">How We Help</p>
                <h2 className="section-title mb-6">Can&apos;t Travel Back to {airport.city}?</h2>
                <p className="text-slate-600 leading-relaxed mb-4">
                  If you&apos;ve already left {airport.city} and cannot return to collect your lost item, ParcelGo Global acts as your officially authorized representative.
                </p>
                <div className="space-y-3 mb-8">
                  {[
                    `We contact ${airport.name} Lost & Found on your behalf`,
                    'We prepare and submit all required authorization documentation',
                    'We collect the item directly from the Lost & Found',
                    'We securely pack and ship it to your address worldwide',
                  ].map(step => (
                    <div key={step} className="flex items-start gap-3">
                      <i className="fas fa-check-circle text-blue-500 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-700 text-sm">{step}</span>
                    </div>
                  ))}
                </div>
                <a href={`https://wa.me/918976323555?text=I+lost+an+item+at+${encodeURIComponent(airport.name)}+(${airport.iata})`} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                  <i className="fab fa-whatsapp text-xl" /> Start Recovery Now
                </a>
              </div>

              {/* Common Items */}
              <div className="bg-slate-50 rounded-3xl p-8">
                <h3 className="font-bold text-slate-900 font-['Poppins'] mb-4 flex items-center gap-2">
                  <i className="fas fa-suitcase-rolling text-blue-600" />
                  Common Items Recovered from {airport.name}
                </h3>
                <ul className="grid grid-cols-2 gap-2">
                  {airport.commonItems.map(item => (
                    <li key={item} className="flex items-center gap-2 text-sm text-slate-700">
                      <i className="fas fa-check text-blue-500 text-[11px] flex-shrink-0" /> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ — static HTML for SEO */}
        {airport.faqs.length > 0 && (
          <section className="section-gray">
            <div className="container-lg">
              <div className="max-w-3xl mx-auto">
                <div className="text-center mb-10">
                  <p className="section-label">Questions Answered</p>
                  <h2 className="section-title">{airport.iata} Lost & Found — Common Questions</h2>
                </div>
                <div className="space-y-4">
                  <FaqAccordion items={airport.faqs} />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Connected Transit Hubs & Airports for SEO Crawl Matrix */}
        <section className="section bg-slate-50 border-t border-slate-200/60">
          <div className="container-lg">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
              <div>
                <p className="section-label">Global Network</p>
                <h2 className="text-2xl font-bold text-slate-900 font-['Poppins']">
                  Connected Airports &amp; Recovery Hubs
                </h2>
              </div>
              <Link href="/airports" className="text-blue-600 hover:text-blue-700 font-semibold text-sm mt-2 md:mt-0">
                Explore All 100 Global Airports →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {relatedAirports.map(a => (
                <Link key={a.slug} href={`/airports/${a.slug}`} className="airport-card flex items-start gap-4 group bg-white border border-slate-200/80 hover:border-blue-400 p-4 rounded-2xl transition-all">
                  <div className="flex-shrink-0">
                    <span className="text-xs font-bold px-2.5 py-1 rounded-lg inline-block bg-blue-100 text-blue-700">{a.iata}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-slate-900 font-['Poppins'] text-sm leading-snug group-hover:text-blue-600 transition-colors">{a.name}</h3>
                    <p className="text-xs text-slate-500 mt-0.5 truncate">{a.city}, {a.country}</p>
                  </div>
                  <i className="fas fa-arrow-right text-slate-300 text-xs flex-shrink-0 mt-1 group-hover:text-blue-500 transition-colors" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* NoBag Onward Luggage Cross-Link for Indian Arrival Gateways */}
        {['mumbai', 'delhi', 'bangalore', 'hyderabad'].includes(airport.slug) && (
          <section className="py-10 bg-white border-t border-slate-200/60">
            <div className="container-lg">
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-widest text-blue-700 mb-1">
                    NoBag by ParcelGo · Airport-to-Destination
                  </p>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 font-['Poppins'] mb-2">
                    Landing at {airport.name} and travelling onward?
                  </h2>
                  <p className="text-sm text-slate-600 max-w-2xl">
                    After collecting your luggage and clearing customs at {airport.city}, hand eligible bags to authorised ParcelGo staff for onward delivery to your destination city.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  {airport.slug === 'mumbai' && (
                    <>
                      <Link href="/nobag/mumbai-airport-to-ahmedabad-luggage-delivery" className="px-4 py-2.5 rounded-xl bg-[#071d49] text-white text-xs sm:text-sm font-bold hover:bg-[#0c2d67] transition-colors">
                        Mumbai → Ahmedabad
                      </Link>
                      <Link href="/nobag/mumbai-airport-to-pune-luggage-delivery" className="px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 text-xs sm:text-sm font-bold hover:border-blue-600 transition-colors">
                        Mumbai → Pune
                      </Link>
                    </>
                  )}
                  {airport.slug === 'delhi' && (
                    <>
                      <Link href="/nobag/delhi-airport-to-jaipur-luggage-delivery" className="px-4 py-2.5 rounded-xl bg-[#071d49] text-white text-xs sm:text-sm font-bold hover:bg-[#0c2d67] transition-colors">
                        Delhi → Jaipur
                      </Link>
                      <Link href="/nobag/delhi-airport-to-chandigarh-luggage-delivery" className="px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 text-xs sm:text-sm font-bold hover:border-blue-600 transition-colors">
                        Delhi → Chandigarh
                      </Link>
                    </>
                  )}
                  {airport.slug === 'bangalore' && (
                    <Link href="/nobag/bengaluru-airport-to-kochi-luggage-delivery" className="px-4 py-2.5 rounded-xl bg-[#071d49] text-white text-xs sm:text-sm font-bold hover:bg-[#0c2d67] transition-colors">
                      Bengaluru → Kochi
                    </Link>
                  )}
                  <Link href="/nobag" className="px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-900 text-xs sm:text-sm font-bold hover:border-blue-600 transition-colors">
                    Explore NoBag →
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* WhatsApp Emergency CTA */}
        <section className="bg-gradient-to-r from-[#075E54] via-[#128C7E] to-[#25D366] py-14">
          <div className="container-lg text-center text-white">
            <h2 className="text-2xl sm:text-3xl font-bold font-['Poppins'] mb-4">Lost Something at {airport.name}?</h2>
            <p className="text-emerald-100 mb-8 text-lg">WhatsApp us now — our team responds instantly and starts the recovery process immediately.</p>
            <a href={`https://wa.me/918976323555?text=I+lost+an+item+at+${encodeURIComponent(airport.name)}+(${airport.iata})&+I+need+urgent+assistance`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-white text-emerald-800 font-bold text-lg px-10 py-4 rounded-2xl shadow-xl hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-200">
              <i className="fab fa-whatsapp text-2xl text-[#25D366]" />
              WhatsApp: +91 89763 23555
            </a>
          </div>
        </section>
      </main>
    </>
  )
}


