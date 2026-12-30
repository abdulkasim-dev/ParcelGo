import type { Metadata } from 'next'
import Link from 'next/link'
import { airports, indianAirports, internationalAirports } from '@/data/airports'
import FaqAccordion from '@/components/FaqAccordion'
export const metadata: Metadata = {
  title: 'Airport Lost & Found Recovery India | Mumbai, Delhi, Dubai | ParcelGo Global',
  description: 'Lost your belongings at Mumbai, Delhi, Bangalore, or Dubai airport? ParcelGo Global recovers & delivers lost items worldwide. WhatsApp +91 89763 23555 — 24/7.',
  alternates: { canonical: 'https://www.parcelgoglobal.com/' },
  openGraph: {
    title: 'Airport Lost & Found Recovery India | ParcelGo Global',
    description: 'Lost something at the airport? ParcelGo Global recovers & delivers lost items worldwide.',
    url: 'https://www.parcelgoglobal.com/',
  },
}

const homeJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://www.parcelgoglobal.com/#website',
      url: 'https://www.parcelgoglobal.com/',
      name: 'ParcelGo Global',
      description: 'Airport lost item recovery and international express delivery from India.',
    },
    {
      '@type': 'Organization',
      '@id': 'https://www.parcelgoglobal.com/#organization',
      name: 'ParcelGo Global',
      url: 'https://www.parcelgoglobal.com/',
      logo: 'https://www.parcelgoglobal.com/logo.svg',
      email: 'corporate@parcelgoglobal.com',
      telephone: '+91-89763-23555',
      address: { '@type': 'PostalAddress', streetAddress: '26, Horniman Circle Chambers, SA Brelvi Road, Fort', addressLocality: 'Mumbai', addressRegion: 'Maharashtra', postalCode: '400001', addressCountry: 'IN' },
      sameAs: ['https://www.linkedin.com/company/parcelgo-india', 'https://mobile.x.com/parcelgoindia'],
      aggregateRating: { '@type': 'AggregateRating', ratingValue: '4.9', reviewCount: '750', bestRating: '5', worstRating: '1' },
    },
    {
      '@type': 'LocalBusiness',
      name: 'ParcelGo Global',
      url: 'https://www.parcelgoglobal.com/',
      image: 'https://www.parcelgoglobal.com/og-image.png',
      telephone: '+91-89763-23555',
      address: { '@type': 'PostalAddress', streetAddress: '26, Horniman Circle Chambers, SA Brelvi Road, Fort', addressLocality: 'Mumbai', addressRegion: 'Maharashtra', postalCode: '400001', addressCountry: 'IN' },
      openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'], opens: '08:00', closes: '21:00' },
    },
    {
      '@type': 'HowTo',
      name: 'How to Recover a Lost Item from an Airport Using ParcelGo Global',
      step: [
        { '@type': 'HowToStep', position: 1, name: 'Report to Airport', text: "Report your lost item to the airport's Lost & Found department immediately." },
        { '@type': 'HowToStep', position: 2, name: 'Contact ParcelGo', text: 'WhatsApp ParcelGo Global at +91 89763 23555 with the airport name and item description.' },
        { '@type': 'HowToStep', position: 3, name: 'Authorized Collection', text: 'ParcelGo acts as your authorized agent and collects the item from the airport Lost & Found.' },
        { '@type': 'HowToStep', position: 4, name: 'Doorstep Delivery', text: 'Your item is professionally packed and shipped to your address anywhere in India or worldwide.' },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        { '@type': 'Question', name: 'Does the airport send lost items to passengers?', acceptedAnswer: { '@type': 'Answer', text: 'No. Airports in India and internationally do NOT courier lost items to passengers. Items must be collected in person or via an authorized representative. ParcelGo Global provides this service.' } },
        { '@type': 'Question', name: 'How long do Indian airports hold lost items?', acceptedAnswer: { '@type': 'Answer', text: 'Most Indian airports hold unclaimed lost items for 60–90 days, after which they may be auctioned or destroyed. Act immediately — do not wait.' } },
        { '@type': 'Question', name: 'Can someone collect my lost item from the airport?', acceptedAnswer: { '@type': 'Answer', text: "Yes. Most airports allow an authorized representative to collect with a signed authorization letter, a copy of your ID, and the representative's valid ID. ParcelGo Global specializes in this service." } },
      ],
    },
  ],
}

