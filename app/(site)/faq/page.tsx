import type { Metadata } from 'next'
import Link from 'next/link'
import FaqAccordion from '@/components/FaqAccordion'

export const metadata: Metadata = {
  title: 'FAQ | Airport Lost & Found & Shipping Questions | ParcelGo Global',
  description: 'Answers to common questions about airport lost item recovery, international shipping, customs, tracking, and business accounts at ParcelGo Global.',
  alternates: { canonical: 'https://www.parcelgoglobal.com/faq' },
  openGraph: { url: 'https://www.parcelgoglobal.com/faq' },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'How do I recover a lost item from an Indian airport?', acceptedAnswer: { '@type': 'Answer', text: "Report it to the airport's Lost & Found department immediately. Most Indian airports hold items for 60–90 days. ParcelGo Global acts as your authorized agent — we collect your item and deliver it anywhere in India or worldwide. WhatsApp +91 89763 23555." } },
    { '@type': 'Question', name: 'Does the airport courier or post lost items to passengers?', acceptedAnswer: { '@type': 'Answer', text: 'No. Airports in India and internationally do NOT courier lost items to passengers. Items must be collected in person or via an authorized representative. ParcelGo Global provides this service — we collect and ship it to you worldwide.' } },
    { '@type': 'Question', name: 'Which airports does ParcelGo cover?', acceptedAnswer: { '@type': 'Answer', text: 'ParcelGo covers 17 airports — Indian: Mumbai, Delhi, Bangalore, Hyderabad, Kolkata, Chennai, Goa, Kochi, Pune, Ahmedabad. International: Dubai, London Heathrow, Paris CDG, Singapore, Hong Kong, Frankfurt, Amsterdam.' } },
    { '@type': 'Question', name: 'How long do Indian airports hold lost items?', acceptedAnswer: { '@type': 'Answer', text: 'Most Indian airports hold unclaimed lost items for 60-90 days, after which they may be auctioned or destroyed. Act immediately.' } },
    { '@type': 'Question', name: 'Can someone else collect my lost item from the airport?', acceptedAnswer: { '@type': 'Answer', text: "Yes. Most airports allow an authorized representative with a signed authorization letter, a copy of your ID, and the representative's valid ID. ParcelGo Global specializes in this." } },
    { '@type': 'Question', name: 'How do I contact ParcelGo Global?', acceptedAnswer: { '@type': 'Answer', text: 'WhatsApp (24/7): +91 89763 23555. Email: corporate@parcelgoglobal.com. Office: 26, Horniman Circle Chambers, SA Brelvi Road, Fort, Mumbai 400001.' } },
  ],
}

