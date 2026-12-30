import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: "International Shipping Cost Calculator: Rates, Country Guides & Pricing (2026) | ParcelGo Global",
  description: "Calculate international courier charges from India to USA, UK, UAE, Canada & Australia. Volumetric weight formula, fuel surcharge rules & instant door-to-door express rates.",
  alternates: { canonical: 'https://www.parcelgoglobal.com/blog/international-shipping-cost-calculator' },
  openGraph: { 
    title: "International Shipping Cost Calculator: Rates & Country Guides (2026) | ParcelGo Global",
    description: "Calculate international courier rates from India to USA, UK, UAE, Canada, and 200+ countries. Volumetric weight estimator, customs checklist & express rates.",
    url: 'https://www.parcelgoglobal.com/blog/international-shipping-cost-calculator' 
  },
}

const blogJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, item: { '@id': 'https://www.parcelgoglobal.com', name: 'Home' } },
        { '@type': 'ListItem', position: 2, item: { '@id': 'https://www.parcelgoglobal.com/blog', name: 'Blog' } },
        { '@type': 'ListItem', position: 3, item: { '@id': 'https://www.parcelgoglobal.com/blog/international-shipping-cost-calculator', name: 'International Shipping Cost Calculator' } },
      ],
    },
    {
      '@type': 'BlogPosting',
      headline: "International Shipping Cost Calculator: How Pricing Actually Works (2026)",
      url: 'https://www.parcelgoglobal.com/blog/international-shipping-cost-calculator',
      datePublished: '2026-08-04',
      dateModified: '2026-12-01',
      author: { '@type': 'Organization', name: 'ParcelGo Global' },
      publisher: { '@type': 'Organization', name: 'ParcelGo Global', logo: { '@type': 'ImageObject', url: 'https://www.parcelgoglobal.com/logo.svg' } },
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How is international shipping cost calculated?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'International courier charges are based on Chargeable Weight, which is the higher of actual gross weight or volumetric weight ((Length × Width × Height in cm) / 5000), plus fuel surcharge and destination zone rates.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do I get an instant international shipping quote from India?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Measure your parcel dimensions and weight, check the destination country rate slab, and request a door-to-door express quote from ParcelGo Global for USA, UK, UAE, Canada, Singapore, and 200+ countries.',
          },
        },
      ],
    },
  ],
}

export default function BlogInternationalShippingCalculatorPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }} />
      <div className="hero-gradient pt-20">
        <div className="container-lg py-16 text-white max-w-4xl mx-auto">
          <div className="text-sm text-blue-300 mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link><span className="mx-2">›</span>
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
          </div>
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-xs font-bold px-3 py-1.5 rounded-full mb-6 text-blue-200">💰 International Rates</div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Poppins'] mb-6 leading-tight">International Shipping Cost Calculator: How Pricing Works</h1>
          <div className="flex items-center gap-4 text-sm text-blue-300 flex-wrap">
            <span><i className="far fa-calendar mr-1" />August 4, 2026</span>
            <span>·</span><span><i className="far fa-clock mr-1" />5 min read</span>
            <span>·</span><span><i className="fas fa-building mr-1" />ParcelGo Team</span>
          </div>
        </div>
      </div>
      <main id="main-content">
        <article className="section">
          <div className="container-lg max-w-3xl mx-auto">
            {/* Quick Pricing Table & Calculator Summary Box */}
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 mb-10 shadow-xs">
              <h3 className="text-lg font-bold text-blue-900 font-['Poppins'] mb-2 flex items-center gap-2">
                <i className="fas fa-calculator text-blue-600" /> Instant International Shipping Rate Reference (From India)
              </h3>
              <p className="text-slate-700 text-sm leading-relaxed mb-4">
                International courier rates are calculated using <strong>Chargeable Weight</strong> (the greater of actual gross weight or volumetric weight: <code>(L × W × H in cm) / 5000</code>). Here are typical baseline courier benchmarks for document and express parcel shipments:
              </p>
              
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse bg-white rounded-xl overflow-hidden border border-blue-100">
                  <thead className="bg-blue-100/60 text-blue-950 font-bold">
                    <tr>
                      <th className="py-2.5 px-3">Destination Country</th>
                      <th className="py-2.5 px-3">Transit Time</th>
                      <th className="py-2.5 px-3">Starting Rate (0.5 kg)</th>
                      <th className="py-2.5 px-3">Standard 5 kg Parcel</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-blue-50 text-slate-700">
                    <tr>
                      <td className="py-2.5 px-3 font-semibold">United States (USA)</td>
                      <td className="py-2.5 px-3">3 – 5 Business Days</td>
                      <td className="py-2.5 px-3">From ₹1,850</td>
                      <td className="py-2.5 px-3">From ₹4,950</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-semibold">United Kingdom (UK)</td>
                      <td className="py-2.5 px-3">3 – 4 Business Days</td>
                      <td className="py-2.5 px-3">From ₹1,650</td>
                      <td className="py-2.5 px-3">From ₹4,200</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-semibold">United Arab Emirates (UAE / Dubai)</td>
                      <td className="py-2.5 px-3">2 – 3 Business Days</td>
                      <td className="py-2.5 px-3">From ₹1,150</td>
                      <td className="py-2.5 px-3">From ₹2,850</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-semibold">Canada</td>
                      <td className="py-2.5 px-3">4 – 6 Business Days</td>
                      <td className="py-2.5 px-3">From ₹1,950</td>
                      <td className="py-2.5 px-3">From ₹5,400</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 px-3 font-semibold">Australia</td>
                      <td className="py-2.5 px-3">4 – 6 Business Days</td>
                      <td className="py-2.5 px-3">From ₹1,900</td>
                      <td className="py-2.5 px-3">From ₹5,200</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-4 pt-3 border-t border-blue-200/60 flex flex-wrap items-center justify-between gap-3 text-xs">
                <span className="text-slate-600">Need an exact quote for your parcel dimensions?</span>
                <div className="flex gap-2">
                  <Link href="/services" className="inline-flex items-center gap-1.5 font-bold text-blue-700 hover:text-blue-900 bg-white border border-blue-200 px-3 py-1.5 rounded-lg transition-colors">
                    <span>Explore Express Services</span>
                    <i className="fas fa-arrow-right text-[10px]" />
                  </Link>
                  <a href="https://wa.me/918976323555?text=Hello%2C%20I%20need%20an%20instant%20shipping%20rate%20quote%20for%20an%20international%20package" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-bold text-white bg-[#25D366] hover:bg-[#128C7E] px-3 py-1.5 rounded-lg transition-colors">
                    <i className="fab fa-whatsapp" />
                    <span>Get Instant Quote</span>
                  </a>
                </div>
              </div>
            </div>

            <p className="text-xl text-slate-600 leading-relaxed mb-8">
              Shipping items across borders involves complex charge structures. Understanding how international shipping pricing works is key to finding the most cost-effective rates. Here is a guide on how pricing is determined and how to use calculators.
            </p>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">1. Volumetric Weight Calculations</h2>
            <p className="text-slate-600 mb-4">
              Similar to domestic shipping, international couriers charge based on volumetric weight or actual weight, whichever is higher. Volumetric weight for international cargo uses the standard divisor of 5000:
            </p>
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 mb-6 text-sm">
              <code>(Length x Width x Height in cm) / 5000 = Volumetric Weight (in kg)</code>
            </div>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">2. Remote Area & Emergency Surcharges</h2>
            <p className="text-slate-600 mb-4">
              International routes have additional fees:
            </p>
            <ul className="space-y-2 text-sm text-slate-700 mb-6">
              <li>• <strong>Emergency Situation Surcharges:</strong> Added during peak transit periods or fuel crises.</li>
              <li>• <strong>Address Correction Charges:</strong> Applied if the destination address is incomplete or incorrect.</li>
            </ul>

            <h2 className="text-2xl font-bold text-slate-900 font-['Poppins'] mt-10 mb-4">3. DHL-Integrated Calculator</h2>
            <p className="text-slate-600 mb-4">
              At ParcelGo Global, our pricing integrates directly with DHL tariff networks, letting you calculate real-time, door-to-door shipping rates instantly for over 229 countries.
            </p>

            <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 mt-10 mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-widest text-blue-300 mb-1">
                  NoBag by ParcelGo · Travel Lighter
                </p>
                <h3 className="text-lg font-bold font-['Poppins'] mb-1">
                  Shipping suitcases or excess baggage instead of boxes?
                </h3>
                <p className="text-xs sm:text-sm text-slate-300">
                  Compare door-to-door luggage delivery corridors from the USA and Canada to India with transparent pricing.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                <Link href="/nobag/us-to-india-luggage-delivery" className="px-4 py-2 rounded-xl bg-white text-slate-900 text-xs font-bold hover:bg-blue-50 transition-colors">
                  USA → India
                </Link>
                <Link href="/nobag/canada-to-india-luggage-delivery" className="px-4 py-2 rounded-xl bg-white/10 border border-white/20 text-white text-xs font-bold hover:bg-white/20 transition-colors">
                  Canada → India
                </Link>
              </div>
            </div>

            <div className="flex justify-center mt-10">
              <a href="https://wa.me/918976323555?text=I+need+help+calculating+international+shipping+rates" target="_blank" rel="noopener noreferrer" className="btn-whatsapp px-8 py-4 text-lg">
                <i className="fab fa-whatsapp text-xl" /> WhatsApp to Get an International Price Quote
              </a>
            </div>
          </div>
        </article>
      </main>
    </>
  )
}
