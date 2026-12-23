import type { Metadata } from 'next'
import Link from 'next/link'
import { indianAirports, internationalAirports } from '@/data/airports'

export const metadata: Metadata = {
  title: 'Airport Lost Item Recovery — Top 100 Global Airports | ParcelGo Global',
  description: 'Lost an item at the airport? ParcelGo Global recovers lost belongings from the top 100 airports worldwide across 40+ countries — and delivers them to you worldwide. WhatsApp 24/7.',
  alternates: { canonical: 'https://www.parcelgoglobal.com/airports' },
  openGraph: { url: 'https://www.parcelgoglobal.com/airports' },
}

const hubJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Airport Lost Item Recovery & Worldwide Delivery',
  url: 'https://www.parcelgoglobal.com/airports',
  description: 'ParcelGo Global collects lost items from 100 top airports across India and worldwide, and delivers them to passengers anywhere in the world.',
  provider: { '@type': 'Organization', name: 'ParcelGo Global', url: 'https://www.parcelgoglobal.com/', telephone: '+91-89763-23555' },
  areaServed: [...indianAirports, ...internationalAirports].map(a => a.city),
}

const STEPS = [
  { num: '1', title: 'Contact Airport', desc: 'Report the item to the airport Lost & Found. Get a claim or item reference number if possible.' },
  { num: '2', title: 'WhatsApp ParcelGo', desc: 'Send us your airport name, item description, and any reference. We verify internally.' },
  { num: '3', title: 'Collection Coordinated', desc: 'ParcelGo acts as your authorized representative and collects the item from the Lost & Found.' },
  { num: '4', title: 'Delivered To Your Door', desc: 'Your item is securely packed and shipped to your address anywhere in the world.' },
]

