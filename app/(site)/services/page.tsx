import type { Metadata } from 'next'
import Link from 'next/link'
import ServiceWidgets from '@/components/ServiceWidgets'

export const metadata: Metadata = {
  title: 'Airport Lost Item Recovery & Express Delivery Services | ParcelGo Global',
  description: 'ParcelGo Global offers airport lost item recovery, international express delivery, B2B logistics, retail last-mile, and partner franchise services across 50+ countries.',
  alternates: { canonical: 'https://www.parcelgoglobal.com/services' },
  openGraph: { url: 'https://www.parcelgoglobal.com/services' },
}

const servicesJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'ParcelGo Global Services',
  url: 'https://www.parcelgoglobal.com/services',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Airport Lost Item Recovery & Worldwide Delivery', url: 'https://www.parcelgoglobal.com/airports' },
    { '@type': 'ListItem', position: 2, name: 'Customised Express Delivery Solutions', url: 'https://www.parcelgoglobal.com/services' },
    { '@type': 'ListItem', position: 3, name: 'B2B & Large Scale Manufacturing Solutions', url: 'https://www.parcelgoglobal.com/services' },
    { '@type': 'ListItem', position: 4, name: 'Retail Last Mile Delivery Solutions', url: 'https://www.parcelgoglobal.com/services' },
    { '@type': 'ListItem', position: 5, name: 'Empowering Feet on the Street Partner Network', url: 'https://www.parcelgoglobal.com/partner-with-us' },
  ],
}

