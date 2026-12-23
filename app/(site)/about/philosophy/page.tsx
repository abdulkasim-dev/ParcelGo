import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Core Philosophy | ParcelGo Global',
  description:
    'We make logistics disappear. Discover ParcelGo Global’s core philosophy: solutions over transportation, one partner for every journey, and complete peace of mind.',
  alternates: { canonical: 'https://www.parcelgoglobal.com/about/philosophy' },
  openGraph: { url: 'https://www.parcelgoglobal.com/about/philosophy' },
}

const SOLUTIONS = [
  {
    image: '/ParcelGo_Airport_Lost_Item_Recovery_8K.jpg.jpeg',
    alt: 'Luggage at airport arrivals',
    problem: 'Luggage stuck at arrivals',
    outcome: 'Luggage delivered to your door',
  },
  {
    image: '/ParcelGo_Urgent_Document_Delivery_8K (1).jpg.jpeg',
    alt: 'Urgent document delivery to customer',
    problem: 'A document that has to be signed today',
    outcome: 'An urgent document, delivered',
  },
  {
    image: '/03_B2B_Manufacturing_Logistics_8K.jpg.jpeg',
    alt: 'B2B warehouse stock movement',
    problem: 'Stock that has to reach a client on time',
    outcome: 'A business shipment, moved',
  },
  {
    image: '/ParcelGo_Lost_Item_Recovery_8K (1).jpg.jpeg',
    alt: 'Lost item recovered at airport',
    problem: 'Something left behind at the gate',
    outcome: 'A lost item, returned',
  },
  {
    image: '/02_Customised_Express_Delivery_8K.jpg.jpeg',
    alt: 'International express parcel delivery',
    problem: 'A gift that has to cross a border',
    outcome: 'A parcel, delivered internationally',
  },
  {
    image: '/ParcelGo_Temperature_Controlled_Shipment_8K (1).jpg.jpeg',
    alt: 'Temperature-controlled cargo logistics',
    problem: "Something that can't be allowed to warm up",
    outcome: 'A temperature-sensitive product, protected',
  },
]

const JOURNEY_SPOKES = [
  { title: 'Business logistics', image: '/ParcelGo_Network_Business_Logistics_8K (1).jpg.jpeg' },
  { title: 'Airport & luggage', image: '/ParcelGo_Network_Airport_and_Luggage_8K.jpg.jpeg' },
  { title: 'Express delivery', image: '/ParcelGo_Network_Express_Delivery_8K.jpg.jpeg' },
  { title: 'Temperature-controlled logistics', image: '/ParcelGo_Network_Temperature_Controlled_Logistics_8K (1).jpg.jpeg' },
  { title: 'Domestic shipping', image: '/ParcelGo_Network_Domestic_Shipping_8K (1).jpg.jpeg' },
  { title: 'Lost & found', image: '/ParcelGo_Network_Lost_and_Found_8K (1).jpg.jpeg' },
  { title: 'Railway logistics', image: '/ParcelGo_Network_Railway_Logistics_8K.jpg.jpeg' },
  { title: 'International shipping', image: '/ParcelGo_Network_International_Shipping_8K (1).jpg.jpeg' },
]

const COLLAPSED_STEPS = [
  { icon: 'fas fa-rupee-sign', label: 'Rates' },
  { icon: 'fas fa-file-alt', label: 'Paperwork' },
  { icon: 'fas fa-box-open', label: 'Packaging' },
  { icon: 'fas fa-truck-pickup', label: 'Pickup' },
  { icon: 'fas fa-plane', label: 'Transport' },
  { icon: 'fas fa-map-marked-alt', label: 'Tracking' },
  { icon: 'fas fa-door-open', label: 'Delivery' },
]

const FOUR_QUESTIONS = [
  {
    icon: 'fas fa-map-marker-alt',
    q: 'Where is my shipment?',
    a: 'Live tracking, from pickup to delivery — not a status page updated once a day.',
  },
  {
    icon: 'fas fa-calendar-check',
    q: 'When will it arrive?',
    a: 'A time window we commit to, not an estimate we hope you don’t check.',
  },
  {
    icon: 'fas fa-user-check',
    q: 'Who is responsible?',
    a: 'One partner, start to finish — never a chain of hand-offs to chase.',
  },
  {
    icon: 'fas fa-headset',
    q: 'What happens if something goes wrong?',
    a: 'We step in before you have to ask, with a resolution, not an apology.',
  },
]

