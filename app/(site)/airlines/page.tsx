import type { Metadata } from 'next'
import Link from 'next/link'
import { airlines } from '@/data/airlines'

export const metadata: Metadata = {
  title: 'Airline Lost Baggage & Cabin Property Directory | ParcelGo Global',
  description: 'Official airline lost baggage tracing guides, WorldTracer PIR contacts, and authorized doorstep courier recovery for Emirates, Air India, IndiGo, British Airways, and more.',
  alternates: { canonical: 'https://www.parcelgoglobal.com/airlines' },
  openGraph: {
    title: 'Airline Lost Baggage & Cabin Property Directory | ParcelGo Global',
    description: 'Track delayed luggage and left-onboard property across major international and domestic airlines. PIR tracking numbers and doorstep recovery.',
    url: 'https://www.parcelgoglobal.com/airlines',
  },
}

export default function AirlinesDirectoryPage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative pt-16 min-h-[480px] sm:min-h-[540px] lg:min-h-[580px] flex items-center overflow-hidden bg-[#04214d]">
        <img
          src="/Sunlit Cargo Aircraft at Modern Airport.png"
          alt="Global airline cargo and baggage operations"
          fetchPriority="high"
          className="absolute top-16 inset-x-0 bottom-0 w-full h-[calc(100%-4rem)] object-cover object-right"
        />

        <div className="w-full px-5 sm:px-10 lg:px-20 relative z-10 py-12 sm:py-16 text-white">
          <div className="max-w-2xl">
            <div className="text-xs sm:text-sm text-slate-300 mb-5">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span className="mx-2">›</span>
              <span className="text-white font-semibold">Airlines Directory</span>
            </div>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-xs font-semibold px-3.5 py-1.5 rounded-full mb-5 text-[#ffd60a]">
              <i className="fas fa-plane text-xs" /> Global Airline Baggage Support
            </div>
            <h1 className="font-['Poppins'] text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.12] tracking-tight mb-4">
              Airline Lost Baggage &amp; Cabin Lost Property Directory
            </h1>
            <div className="w-14 h-[3px] bg-[#ffd60a] rounded-full mb-5" />
            <p className="text-slate-200 text-sm sm:text-base max-w-xl leading-relaxed mb-7">
              Left an item on a plane or dealing with delayed luggage? Find your airline below to access official WorldTracer PIR claim procedures, contact numbers, and authorized doorstep courier recovery.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://wa.me/918976323555?text=Hi%20ParcelGo,%20I%20need%20help%20with%20lost%20airline%20baggage"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#0d8a4e] hover:bg-[#0a7140] text-white font-semibold text-sm px-6 py-3 rounded-lg transition-colors shadow-xs"
              >
                <i className="fab fa-whatsapp text-base" /> WhatsApp for Immediate Help
              </a>
              <Link
                href="/airports"
                className="inline-flex items-center gap-2 bg-[#ffd60a] hover:bg-[#f5cb00] text-[#04214d] font-bold text-sm px-6 py-3 rounded-lg transition-colors shadow-xs"
              >
                Explore 100 Airports <i className="fas fa-arrow-right text-xs" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <main id="main-content">
        {/* ── AIRLINES DIRECTORY GRID ── */}
        <section className="py-14 sm:py-16 bg-[#f8fafc]">
          <div className="container-lg">
            <div className="mb-10">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0044cc] mb-2">Global Carriers</p>
              <div className="w-10 h-[3px] bg-[#ffd60a] rounded-full mb-3" />
              <h2 className="font-['Poppins'] text-2xl sm:text-3xl font-bold text-[#04214d]">
                Select Your Airline
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {airlines.map(airline => (
                <div
                  key={airline.slug}
                  className="bg-white rounded-2xl p-6 border border-slate-200/80 hover:border-[#0044cc] hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="bg-blue-50 text-[#0044cc] text-xs font-bold px-2.5 py-1 rounded-md border border-blue-100">
                        IATA: {airline.iata}
                      </span>
                      <span className="text-xs text-slate-500 font-medium">{airline.country}</span>
                    </div>
                    <h3 className="text-lg font-bold font-['Poppins'] text-[#04214d] mb-2">
                      {airline.name}
                    </h3>
                    <p className="text-slate-600 text-xs leading-relaxed line-clamp-3 mb-4">
                      {airline.description}
                    </p>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 mb-4 pt-3 border-t border-slate-100 space-y-1">
                      <span className="block"><strong className="text-[#04214d]">System:</strong> {airline.baggageSystem}</span>
                      <span className="block truncate"><strong className="text-[#04214d]">Help:</strong> {airline.baggagePhone}</span>
                    </div>
                    <Link
                      href={`/airlines/${airline.slug}`}
                      className="w-full bg-[#04214d] hover:bg-[#0044cc] text-white text-xs font-bold py-2.5 rounded-lg text-center transition-colors inline-flex items-center justify-center gap-2"
                    >
                      <span>View Baggage Guide &amp; Contacts</span>
                      <i className="fas fa-arrow-right text-[10px]" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── BOTTOM WHATSAPP EMERGENCY CTA ── */}
        <section className="py-12 sm:py-16 bg-white border-t border-slate-100">
          <div className="container-lg">
            <div className="relative rounded-3xl overflow-hidden bg-[#04214d] text-white shadow-xl">
              <img
                src="/ParcelGo_Mumbai_Recovery_Banner_8K.png"
                alt="ParcelGo airline baggage recovery support"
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
                  Need Urgent Baggage Recovery?
                </h2>
                <div className="w-10 h-[3px] bg-[#ffd60a] rounded-full mb-4" />
                <p className="text-slate-200 mb-7 text-sm sm:text-base leading-relaxed">
                  WhatsApp us now — our team responds instantly and coordinates directly with airline baggage desks worldwide.
                </p>
                <a
                  href="https://wa.me/918976323555?text=Hi%20ParcelGo,%20I%20need%20urgent%20assistance%20with%20lost%20airline%20baggage"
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
