import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { airports, getAirportBySlug } from '@/data/airports'
import { airlines } from '@/data/airlines'
import FaqAccordion from '@/components/FaqAccordion'

const AIRPORT_IMAGES: Record<string, string> = {
  mumbai: "/Mumbai Airport's Sculptural Lattice Terminal.png",
  delhi: '/ParcelGo_Delhi_Airport_8K.png',
  bangalore: '/ParcelGo_Bangalore_Airport_8K.png',
  hyderabad: '/ParcelGo_Hyderabad_Airport_8K.png',
  kolkata: '/ParcelGo_Kolkata_Airport_8K.png',
  chennai: '/ParcelGo_Chennai_Airport_8K.png',
  goa: '/ParcelGo_Goa_Airport_8K.png',
}

const FALLBACK_AIRPORT_IMAGES = [
  '/ParcelGo_Delhi_Airport_8K.png',
  '/ParcelGo_Bangalore_Airport_8K.png',
  '/ParcelGo_Hyderabad_Airport_8K.png',
  '/ParcelGo_Kolkata_Airport_8K.png',
  '/ParcelGo_Chennai_Airport_8K.png',
  '/ParcelGo_Goa_Airport_8K.png',
]

function getItemImage(label: string): string {
  const lower = label.toLowerCase()
  if (lower.includes('passport') || lower.includes('visa')) return '/common-items/passports.jpeg'
  if (lower.includes('laptop') || lower.includes('phone') || lower.includes('tablet') || lower.includes('electronic') || lower.includes('camera')) return '/common-items/laptops.jpeg'
  if (lower.includes('bag') || lower.includes('wallet') || lower.includes('cash') || lower.includes('luggage') || lower.includes('purse')) return '/common-items/handbags.jpeg'
  if (lower.includes('jewel') || lower.includes('watch') || lower.includes('ring')) return '/common-items/jewellery.jpeg'
  if (lower.includes('document') || lower.includes('certificate') || lower.includes('id')) return '/common-items/documents.jpeg'
  if (lower.includes('duty') || lower.includes('gift') || lower.includes('shopping')) return '/common-items/duty-free.jpeg'
  return '/common-items/handbags.jpeg'
}

