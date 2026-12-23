import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'About ParcelGo Global | Airport Lost Item Recovery — Mumbai, India',
  description: "Learn about ParcelGo Global — India's specialist airport lost item recovery and international express delivery company, backed by 100 years of logistics expertise.",
  alternates: { canonical: 'https://www.parcelgoglobal.com/about' },
  openGraph: { url: 'https://www.parcelgoglobal.com/about' },
}

const aboutJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'About ParcelGo Global',
  url: 'https://www.parcelgoglobal.com/about',
  description: "India's specialist airport lost item recovery and international express delivery company.",
  publisher: { '@type': 'Organization', name: 'ParcelGo Global', url: 'https://www.parcelgoglobal.com/' },
}

const HIGHLIGHTS = [
  { icon: 'fas fa-globe-americas', title: 'Global Reach', desc: 'Expanding presence across major international transit hubs' },
  { icon: 'fas fa-cogs', title: 'Custom Solutions', desc: 'Tailored express delivery solutions for every business need' },
  { icon: 'fas fa-mobile-alt', title: 'AI-Powered Technology', desc: 'Modern AI-led apps and portals for seamless experience' },
  { icon: 'fas fa-handshake', title: 'Strategic Partnerships', desc: 'Empowering local partners to serve SMBs across India' },
]

