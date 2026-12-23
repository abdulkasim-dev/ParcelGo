import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Partner With ParcelGo | Airport & Business Partnerships | ParcelGo Global',
  description: 'ParcelGo Global partners with airports, airlines, hotels, and ground handlers to provide seamless lost item return services for travelers worldwide.',
  alternates: { canonical: 'https://www.parcelgoglobal.com/partner-with-us' },
  openGraph: { url: 'https://www.parcelgoglobal.com/partner-with-us' },
}

const CHALLENGES = [
  {
    icon: '/partner-icons/challenge-volumes.jpeg',
    title: 'Large volumes of lost items',
    desc: 'Handling thousands of items daily requires robust intake and inventory processes.',
  },
  {
    icon: '/partner-icons/challenge-storage.jpeg',
    title: 'Storage management',
    desc: 'Limited space for long-term storage of unclaimed belongings.',
  },
  {
    icon: '/partner-icons/challenge-coordination.jpeg',
    title: 'Passenger coordination',
    desc: 'Extensive communication needed to verify ownership and return items.',
  },
  {
    icon: '/partner-icons/challenge-logistics.jpeg',
    title: 'Logistics & shipping',
    desc: 'Coordinating domestic and international courier arrangements and packaging.',
  },
]

const SOLUTIONS = [
  {
    num: '01',
    icon: 'fas fa-user-check',
    title: 'Ownership Confirmation',
    desc: 'Passenger confirms ownership and provides delivery address through our secure platform.',
    barColor: 'bg-[#0044cc]',
  },
  {
    num: '02',
    icon: 'fas fa-truck',
    title: 'Pickup Coordination',
    desc: 'ParcelGo coordinates direct pickup from the airport, and finds the scheduled time.',
    barColor: 'bg-[#04214d]',
  },
  {
    num: '03',
    icon: 'fas fa-box-open',
    title: 'Secure Packaging',
    desc: 'Items are professionally packed to ensure they reach the passenger safely.',
    barColor: 'bg-[#0d8a4e]',
  },
  {
    num: '04',
    icon: 'fas fa-globe',
    title: 'Global Shipping',
    desc: 'The item is shipped via reliable couriers to the passenger, anywhere in the world.',
    barColor: 'bg-[#ffd60a]',
  },
]

const BENEFITS = [
  {
    icon: '/partner-icons/benefit-experience.jpeg',
    title: 'Improve Passenger Experience',
    desc: 'Returning lost belongings quickly builds trust and enhances the overall airport experience.',
  },
  {
    icon: '/partner-icons/benefit-operational.jpeg',
    title: 'Reduce Operational Work',
    desc: 'ParcelGo manages all logistics including pickup, packaging, courier management, and tracking.',
  },
  {
    icon: '/partner-icons/benefit-global.jpeg',
    title: 'Global Return Capability',
    desc: 'Passengers may live anywhere in the world. ParcelGo enables seamless domestic and international delivery.',
  },
  {
    icon: '/partner-icons/benefit-transparent.jpeg',
    title: 'Transparent Process',
    desc: 'Passengers receive real-time delivery tracking, secure handling, and clear communication throughout.',
  },
]

const PARTNERS = [
  { icon: '/partner-icons/partner-airports.jpeg', label: 'Airports' },
  { icon: '/partner-icons/partner-lostfound.jpeg', label: 'Lost & Found Depts' },
  { icon: '/partner-icons/partner-ground.jpeg', label: 'Ground Handlers' },
  { icon: '/partner-icons/partner-security.jpeg', label: 'Security Agencies' },
  { icon: '/partner-icons/partner-lounges.jpeg', label: 'Airport Lounges' },
  { icon: '/partner-icons/partner-hotels.jpeg', label: 'Hotels & Hospitality' },
]