// ✅ SSG — pre-render all airport pages at build time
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

  const heroImage = "/Mumbai Airport's Sculptural Lattice Terminal.png"

  // Find 6 connected / relevant airports in the same country or region for deep crawl equity
  const sameCountryAirports = airports.filter(a => a.slug !== airport.slug && a.country === airport.country)
  const sameRegionAirports = airports.filter(a => a.slug !== airport.slug && a.region === airport.region && a.country !== airport.country)
  const globalHubs = airports.filter(a => a.slug !== airport.slug && ['delhi', 'mumbai', 'singapore', 'dubai', 'london-heathrow', 'tokyo-haneda', 'new-york-jfk'].includes(a.slug))

  const relatedAirports = [...sameCountryAirports, ...sameRegionAirports, ...globalHubs]
    .filter((a, idx, arr) => arr.findIndex(x => x.slug === a.slug) === idx)
    .slice(0, 6)

  const hubAirlines = airlines.filter(al =>
    al.hubAirports.some(h => h.includes(`(${airport.iata})`))
  )
  const countryAirlines = airlines.filter(al => al.country === airport.country)
  const majorCarriers = airlines.filter(al =>
    ['emirates', 'qatar-airways', 'british-airways', 'lufthansa', 'air-india', 'indigo', 'singapore-airlines'].includes(al.slug)
  )
  const relatedAirlines = [...hubAirlines, ...countryAirlines, ...majorCarriers]
    .filter((al, idx, arr) => arr.findIndex(x => x.slug === al.slug) === idx)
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

      {/* ── HERO ── */}
      <section className="relative pt-16 min-h-[560px] sm:min-h-[620px] lg:min-h-[660px] flex flex-col overflow-hidden bg-[#e8f1fb]">
        <img
          src={heroImage}
          alt={`${airport.name} terminal`}
          fetchPriority="high"
          className="absolute top-16 inset-x-0 bottom-0 w-full h-[calc(100%-4rem)] object-cover object-right blur-[1px] scale-[1.01]"
        />

        <div className="w-full px-5 sm:px-10 lg:px-20 flex-1 flex flex-col justify-between relative z-10 py-10 sm:py-12">
          {/* Breadcrumb */}
          <div className="text-xs sm:text-sm text-[#0044cc] font-medium mb-4">
            <Link href="/" className="hover:underline">Home</Link>
            <span className="mx-2 text-slate-400">›</span>
            <Link href="/airports" className="hover:underline">Airport Lost &amp; Found</Link>
            <span className="mx-2 text-slate-400">›</span>
            <span className="text-[#04214d] font-semibold">{airport.name}</span>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center my-auto py-4">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 bg-white/95 border border-slate-300/80 text-xs font-semibold text-[#04214d] px-4 py-1.5 rounded-full mb-5 shadow-xs">
                <span className="font-bold">{airport.iata}</span>
                <span>· {airport.city}, {airport.country}</span>
              </div>
              <h1 className="font-['Poppins'] text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#04214d] leading-[1.1] tracking-tight mb-4">
                {airport.name}
                <br />
                Lost &amp; Found
              </h1>
              <div className="w-14 h-[3px] bg-[#ffd60a] rounded-full mb-5" />
              <p className="text-slate-700 text-sm sm:text-base max-w-lg mb-7 leading-relaxed">
                {airport.description}
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/918976323555?text=I+lost+an+item+at+${encodeURIComponent(airport.name)}+(${airport.iata})+and+need+help`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#0d8a4e] hover:bg-[#0a7140] text-white font-semibold text-sm px-6 py-3 rounded-lg transition-colors shadow-xs"
                >
                  <i className="fab fa-whatsapp text-base" /> WhatsApp for Immediate Help
                </a>
                <a
                  href="tel:+918976323555"
                  className="inline-flex items-center gap-2 bg-[#ffd60a] hover:bg-[#f5cb00] text-[#04214d] font-bold text-sm px-6 py-3 rounded-lg transition-colors shadow-xs"
                >
                  <i className="fas fa-phone text-xs" /> Call Us
                </a>
              </div>
            </div>

            {/* Airport Contact Card */}
            <div className="lg:col-span-5 bg-white rounded-2xl shadow-xl border border-slate-200/80 border-t-4 border-t-[#0044cc] p-6">
              <h3 className="font-bold text-base text-[#04214d] font-['Poppins'] mb-4 flex items-center gap-2">
                <i className="fas fa-plane text-[#0044cc] text-sm" />
                <span>Airport Lost &amp; Found Contact</span>
              </h3>
              <div className="divide-y divide-slate-100 text-sm">
                <div className="py-2.5 flex items-center gap-3">
                  <i className="fas fa-building text-[#0044cc] w-4 text-center flex-shrink-0" />
                  <span className="text-slate-700">{airport.fullName}</span>
                </div>
                <div className="py-2.5 flex items-center gap-3">
                  <i className="fas fa-tag text-[#0044cc] w-4 text-center flex-shrink-0" />
                  <span className="font-bold text-[#04214d]">{airport.iata} — {airport.city}</span>
                </div>
                {airport.phone && (
                  <div className="py-2.5 flex items-center gap-3">
                    <i className="fas fa-phone text-[#0044cc] w-4 text-center flex-shrink-0" />
                    <a href={`tel:${airport.phone.replace(/\s/g, '')}`} className="text-slate-700 hover:text-[#0044cc] transition-colors">
                      {airport.phone}
                    </a>
                  </div>
                )}
                {airport.email && (
                  <div className="py-2.5 flex items-center gap-3">
                    <i className="fas fa-envelope text-[#0044cc] w-4 text-center flex-shrink-0" />
                    <a href={`mailto:${airport.email}`} className="text-slate-700 hover:text-[#0044cc] transition-colors truncate">
                      {airport.email}
                    </a>
                  </div>
                )}
                {airport.partnerAddress && (
                  <div className="py-2.5 flex items-start gap-3">
                    <i className="fas fa-map-marker-alt text-[#0044cc] w-4 text-center flex-shrink-0 mt-1" />
                    <span className="text-xs text-slate-600 leading-normal">
                      <strong className="text-[#04214d]">Local Partner Hub:</strong> {airport.partnerAddress}
                    </span>
                  </div>
                )}
                <div className="py-2.5 flex items-center gap-3">
                  <i className="fas fa-clock text-[#0044cc] w-4 text-center flex-shrink-0" />
                  <span className="text-slate-700">Items held for ~{airport.holdDays} days</span>
                </div>
              </div>
            </div>
          </div>

          {/* Urgency Warning Strip */}
          <div className="mt-10 bg-[#fef3c7]/95 border border-[#f59e0b]/45 rounded-lg py-2.5 px-4 text-center shadow-xs">
            <p className="text-xs sm:text-sm font-medium text-[#04214d] flex items-center justify-center gap-2">
              <i className="far fa-clock text-[#b45309]" />
              <span>Items at {airport.name} are typically held for only {airport.holdDays} days before disposal. Act immediately.</span>
            </p>
          </div>
        </div>
      </section>

      <main id="main-content">
        {/* ── HOW WE HELP ── */}
        <section className="py-14 sm:py-16 bg-white">
          <div className="container-lg">
            <div className="mb-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0044cc] mb-2">How We Help</p>
              <div className="w-10 h-[3px] bg-[#ffd60a] rounded-full mb-3" />
              <h2 className="font-['Poppins'] text-2xl sm:text-3xl font-bold text-[#04214d] mb-2">
                Can&apos;t Travel Back to {airport.city}?
              </h2>
              <p className="text-slate-600 text-sm sm:text-base max-w-2xl">
                If you&apos;ve already left {airport.city} and cannot return to collect your lost item, ParcelGo Global acts as your officially authorized representative.
              </p>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 items-stretch mb-10">
              <div className="lg:col-span-6">
                <div className="rounded-2xl overflow-hidden shadow-md border border-slate-100 h-full min-h-[280px]">
                  <img
                    src="/01_Airport_Lost_Item_Recovery_8K.jpg.jpeg"
                    alt={`ParcelGo authorized representative at ${airport.name}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 bg-[#eff4fb] rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  {[
                    { icon: 'fas fa-plane-departure', text: `We contact ${airport.name} Lost & Found on your behalf` },
                    { icon: 'fas fa-file-signature', text: 'We prepare and submit all required authorization documentation' },
                    { icon: 'fas fa-box-open', text: 'We collect the item directly from the Lost & Found' },
                    { icon: 'fas fa-shipping-fast', text: 'We securely pack and ship it to your address worldwide' },
                  ].map(step => (
                    <div key={step.text} className="bg-white rounded-xl p-4 shadow-xs border border-slate-100 flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#0044cc] flex items-center justify-center flex-shrink-0 mt-0.5">
                        <i className={`${step.icon} text-xs`} />
                      </div>
                      <span className="text-slate-700 text-xs sm:text-[13px] font-medium leading-snug">{step.text}</span>
                    </div>
                  ))}
                </div>
                <div className="text-center">
                  <a
                    href={`https://wa.me/918976323555?text=I+lost+an+item+at+${encodeURIComponent(airport.name)}+(${airport.iata})`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#0d8a4e] hover:bg-[#0a7140] text-white font-semibold text-sm px-7 py-3 rounded-lg transition-colors shadow-xs"
                  >
                    <i className="fab fa-whatsapp text-base" /> Start Recovery Now
                  </a>
                </div>
              </div>
            </div>

            {/* Common Items Recovered */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 sm:p-8">
              <h3 className="font-bold text-base sm:text-lg text-[#04214d] font-['Poppins'] mb-6">
                Common Items Recovered from {airport.name}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
                {airport.commonItems.slice(0, 6).map(item => (
                  <div key={item} className="flex flex-col items-center">
                    <div className="w-24 h-24 rounded-xl overflow-hidden shadow-xs border border-slate-200/70 mb-2.5 bg-slate-100">
                      <img
                        src={getItemImage(item)}
                        alt={item}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="text-xs font-medium text-slate-700 leading-snug">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── FAQ ── */}
        {airport.faqs.length > 0 && (
          <section className="py-14 sm:py-16 bg-slate-50/60 border-t border-slate-100">
            <div className="container-lg">
              <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                <div className="lg:col-span-4">
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0044cc] mb-2">Questions Answered</p>
                  <h2 className="font-['Poppins'] text-2xl sm:text-3xl font-bold text-[#04214d] leading-tight mb-6">
                    {airport.iata} Lost &amp; Found — Common Questions
                  </h2>
                  <div className="rounded-2xl overflow-hidden shadow-xs border border-slate-200/70 hidden lg:block">
                    <img
                      src="/ParcelGo_Our_Story_Team_8K.jpg.jpeg"
                      alt="ParcelGo support specialist"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-52 object-cover"
                    />
                  </div>
                </div>
                <div className="lg:col-span-8 space-y-3">
                  <FaqAccordion items={airport.faqs} />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ── GLOBAL NETWORK / CONNECTED AIRPORTS ── */}
        <section className="py-14 sm:py-16 bg-white border-t border-slate-100">
          <div className="container-lg">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0044cc] mb-2">Global Network</p>
                <div className="w-10 h-[3px] bg-[#ffd60a] rounded-full mb-3" />
                <h2 className="text-2xl sm:text-3xl font-bold text-[#04214d] font-['Poppins']">
                  Connected Airports &amp; Recovery Hubs
                </h2>
              </div>
              <Link
                href="/airports"
                className="inline-flex items-center gap-2 border border-[#0044cc] text-[#0044cc] hover:bg-blue-50 font-semibold text-xs px-4 py-2.5 rounded-lg transition-colors self-start sm:self-auto"
              >
                Explore All 100 Global Airports <i className="fas fa-arrow-right text-[10px]" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {relatedAirports.map((a, idx) => {
                const thumb =
                  AIRPORT_IMAGES[a.slug] ||
                  FALLBACK_AIRPORT_IMAGES[idx % FALLBACK_AIRPORT_IMAGES.length]
                return (
                  <Link
                    key={a.slug}
                    href={`/airports/${a.slug}`}
                    className="bg-white rounded-xl border border-slate-200/80 overflow-hidden flex items-center gap-3.5 pr-4 hover:border-[#0044cc] hover:shadow-md transition-all group"
                  >
                    <div className="w-28 h-24 flex-shrink-0 overflow-hidden bg-slate-100">
                      <img
                        src={thumb}
                        alt={a.name}
                        loading="lazy"
                        decoding="async"
                        className={`w-full h-full object-cover ${a.slug === 'mumbai' ? 'object-right' : ''} group-hover:scale-105 transition-transform duration-300`}
                      />
                    </div>
                    <div className="flex-1 min-w-0 py-2">
                      <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-[#0044cc] mb-1">
                        {a.iata}
                      </span>
                      <h3 className="font-bold text-[#04214d] font-['Poppins'] text-sm leading-snug group-hover:text-[#0044cc] transition-colors truncate">
                        {a.name}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5 truncate">{a.city}, {a.country}</p>
                    </div>
                    <i className="fas fa-arrow-right text-[#0044cc] text-xs flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                )
              })}
            </div>

            {relatedAirlines.length > 0 && (
              <div className="mt-10 pt-8 border-t border-slate-200/70">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <h3 className="text-lg sm:text-xl font-bold text-[#04214d] font-['Poppins']">
                    Airline Baggage Desks at {airport.name} ({airport.iata})
                  </h3>
                  <Link href="/airlines" className="text-xs font-semibold text-[#0044cc] hover:underline">
                    All {airlines.length} airlines →
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                  {relatedAirlines.map(al => (
                    <Link
                      key={al.slug}
                      href={`/airlines/${al.slug}`}
                      className="px-4 py-3.5 rounded-xl border border-slate-200/80 hover:border-[#0044cc] hover:bg-blue-50/40 transition-all flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="font-bold text-sm text-[#04214d] truncate">
                          {al.name} ({al.iata})
                        </div>
                        <div className="text-xs text-slate-500 truncate">
                          {al.baggageSystem} PIR · Lost Baggage Guide
                        </div>
                      </div>
                      <i className="fas fa-arrow-right text-[#0044cc] text-xs shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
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

        {/* ── BOTTOM WHATSAPP EMERGENCY CTA ── */}
        <section className="py-12 sm:py-16 bg-slate-50">
          <div className="container-lg">
            <div className="relative rounded-3xl overflow-hidden bg-[#04214d] text-white shadow-xl">
              <img
                src="/ParcelGo_Mumbai_Recovery_Banner_8K.png"
                alt={`Lost item recovery at ${airport.name}`}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover object-right-top"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(90deg, #04214d 0%, #04214d 36%, rgba(4, 33, 77, 0.85) 52%, rgba(4, 33, 77, 0.15) 75%, rgba(4, 33, 77, 0) 100%)',
                }}
              />
              <div className="relative z-10 p-8 sm:p-12 lg:p-14 max-w-xl">
                <h2 className="text-2xl sm:text-3xl font-bold font-['Poppins'] mb-3">
                  Lost Something at {airport.name}?
                </h2>
                <div className="w-10 h-[3px] bg-[#ffd60a] rounded-full mb-4" />
                <p className="text-slate-200 mb-7 text-sm sm:text-base leading-relaxed">
                  WhatsApp us now — our team responds instantly and starts the recovery process immediately.
                </p>
                <a
                  href={`https://wa.me/918976323555?text=I+lost+an+item+at+${encodeURIComponent(airport.name)}+(${airport.iata})&+I+need+urgent+assistance`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-[#0d8a4e] hover:bg-[#0a7140] text-white font-semibold text-sm px-6 py-3.5 rounded-lg transition-colors shadow-xs"
                >
                  <i className="fab fa-whatsapp text-base" />
                  <span>WhatsApp: +91 89763 23555</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