export default function AirportsHubPage() {
  const northAmericaAirports = internationalAirports.filter(a => ['USA', 'Canada', 'Mexico'].includes(a.country))
  const europeAirports = internationalAirports.filter(a => ['United Kingdom', 'France', 'Germany', 'Netherlands', 'Spain', 'Italy', 'Switzerland', 'Ireland', 'Turkey', 'Belgium', 'Austria', 'Portugal', 'Greece', 'Denmark', 'Norway', 'Sweden', 'Finland', 'Poland', 'Czech Republic', 'Hungary'].includes(a.country))
  const middleEastAirports = internationalAirports.filter(a => ['UAE', 'Qatar', 'Saudi Arabia', 'Oman', 'Bahrain', 'Kuwait', 'Jordan', 'Egypt'].includes(a.country))
  const apacAirports = internationalAirports.filter(a => ['Singapore', 'Japan', 'Hong Kong', 'Thailand', 'South Korea', 'China', 'Malaysia', 'Australia', 'New Zealand', 'Vietnam', 'Indonesia', 'Philippines', 'Taiwan'].includes(a.country))
  const otherAirports = internationalAirports.filter(a =>
    !northAmericaAirports.includes(a) &&
    !europeAirports.includes(a) &&
    !middleEastAirports.includes(a) &&
    !apacAirports.includes(a)
  )

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hubJsonLd) }} />

      {/* ── HERO ── */}
      <section className="relative pt-16 min-h-[480px] sm:min-h-[540px] lg:min-h-[580px] flex items-center overflow-hidden bg-[#04214d]">
        <img
          src="/Sunlit Cargo Aircraft at Modern Airport.png"
          alt="Top 100 global airport network"
          fetchPriority="high"
          className="absolute top-16 inset-x-0 bottom-0 w-full h-[calc(100%-4rem)] object-cover object-right"
        />

        <div className="w-full px-5 sm:px-10 lg:px-20 relative z-10 py-12 sm:py-16 text-white">
          <div className="max-w-2xl">
            <div className="text-xs sm:text-sm text-slate-200 mb-5">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span className="mx-2">›</span>
              <span className="text-white font-semibold">Airport Lost &amp; Found</span>
            </div>
            <div className="inline-flex items-center gap-2 bg-[#04214d]/75 border border-white/25 text-xs font-semibold px-3.5 py-1.5 rounded-full mb-5 text-[#ffd60a] backdrop-blur-xs">
              <i className="fas fa-plane text-xs" /> Top 100 Global Airport Network
            </div>
            <h1 className="font-['Poppins'] text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.12] tracking-tight mb-4 drop-shadow-sm">
              Airport Lost Item Recovery — Top 100 Airports Covered
            </h1>
            <div className="w-14 h-[3px] bg-[#ffd60a] rounded-full mb-5" />
            <p className="text-slate-100 text-sm sm:text-base max-w-xl leading-relaxed mb-7 drop-shadow-sm">
              We collect your lost item from the airport and deliver it to you anywhere in the world. No trips back. No stress.
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              <a
                href="https://wa.me/918976323555?text=I+lost+an+item+at+the+airport+and+need+help"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#0d8a4e] hover:bg-[#0a7140] text-white font-semibold text-sm px-6 py-3 rounded-lg transition-colors shadow-xs"
              >
                <i className="fab fa-whatsapp text-base" /> WhatsApp for Immediate Help
              </a>
              <Link
                href="/airlines"
                className="inline-flex items-center gap-2 bg-[#ffd60a] hover:bg-[#f5cb00] text-[#04214d] font-bold text-sm px-6 py-3 rounded-lg transition-colors shadow-xs"
              >
                Airline Baggage Directory <i className="fas fa-arrow-right text-xs" />
              </Link>
            </div>
            <div className="inline-grid grid-cols-3 gap-8 bg-[#04214d]/75 border border-white/15 backdrop-blur-xs rounded-2xl px-6 py-3.5">
              {[['100', 'Airports'], ['40+', 'Countries'], ['24/7', 'Support']].map(([v, l]) => (
                <div key={l}>
                  <p className="text-xl sm:text-2xl font-bold font-['Poppins'] text-[#ffd60a]">{v}</p>
                  <p className="text-slate-200 text-xs mt-0.5">{l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <main id="main-content" className="bg-[#f8fafc]">
        {/* Regional Quick Links Jump Bar */}
        <section className="bg-white border-b border-slate-200 sticky top-16 z-20 py-3 shadow-xs">
          <div className="container-lg">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
              <span className="text-xs font-bold text-[#04214d] uppercase tracking-wider mr-2 whitespace-nowrap">Jump to Region:</span>
              <a href="#india" className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[#f4f7fe] hover:bg-[#0044cc] text-[#04214d] hover:text-white transition-colors whitespace-nowrap">🇮🇳 India ({indianAirports.length})</a>
              <a href="#north-america" className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[#f4f7fe] hover:bg-[#0044cc] text-[#04214d] hover:text-white transition-colors whitespace-nowrap">🇺🇸 North America ({northAmericaAirports.length})</a>
              <a href="#europe" className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[#f4f7fe] hover:bg-[#0044cc] text-[#04214d] hover:text-white transition-colors whitespace-nowrap">🇪🇺 Europe ({europeAirports.length})</a>
              <a href="#asia-pacific" className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[#f4f7fe] hover:bg-[#0044cc] text-[#04214d] hover:text-white transition-colors whitespace-nowrap">🌏 Asia-Pacific ({apacAirports.length})</a>
              <a href="#middle-east" className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[#f4f7fe] hover:bg-[#0044cc] text-[#04214d] hover:text-white transition-colors whitespace-nowrap">🇦🇪 Middle East ({middleEastAirports.length})</a>
              <a href="#americas-africa" className="text-xs font-semibold px-3 py-1.5 rounded-full bg-[#f4f7fe] hover:bg-[#0044cc] text-[#04214d] hover:text-white transition-colors whitespace-nowrap">🌍 Americas &amp; Africa ({otherAirports.length})</a>
            </div>
          </div>
        </section>

        {/* Airport Grid by Region */}
        <section className="py-14 sm:py-16">
          <div className="container-lg space-y-14">
            {/* India */}
            <div id="india" className="scroll-mt-32">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">🇮🇳</span>
                  <div>
                    <h2 className="text-2xl font-bold text-[#04214d] font-['Poppins']">Indian Airports</h2>
                    <p className="text-xs text-slate-500 mt-0.5">Top Indian domestic and international hubs for lost baggage &amp; item recovery</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#0044cc] bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">{indianAirports.length} Hubs</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {indianAirports.map(a => <AirportCard key={a.slug} airport={a} />)}
              </div>
            </div>

            {/* North America */}
            <div id="north-america" className="scroll-mt-32">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">🇺🇸</span>
                  <div>
                    <h2 className="text-2xl font-bold text-[#04214d] font-['Poppins']">North American Airports</h2>
                    <p className="text-xs text-slate-500 mt-0.5">Major USA, Canada &amp; Mexico airports with authorized lost property collection</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#0044cc] bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">{northAmericaAirports.length} Hubs</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {northAmericaAirports.map(a => <AirportCard key={a.slug} airport={a} />)}
              </div>
            </div>

            {/* Europe */}
            <div id="europe" className="scroll-mt-32">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">🇪🇺</span>
                  <div>
                    <h2 className="text-2xl font-bold text-[#04214d] font-['Poppins']">European Airports</h2>
                    <p className="text-xs text-slate-500 mt-0.5">UK, EU, and Schengen international airports covered for luggage and lost item repatriation</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#0044cc] bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">{europeAirports.length} Hubs</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {europeAirports.map(a => <AirportCard key={a.slug} airport={a} />)}
              </div>
            </div>

            {/* Asia-Pacific */}
            <div id="asia-pacific" className="scroll-mt-32">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">🌏</span>
                  <div>
                    <h2 className="text-2xl font-bold text-[#04214d] font-['Poppins']">Asia-Pacific Airports</h2>
                    <p className="text-xs text-slate-500 mt-0.5">East Asia, Southeast Asia, Australia &amp; New Zealand transit hubs</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#0044cc] bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">{apacAirports.length} Hubs</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {apacAirports.map(a => <AirportCard key={a.slug} airport={a} />)}
              </div>
            </div>

            {/* Middle East */}
            <div id="middle-east" className="scroll-mt-32">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">🇦🇪</span>
                  <div>
                    <h2 className="text-2xl font-bold text-[#04214d] font-['Poppins']">Middle East Airports</h2>
                    <p className="text-xs text-slate-500 mt-0.5">Gulf &amp; Middle Eastern connecting airports for delayed or lost personal property</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#0044cc] bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">{middleEastAirports.length} Hubs</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {middleEastAirports.map(a => <AirportCard key={a.slug} airport={a} />)}
              </div>
            </div>

            {/* Latin America & Africa */}
            <div id="americas-africa" className="scroll-mt-32">
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">🌍</span>
                  <div>
                    <h2 className="text-2xl font-bold text-[#04214d] font-['Poppins']">Latin America &amp; Africa Airports</h2>
                    <p className="text-xs text-slate-500 mt-0.5">South American, Central American, and African major international hubs</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#0044cc] bg-blue-50 border border-blue-100 px-3 py-1 rounded-full">{otherAirports.length} Hubs</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {otherAirports.map(a => <AirportCard key={a.slug} airport={a} />)}
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-14 sm:py-16 bg-white border-t border-slate-100">
          <div className="container-lg">
            <div className="mb-10">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0044cc] mb-2">The Process</p>
              <div className="w-10 h-[3px] bg-[#ffd60a] rounded-full mb-3" />
              <h2 className="text-2xl sm:text-3xl font-bold text-[#04214d] font-['Poppins']">
                How ParcelGo Recovers Your Lost Item
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {STEPS.map(s => (
                <div key={s.num} className="bg-[#eff4fb] rounded-2xl p-6 border border-blue-100/70">
                  <div className="w-10 h-10 rounded-full bg-[#04214d] text-[#ffd60a] text-base font-bold flex items-center justify-center mb-4 font-['Poppins']">
                    {s.num}
                  </div>
                  <h4 className="font-bold text-[#04214d] mb-2 font-['Poppins'] text-base">{s.title}</h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom Emergency CTA */}
        <section className="py-12 sm:py-16 bg-[#f8fafc] border-t border-slate-100">
          <div className="container-lg">
            <div className="relative rounded-3xl overflow-hidden bg-[#04214d] text-white shadow-xl">
              <img
                src="/ParcelGo_Mumbai_Recovery_Banner_8K.png"
                alt="ParcelGo airport lost item recovery"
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
                  Does the Airport Send Lost Items to Passengers?
                </h2>
                <div className="w-10 h-[3px] bg-[#ffd60a] rounded-full mb-4" />
                <p className="text-slate-200 mb-7 text-sm sm:text-base leading-relaxed">
                  No — airports do not courier or post lost items. Authorize ParcelGo Global to act as your agent and collect it on your behalf.
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href="https://wa.me/918976323555?text=I+lost+an+item+at+the+airport"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 bg-[#0d8a4e] hover:bg-[#0a7140] text-white font-semibold text-sm px-6 py-3.5 rounded-lg transition-colors shadow-xs"
                  >
                    <i className="fab fa-whatsapp text-base" /> Start Recovery
                  </a>
                  <Link
                    href="/faq"
                    className="inline-flex items-center gap-2 bg-[#ffd60a] hover:bg-[#f5cb00] text-[#04214d] font-bold text-sm px-6 py-3.5 rounded-lg transition-colors shadow-xs"
                  >
                    <i className="fas fa-question-circle text-xs" /> Read FAQ
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

function AirportCard({ airport: a }: { airport: typeof indianAirports[0] }) {
  return (
    <Link
      href={`/airports/${a.slug}`}
      className="bg-white rounded-2xl border border-slate-200/80 hover:border-[#0044cc] hover:shadow-md p-5 transition-all flex items-start gap-4 group"
    >
      <div className="flex-shrink-0">
        <span
          className={`text-xs font-bold px-2.5 py-1 rounded-lg inline-block ${
            a.region === 'india' ? 'bg-blue-50 text-[#0044cc] border border-blue-100' : 'bg-slate-100 text-[#04214d]'
          }`}
        >
          {a.iata}
        </span>
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-bold text-[#04214d] font-['Poppins'] text-sm leading-snug group-hover:text-[#0044cc] transition-colors">
          {a.name}
        </h3>
        <p className="text-xs text-slate-500 mt-0.5 truncate">{a.fullName}</p>
        <div className="flex items-center gap-1.5 mt-2">
          <i className="fas fa-clock text-[#0044cc] text-[10px]" />
          <span className="text-[11px] text-slate-500">Items held {a.holdDays} days</span>
        </div>
      </div>
      <i className="fas fa-arrow-right text-[#0044cc] text-xs flex-shrink-0 mt-1 group-hover:translate-x-0.5 transition-transform" />
    </Link>
  )
}
