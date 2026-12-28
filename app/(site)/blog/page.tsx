import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Blog — Airport Lost & Found Guides | ParcelGo Global',
  description: 'Expert guides for recovering lost items from Mumbai, Delhi, Bangalore, Hyderabad, and international airports. Step-by-step recovery process, Lost & Found contacts, and worldwide delivery.',
  alternates: { canonical: 'https://www.parcelgoglobal.com/blog' },
  openGraph: { url: 'https://www.parcelgoglobal.com/blog' },
}

const ALL_POSTS = [
  { slug: '/blog/changi-airport-lost-and-found-terminal-guide', tag: '✈️ Changi Airport (SIN)', title: 'Singapore Changi Airport Lost & Found: Complete Terminal 1–4 Guide', excerpt: 'Lost something at Changi? A terminal-by-terminal guide (T1–T4 + Jewel) to reporting, recovery, and getting your item shipped home.', date: 'August 19, 2026', author: 'ParcelGo Team', readTime: '6 min', airports: ['Singapore', 'Changi'] },
  { slug: '/blog/dubai-airport-dxb-lost-and-found-terminal-guide', tag: '✈️ Dubai Airport (DXB)', title: 'Dubai International Airport (DXB) Lost & Found: Terminal 1, 2 & 3 Guide', excerpt: 'A terminal-by-terminal guide to reporting a lost item at Dubai International Airport (DXB) and getting it recovered and shipped to you.', date: 'August 19, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['Dubai', 'DXB'] },
  { slug: '/blog/heathrow-airport-lost-and-found-terminal-guide', tag: '✈️ Heathrow Airport (LHR)', title: 'London Heathrow Lost & Found: Terminal 2, 3, 4 & 5 Guide', excerpt: 'A complete terminal-by-terminal guide to reporting and recovering a lost item at London Heathrow Airport, across T2, T3, T4 and T5.', date: 'August 19, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['London', 'Heathrow'] },
  { slug: '/blog/amsterdam-schiphol-lost-and-found-guide', tag: '✈️ Schiphol Airport (AMS)', title: 'Amsterdam Schiphol Lost & Found: How to Report, Contact & Collect Your Item', excerpt: 'How lost and found actually works at Amsterdam Schiphol — reporting, the drop-off process, and how to get a recovered item shipped to you.', date: 'August 19, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['Amsterdam', 'Schiphol'] },
  { slug: '/blog/paris-cdg-airport-lost-and-found-guide', tag: '✈️ CDG Airport (CDG)', title: 'Paris Charles de Gaulle (CDG) Lost & Found: Complete Contact & Recovery Guide', excerpt: 'A complete guide to Objets Trouvés at Charles de Gaulle Airport — how CDG lost and found process works and how to recover your item.', date: 'August 19, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['Paris', 'CDG'] },
  { slug: '/blog/mumbai-airport-terminal-2-lost-and-found', tag: '✈️ Mumbai Airport (BOM)', title: 'Mumbai Airport Terminal 2 Lost & Found: Direct Contact & Recovery Process', excerpt: 'How to report and recover a lost item at Mumbai Airport Terminal 2, and how to get it shipped to you if you\'ve already left the city.', date: 'August 19, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['Mumbai'] },
  { slug: '/blog/unclaimed-airport-lost-and-found-auction-process', tag: '🧳 Lost & Found Explainer', title: 'What Happens to Unclaimed Airport Lost & Found Items? (The Auction Process Explained)', excerpt: 'What actually happens to items nobody claims at airport lost and found — the holding period, auctions, and why reporting fast matters.', date: 'August 19, 2026', author: 'ParcelGo Team', readTime: '6 min', airports: ['All airports'] },
  { slug: '/blog/delhi-airport-tracking-status-gw-explained', tag: '📦 Tracking Guide', title: 'What Does "GW" Mean on Your Delhi Airport Tracking? A Status Code Guide', excerpt: 'Seeing "GW" on a Delhi airport tracking update? Here\'s what it most commonly means, and what to do if your shipment seems stuck.', date: 'August 19, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['Delhi'] },
  { slug: '/blog/airport-lost-items-recovery', tag: '✈️ Lost & Found Guide', title: 'Your Complete Guide to Recovering Lost Items from Indian Airports', excerpt: "Lost your laptop, passport, or wallet at an Indian airport? This guide walks you through exactly what to do — from the first 60 minutes to nationwide doorstep delivery.", date: 'January 7, 2026', author: 'ParcelGo Team', readTime: '10 min', airports: ['Mumbai', 'Delhi', 'Bangalore', 'Hyderabad'] },
  { slug: '/blog/mumbai-airport-lost-and-found', tag: '✈️ Mumbai Airport (BOM)', title: 'Mumbai Airport Lost & Found — Complete Recovery Guide 2024', excerpt: "Lost something at Chhatrapati Shivaji Maharaj International Airport? Terminal contacts, 90-day hold rules, and how ParcelGo recovers and delivers your item.", date: 'December 1, 2024', author: 'ParcelGo Team', readTime: '8 min', airports: ['Mumbai'] },
  { slug: '/blog/bangalore-airport-lost-and-found', tag: '✈️ Bangalore Airport (BLR)', title: 'Bangalore Airport Lost & Found — Complete Recovery Guide 2024', excerpt: 'Lost an item at Kempegowda International Airport Bengaluru? BIAL Lost & Found contacts, 60-day hold window, step-by-step recovery, and worldwide delivery via ParcelGo.', date: 'December 10, 2024', author: 'Rahul Thakkar', readTime: '8 min', airports: ['Bangalore'] },
  { slug: '/blog/hyderabad-airport-lost-and-found', tag: '✈️ Hyderabad Airport (HYD)', title: 'Hyderabad Airport Lost & Found — Complete Recovery Guide 2024', excerpt: 'Left something at Rajiv Gandhi International Airport? RGIA contacts, 60-day hold rules, authorized collection process, and how ParcelGo delivers your item anywhere in the world.', date: 'December 15, 2024', author: 'Priya Sharma', readTime: '7 min', airports: ['Hyderabad'] },
  { slug: '/blog/delhi-airport-lost-and-found-guide', tag: '✈️ Delhi Airport (DEL)', title: 'Delhi Airport Lost & Found — Your Complete Guide to IGI Recovery', excerpt: 'Lost something at Indira Gandhi International Airport? This guide has T1/T2/T3 terminal contacts, DIAL Lost & Found process, and how ParcelGo recovers and ships your item.', date: 'March 10, 2024', author: 'ParcelGo Team', readTime: '9 min', airports: ['Delhi'] },
  { slug: '/blog/lost-passport-at-airport', tag: '🛂 Passport & Documents', title: "Lost Your Passport at the Airport? Here's Exactly What to Do", excerpt: "Losing a passport at an airport is frightening — but it's recoverable. This guide covers the emergency steps, Indian consulate process, and how to fast-track your passport recovery.", date: 'February 20, 2024', author: 'ParcelGo Team', readTime: '7 min', airports: ['All airports'] },
  { slug: '/blog/lost-duty-free-items', tag: '🛍️ Duty-Free & Shopping', title: 'Lost Duty-Free Items at the Airport? Step-by-Step Recovery Guide', excerpt: 'Forgot your duty-free shopping bag at the airport or onboard? Learn the rules for liquid exemptions, customs, and how to recover your items.', date: 'July 30, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['All airports'] },
  { slug: '/blog/baggage-compensation-vs-lost-found', tag: '⚖️ Regulations & Tips', title: 'Airline Baggage Compensation vs Airport Lost & Found: Key Differences', excerpt: 'Understand the difference between airline baggage compensation for lost checked bags versus retrieving left-behind items from the airport lost & found.', date: 'July 30, 2026', author: 'ParcelGo Team', readTime: '6 min', airports: ['All airports'] },
  { slug: '/blog/lost-wallet-at-airport', tag: '💳 Wallet & Cards', title: 'Lost Your Wallet at the Airport? Do These 5 Things Immediately', excerpt: 'Losing a wallet at the airport is stressful. Learn the immediate steps to take, card-blocking checklists, and how ParcelGo recovers and delivers it to you.', date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '6 min', airports: ['All airports'] },
  { slug: '/blog/lost-phone-at-airport', tag: '📱 Devices & Tech', title: 'Lost Your Phone at the Airport? How to Track & Recover It', excerpt: 'Lost your smartphone at the airport? Learn how to track it using Find My iPhone or Google Find My Device, report it, and have ParcelGo deliver it home.', date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '6 min', airports: ['All airports'] },
  { slug: '/blog/what-happens-lost-baggage-india', tag: '🧳 Checked Baggage', title: 'What Happens to Lost Baggage in India? The Full Claim Process Explained', excerpt: 'Lost checked baggage at an Indian airport? Learn the airline claim rules, baggage tracking process, and your rights to compensation under DGCA rules.', date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '6 min', airports: ['All airports'] },
  { slug: '/blog/airport-lost-item-delivered-home', tag: '🚚 Doorstep Delivery', title: 'Can You Get a Lost Airport Item Delivered to Your Home?', excerpt: "Official airports require in-person collection for lost property. Learn how you can get your lost items collected and delivered directly to your home worldwide.", date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['All airports'] },
  { slug: '/blog/same-day-delivery-mumbai', tag: '🚀 Same-Day Shipping', title: 'Same-Day Delivery in Mumbai: How It Actually Works', excerpt: 'Need something delivered across Mumbai today? Learn about same-day courier options, transit times, and how ParcelGo handles urgent shipments.', date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['All airports'] },
  { slug: '/blog/same-day-delivery-delhi', tag: '🚀 Same-Day Shipping', title: 'Same-Day Delivery in Delhi NCR: How It Works', excerpt: 'Need urgent delivery across Delhi, Noida, Gurgaon, or Ghaziabad today? Learn about same-day courier options, transit routes, and booking details.', date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['All airports'] },
  { slug: '/blog/airport-to-airport-courier-service', tag: '✈️ Cargo & Logistics', title: 'Airport-to-Airport Courier Service: What It Is & When You Need It', excerpt: 'Learn how airport-to-airport cargo and courier shipping works, the transit timelines, customs rules, and when to choose it over standard door-to-door options.', date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['All airports'] },
  { slug: '/blog/how-courier-pricing-works-india', tag: '💰 Pricing & Tips', title: 'How Courier Pricing Works in India & How to Avoid Overpaying', excerpt: 'Demystifying domestic courier charges in India. Learn about volumetric weight calculations, zone pricing, fuel surcharges, and hidden fees.', date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['All airports'] },
  { slug: '/blog/urgent-document-delivery-service', tag: '📄 Documents & Contracts', title: 'Urgent Document Delivery Service: Legal & Business Papers', excerpt: 'Need to send urgent contracts, passports, transcripts, or corporate files? Learn how ParcelGo handles time-critical, secure document delivery.', date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['All airports'] },
  { slug: '/blog/airport-to-doorstep-delivery', tag: '🚀 Airport Zone Express', title: 'From the Airport to Your Doorstep: Airport-Zone Couriers', excerpt: 'Learn how airport-zone courier hubs work, the benefits of shipping direct from airport customs warehouses, and how it fast-tracks doorstep delivery.', date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['All airports'] },
  { slug: '/blog/airline-loses-luggage-what-to-do', tag: '🧳 Lost Luggage', title: "What Happens If an Airline Loses Your Luggage? (And What They Won't Tell You)", excerpt: "Baggage lost by your airline? Learn the immediate steps to take at the airport, how to file a claim, and what rights you have to reimbursement.", date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['All airports'] },
  { slug: '/blog/delayed-baggage-claim-process-india', tag: '⚖️ Claims & Rights', title: 'Delayed Baggage in India: The Claim Process', excerpt: 'Baggage delays are a common issue for domestic and international travelers in India. Under DGCA directives, passenger rights are protected, and airlines must deliver delayed bags to your address.', date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['All airports'] },
  { slug: '/blog/travel-insurance-lost-luggage-india', tag: '🛡️ Travel Insurance', title: 'Do You Actually Need Travel Insurance for Lost Luggage?', excerpt: 'Is travel insurance necessary for lost or delayed bags in India? Compare standard airline liability payouts vs travel insurance benefits.', date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['All airports'] },
  { slug: '/blog/nothinglost-parcelgo-assure-protection', tag: '🛡️ NothingLost™', title: 'Inside NothingLost™: How ParcelGo Assure Protects Your Travel', excerpt: 'Learn how the NothingLost™ baggage tracking network and ParcelGo Assure work together to guarantee compensation and recovery of lost suitcases.', date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['All airports'] },
  { slug: '/blog/parcelgo-membership-tiers-compared', tag: '👑 Membership Tiers', title: 'ParcelGo Membership Tiers Compared: Waypoint to Sovereign', excerpt: "Explore ParcelGo Global's travel logistics membership plans. Compare Waypoint, Meridian, Zenith, and Sovereign tiers to choose the best protection.", date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['All airports'] },
  { slug: '/blog/international-shipping-cost-calculator', tag: '💰 International Rates', title: 'International Shipping Cost Calculator: How Pricing Works', excerpt: 'Learn how international courier rates are calculated, how fuel surcharges work, and how to use calculators to get cheap door-to-door shipping.', date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['All airports'] },
  { slug: '/blog/shipping-to-usa-from-india', tag: '🇺🇸 US Corridors', title: 'Shipping to the USA from India: Cost, Time & Customs', excerpt: 'Learn how to ship packages to the United States from India. Discover the transit timelines, shipping costs, and US customs duty regulations.', date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '6 min', airports: ['All airports'] },
  { slug: '/blog/customs-duty-calculator-india', tag: '🛃 Customs & Taxes', title: 'Customs Duty Calculator India: How It Works', excerpt: 'Learn how customs duty, IGST, and import tariffs are calculated on packages entering India, and how to avoid unexpected customs clearance fees.', date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['All airports'] },
  { slug: '/blog/documents-required-international-shipping', tag: '📋 Document Checklists', title: 'Documents Required for International Shipping: Checklist', excerpt: 'What documents do you need to ship a package abroad from India? Check our complete document checklist including KYC, commercial invoices, and declarations.', date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['All airports'] },
  { slug: '/blog/door-to-door-international-shipping', tag: '🚚 Shipping & Logistics', title: 'Door-to-Door International Shipping: Guide', excerpt: 'Learn what door-to-door international shipping is, how customs clearances are managed, and how ParcelGo handles the entire shipping process.', date: 'August 4, 2026', author: 'ParcelGo Team', readTime: '5 min', airports: ['All airports'] },
]

const POST_IMAGES = [
  '/blog-thumbs/changi.jpeg',
  '/blog-thumbs/dubai.jpeg',
  '/blog-thumbs/heathrow.jpeg',
]

function getPostThumb(_slug: string, idx: number): string {
  return POST_IMAGES[idx % POST_IMAGES.length]
}

export default function BlogIndexPage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative pt-16 min-h-[480px] sm:min-h-[540px] lg:min-h-[580px] flex items-center overflow-hidden bg-[#eef5fd]">
        <img
          src="/Aviation World Map Waves.png"
          alt="Global aviation network map"
          fetchPriority="high"
          className="absolute top-16 inset-x-0 bottom-0 w-full h-[calc(100%-4rem)] object-cover object-center"
        />

        <div className="container-lg relative z-10 py-12 sm:py-16 text-center">
          <div className="inline-flex items-center gap-2 bg-white/95 border border-blue-100 rounded-full px-4 py-1.5 text-xs font-semibold text-[#04214d] mb-6 shadow-xs">
            <i className="fas fa-book-open text-[#0044cc]" />
            <span>Expert Guides &amp; Resources</span>
            <i className="fas fa-arrow-right text-[10px] text-[#0044cc]" />
          </div>
          <h1 className="font-['Poppins'] text-3xl sm:text-4xl lg:text-[48px] font-bold text-[#04214d] leading-[1.12] tracking-tight max-w-3xl mx-auto">
            Airport Lost &amp; Found —
            <br />
            Expert Guides
          </h1>
          <div className="w-28 h-[3px] bg-[#ffd60a] rounded-full mx-auto my-5" />
          <p className="text-slate-700 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Comprehensive guides for recovering lost items from airports across India and internationally — with exact contacts, timelines, and step-by-step processes.
          </p>
        </div>
      </section>

      <main id="main-content" className="bg-[#f8fafc]">
        {/* ── STATS STRIP ── */}
        <section className="bg-white border-y border-slate-100 py-7">
          <div className="container-lg">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:divide-x lg:divide-slate-200">
              {[
                { icon: 'fas fa-book-open', value: '6', label: 'Expert Guides' },
                { icon: 'fas fa-plane', value: '17', label: 'Airports Covered' },
                { icon: 'fas fa-globe', value: '50+', label: 'Countries Served' },
                { icon: 'fab fa-whatsapp', value: '24/7', label: 'WhatsApp Support' },
              ].map(s => (
                <div key={s.label} className="flex items-center justify-center gap-3.5 lg:px-6">
                  <div className="w-10 h-10 rounded-full bg-[#eef4fc] text-[#0044cc] flex items-center justify-center flex-shrink-0">
                    <i className={`${s.icon} text-sm`} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold font-['Poppins'] text-[#0044cc] leading-tight">{s.value}</p>
                    <p className="text-xs text-slate-600 font-medium">{s.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── BLOG POSTS GRID ── */}
        <section className="py-12 sm:py-16">
          <div className="container-lg">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {ALL_POSTS.map((post, i) => (
                <Link
                  key={post.slug}
                  href={post.slug}
                  className="group bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-lg hover:border-[#0044cc]/40 transition-all duration-300 overflow-hidden flex flex-col"
                >
                  <div className="relative h-44 overflow-hidden bg-slate-100">
                    <img
                      src={getPostThumb(post.slug, i)}
                      alt={post.title}
                      loading={i < 3 ? 'eager' : 'lazy'}
                      decoding="async"
                      className={`w-full h-full object-cover ${post.slug.includes('mumbai') ? 'object-right' : ''} group-hover:scale-105 transition-transform duration-300`}
                    />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-xs text-[#04214d] text-[11px] font-bold px-3 py-1 rounded-full shadow-xs">
                      {post.tag}
                    </span>
                  </div>

                  <div className="p-6 flex flex-col flex-1">
                    <h2 className="font-bold text-[#04214d] font-['Poppins'] text-base leading-snug mb-2.5 group-hover:text-[#0044cc] transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-slate-600 text-xs sm:text-[13px] leading-relaxed mb-4 line-clamp-3 flex-1">
                      {post.excerpt}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {post.airports.map(a => (
                        <span key={a} className="text-[11px] font-semibold bg-[#eef4fc] text-[#0044cc] px-2.5 py-0.5 rounded-full">
                          {a}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between text-xs text-slate-500 pt-3.5 border-t border-slate-100">
                      <div className="flex items-center gap-3">
                        <span><i className="far fa-calendar mr-1 text-[#0044cc]" />{post.date}</span>
                        <span><i className="far fa-clock mr-1 text-[#0044cc]" />{post.readTime} read</span>
                      </div>
                      <span className="w-7 h-7 rounded-full bg-[#eef4fc] text-[#0044cc] group-hover:bg-[#0044cc] group-hover:text-white flex items-center justify-center transition-colors flex-shrink-0">
                        <i className="fas fa-arrow-right text-[10px]" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── BOTTOM SUNSET CTA BANNER ── */}
        <section className="relative min-h-[460px] sm:min-h-[540px] lg:min-h-[600px] flex items-center py-24 sm:py-32 overflow-hidden bg-[#04214d]">
          <img
            src="/Modern Airport Departures Terminal Sunset.png"
            alt="Modern airport departures terminal at sunset"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          <div className="container-lg relative z-10">
            <div className="relative max-w-3xl mx-auto bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl pt-12 pb-10 px-6 sm:px-12 text-center border border-white/80">
              <div className="absolute -top-7 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full bg-[#00338d] border-4 border-white text-white shadow-md flex items-center justify-center">
                <i className="fas fa-suitcase-rolling text-xl" />
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold font-['Poppins'] text-[#04214d] mb-3">
                Lost Something <span className="text-[#0044cc]">at an Airport?</span>
              </h2>
              <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto mb-8 leading-relaxed">
                Don&apos;t navigate it alone. WhatsApp ParcelGo Global and our team will handle the entire recovery and delivery process for you.
              </p>

              <a
                href="https://wa.me/918976323555?text=I+lost+an+item+at+the+airport+and+need+help"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#0d8a4e] hover:bg-[#0a7140] text-white font-semibold text-sm px-6 py-3.5 rounded-full transition-colors shadow-lg"
              >
                <i className="fab fa-whatsapp text-base" />
                <span className="border-l border-white/25 pl-3">WhatsApp +91 89763 23555</span>
                <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                  <i className="fas fa-arrow-right text-[10px]" />
                </span>
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