const ECOSYSTEM_PILLARS = [
  { icon: 'fas fa-warehouse', label: 'B2B logistics' },
  { icon: 'fas fa-plane-departure', label: 'Airport logistics' },
  { icon: 'fas fa-train', label: 'Railway' },
  { icon: 'fas fa-globe', label: 'International' },
  { icon: 'fas fa-snowflake', label: 'Specialized logistics' },
  { icon: 'fas fa-laptop-code', label: 'Technology platform' },
]

export default function PhilosophyPage() {
  return (
    <main id="main-content" className="bg-white text-slate-900">
      {/* ── HERO ── */}
      <section className="relative pt-16 min-h-[540px] sm:min-h-[640px] lg:min-h-[700px] flex items-center overflow-hidden bg-[#04214d]">
        <img
          src="/ParcelGo cargo van at airport dusk.png"
          alt="ParcelGo cargo van at airport dusk"
          fetchPriority="high"
          className="absolute top-16 inset-x-0 bottom-0 w-full h-[calc(100%-4rem)] object-cover object-right-bottom"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #04214d 0%, rgba(4, 33, 77, 0.96) 28%, rgba(4, 33, 77, 0.68) 48%, rgba(4, 33, 77, 0.18) 68%, rgba(4, 33, 77, 0) 85%)',
          }}
        />

        <div className="w-full px-5 sm:px-10 lg:px-14 relative z-20 py-14 sm:py-20 text-white">
          <div className="max-w-xl mr-auto">
            <h1 className="font-['Poppins'] text-4xl sm:text-5xl lg:text-[56px] font-bold leading-[1.06] tracking-tight mb-6">
              We make
              <br />
              logistics
              <br />
              <span className="text-[#ffd60a]">disappear.</span>
            </h1>
            <p className="text-slate-200 text-sm sm:text-base max-w-md leading-relaxed mb-7">
              The customer&apos;s problem was never how something gets from A to B. It&apos;s only that it needs to. Say what has to move — ParcelGo handles everything between.
            </p>
            <p className="text-xs sm:text-[13px] font-medium text-[#ffd60a] tracking-wide">
              Airport &amp; luggage · Express · Domestic · International · Railway · Lost &amp; found · Business
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 1: WE DON'T SELL TRANSPORTATION ── */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container-lg">
          <div className="grid lg:grid-cols-12 gap-6 lg:gap-12 items-start mb-12">
            <div className="lg:col-span-6">
              <h2 className="font-['Poppins'] text-2xl sm:text-3xl lg:text-4xl font-bold text-[#04214d] leading-tight">
                We don&apos;t sell transportation.
                <br />
                We sell solutions.
              </h2>
              <div className="w-12 h-[3px] bg-[#ffd60a] rounded-full mt-4" />
            </div>
            <div className="lg:col-span-6 lg:pt-2">
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl">
                Nobody wakes up wanting a courier. They wake up with a problem that happens to involve moving something — and ParcelGo solves the problem behind the shipment.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SOLUTIONS.map(item => (
              <div
                key={item.problem}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow overflow-hidden flex flex-col"
              >
                <div className="h-48 sm:h-52 overflow-hidden bg-slate-100">
                  <img src={item.image} alt={item.alt} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <p className="text-xs text-slate-500 mb-2">{item.problem}</p>
                  <p className="text-sm font-bold text-[#04214d] flex items-center gap-2">
                    <i className="fas fa-arrow-right text-[#0044cc] text-xs flex-shrink-0" />
                    <span>{item.outcome}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 2: ONE LOGISTICS PARTNER. EVERY JOURNEY. ── */}
      <section className="py-16 sm:py-20 bg-[#04214d] text-white">
        <div className="container-lg">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <h2 className="font-['Poppins'] text-3xl sm:text-4xl font-bold leading-tight mb-4">
                One logistics
                <br />
                partner.
                <br />
                <span className="text-[#ffd60a]">Every journey.</span>
              </h2>
              <div className="w-12 h-[3px] bg-[#ffd60a] rounded-full mb-5" />
              <p className="text-slate-300 text-sm sm:text-[15px] leading-relaxed">
                Traditionally, logistics splits by need — a courier for parcels, an agent for cargo, a desk for lost property. ParcelGo holds every one of those needs under a single relationship, so the customer never has to work out who to call.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="relative">
                {/* 8 radial yellow spoke lines on desktop */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 600 420"
                  className="hidden sm:block absolute inset-0 w-full h-full pointer-events-none z-0"
                  preserveAspectRatio="none"
                >
                  <line x1="300" y1="210" x2="100" y2="65" stroke="#ffd60a" strokeWidth="2" opacity="0.85" />
                  <line x1="300" y1="210" x2="300" y2="65" stroke="#ffd60a" strokeWidth="2" opacity="0.85" />
                  <line x1="300" y1="210" x2="500" y2="65" stroke="#ffd60a" strokeWidth="2" opacity="0.85" />
                  <line x1="300" y1="210" x2="100" y2="210" stroke="#ffd60a" strokeWidth="2" opacity="0.85" />
                  <line x1="300" y1="210" x2="500" y2="210" stroke="#ffd60a" strokeWidth="2" opacity="0.85" />
                  <line x1="300" y1="210" x2="100" y2="355" stroke="#ffd60a" strokeWidth="2" opacity="0.85" />
                  <line x1="300" y1="210" x2="300" y2="355" stroke="#ffd60a" strokeWidth="2" opacity="0.85" />
                  <line x1="300" y1="210" x2="500" y2="355" stroke="#ffd60a" strokeWidth="2" opacity="0.85" />
                </svg>

                <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 gap-5 sm:gap-7 items-center">
                  {/* Top Row */}
                  {JOURNEY_SPOKES.slice(0, 3).map(spoke => (
                    <div
                      key={spoke.title}
                      className="rounded-xl overflow-hidden bg-[#0a2d66] border border-white/15 shadow-md"
                    >
                      <div className="h-24 overflow-hidden">
                        <img src={spoke.image} alt={spoke.title} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                      </div>
                      <div className="px-3 py-2.5 text-center">
                        <p className="text-xs font-semibold text-white leading-tight">{spoke.title}</p>
                      </div>
                    </div>
                  ))}

                  {/* Middle Left */}
                  <div className="rounded-xl overflow-hidden bg-[#0a2d66] border border-white/15 shadow-md">
                    <div className="h-24 overflow-hidden">
                      <img src={JOURNEY_SPOKES[3].image} alt={JOURNEY_SPOKES[3].title} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                    </div>
                    <div className="px-3 py-2.5 text-center">
                      <p className="text-xs font-semibold text-white leading-tight">{JOURNEY_SPOKES[3].title}</p>
                    </div>
                  </div>

                  {/* Center Hub Circle */}
                  <div className="col-span-2 sm:col-span-1 flex items-center justify-center py-3">
                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#ffd60a] text-[#04214d] flex items-center justify-center shadow-xl">
                      <span className="font-['Poppins'] font-bold text-base sm:text-lg">ParcelGo</span>
                    </div>
                  </div>

                  {/* Middle Right */}
                  <div className="rounded-xl overflow-hidden bg-[#0a2d66] border border-white/15 shadow-md">
                    <div className="h-24 overflow-hidden">
                      <img src={JOURNEY_SPOKES[4].image} alt={JOURNEY_SPOKES[4].title} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                    </div>
                    <div className="px-3 py-2.5 text-center">
                      <p className="text-xs font-semibold text-white leading-tight">{JOURNEY_SPOKES[4].title}</p>
                    </div>
                  </div>

                  {/* Bottom Row */}
                  {JOURNEY_SPOKES.slice(5, 8).map(spoke => (
                    <div
                      key={spoke.title}
                      className="rounded-xl overflow-hidden bg-[#0a2d66] border border-white/15 shadow-md"
                    >
                      <div className="h-24 overflow-hidden">
                        <img src={spoke.image} alt={spoke.title} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                      </div>
                      <div className="px-3 py-2.5 text-center">
                        <p className="text-xs font-semibold text-white leading-tight">{spoke.title}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: YOU SHOULDN'T NEED TO UNDERSTAND LOGISTICS ── */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="container-lg">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-12">
            <div className="lg:col-span-6">
              <h2 className="font-['Poppins'] text-2xl sm:text-3xl lg:text-4xl font-bold text-[#04214d] leading-tight mb-4">
                You shouldn&apos;t need to understand logistics to use logistics.
              </h2>
              <div className="w-12 h-[3px] bg-[#ffd60a] rounded-full mb-5" />
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Rates, paperwork, packaging, pickup, transport, tracking, delivery — a normal shipment asks the customer to think about all seven. ParcelGo collapses them into one.
              </p>
            </div>
            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden shadow-md border border-slate-100">
                <img
                  src="/02_Customised_Express_Delivery_8K.jpg.jpeg"
                  alt="ParcelGo courier handling packaging and pickup"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-64 sm:h-72 object-cover"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {COLLAPSED_STEPS.map((step, idx) => (
              <div key={step.label} className="flex items-center gap-2 sm:gap-3">
                <div className="bg-slate-50 border border-slate-200/80 rounded-xl px-5 py-3.5 text-center min-w-[92px]">
                  <i className={`${step.icon} text-[#0044cc] text-base mb-2.5 block`} />
                  <span className="block text-xs font-semibold text-[#04214d]">{step.label}</span>
                </div>
                {idx < COLLAPSED_STEPS.length - 1 ? (
                  <span className="text-slate-400 font-bold text-sm">+</span>
                ) : (
                  <span className="text-slate-400 font-bold text-sm">=</span>
                )}
              </div>
            ))}
            <div className="bg-[#ffd60a] text-[#04214d] rounded-xl px-6 py-3.5 text-center shadow-xs min-w-[110px]">
              <i className="fas fa-check-circle text-base mb-2.5 block" />
              <span className="block text-xs font-bold">Handled</span>
            </div>
          </div>
          <p className="text-center text-xs text-slate-400 italic mt-5">
            &ldquo;You shouldn&apos;t need to understand logistics to use logistics.&rdquo;
          </p>
        </div>
      </section>

      {/* ── SECTION 4: SPEED, RELIABILITY, VISIBILITY, CARE ── */}
      <section className="py-16 sm:py-20 bg-[#04214d] text-white">
        <div className="container-lg">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="w-12 h-[3px] bg-[#ffd60a] rounded-full mb-5" />
              <h2 className="font-['Poppins'] text-3xl sm:text-4xl font-bold leading-tight mb-4">
                Speed,
                <br />
                reliability,
                <br />
                visibility, care.
              </h2>
              <p className="text-slate-300 text-sm sm:text-[15px] leading-relaxed">
                We don&apos;t compete on price alone. We compete on what the customer knows, and when they know it — the same four questions, answered before they&apos;re asked.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {FOUR_QUESTIONS.map(item => (
                <div
                  key={item.q}
                  className="bg-[#072b61]/80 border border-white/10 rounded-2xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-[#ffd60a] mb-4">
                      <i className={`${item.icon} text-sm`} />
                    </div>
                    <h3 className="font-['Poppins'] font-bold text-base text-white mb-2">{item.q}</h3>
                    <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed">{item.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 5: BUILT TO GROW BEYOND COURIER ── */}
      <section className="py-16 sm:py-20 bg-white border-t border-slate-100">
        <div className="container-lg">
          <div className="grid lg:grid-cols-12 gap-6 lg:gap-10 items-center mb-12">
            <div className="lg:col-span-4">
              <h2 className="font-['Poppins'] text-2xl sm:text-3xl font-bold text-[#04214d] leading-tight">
                Built to grow
                <br />
                <span className="font-serif italic font-bold">beyond courier.</span>
              </h2>
            </div>
            <div className="lg:col-span-8 lg:border-l-2 lg:border-[#0044cc] lg:pl-7">
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl">
                We position ParcelGo as a technology-enabled logistics ecosystem connecting people, businesses and destinations seamlessly across India and the world — with room to grow well past today&apos;s courier business.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {ECOSYSTEM_PILLARS.map(p => (
              <div
                key={p.label}
                className="bg-[#f4f7fe] rounded-2xl border border-[#e6eefc] p-6 text-center hover:shadow-sm transition-shadow"
              >
                <div className="w-12 h-12 rounded-full bg-[#e8effd] text-[#04214d] flex items-center justify-center mx-auto mb-3.5">
                  <i className={`${p.icon} text-base`} />
                </div>
                <p className="text-xs font-bold text-[#04214d]">{p.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 6: PEACE OF MIND QUOTE BANNER ── */}
      <section className="py-14 sm:py-16 bg-[#04214d] text-white">
        <div className="container-lg">
          <div className="border-l-2 border-[#ffd60a] pl-6 max-w-2xl">
            <h2 className="font-['Poppins'] text-2xl sm:text-3xl font-bold leading-snug mb-2">
              Once it&apos;s with ParcelGo,
              <br />
              <span className="text-[#ffd60a]">you don&apos;t have to worry about it.</span>
            </h2>
            <p className="text-slate-300 text-sm sm:text-base">
              The parcel is only one part of the business. Peace of mind is the product.
            </p>
          </div>
        </div>
      </section>

      {/* ── SECTION 7: HOW WE TALK ABOUT IT ── */}
      <section className="py-12 sm:py-16 bg-white border-t border-slate-100">
        <div className="container-lg">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-8">
            <div className="lg:col-span-5">
              <h2 className="font-['Poppins'] text-2xl sm:text-3xl font-bold text-[#04214d] leading-tight mb-3">
                How we talk
                <br />
                about it.
              </h2>
              <div className="w-10 h-[3px] bg-[#ffd60a] rounded-full mb-4" />
              <p className="text-slate-600 text-sm leading-relaxed">
                &ldquo;We deliver parcels.&rdquo; undersells what&apos;s actually on offer. The language should carry the same weight as the promise.
              </p>
            </div>
            <div className="lg:col-span-7 space-y-3.5">
              <div className="bg-[#eff4fb] border border-blue-100 rounded-2xl px-6 py-4 flex items-center gap-4">
                <span className="w-8 h-8 rounded-full bg-[#0044cc] text-white flex items-center justify-center flex-shrink-0 text-xs">
                  <i className="fas fa-arrow-right" />
                </span>
                <p className="font-['Poppins'] font-bold text-[#04214d] text-sm sm:text-base">
                  We move what matters.
                </p>
              </div>
              <div className="bg-[#eff4fb] border border-blue-100 rounded-2xl px-6 py-4 flex items-center gap-4">
                <span className="w-8 h-8 rounded-full bg-[#0044cc] text-white flex items-center justify-center flex-shrink-0 text-xs">
                  <i className="fas fa-arrow-right" />
                </span>
                <p className="font-['Poppins'] font-bold text-[#04214d] text-sm sm:text-base">
                  You move forward. We move everything else.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#04214d] text-white px-6 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-md">
            <p className="font-['Poppins'] font-bold text-base sm:text-lg">
              Wherever it needs to go. We make it happen.
            </p>
            <span className="text-xs font-semibold text-[#ffd60a] tracking-wide">House line</span>
          </div>
        </div>
      </section>

      {/* ── SECTION 8: CLOSING STATEMENT ── */}
      <section className="relative py-16 sm:py-20 bg-[#04214d] text-white border-t border-white/10 overflow-hidden">
        {/* Subtle curved route line + pin on right matching design */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 320"
          className="absolute inset-0 w-full h-full pointer-events-none"
          preserveAspectRatio="xMaxYMid slice"
        >
          <path
            d="M 1158 30 C 1125 65, 1178 115, 1156 165 C 1130 222, 990 265, 875 320"
            fill="none"
            stroke="#3b69b8"
            strokeOpacity="0.5"
            strokeWidth="1.5"
          />
          <circle cx="1048" cy="252" r="4" fill="#ffd60a" />
          {/* Yellow map pin at top-right */}
          <g transform="translate(1146, 0)">
            <path
              d="M12 0C5.373 0 0 5.373 0 12c0 8.5 12 20 12 20s12-11.5 12-20c0-6.627-5.373-12-12-12z"
              fill="#ffd60a"
            />
            <circle cx="12" cy="11.5" r="4.5" fill="#04214d" />
          </g>
        </svg>

        <div className="container-lg relative z-10">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <h2 className="font-['Poppins'] text-2xl sm:text-3xl lg:text-[32px] font-bold leading-snug mb-4 max-w-2xl">
                At ParcelGo, we believe logistics should never stand between people, businesses and what they need.
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl">
                We simplify the complex, connect the disconnected and{' '}
                <span className="text-[#ffd60a] font-semibold">move what matters</span> — quickly, reliably and responsibly.
              </p>
            </div>
            <div className="lg:col-span-4 lg:pl-8 lg:border-l lg:border-white/15">
              <p className="font-serif italic font-bold text-2xl text-white mb-1.5">ParcelGo</p>
              <p className="text-xs sm:text-[13px] font-semibold text-[#ffd60a] leading-snug">
                Wherever it needs to go.
                <br />
                We make it happen.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