export default function PartnerWithUsPage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative pt-16 min-h-[500px] sm:min-h-[560px] lg:min-h-[600px] flex items-center overflow-hidden bg-[#e8f2fd]">
        <img
          src="/partner-hero.jpeg"
          alt="ParcelGo global airport partnership handshake"
          fetchPriority="high"
          className="absolute top-16 inset-x-0 bottom-0 w-full h-[calc(100%-4rem)] object-cover object-right"
        />

        <div className="w-full px-5 sm:px-10 lg:px-20 relative z-10 py-12 sm:py-16">
          <div className="max-w-lg">
            <div className="inline-flex items-center gap-2 bg-white/95 border border-blue-200/80 text-xs font-semibold text-[#04214d] px-4 py-1.5 rounded-full mb-5 shadow-xs">
              <i className="fas fa-handshake text-[#0044cc]" />
              <span>Partnership Program</span>
            </div>
            <h1 className="font-['Poppins'] text-4xl sm:text-5xl lg:text-[52px] font-bold text-[#04214d] leading-[1.08] tracking-tight mb-4">
              Partner With
              <br />
              <span className="text-[#d99b00]">ParcelGo</span>
            </h1>
            <h2 className="font-['Poppins'] font-bold text-base sm:text-lg text-[#04214d] mb-3">
              Simplifying Lost &amp; Found Item Returns for Airports
            </h2>
            <p className="text-slate-800 text-sm sm:text-[15px] leading-relaxed mb-7 bg-white/75 backdrop-blur-xs rounded-xl px-4 py-3 border border-white/60">
              Every day, travelers leave behind valuable belongings at airports — phones, passports, electronics, clothing, documents, and personal items. ParcelGo helps airports recover and return lost items to travelers quickly, securely, and efficiently.
            </p>
            <a
              href="mailto:corporate@parcelgoglobal.com?subject=Airport Partnership Inquiry"
              className="inline-flex items-center gap-2.5 bg-[#0d8a4e] hover:bg-[#0a7140] text-white font-semibold text-sm px-7 py-3.5 rounded-full transition-colors shadow-sm"
            >
              <i className="fas fa-handshake text-xs" />
              <span>Become a Partner</span>
              <i className="fas fa-arrow-right text-xs" />
            </a>
          </div>
        </div>
      </section>

      <main id="main-content">
        {/* ── THE CHALLENGE AIRPORTS FACE ── */}
        <section className="py-16 sm:py-20 bg-white border-b border-slate-100">
          <div className="container-lg">
            <div className="text-center mb-12">
              <h2 className="font-['Poppins'] text-2xl sm:text-3xl lg:text-4xl font-bold text-[#04214d]">
                The Challenge <span className="text-[#0044cc]">Airports Face</span>
              </h2>
              <div className="w-10 h-[3px] bg-[#0044cc] rounded-full mx-auto my-3.5" />
              <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto">
                Airport lost &amp; found teams deal with complex operational hurdles every day.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {CHALLENGES.map(c => (
                <div
                  key={c.title}
                  className="bg-white rounded-2xl border border-slate-200/80 p-6 text-center shadow-xs hover:shadow-md transition-shadow"
                >
                  <div className="w-24 h-18 rounded-xl overflow-hidden mx-auto mb-4 bg-[#f4f7fe]">
                    <img src={c.icon} alt={c.title} loading="lazy" decoding="async" className="w-full h-full object-contain" />
                  </div>
                  <h3 className="font-['Poppins'] font-bold text-[#04214d] text-sm sm:text-base leading-snug">
                    {c.title}
                  </h3>
                  <div className="w-7 h-[2px] bg-[#0044cc] rounded-full mx-auto my-3" />
                  <p className="text-xs sm:text-[13px] text-slate-500 leading-relaxed">{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── THE PARCELGO SOLUTION ── */}
        <section className="py-16 sm:py-20 bg-[#f8fafc] border-b border-slate-100">
          <div className="container-lg">
            <div className="text-center mb-14">
              <h2 className="font-['Poppins'] text-2xl sm:text-3xl lg:text-4xl font-bold text-[#04214d]">
                The <span className="text-[#0044cc]">ParcelGo</span> Solution
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-2">
                A seamless end-to-end lost item return service.
              </p>
              <div className="w-10 h-[3px] bg-[#0044cc] rounded-full mx-auto mt-4" />
            </div>

            <div className="relative">
              <div className="hidden lg:block absolute top-5 left-[12%] right-[12%] h-px bg-slate-200 z-0" />
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
                {SOLUTIONS.map(s => (
                  <div
                    key={s.num}
                    className="relative bg-white rounded-2xl border border-slate-200/80 pt-9 pb-6 px-6 text-center shadow-xs flex flex-col justify-between mt-4 lg:mt-0"
                  >
                    <div className="absolute -top-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white border border-slate-200 shadow-xs flex items-center justify-center text-[#0044cc]">
                      <i className={`${s.icon} text-sm`} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#0044cc] mb-1.5">{s.num}</p>
                      <h3 className="font-['Poppins'] font-bold text-[#04214d] text-base mb-2.5">{s.title}</h3>
                      <p className="text-xs sm:text-[13px] text-slate-500 leading-relaxed mb-5">{s.desc}</p>
                    </div>
                    <div className={`w-8 h-[3px] ${s.barColor} rounded-full mx-auto`} />
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center mt-10">
              <div className="inline-flex items-center gap-3 bg-[#eff4fb] border border-blue-100 rounded-full px-6 py-2.5 text-xs sm:text-sm font-semibold text-[#04214d] shadow-2xs">
                <i className="fas fa-plane text-[#0044cc]" />
                <span className="border-l border-blue-200 pl-3">
                  Airport staff no longer need to manage shipping logistics.
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ── WHY AIRPORTS PARTNER WITH PARCELGO ── */}
        <section className="py-16 sm:py-20 bg-white border-b border-slate-100">
          <div className="container-lg">
            <div className="text-center mb-12">
              <h2 className="font-['Poppins'] text-2xl sm:text-3xl lg:text-4xl font-bold text-[#04214d]">
                Why Airports Partner With <span className="text-[#0044cc]">ParcelGo</span>
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-2">
                Together, we create a seamless and reliable delivery ecosystem.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              {BENEFITS.map(b => (
                <div
                  key={b.title}
                  className="bg-white rounded-2xl border border-slate-200/80 p-6 flex items-center gap-5 shadow-xs hover:shadow-md transition-shadow"
                >
                  <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 bg-[#f4f7fe]">
                    <img src={b.icon} alt={b.title} loading="lazy" decoding="async" className="w-full h-full object-contain" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-['Poppins'] font-bold text-[#04214d] text-base mb-1">{b.title}</h3>
                    <p className="text-xs sm:text-[13px] text-slate-500 leading-relaxed">{b.desc}</p>
                  </div>
                  <span className="w-9 h-9 rounded-full bg-[#eff4fb] text-[#0044cc] flex items-center justify-center flex-shrink-0">
                    <i className="fas fa-arrow-right text-xs" />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── WHO WE WORK WITH ── */}
        <section className="relative py-16 sm:py-20 overflow-hidden bg-[#eef5fd]">
          <img
            src="/Aviation World Map Waves.png"
            alt="Global aviation network map"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          <div className="container-lg relative z-10">
            <div className="text-center mb-12">
              <h2 className="font-['Poppins'] text-2xl sm:text-3xl lg:text-4xl font-bold text-[#04214d]">
                Who We <span className="text-[#0044cc]">Work</span> With
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-2">
                Building strong partnerships for a smarter, more connected future.
              </p>
              <div className="w-10 h-[3px] bg-[#0044cc] rounded-full mx-auto mt-4" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {PARTNERS.map(w => (
                <div
                  key={w.label}
                  className="bg-white/95 backdrop-blur-xs rounded-2xl border border-slate-200/80 p-5 text-center shadow-sm hover:shadow-md transition-shadow flex flex-col items-center justify-between"
                >
                  <div className="w-16 h-16 rounded-2xl overflow-hidden mb-4 bg-[#f4f7fe]">
                    <img src={w.icon} alt={w.label} loading="lazy" decoding="async" className="w-full h-full object-contain" />
                  </div>
                  <p className="font-['Poppins'] font-bold text-xs sm:text-[13px] text-[#04214d] mb-4 leading-snug">
                    {w.label}
                  </p>
                  <span className="w-7 h-7 rounded-full border border-slate-200 text-[#0044cc] flex items-center justify-center text-[10px]">
                    <i className="fas fa-arrow-right" />
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── STRATEGIC POSITIONING BANNER ── */}
        <section className="relative min-h-[340px] sm:min-h-[420px] lg:min-h-[480px] flex items-center overflow-hidden bg-[#04214d] text-white">
          <img
            src="/Blue Skies, Global Horizons.png"
            alt="Global aviation recovery platform"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-right"
          />

          <div className="w-full px-5 sm:px-10 lg:px-20 relative z-10 py-14 sm:py-16">
            <div className="max-w-xl">
              <h2 className="font-['Poppins'] text-2xl sm:text-3xl lg:text-[34px] font-bold leading-snug mb-4">
                &ldquo;Lost Item Recovery Platform
                <br />
                for Travel Ecosystems&rdquo;
              </h2>
              <div className="w-12 h-[3px] bg-[#60a5fa] rounded-full mb-5" />
              <p className="text-slate-200 text-sm sm:text-base mb-1.5">
                Connecting: Airports, Airlines, Hotels, Lounges, and Security teams.
              </p>
              <p className="font-semibold italic text-slate-100 text-sm sm:text-base">
                Because lost items move across all these touchpoints.
              </p>
            </div>
          </div>
        </section>

        {/* ── BECOME A PARTNER + BOTTOM TRUST STRIP ── */}
        <section className="relative py-16 sm:py-20 overflow-hidden bg-[#e8f2fd]">
          <img
            src="/Modern Airport Travel Panorama.png"
            alt="Modern airport travel panorama"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-right"
          />

          <div className="w-full px-5 sm:px-10 lg:px-20 relative z-10">
            <div className="max-w-xl mb-12">
              <h2 className="font-['Poppins'] text-3xl sm:text-4xl font-bold text-[#04214d] leading-tight mb-3">
                Become a
                <br />
                <span className="text-[#0044cc]">ParcelGo</span> Partner
              </h2>
              <div className="w-12 h-[3px] bg-[#0044cc] rounded-full mb-4" />
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-7">
                Every time a passenger recovers a lost item quickly, it creates a lasting positive impression of your airport.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="mailto:corporate@parcelgoglobal.com?subject=Airport Partnership Inquiry"
                  className="inline-flex items-center gap-2.5 bg-[#04214d] hover:bg-[#0044cc] text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-full transition-colors shadow-sm"
                >
                  <i className="fas fa-envelope" />
                  <span>corporate@parcelgoglobal.com</span>
                  <i className="fas fa-chevron-right text-[10px]" />
                </a>
                <a
                  href="https://wa.me/918976323555?text=I+want+to+partner+with+ParcelGo+Global"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-[#04214d] border border-slate-300 font-semibold text-xs sm:text-sm px-6 py-3 rounded-full transition-colors shadow-xs"
                >
                  <i className="fab fa-whatsapp text-[#0d8a4e] text-base" />
                  <span>WhatsApp Us</span>
                  <i className="fas fa-chevron-right text-[10px]" />
                </a>
              </div>
            </div>

            <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-200/80 p-6 sm:p-7 grid lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#eff4fb] text-[#0044cc] flex items-center justify-center flex-shrink-0 mt-0.5">
                  <i className="fas fa-plane text-sm" />
                </div>
                <div>
                  <h3 className="font-['Poppins'] font-bold text-sm sm:text-base text-[#04214d] mb-1">
                    Great Travel Service Doesn&apos;t End At Departure
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    ParcelGo helps airports deliver that extra level of care that passengers remember.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 lg:border-l lg:border-slate-200 lg:pl-8 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                {[
                  { icon: 'fas fa-shield-alt', label: 'Trusted Partner' },
                  { icon: 'fas fa-handshake', label: 'Seamless Collaboration' },
                  { icon: 'fas fa-users', label: 'Happier Passengers' },
                  { icon: 'fas fa-chart-line', label: 'Smarter Airport Experience' },
                ].map(item => (
                  <div key={item.label}>
                    <i className={`${item.icon} text-[#04214d] text-base mb-1.5 block`} />
                    <p className="text-[11px] font-bold text-[#04214d] leading-snug">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