const STATS = [
  { icon: 'fas fa-plane-departure', value: '17', label: 'Airports Covered' },
  { icon: 'fas fa-globe', value: '50+', label: 'Countries Served' },
  { icon: 'fab fa-whatsapp', value: '24/7', label: 'WhatsApp Support' },
  { icon: 'fas fa-award', value: '95 Years', label: 'Logistics Expertise' },
]

const SERVICES = [
  {
    icon: 'fas fa-suitcase-rolling',
    image: '/ParcelGo_Airport_Lost_Item_Recovery_8K.jpg.jpeg',
    title: 'Airport Lost Item Recovery',
    desc: 'We act as your authorized agent — collecting lost items from 17 airports across India and the world, and shipping them directly to you.',
    link: '/airports',
    linkLabel: 'View Airports',
  },
  {
    icon: 'fas fa-shipping-fast',
    image: '/ParcelGo_Customised_Express_Delivery_8K.jpg.jpeg',
    title: 'Customised Express Delivery',
    desc: 'Domestic and international express delivery solutions designed to meet your specific timeline and budget requirements.',
    link: '/services',
    linkLabel: 'Learn More',
  },
  {
    icon: 'fas fa-industry',
    image: '/ParcelGo_B2B_Manufacturing_Logistics_8K.jpg.jpeg',
    title: 'B2B & Manufacturing Logistics',
    desc: 'Large-scale manufacturing and export-driven customers seeking a solution-driven logistics service provider.',
    link: '/services',
    linkLabel: 'Learn More',
  },
  {
    icon: 'fas fa-mobile-alt',
    image: '/ParcelGo_Retail_Last_Mile_Delivery_8K.jpg.jpeg',
    title: 'Retail Last Mile Delivery',
    desc: 'Modern AI-led app and portal for retail last-mile delivery solutions with real-time tracking.',
    link: '/services',
    linkLabel: 'Learn More',
  },
]

const AEO_FAQS = [
  { q: 'Does the airport send lost items to passengers?', a: 'No. Airports in India and internationally do NOT courier lost items. You must collect in person or via an authorized representative. ParcelGo acts as that representative.' },
  { q: 'How long do Indian airports hold lost items?', a: 'Most Indian airports hold items for 60–90 days. Mumbai and Delhi typically hold for 90 days. After this they may be auctioned or destroyed — act immediately.' },
  { q: 'Can someone collect my lost item from the airport?', a: "Yes. Most airports allow collection via an authorized representative with a signed letter, your ID copy, and the representative's valid ID. ParcelGo Global handles all of this." },
]