const FAQ_CATEGORIES = [
  {
    id: 'lost-found',
    icon: 'fas fa-suitcase-rolling',
    label: 'Airport Lost & Found',
    subtitle: 'Recover lost items at the airport.',
    iconBg: 'bg-[#eef4fc] text-[#0055d4]',
    items: [
      { q: 'How do I recover a lost item from an Indian airport?', a: "Report it to the airport's Lost & Found department immediately. Most Indian airports hold items for 60–90 days. If you cannot go in person, appoint an authorized representative. ParcelGo Global acts as your authorized agent — we collect your item and deliver it anywhere in India or worldwide. WhatsApp us at +91 89763 23555." },
      { q: 'Does the airport courier or post lost items to passengers?', a: 'No. Airports in India and internationally — including Mumbai, Delhi, Dubai (DXB), London Heathrow (LHR), and Singapore Changi (SIN) — do NOT courier lost items to passengers. Items must be collected in person or via an authorized representative. ParcelGo Global provides this service — we collect and ship it to you worldwide.' },
      { q: 'Which airports does ParcelGo cover for lost item recovery?', a: 'We cover 17 airports: Indian: Mumbai (BOM), Delhi (DEL), Bangalore (BLR), Hyderabad (HYD), Kolkata (CCU), Chennai (MAA), Goa (GOI), Kochi (COK), Pune (PNQ), Ahmedabad (AMD). International: Dubai (DXB), London Heathrow (LHR), Singapore (SIN), Paris CDG, Hong Kong (HKG), Frankfurt (FRA), Amsterdam (AMS).' },
      { q: 'How long do Indian airports hold lost items?', a: 'Most Indian airports hold unclaimed lost items for 60–90 days, after which they may be auctioned or destroyed. Mumbai (CSMIA) and Delhi (IGI) typically hold for 90 days. International airports vary — most hold for 30–90 days. Act immediately — do not wait.' },
      { q: 'Can someone else collect my lost item from the airport?', a: "Yes. Most airports allow an authorized representative to collect with: (1) a signed authorization letter from you, (2) a copy of your ID, (3) the representative's valid ID. ParcelGo Global specializes in this — we handle all documentation, collect the item, and deliver it to you anywhere in the world." },
      { q: 'How much does airport lost item recovery cost?', a: "Costs depend on the item's size, weight, and your delivery destination. Inquiry is completely free. WhatsApp us with your airport and item details for an instant, no-obligation quote." },
    ],
  },
  {
    id: 'services',
    icon: 'fas fa-cogs',
    label: 'Services & How It Works',
    subtitle: 'Learn about our services and processes.',
    iconBg: 'bg-[#eef4fc] text-[#0055d4]',
    items: [
      { q: 'What delivery and logistics services do you offer?', a: 'ParcelGo Global offers: (1) Airport Lost Item Recovery & Worldwide Delivery; (2) International Express Shipping (50+ countries); (3) Domestic Premium & Surface Shipping; (4) Same-day & 24-hour time-bound delivery; (5) B2B & bulk logistics; (6) Last-mile retail delivery.' },
      { q: 'How do I book a shipment or schedule a pickup?', a: 'Call/WhatsApp +91 89763 23555. For airport lost item recovery, WhatsApp us immediately with your airport and item description.' },
      { q: 'What are your transit time expectations?', a: 'Domestic: Same-day and 24-hour time-bound options available across India. International: Typically 2–7 business days depending on the destination country and chosen service level.' },
    ],
  },
  {
    id: 'contact',
    icon: 'fas fa-headset',
    label: 'Contact, Tracking & Support',
    subtitle: 'Get help and track your shipment.',
    iconBg: 'bg-[#ecfdf5] text-[#0d8a4e]',
    items: [
      { q: 'How do I contact ParcelGo Global?', a: 'WhatsApp (24/7): +91 89763 23555\nEmail: corporate@parcelgoglobal.com or support@parcelgo.co.in\nOffice: 26, Horniman Circle Chambers, SA Brelvi Road, Fort, Mumbai 400001\nHours: 8 AM – 9 PM IST (support available 24/7 on WhatsApp)' },
      { q: 'How can I track my shipment?', a: 'WhatsApp +91 89763 23555 for a real-time shipment status update — our team will respond instantly.' },
    ],
  },
  {
    id: 'international',
    icon: 'fas fa-globe',
    label: 'International Shipping & Customs',
    subtitle: 'Ship globally with ease.',
    iconBg: 'bg-[#fff7ed] text-[#d97706]',
    items: [
      { q: 'Does ParcelGo help with customs paperwork?', a: 'Yes — ParcelGo Global assists with customs clearance documentation for international shipments. Customers must provide accurate item descriptions and declared values. We coordinate with customs authorities on your behalf.' },
      { q: 'What items are prohibited from shipping?', a: 'Hazardous materials, contraband, and items restricted by Indian or destination country laws. Always check local regulations before shipping. Contact support if you are unsure about specific items.' },
    ],
  },
  {
    id: 'business',
    icon: 'fas fa-handshake',
    label: 'Business Accounts & Franchise',
    subtitle: 'Grow with ParcelGo.',
    iconBg: 'bg-[#eef4fc] text-[#04214d]',
    items: [
      { q: 'How do I open a business account or become a partner?', a: 'Email corporate@parcelgoglobal.com or WhatsApp +91 89763 23555. Franchise options: Store-in-Store (₹25,000) or Dedicated Store (₹1,00,000+). Commission: 15% domestic, 5% international.' },
    ],
  },
]