const HUBS = [
  { flag: '🇮🇳', title: 'India', status: 'HQ · 10 Airports', desc: '' },
  { flag: '🇦🇪', title: 'Dubai (DXB)', status: 'Operating', desc: 'Strategic Middle East operations center' },
  { flag: '🇸🇬', title: 'Singapore (SIN)', status: 'Expanding', desc: 'Southeast Asia logistics gateway' },
]

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }} />

      {/* ── HERO ── */}
      <section className="relative pt-16 min-h-[480px] sm:min-h-[560px] lg:min-h-[620px] flex items-center overflow-hidden bg-[#04214d]">
        <img
          src="/Sunlit Cargo Aircraft at Modern Airport.png"
          alt="Sunlit cargo aircraft loading at modern airport"
          className="absolute top-16 inset-x-0 bottom-0 w-full h-[calc(100%-4rem)] object-cover object-[100%_0%]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #04214d 0%, rgba(4, 33, 77, 0.95) 26%, rgba(4, 33, 77, 0.55) 45%, rgba(4, 33, 77, 0) 62%)',
          }}
        />

        <div className="w-full px-5 sm:px-10 lg:px-14 relative z-10 py-12 sm:py-16 text-white">
          <div className="max-w-xl mr-auto">
            <div className="text-xs sm:text-sm text-slate-300 mb-6">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span className="mx-2">›</span>
              <span className="text-white font-semibold">About Us</span>
            </div>
            <div className="w-11 h-11 rounded-xl bg-white/10 border border-white/20 backdrop-blur-xs flex items-center justify-center mb-5">
              <i className="fas fa-globe text-base text-white" />
            </div>
            <h1 className="font-['Poppins'] text-3xl sm:text-4xl lg:text-[46px] font-bold leading-tight tracking-tight mb-3">
              About ParcelGo Global
            </h1>
            <p className="text-slate-200 text-sm sm:text-base max-w-md leading-relaxed">
              International and domestic express delivery — backed by founders with a century of logistics expertise.
            </p>
            <div className="w-10 h-[3px] bg-[#ffd60a] rounded-full mt-6" />
          </div>
        </div>
      </section>

      <main id="main-content">
        {/* ── OUR STORY ── */}
        <section className="py-12 sm:py-16 lg:py-20 bg-white">
          <div className="w-full max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6">
                <div className="rounded-2xl overflow-hidden shadow-md border border-slate-100">
                  <img
                    src="/ParcelGo_Our_Story_Team_8K.jpg.jpeg"
                    alt="ParcelGo Global logistics operations team"
                    className="w-full h-64 sm:h-80 lg:h-[360px] object-cover"
                  />
                </div>
              </div>
              <div className="lg:col-span-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0044cc] mb-2">OUR STORY</p>
                <h2 className="font-['Poppins'] text-2xl sm:text-3xl lg:text-4xl font-bold text-[#04214d] leading-tight mb-5">
                  International and Domestic Express Delivery Company
                </h2>
                <p className="text-slate-600 text-sm sm:text-[15px] leading-relaxed mb-4">
                  ParcelGo Global is an international and domestic express delivery company, backed by founders with about a century old experience in the logistics sector. We stand as a testament to enduring excellence, bringing unparalleled expertise to the modern express delivery landscape.
                </p>
                <p className="text-slate-600 text-sm sm:text-[15px] leading-relaxed mb-6">
                  We strive to partner with businesses looking to trade across geographies, revolutionizing global logistics through innovative, customized solutions that empower seamless international commerce while maintaining the highest standards of reliability and efficiency.
                </p>
                <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                  <a
                    href="https://wa.me/918976323555?text=Hello%2C%20I%20would%20like%20to%20know%20more%20about%20ParcelGo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#16c25b] hover:bg-[#14ae51] text-white font-semibold text-sm px-6 py-3 rounded-lg transition-colors shadow-xs"
                  >
                    <i className="fab fa-whatsapp text-base" /> WhatsApp Us
                  </a>
                  <Link
                    href="/services"
                    className="inline-flex items-center justify-center border border-slate-300 hover:border-[#0044cc] text-[#04214d] hover:text-[#0044cc] font-semibold text-sm px-6 py-3 rounded-lg transition-colors bg-white"
                  >
                    Our Services
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 4-COLUMN HIGHLIGHTS STRIP ── */}
        <section className="bg-[#eff4fb] border-y border-slate-200/80 py-6 sm:py-8">
          <div className="w-full max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:divide-x lg:divide-slate-300/60">
              {HIGHLIGHTS.map(item => (
                <div key={item.title} className="flex items-start gap-3.5 lg:px-5 lg:first:pl-0">
                  <div className="w-9 h-9 rounded-full bg-white border border-blue-100 shadow-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                    <i className={`${item.icon} text-[#0044cc] text-sm`} />
                  </div>
                  <div>
                    <h3 className="font-['Poppins'] font-bold text-[#04214d] text-sm mb-0.5">{item.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── OUR MISSION ── */}
        <section className="py-12 sm:py-16 lg:py-20 bg-white">
          <div className="w-full max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid lg:grid-cols-12 rounded-2xl overflow-hidden bg-[#eff4fb] border border-slate-200/70">
              <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0044cc] mb-2">OUR MISSION</p>
                <h2 className="font-['Poppins'] text-2xl sm:text-3xl lg:text-4xl font-bold text-[#04214d] leading-tight mb-4">
                  Our Multi-Pronged Approach for Growth and Scale
                </h2>
                <div className="w-10 h-0.5 bg-[#ffd60a] rounded-full mb-5" />
                <p className="text-slate-600 text-sm sm:text-[15px] leading-relaxed">
                  We strive to partner with businesses looking to trade across geographies, revolutionizing global logistics through innovative, customized solutions that empower seamless international commerce.
                </p>
              </div>
              <div className="lg:col-span-6 h-56 sm:h-72 lg:h-auto lg:min-h-[320px]">
                <img
                  src="/1.jpg.jpeg"
                  alt="International container cargo ship at port"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── GLOBAL EXPANSION ── */}
        <section className="py-12 sm:py-16 lg:py-20 bg-white border-t border-slate-100">
          <div className="w-full max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-10">
              <div className="lg:col-span-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0044cc] mb-2">GLOBAL EXPANSION</p>
                <h2 className="font-['Poppins'] text-2xl sm:text-3xl lg:text-4xl font-bold text-[#04214d] leading-tight mb-4">
                  What&apos;s Next — ParcelGo Global Expansion
                </h2>
                <p className="text-slate-600 text-sm sm:text-[15px] leading-relaxed">
                  ParcelGo is working on expanding its Global footprint with presence in major international transit hubs like Dubai and Singapore. We strive to partner with businesses looking to trade across geographies.
                </p>
              </div>
              <div className="lg:col-span-7">
                <div className="rounded-2xl overflow-hidden border border-slate-200/80 bg-[#f8fafc] shadow-xs">
                  <img
                    src="/ParcelGo_Global_Expansion_Map_8K (1).png"
                    alt="ParcelGo Global expansion map connecting India, Dubai DXB, and Singapore SIN"
                    className="w-full h-56 sm:h-72 lg:h-80 object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
              {HUBS.map(h => (
                <div key={h.title} className="bg-white rounded-xl border border-slate-200/90 p-5 flex items-start gap-3.5 shadow-xs">
                  <span className="text-2xl leading-none mt-0.5">{h.flag}</span>
                  <div>
                    <h3 className="font-['Poppins'] font-bold text-[#04214d] text-sm">{h.title}</h3>
                    <p className="text-xs font-semibold text-[#0044cc] mt-0.5">{h.status}</p>
                    {h.desc && <p className="text-xs text-slate-500 mt-1">{h.desc}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── READY TO PARTNER CTA ── */}
        <section className="py-12 sm:py-16 bg-white">
          <div className="w-full max-w-7xl mx-auto px-5 sm:px-8">
            <div className="grid lg:grid-cols-12 rounded-2xl overflow-hidden bg-[#04214d] text-white shadow-xl">
              <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
                <h3 className="font-['Poppins'] text-2xl sm:text-3xl font-bold mb-3">
                  Ready to Partner with Us?
                </h3>
                <p className="text-slate-300 text-sm sm:text-base mb-6 sm:mb-7 max-w-md leading-relaxed">
                  Let&apos;s discuss how we can build the future of logistics together
                </p>
                <div>
                  <Link
                    href="/partner-with-us"
                    className="inline-flex items-center gap-2 bg-[#ffd60a] hover:bg-[#f5cb00] text-[#04214d] font-bold text-sm px-6 py-3 rounded-lg transition-colors shadow-xs"
                  >
                    Explore Partnerships <i className="fas fa-arrow-right text-xs" />
                  </Link>
                </div>
              </div>
              <div className="lg:col-span-6 h-56 sm:h-72 lg:h-auto lg:min-h-[260px]">
                <img
                  src="/Warehouse handshake on navy gradient.png"
                  alt="Logistics partnership handshake in warehouse"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