export default function HomePage() {
  return (
    <>
      {/* JSON-LD Schema — server rendered */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }} />

      {/* ── HERO ── */}
      <section className="relative pt-16 min-h-[480px] sm:min-h-[560px] lg:min-h-[620px] flex items-center overflow-hidden bg-[#04214d]">
        <img
          src="/Airport Terminal Panorama with Navy Suitcase.png"
          alt="Airport terminal panorama with navy suitcase"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-[75%_65%] sm:object-[right_65%]"
        />
        <div className="absolute inset-0 bg-slate-950/55 lg:bg-transparent pointer-events-none" />

        <div className="w-full px-5 sm:px-10 lg:px-20 relative z-10 py-10 sm:py-14 lg:py-16">
          <div className="max-w-xl mr-auto text-left text-white">
            <div className="inline-flex flex-wrap items-center gap-2 text-xs sm:text-sm mb-5 sm:mb-7">
              <span className="w-5 h-5 rounded-full bg-rose-500/20 border border-rose-400/30 flex items-center justify-center text-rose-400 text-[10px]">
                <i className="fas fa-shield-alt" />
              </span>
              <span className="text-slate-200 font-medium">Travel Assure:</span>
              <Link href="/membership" className="text-[#ffd60a] hover:text-yellow-300 underline underline-offset-4 font-semibold">
                Get Year-Round Travel Protection
              </Link>
            </div>
            <h1 className="font-['Poppins'] text-3xl sm:text-5xl lg:text-[54px] font-bold leading-[1.1] sm:leading-[1.06] tracking-tight mb-4 sm:mb-5">
              Lost Something at
              <br />
              the Airport?
              <br />
              <span className="text-[#ffd60a]">We&apos;ll Get It Back.</span>
            </h1>
            <p className="text-sm sm:text-[15px] text-slate-200 max-w-[440px] mb-6 sm:mb-8 leading-relaxed">
              ParcelGo Global acts as your authorized agent — collecting lost items from 17 airports across India and the world, and shipping them directly to you.
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-3.5">
              <a
                href="https://wa.me/918976323555?text=I+lost+an+item+at+the+airport+and+need+help"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 bg-[#16c25b] hover:bg-[#14ae51] text-white font-semibold text-sm px-6 py-3.5 rounded-lg transition-colors shadow-sm"
              >
                <i className="fab fa-whatsapp text-base" /> WhatsApp Us Now
              </a>
              <Link
                href="/airports"
                className="inline-flex items-center justify-center rounded-lg bg-[#0d2240]/80 hover:bg-[#0d2240] border border-white/25 text-white font-semibold text-sm px-6 py-3.5 backdrop-blur-sm transition-colors"
              >
                View All Airports
              </Link>
              <Link
                href="/nobag"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#ffd60a] hover:bg-[#f5cb00] text-[#04214d] font-bold text-sm px-6 py-3.5 transition-colors shadow-sm"
              >
                <i className="fas fa-suitcase-rolling text-sm" /> Travel Hands-Free (NoBag)
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUST STRIP ── */}
      <section className="bg-[#eff4fb] border-b border-slate-200/80 py-5 sm:py-6">
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:divide-x md:divide-slate-300/60">
            {STATS.map(s => (
              <div key={s.label} className="flex items-center justify-start gap-3 md:px-6 md:first:pl-0">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white border border-blue-100 shadow-xs flex items-center justify-center flex-shrink-0">
                  <i className={`${s.icon} text-[#0044cc] text-xs sm:text-sm`} />
                </div>
                <div className="min-w-0">
                  <p className="text-base sm:text-xl font-bold text-[#04214d] leading-tight">{s.value}</p>
                  <p className="text-[11px] sm:text-xs text-slate-600 font-medium truncate">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHO WE ARE ── */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0044cc] mb-3">WHO WE ARE</p>
              <h2 className="font-['Poppins'] text-2xl sm:text-3xl lg:text-4xl font-bold text-[#04214d] leading-tight mb-5 sm:mb-6">
                International &amp; Domestic Express Delivery Company
              </h2>
              <p className="text-slate-600 text-sm sm:text-[15px] leading-relaxed mb-4">
                ParcelGo Global is an international and domestic express delivery company, backed by founders with about a century of experience in the logistics sector. We stand as a testament to enduring excellence, bringing unparalleled expertise to the modern express delivery landscape.
              </p>
              <p className="text-slate-600 text-sm sm:text-[15px] leading-relaxed mb-7 sm:mb-8">
                We strive to partner with businesses looking to trade across geographies, revolutionizing global logistics through innovative, customized solutions that empower seamless international commerce.
              </p>
              <Link href="/about" className="inline-flex items-center gap-2 bg-[#0044cc] hover:bg-[#0036a3] text-white font-semibold text-sm px-6 py-3 rounded-lg transition-colors shadow-sm">
                Learn About Us <i className="fas fa-arrow-right text-xs" />
              </Link>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl overflow-hidden shadow-md mb-5 border border-slate-100">
                <img
                  src="/Freighter Loading at Sunset.png"
                  alt="Freighter aircraft loading cargo at sunset"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-48 sm:h-64 object-cover"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: 'fas fa-globe-americas', title: 'Global Reach', desc: 'Expanding presence across major international transit hubs' },
                  { icon: 'fas fa-cogs', title: 'Custom Solutions', desc: 'Tailored express delivery solutions for every business need' },
                  { icon: 'fas fa-mobile-alt', title: 'AI Technology', desc: 'Modern AI-led apps and portals for seamless experience' },
                  { icon: 'fas fa-handshake', title: 'Strategic Partnerships', desc: 'Empowering local partners to serve SMBs across India' },
                ].map(f => (
                  <div key={f.title} className="bg-[#f8fafc] rounded-xl border border-slate-200/80 p-4 sm:p-5 flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-lg bg-[#e8f0fe] flex items-center justify-center flex-shrink-0">
                      <i className={`${f.icon} text-[#0044cc] text-sm`} />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#04214d] mb-1 text-sm">{f.title}</h4>
                      <p className="text-xs text-slate-500 leading-relaxed">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#f8fafc] border-t border-slate-100">
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0044cc] mb-2">WHAT WE DO</p>
              <h2 className="font-['Poppins'] text-2xl sm:text-3xl lg:text-4xl font-bold text-[#04214d] mb-0">Our Services</h2>
            </div>
            <p className="text-sm text-slate-500 max-w-md">
              Four strategic pillars driving ParcelGo Global&apos;s expansion across India and internationally.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {SERVICES.map(s => (
              <div key={s.title} className="bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-lg transition-all duration-300 overflow-hidden group flex flex-col">
                <div className="h-44 overflow-hidden bg-slate-100">
                  <img
                    src={s.image}
                    alt={s.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <div className="w-8 h-8 rounded-lg bg-[#e8f0fe] text-[#0044cc] flex items-center justify-center mb-3">
                    <i className={`${s.icon} text-sm`} />
                  </div>
                  <h3 className="font-bold text-[#04214d] mb-2 text-base leading-snug">{s.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mb-4 flex-1">{s.desc}</p>
                  <Link href={s.link} className="text-xs sm:text-sm font-semibold text-[#0044cc] hover:text-[#0036a3] underline underline-offset-4 transition-colors inline-flex items-center gap-1">
                    {s.linkLabel} <i className="fas fa-arrow-right text-[10px]" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── AIRPORT COVERAGE GRID ── */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#f1f5f9]">
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-8 items-center mb-10 sm:mb-12">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0044cc] mb-2">LOST &amp; FOUND COVERAGE</p>
              <h2 className="font-['Poppins'] text-2xl sm:text-3xl lg:text-4xl font-bold text-[#04214d] mb-3">17 Airports. One Trusted Service.</h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mb-6">
                Mumbai · Delhi · Bangalore · Hyderabad · Chennai · Kolkata · Goa · Pune · Kochi · Ahmedabad — and 7 international airports
              </p>
              <Link href="/airports" className="inline-flex items-center gap-2 bg-[#0044cc] hover:bg-[#0036a3] text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-colors">
                <i className="fas fa-plane text-xs" /> View All 17 Airports
              </Link>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden shadow-md border border-slate-200/70">
                <img
                  src="/ParcelGo_Airport_Coverage_Photo_8K.jpg.jpeg"
                  alt="ParcelGo airport lost and found coverage across 17 airports"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-48 sm:h-60 object-cover"
                />
              </div>
            </div>
          </div>

          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4 flex items-center gap-2"><span>✈️</span> Indian Airports</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {indianAirports.map(a => (
                <Link
                  key={a.slug}
                  href={`/airports/${a.slug}`}
                  className={`rounded-xl border p-3 sm:p-4 transition-all hover:shadow-md group bg-white ${a.iata === 'DEL' ? 'border-blue-400 ring-1 ring-blue-200 bg-blue-50/30' : 'border-slate-200 hover:border-blue-300'}`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#0044cc]">{a.iata}</span>
                    <i className="fas fa-chevron-right text-[10px] text-slate-300 group-hover:text-[#0044cc] transition-colors" />
                  </div>
                  <p className="font-bold text-[#04214d] text-sm">{a.city}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5 truncate">{a.fullName}</p>
                </Link>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4 flex items-center gap-2"><span>🌐</span> International Airports</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {internationalAirports.map(a => (
                <Link
                  key={a.slug}
                  href={`/airports/${a.slug}`}
                  className="rounded-xl border border-slate-200 hover:border-blue-300 bg-white p-3 sm:p-4 transition-all hover:shadow-md group"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#0044cc]">{a.iata}</span>
                    <i className="fas fa-chevron-right text-[10px] text-slate-300 group-hover:text-[#0044cc] transition-colors" />
                  </div>
                  <p className="font-bold text-[#04214d] text-sm">{a.city}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5 truncate">{a.country}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ (Interactive — Client Component) ── */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-4">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0044cc] mb-2">QUICK ANSWERS</p>
              <h2 className="font-['Poppins'] text-2xl sm:text-3xl lg:text-4xl font-bold text-[#04214d] leading-tight mb-5 sm:mb-6">
                Common<br className="hidden lg:inline" /> Questions
              </h2>
              <Link href="/faq" className="inline-flex items-center gap-2 bg-[#ffd60a] hover:bg-[#f5cb00] text-[#04214d] font-bold text-sm px-6 py-3 rounded-lg transition-colors shadow-xs">
                See All 12 Questions <i className="fas fa-arrow-right text-xs" />
              </Link>
            </div>
            <div className="lg:col-span-8 space-y-4">
              <FaqAccordion items={AEO_FAQS} />
            </div>
          </div>
        </div>
      </section>

      {/* ── YOUTUBE FEATURE VIDEO ── */}
      <section className="py-12 sm:py-16 bg-[#f4f7fb]">
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-8 lg:p-10 shadow-sm">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-5">
                <div className="inline-flex items-center gap-2 text-rose-600 text-[11px] font-bold uppercase tracking-wider mb-3">
                  <span className="w-2 h-2 rounded-full bg-rose-600 inline-block" /> AS SEEN ON YOUTUBE
                </div>
                <h2 className="font-['Poppins'] text-xl sm:text-2xl lg:text-3xl font-bold text-[#04214d] leading-tight mb-4">
                  Lost Laptop &amp; iPad Recovered from Delhi Airport to the UK
                </h2>
                <p className="text-slate-600 text-sm leading-relaxed mb-5">
                  Watch the full story of how we recovered a traveler&apos;s laptop, iPad, and critical travel documents left behind at Delhi Airport, and delivered them safely right to her doorstep in the United Kingdom.
                </p>
                <div className="flex flex-col gap-3 text-xs sm:text-sm text-slate-600 mb-6">
                  <div className="flex items-start gap-2.5">
                    <i className="fas fa-check-circle text-[#16c25b] mt-0.5" />
                    <span><strong className="text-[#04214d]">Secure Custody:</strong> Official representation at the airport&apos;s Lost &amp; Found office.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <i className="fas fa-check-circle text-[#16c25b] mt-0.5" />
                    <span><strong className="text-[#04214d]">Global Shipping:</strong> Professional packaging &amp; express customs delivery to the UK.</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <i className="fas fa-check-circle text-[#16c25b] mt-0.5" />
                    <span><strong className="text-[#04214d]">Zero Hassle:</strong> End-to-end management so the customer didn&apos;t have to travel back.</span>
                  </div>
                </div>
                <a
                  href="https://wa.me/918976323555?text=I+saw+your+Delhi+Airport+video+and+need+help+recovering+my+item"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center sm:justify-start gap-2 bg-[#16c25b] hover:bg-[#14ae51] text-white font-semibold text-sm px-6 py-3 rounded-lg transition-colors shadow-xs w-full sm:w-auto"
                >
                  <i className="fab fa-whatsapp text-base" /> Recovery Lost Item
                </a>
              </div>
              <div className="lg:col-span-7">
                <div className="relative aspect-video rounded-2xl overflow-hidden shadow-lg bg-slate-950 border border-slate-200">
                  <iframe
                    className="absolute inset-0 w-full h-full border-0"
                    src="https://www.youtube.com/embed/nI_uuwaEjqs?autoplay=0&rel=0"
                    title="Delhi Airport Lost &amp; Found Recovery Story | ParcelGo Global"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#eff4fb]">
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8">
          <div className="mb-8 sm:mb-10">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0044cc] mb-2">WHAT OUR CLIENTS SAY</p>
            <h2 className="font-['Poppins'] text-2xl sm:text-3xl lg:text-4xl font-bold text-[#04214d] mb-2">Real Experiences from Satisfied Customers</h2>
            <p className="text-slate-600 text-sm sm:text-base">Trusted by professionals, businesses, and travelers across India and globally.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mb-8 sm:mb-10">
            {[
              { text: '“Thank you ParcelGo for ensuring our Thepla packets reach the client well in time for their international flight. We would definitely recommend you for time-sensitive deliveries.”', name: 'Hardik R Chandiwala', role: 'Franchise, Thepla Junction' },
              { text: '“I needed to ship my laptop to Noida urgently. A senior industry colleague recommended ParcelGo. The service was prompt, professional, and the laptop reached my doorstep in under 24 hours.”', name: 'Gagan Sharma', role: 'Country Head — Air Mauritius' },
              { text: '“We needed to send 472 kgs of toys to Ahmedabad from Mumbai just 2 days before — and it was delivered in half a day. Thanks to him!”', name: 'Satisfied Customer', role: 'Bulk Shipment Client' },
              { text: '“I had an amazing experience with ParcelGo. With just a single call, they took complete responsibility for my parcel, from packing to delivery, without requiring my involvement at any stage.”', name: 'Himanshu', role: 'Mumbai to Jaipur Delivery' },
              { text: '“ParcelGo repackaged my brother-in-law’s artefacts smartly and managed to save us around 15% on courier costs while ensuring smooth and reliable delivery to the US.”', name: 'Sonesh N. Dedhia', role: 'International Shipping Client' },
            ].map((t, i) => (
              <div key={i} className={`bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs flex flex-col ${i === 2 ? 'sm:col-span-2 lg:col-span-1' : ''}`}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-full bg-[#e8f0fe] text-[#0044cc] flex items-center justify-center font-bold text-sm flex-shrink-0">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="font-bold text-[#04214d] text-sm">{t.name}</p>
                    <p className="text-[11px] text-slate-500">{t.role}</p>
                  </div>
                </div>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4 flex-1">{t.text}</p>
                <div className="text-amber-400 text-xs tracking-wider">★★★★★</div>
              </div>
            ))}
          </div>
          <div className="bg-[#04214d] rounded-2xl py-6 sm:py-8 px-6 grid grid-cols-1 sm:grid-cols-3 gap-6 text-white text-center divide-y sm:divide-y-0 sm:divide-x divide-white/15">
            {[['99%', 'Customer Satisfaction'], ['750+', 'Happy Clients'], ['24hr', 'Delivery Available']].map(([v, l]) => (
              <div key={l} className="pt-4 sm:pt-0 first:pt-0 px-2">
                <p className="font-['Poppins'] text-3xl sm:text-4xl font-bold mb-1">{v}</p>
                <p className="text-slate-300 text-xs sm:text-sm">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRAVEL ASSURE & PARTNERSHIP SPLIT CARDS ── */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 space-y-6">
          {/* Travel Assure Card */}
          <div className="grid lg:grid-cols-12 rounded-2xl overflow-hidden bg-[#e9f0fb] border border-blue-100">
            <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0044cc] mb-2">TRAVEL ASSURE</p>
              <h3 className="font-['Poppins'] text-2xl sm:text-3xl font-bold text-[#04214d] mb-4">
                A Gift That Travels With Them
              </h3>
              <p className="text-slate-600 mb-6 sm:mb-7 leading-relaxed text-sm sm:text-[15px]">
                Gift your loved ones a year of complete travel protection. A membership that covers all travel logistics — Lost &amp; Found recovery, Air Express delivery, door-to-door baggage collection — activations are instant.
              </p>
              <div>
                <Link
                  href="/membership?ref=home_cta"
                  className="bg-[#ffd60a] hover:bg-[#f5cb00] text-[#04214d] px-6 py-3 rounded-lg font-bold text-sm transition-colors inline-flex items-center gap-2 shadow-xs"
                >
                  Gift a Travel Membership <i className="fas fa-arrow-right text-xs" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6 h-56 sm:h-72 lg:h-auto lg:min-h-[280px]">
              <img
                src="/ParcelGo_Travel_Assure_8K.jpg.jpeg"
                alt="ParcelGo Travel Assure annual travel protection membership"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* NoBag Luggage Delivery Card */}
          <div className="grid lg:grid-cols-12 rounded-2xl overflow-hidden bg-[#f8fafc] border border-slate-200/80">
            <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0044cc] mb-2">NOBAG LUGGAGE DELIVERY</p>
              <h3 className="font-['Poppins'] text-2xl sm:text-3xl font-bold text-[#04214d] mb-4">
                Travel Hands-Free. Skip Airport Baggage Queues.
              </h3>
              <p className="text-slate-600 mb-6 sm:mb-7 leading-relaxed text-sm sm:text-[15px]">
                Flying into India? Let ParcelGo collect your luggage at arrivals or your doorstep and deliver it straight to your destination via Surface or Air Express — so you travel light without extra airline baggage fees.
              </p>
              <div>
                <Link
                  href="/nobag"
                  className="bg-[#04214d] hover:bg-[#0044cc] text-white px-6 py-3 rounded-lg font-bold text-sm transition-colors inline-flex items-center gap-2 shadow-xs"
                >
                  Book NoBag Luggage Delivery <i className="fas fa-arrow-right text-xs" />
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6 h-56 sm:h-72 lg:h-auto lg:min-h-[280px]">
              <img
                src="/01_Airport_Lost_Item_Recovery_8K.jpg.jpeg"
                alt="ParcelGo NoBag hands-free luggage delivery"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Partnership Card */}
          <div className="grid lg:grid-cols-12 rounded-2xl overflow-hidden bg-[#f1f5f9] border border-slate-200/80">
            <div className="lg:col-span-6 h-56 sm:h-72 lg:h-auto lg:min-h-[280px] order-2 lg:order-1">
              <img
                src="/ParcelGo_Partnership_8K.jpg.jpeg"
                alt="ParcelGo Global airport, airline, and hotel partnerships"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center order-1 lg:order-2">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0044cc] mb-2">PARTNERSHIP</p>
              <h3 className="font-['Poppins'] text-2xl sm:text-3xl font-bold text-[#04214d] mb-3">
                Airport? Airline? Hotel?
              </h3>
              <p className="text-slate-600 mb-6 sm:mb-7 leading-relaxed text-sm sm:text-[15px]">
                Join forward-thinking airports and hospitality groups improving how lost belongings are returned to travelers.
              </p>
              <div>
                <Link href="/partner-with-us" className="bg-[#0044cc] hover:bg-[#0036a3] text-white font-semibold text-sm px-6 py-3 rounded-lg inline-flex items-center gap-2 transition-colors shadow-xs">
                  Become a Partner <i className="fas fa-arrow-right text-xs" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT CTA STRIP ── */}
      <section className="bg-[#04214d] py-10 sm:py-12">
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-white text-center md:text-left">
            <div>
              <h2 className="font-['Poppins'] text-2xl sm:text-3xl font-bold mb-1.5">Ready to Ship or Need Help?</h2>
              <p className="text-slate-300 text-xs sm:text-sm"><i className="fas fa-clock mr-2 text-slate-400" />Mon–Sat 8AM–9PM IST · WhatsApp support 24/7</p>
            </div>
            <div className="flex flex-col sm:flex-row flex-wrap justify-center md:justify-end gap-3.5 w-full md:w-auto">
              <a href="https://wa.me/918976323555?text=Hello%2C%20I%20need%20help%20with%20a%20lost%20item%20or%20shipment" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-[#16c25b] hover:bg-[#14ae51] text-white font-semibold text-sm px-6 py-3 rounded-lg transition-colors">
                <i className="fab fa-whatsapp text-base" /> WhatsApp Now
              </a>
              <Link href="/contact" className="inline-flex items-center justify-center gap-2 bg-[#0d2240] hover:bg-[#142d52] border border-white/20 text-white font-semibold text-sm px-6 py-3 rounded-lg transition-colors">
                <i className="fas fa-envelope text-xs" /> Contact Page
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