export default function FAQPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

      {/* ── HERO ── */}
      <section className="relative pt-16 min-h-[420px] sm:min-h-[480px] flex items-center overflow-hidden bg-[#e8f2fd]">
        <img
          src="/Aviation Logistics in the Blue Sky.png"
          alt="ParcelGo aviation logistics in the blue sky"
          fetchPriority="high"
          className="absolute top-16 inset-x-0 bottom-0 w-full h-[calc(100%-4rem)] object-cover object-right"
        />

        <div className="w-full px-5 sm:px-10 lg:px-20 relative z-10 py-12 sm:py-16">
          <div className="max-w-lg">
            <div className="inline-flex items-center gap-2 bg-white/95 border border-blue-100 rounded-full px-4 py-1.5 text-xs font-semibold text-[#04214d] mb-6 shadow-xs">
              <i className="fas fa-home text-[#0055d4]" />
              <Link href="/" className="hover:text-[#0055d4] transition-colors">Home</Link>
              <span className="text-slate-400">›</span>
              <span>FAQ</span>
            </div>
            <h1 className="font-['Poppins'] text-4xl sm:text-5xl font-bold text-[#04214d] leading-[1.1] tracking-tight mb-4">
              Frequently
              <br />
              <span className="text-[#0055d4]">Asked Questions</span>
            </h1>
            <p className="text-slate-700 text-sm sm:text-base max-w-md leading-relaxed">
              Find quick answers to common questions about our services and logistics.
            </p>
            <div className="w-14 h-[3px] bg-[#0055d4] rounded-full mt-5" />
          </div>
        </div>
      </section>

      <main id="main-content" className="bg-[#f4f7fe]">
        <section className="py-12 sm:py-16">
          <div className="container-lg space-y-6">
            {FAQ_CATEGORIES.map(cat => (
              <div
                key={cat.id}
                className="relative bg-gradient-to-r from-[#f3f8ff] via-white to-white border border-blue-100/80 rounded-3xl p-6 sm:p-8 shadow-sm"
              >
                <div className="flex justify-end mb-3 lg:mb-0 lg:absolute lg:top-6 lg:right-8">
                  <span className="text-xs font-semibold text-[#04214d] bg-[#eef4fc] border border-blue-100 px-3.5 py-1 rounded-full">
                    {cat.items.length} {cat.items.length === 1 ? 'question' : 'questions'}
                  </span>
                </div>

                <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                  <div className="lg:col-span-4 lg:border-r lg:border-slate-200/80 lg:pr-6 flex items-center gap-4">
                    <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center flex-shrink-0 text-2xl sm:text-3xl ${cat.iconBg}`}>
                      <i className={cat.icon} />
                    </div>
                    <div>
                      <h2 className="font-['Poppins'] font-bold text-[#04214d] text-base sm:text-lg leading-snug mb-1">
                        {cat.label}
                      </h2>
                      <p className="text-xs sm:text-[13px] text-slate-500">{cat.subtitle}</p>
                    </div>
                  </div>

                  <div className="lg:col-span-8 lg:pt-4">
                    <FaqAccordion items={cat.items} />
                  </div>
                </div>
              </div>
            ))}

            {/* ── STILL HAVE A QUESTION BANNER ── */}
            <div className="bg-gradient-to-r from-[#003399] via-[#0044cc] to-[#04214d] rounded-3xl p-7 sm:p-10 text-white shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center flex-shrink-0 text-2xl">
                  <i className="fas fa-comments" />
                </div>
                <div className="border-l border-white/25 pl-5">
                  <h3 className="font-['Poppins'] text-xl sm:text-2xl font-bold mb-1">Still have a question?</h3>
                  <p className="text-blue-100 text-xs sm:text-sm">Our team is here to help. Get in touch with us anytime.</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 flex-shrink-0">
                <a
                  href="https://wa.me/918976323555?text=I+have+a+question+about+ParcelGo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-[#04214d] font-bold text-xs sm:text-sm px-6 py-3 rounded-full transition-colors shadow-sm"
                >
                  <i className="fab fa-whatsapp text-[#0d8a4e] text-base" />
                  <span>WhatsApp Us</span>
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 border border-white/50 hover:border-white text-white font-semibold text-xs sm:text-sm px-6 py-3 rounded-full transition-colors hover:bg-white/10"
                >
                  <i className="fas fa-envelope text-xs" />
                  <span>Send a Message</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