const SERVICES = [
  {
    num: '01',
    image: '/01_Airport_Lost_Item_Recovery_8K.jpg.jpeg',
    title: 'Airport Lost Item Recovery',
    desc: 'We act as your authorized representative — collecting lost items from 17 airports across India and internationally, and shipping them directly to your doorstep anywhere in the world.',
    features: ['17 airports covered', 'Authorized agent pickup', 'Documentation handled', 'Same-day coordination', 'Worldwide delivery'],
    cta: { label: 'View All Airports', to: '/airports', style: 'yellow' as const },
  },
  {
    num: '02',
    image: '/02_Customised_Express_Delivery_8K.jpg.jpeg',
    title: 'Customised Express Delivery Solutions',
    desc: 'Customised express delivery solutions at domestic and international level, designed to meet your specific timeline and budget requirements with precision and reliability.',
    features: ['Domestic express delivery', 'International express shipping', 'Real-time tracking systems', 'Flexible pickup and delivery schedules'],
    cta: { label: 'Get a Quote', href: 'https://wa.me/918976323555?text=I+need+an+express+delivery+quote', style: 'green' as const },
  },
  {
    num: '03',
    image: '/03_B2B_Manufacturing_Logistics_8K.jpg.jpeg',
    title: 'B2B & Large Scale Manufacturing Solutions',
    desc: 'B2B and large scale manufacturing and export driven customers seeking a solution driven service provider. Comprehensive logistics support for enterprise-level operations.',
    features: ['Large scale manufacturing support', 'Export driven logistics', 'Supply chain integration', 'Dedicated solution-driven service'],
    cta: { label: 'Enquire Now', href: 'https://wa.me/918976323555?text=I+have+a+B2B+logistics+enquiry', style: 'green' as const },
  },
  {
    num: '04',
    image: '/04_Retail_Last_Mile_Delivery_8K.jpg.jpeg',
    title: 'Retail Last Mile Delivery Solutions',
    desc: 'Retail customers wanting last mile delivery solutions supported by modern AI led App and Portal. Advanced technology-driven solutions for seamless customer experience.',
    features: ['Modern AI led applications', 'Customer portal integration', 'Last mile delivery optimization', 'Real-time tracking and notifications'],
    cta: { label: 'Learn More', href: 'https://wa.me/918976323555?text=I+need+last+mile+delivery+solutions', style: 'yellow' as const },
  },
  {
    num: '05',
    image: '/05_ParcelGo_Partner_Network_8K.jpg.jpeg',
    title: 'Empowering Feet on the Street',
    desc: 'Empowering the feet on the street to partner with ParcelGo and serve SMBs across India. Building a comprehensive network of local partners for nationwide coverage.',
    features: ['Local franchise opportunities', 'Training and support', 'Technology platform access', 'Commission-based earnings'],
    cta: { label: 'Join Network', to: '/partner-with-us', style: 'yellow' as const },
  },
]

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }} />

      {/* ── HERO ── */}
      <section className="relative pt-16 min-h-[420px] sm:min-h-[480px] lg:min-h-[540px] flex items-center overflow-hidden bg-[#04214d]">
        <img
          src="/ParcelGo Van and Cargo Aircraft.png"
          alt="ParcelGo express delivery van and cargo aircraft"
          className="absolute top-16 inset-x-0 bottom-0 w-full h-[calc(100%-4rem)] object-cover object-right"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #04214d 0%, rgba(4, 33, 77, 0.94) 28%, rgba(4, 33, 77, 0.55) 48%, rgba(4, 33, 77, 0) 68%)',
          }}
        />

        <div className="w-full px-5 sm:px-10 lg:px-14 relative z-10 py-12 sm:py-16 text-white">
          <div className="max-w-xl mr-auto">
            <div className="text-xs sm:text-sm text-slate-300 mb-6">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <span className="mx-2">›</span>
              <span className="text-white font-semibold">Services</span>
            </div>
            <div className="w-11 h-11 rounded-xl bg-white/15 border border-white/25 backdrop-blur-xs flex items-center justify-center mb-5">
              <i className="fas fa-shipping-fast text-base text-white" />
            </div>
            <h1 className="font-['Poppins'] text-3xl sm:text-4xl lg:text-[48px] font-bold leading-tight tracking-tight mb-3">
              Our Services
            </h1>
            <p className="text-slate-200 text-sm sm:text-base max-w-md leading-relaxed">
              Five strategic pillars driving ParcelGo Global&apos;s expansion across India and internationally.
            </p>
          </div>
        </div>
      </section>

      <main id="main-content">
        {/* ── SERVICES LIST ── */}
        <section className="py-12 sm:py-16 lg:py-20 bg-[#f8fafc]">
          <div className="w-full max-w-7xl mx-auto px-5 sm:px-8">
            <div className="text-center mb-10 sm:mb-14">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0044cc] mb-2">WHAT WE OFFER</p>
              <h2 className="font-['Poppins'] text-2xl sm:text-3xl lg:text-4xl font-bold text-[#04214d] mb-2">
                Our Multi-Pronged Approach
              </h2>
              <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto">
                From airport recovery to B2B logistics — we do it all.
              </p>
            </div>

            <div className="space-y-6 sm:space-y-8">
              {SERVICES.map((s, i) => {
                const isYellow = s.cta.style === 'yellow'
                const btnClass = isYellow
                  ? 'inline-flex items-center justify-center gap-2 bg-[#ffd60a] hover:bg-[#f5cb00] text-[#04214d] font-bold text-xs sm:text-sm px-5 py-2.5 rounded-lg transition-colors shadow-xs'
                  : 'inline-flex items-center justify-center gap-2 bg-[#16c25b] hover:bg-[#14ae51] text-white font-semibold text-xs sm:text-sm px-5 py-2.5 rounded-lg transition-colors shadow-xs'

                return (
                  <div
                    key={s.num}
                    className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-6 lg:gap-8 items-stretch bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow duration-300 p-4 sm:p-6`}
                  >
                    <div className="lg:w-[42%] flex-shrink-0">
                      <div className="rounded-xl overflow-hidden h-56 sm:h-64 lg:h-full lg:min-h-[250px] bg-slate-100">
                        <img
                          src={s.image}
                          alt={s.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    <div className="flex-1 flex flex-col justify-center py-1 sm:py-2 lg:px-2">
                      <h3 className="font-['Poppins'] text-xl sm:text-2xl font-bold text-[#04214d] mb-3">
                        {s.title}
                      </h3>
                      <p className="text-slate-600 text-sm leading-relaxed mb-5">
                        {s.desc}
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
                        {s.features.map(f => (
                          <li key={f} className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
                            <i className="fas fa-check-circle text-[#0044cc] text-sm flex-shrink-0" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                      <div>
                        {s.cta.to ? (
                          <Link href={s.cta.to} className={btnClass}>
                            {s.cta.label} <i className="fas fa-arrow-right text-xs" />
                          </Link>
                        ) : (
                          <a href={s.cta.href} target="_blank" rel="noopener noreferrer" className={btnClass}>
                            {!isYellow && <i className="fab fa-whatsapp text-sm" />}
                            {s.cta.label}
                            {isYellow && <i className="fas fa-arrow-right text-xs" />}
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* ── INTERACTIVE TOOLS ── */}
        <ServiceWidgets />

        {/* ── BOTTOM CTA BANNER ── */}
        <section className="py-12 sm:py-16 bg-white">
          <div className="w-full max-w-7xl mx-auto px-5 sm:px-8">
            <div className="relative rounded-2xl overflow-hidden bg-[#04214d] text-white shadow-xl">
              <img
                src="/01_Airport_Lost_Item_Recovery_8K.jpg.jpeg"
                alt="Airport lost and found assistance"
                className="absolute inset-0 w-full h-full object-cover object-right opacity-35"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(90deg, #04214d 0%, rgba(4, 33, 77, 0.95) 45%, rgba(4, 33, 77, 0.45) 100%)',
                }}
              />
              <div className="relative z-10 p-6 sm:p-10 lg:p-12 max-w-2xl">
                <div className="text-xl mb-3 text-white/90">
                  <i className="fas fa-plane" />
                </div>
                <h2 className="font-['Poppins'] text-2xl sm:text-3xl font-bold mb-3">
                  Lost Something at the Airport?
                </h2>
                <p className="text-slate-200 text-sm sm:text-base mb-7 leading-relaxed">
                  We cover 17 airports across India and internationally — collecting your lost item and shipping it to your door, anywhere in the world.
                </p>
                <div className="flex flex-col sm:flex-row flex-wrap gap-3.5">
                  <Link
                    href="/airports"
                    className="inline-flex items-center justify-center gap-2 bg-[#ffd60a] hover:bg-[#f5cb00] text-[#04214d] font-bold text-sm px-6 py-3 rounded-lg transition-colors shadow-xs"
                  >
                    View All 17 Airports <i className="fas fa-arrow-right text-xs" />
                  </Link>
                  <a
                    href="https://wa.me/918976323555?text=I+lost+an+item+at+the+airport"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[#16c25b] hover:bg-[#14ae51] text-white font-semibold text-sm px-6 py-3 rounded-lg transition-colors shadow-xs"
                  >
                    <i className="fab fa-whatsapp text-base" /> WhatsApp Us Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
