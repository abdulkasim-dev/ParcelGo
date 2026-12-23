'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'

const RATES = {
  waypoint: 4990,
  meridian: 9990,
  zenith: 19990,
  sovereign: 49990,
}

const TIER_NAMES = {
  waypoint: 'Waypoint Membership',
  meridian: 'Meridian Membership',
  zenith: 'Zenith Membership',
  sovereign: 'Sovereign Membership',
}

const CERT_PREFIXES = {
  waypoint: 'WPT',
  meridian: 'MRD',
  zenith: 'ZNT',
  sovereign: 'SVR',
}

const returnPolicy = {
  '@type': 'MerchantReturnPolicy',
  applicableCountry: 'IN',
  returnPolicyCategory: 'https://schema.org/MerchantReturnNotPermitted',
}

const shippingDetails = {
  '@type': 'OfferShippingDetails',
  shippingRate: {
    '@type': 'MonetaryAmount',
    value: '0',
    currency: 'INR',
  },
  shippingDestination: {
    '@type': 'DefinedRegion',
    addressCountry: 'IN',
  },
  deliveryTime: {
    '@type': 'ShippingDeliveryTime',
    handlingTime: {
      '@type': 'QuantitativeValue',
      minValue: '0',
      maxValue: '1',
      unitCode: 'DAY',
    },
    transitTime: {
      '@type': 'QuantitativeValue',
      minValue: '1',
      maxValue: '5',
      unitCode: 'DAY',
    },
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'ParcelGo Membership',
  image: ['https://www.parcelgoglobal.com/membership-og.jpg'],
  description: 'Annual membership covering airport Lost & Found, Air Express, and international shipping across India.',
  brand: { '@type': 'Brand', name: 'ParcelGo Global' },
  offers: [
    {
      '@type': 'Offer',
      name: 'Waypoint',
      price: '4990',
      priceCurrency: 'INR',
      url: 'https://www.parcelgoglobal.com/membership',
      availability: 'https://schema.org/InStock',
      shippingDetails,
      hasMerchantReturnPolicy: returnPolicy,
    },
    {
      '@type': 'Offer',
      name: 'Meridian',
      price: '9990',
      priceCurrency: 'INR',
      url: 'https://www.parcelgoglobal.com/membership',
      availability: 'https://schema.org/InStock',
      shippingDetails,
      hasMerchantReturnPolicy: returnPolicy,
    },
    {
      '@type': 'Offer',
      name: 'Zenith',
      price: '19990',
      priceCurrency: 'INR',
      url: 'https://www.parcelgoglobal.com/membership',
      availability: 'https://schema.org/InStock',
      shippingDetails,
      hasMerchantReturnPolicy: returnPolicy,
    },
    {
      '@type': 'Offer',
      name: 'Sovereign',
      price: '49990',
      priceCurrency: 'INR',
      url: 'https://www.parcelgoglobal.com/membership',
      availability: 'https://schema.org/InStock',
      shippingDetails,
      hasMerchantReturnPolicy: returnPolicy,
    },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.8',
    reviewCount: '124',
  },
  review: {
    '@type': 'Review',
    reviewRating: {
      '@type': 'Rating',
      ratingValue: '5',
      bestRating: '5',
    },
    author: {
      '@type': 'Person',
      name: 'Rajesh Kumar',
    },
    reviewBody:
      "ParcelGo's Meridian membership saved me so much hassle when my luggage was delayed at Bangalore airport. Extremely fast recovery and delivery!",
  },
}

const MEMBERSHIP_SERVICES = [
  {
    icon: 'fas fa-search',
    name: 'Lost & Found',
    desc: 'Left something behind at the airport? Our agents locate, recover, and ship it to your door — anywhere in India or worldwide.',
  },
  {
    icon: 'fas fa-plane-departure',
    name: 'Air Express',
    desc: "Same-day and next-flight-out delivery for urgent items, across India's major airport network.",
  },
  {
    icon: 'fas fa-suitcase-rolling',
    name: 'Door-to-Door Baggage',
    desc: 'We collect your baggage from home and deliver it to your destination — or the airport — so you travel without carrying it.',
  },
  {
    icon: 'fas fa-globe',
    name: 'International Shipping',
    desc: 'Send excess baggage, gifts, or goods abroad with tracked, door-to-door international shipping.',
  },
  {
    icon: 'fas fa-shopping-bag',
    name: 'Shopping Bag Delivery',
    desc: 'Shop freely at duty-free or in the city — we collect your bags and deliver them home, so you fly back with just your ticket.',
  },
]

const HOW_STEPS = [
  {
    num: '01',
    title: 'Choose your membership tier',
    desc: "Select Waypoint, Meridian, Zenith, or Sovereign based on how often you travel and which services you'll use most.",
  },
  {
    num: '02',
    title: 'Activate on ParcelGo',
    desc: 'Activate your annual membership securely via Razorpay — a single yearly payment. Your membership card is issued instantly.',
  },
  {
    num: '03',
    title: 'Book any service, anytime',
    desc: 'Lost & Found, Air Express, baggage pickup, international shipping, or shopping bag delivery — request any of them through WhatsApp.',
  },
  {
    num: '04',
    title: 'We handle the goods, door to door',
    desc: "Our airport-trained agents collect, pack, and deliver — fully tracked, at your membership tier's included rates and discounts.",
  },
]

const TIERS: Array<{
  key: 'waypoint' | 'meridian' | 'zenith' | 'sovereign'
  name: string
  cover: string
  rate: string
  popular?: boolean
  features: string[]
}> = [
  {
    key: 'waypoint',
    name: 'Waypoint',
    cover: 'Occasional traveller',
    rate: '₹4,990',
    features: [
      '1 domestic Lost & Found / yr, up to 3kg',
      'Priority service',
      '10% off on rest of the services',
      'WhatsApp-first support',
    ],
  },
  {
    key: 'meridian',
    name: 'Meridian',
    cover: 'Frequent domestic + intl. traveller',
    rate: '₹9,990',
    popular: true,
    features: [
      'Everything in Waypoint',
      '1 Air Express next-day / yr, up to 3kg',
      '20% off Air Express',
      '1 free intl. shipment / yr, up to 1kg',
    ],
  },
  {
    key: 'zenith',
    name: 'Zenith',
    cover: 'Power traveller',
    rate: '₹19,990',
    features: [
      'Everything in Meridian',
      '30% off Air Express',
      '2 free intl. shipments / yr, up to 1kg each',
      'Dedicated recovery agent',
    ],
  },
  {
    key: 'sovereign',
    name: 'Sovereign',
    cover: 'Family & business membership',
    rate: '₹49,990',
    features: [
      'Everything in Zenith',
      '30% off on all services',
      '24-hour priority SLA, all services',
      'Dedicated account manager',
      'Up to 5 members on one plan',
    ],
  },
]

function fmt(n: number) {
  return '₹' + Math.round(n).toLocaleString('en-IN')
}

export default function MembershipPage() {
  const [tier, setTier] = useState<'waypoint' | 'meridian' | 'zenith' | 'sovereign'>('meridian')
  const [members, setMembers] = useState<number>(1)
  const [certSuffix, setCertSuffix] = useState<string>('084721')

  const [isRakhiGift, setIsRakhiGift] = useState<boolean>(false)
  const [recipientName, setRecipientName] = useState<string>('')
  const [validationError, setValidationError] = useState<string>('')

  const sisterNameInputRef = useRef<HTMLInputElement>(null)

  const logAnalyticsEvent = (eventName: string, eventParams?: any) => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      ;(window as any).gtag('event', eventName, {
        campaign: 'rakhi_membership',
        ...eventParams,
      })
    }
  }

  useEffect(() => {
    logAnalyticsEvent('rakhi_page_view')
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search)
      if (params.get('ref') === 'rakhi_home' || params.get('campaign') === 'rakhi') {
        setIsRakhiGift(true)
        logAnalyticsEvent('rakhi_gift_toggle', { enabled: true, source: 'ref_param' })
      }
    }
  }, [])

  useEffect(() => {
    setCertSuffix(Math.floor(100000 + Math.random() * 900000).toString())
  }, [tier])

  const rate = RATES[tier]
  const total = rate * members
  const gst = total * 1.18

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMembers(parseInt(e.target.value))
  }

  const handleTierChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setTier(e.target.value as 'waypoint' | 'meridian' | 'zenith' | 'sovereign')
  }

  const selectTier = (selected: 'waypoint' | 'meridian' | 'zenith' | 'sovereign') => {
    setTier(selected)
  }

  return (
    <div className="min-h-screen bg-white text-[#04214d] font-['Inter'] overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ── RAKHI ANNOUNCEMENT BAR ── */}
      <div className="bg-[#04214d] text-white text-center py-2.5 px-4 text-xs sm:text-sm border-b border-white/10">
        <span>
          🎁 <strong className="text-[#ffd60a]">Rakhi Special</strong>: Gift your sister a year of travel protection (Lost &amp; Found, Air Express, Baggage).
        </span>
      </div>

      {/* ── NAV ── */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-xs">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center flex-shrink-0">
            <img src="/logo.svg" alt="ParcelGo Global" className="h-12 sm:h-14 w-auto max-w-[180px]" />
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-xs sm:text-sm font-medium text-slate-600">
            <a href="#services" className="hover:text-[#0044cc] transition-colors">Services</a>
            <a href="#how" className="hover:text-[#0044cc] transition-colors">How it works</a>
            <a href="#tiers" className="hover:text-[#0044cc] transition-colors">Membership</a>
            <a href="#calculator" className="hover:text-[#0044cc] transition-colors">Get a plan</a>
          </nav>

          <button
            type="button"
            onClick={() => document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-[#ffd60a] hover:bg-[#f5cb00] text-[#04214d] font-bold text-xs sm:text-sm px-5 py-2.5 rounded-md transition-colors shadow-xs whitespace-nowrap"
          >
            Join ParcelGo
          </button>
        </div>
      </header>

      {/* ── HERO ── */}
      <section className="relative min-h-[500px] sm:min-h-[560px] flex items-center overflow-hidden bg-[#04214d] text-white" id="home">
        <img
          src="/Freighter Loading at Sunset.png"
          alt="Freighter aircraft loading cargo at sunset"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-right"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #04214d 0%, rgba(4, 33, 77, 0.95) 36%, rgba(4, 33, 77, 0.7) 58%, rgba(4, 33, 77, 0.25) 82%, rgba(4, 33, 77, 0.1) 100%)',
          }}
        />

        <div className="w-full px-5 sm:px-10 lg:px-20 relative z-10 py-14 sm:py-16">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ffd60a] mb-3">
              INDIA&apos;S TRAVEL LOGISTICS PLATFORM
            </p>
            <h1 className="font-['Poppins'] text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.08] tracking-tight mb-4">
              Travel Light.
              <br />
              <span className="text-[#ffd60a]">We Handle The Rest.</span>
            </h1>
            <div className="w-14 h-[3px] bg-[#ffd60a] rounded-full mb-5" />
            <p className="text-slate-200 text-sm sm:text-base max-w-xl leading-relaxed mb-7">
              One membership for everything your goods need while you travel — Lost &amp; Found recovery, Air Express delivery,
              door-to-door baggage collection, international shipping, and shopping bag delivery. We take care of the goods. You
              take care of the trip.
            </p>
            <div className="flex flex-wrap gap-3 mb-8">
              <button
                type="button"
                onClick={() => document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-[#ffd60a] hover:bg-[#f5cb00] text-[#04214d] font-bold text-sm px-6 py-3 rounded-md transition-colors shadow-xs"
              >
                Choose Your Plan
              </button>
              <button
                type="button"
                onClick={() => document.getElementById('how')?.scrollIntoView({ behavior: 'smooth' })}
                className="border border-white/40 hover:border-white text-white font-semibold text-sm px-6 py-3 rounded-md transition-colors bg-white/5"
              >
                How it works ↓
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-200">
              <span>95 years in logistics</span>
              <span className="text-[#ffd60a]">•</span>
              <span>Every major Indian airport</span>
              <span className="text-[#ffd60a]">•</span>
              <span>Domestic &amp; international coverage</span>
              <span className="text-[#ffd60a]">•</span>
              <span>One membership, five services</span>
            </div>
          </div>
        </div>
      </section>

      <main>
        {/* ── SERVICES ── */}
        <section className="py-16 sm:py-20 bg-white border-b border-slate-100" id="services">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="mb-10">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0044cc] mb-2">ONE MEMBERSHIP, FIVE SERVICES</p>
              <div className="w-10 h-[3px] bg-[#ffd60a] rounded-full mb-3" />
              <h2 className="font-['Poppins'] text-2xl sm:text-3xl font-bold text-[#04214d] mb-3">
                Everything your goods need, covered
              </h2>
              <p className="text-slate-600 text-sm sm:text-base max-w-2xl leading-relaxed">
                ParcelGo powers logistics for travellers, airlines, and airports. We look after what you&apos;re carrying — not
                you — across every stage of a domestic or international trip.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {MEMBERSHIP_SERVICES.map(s => (
                <div
                  key={s.name}
                  className="bg-[#f4f7fe] rounded-2xl border border-blue-100/80 p-6 hover:shadow-md transition-shadow flex flex-col"
                >
                  <div className="w-11 h-11 rounded-xl bg-white border border-blue-100 text-[#0044cc] flex items-center justify-center mb-4 shadow-2xs">
                    <i className={`${s.icon} text-base`} />
                  </div>
                  <h3 className="font-['Poppins'] font-bold text-base text-[#04214d] mb-2">{s.name}</h3>
                  <p className="text-slate-600 text-xs leading-relaxed flex-1">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── HOW IT WORKS ── */}
        <section className="py-16 sm:py-20 bg-[#f8fafc] border-b border-slate-100" id="how">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="mb-10">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0044cc] mb-2">HOW IT WORKS</p>
              <div className="w-10 h-[3px] bg-[#ffd60a] rounded-full mb-3" />
              <h2 className="font-['Poppins'] text-2xl sm:text-3xl font-bold text-[#04214d] mb-2">
                Four steps to a lighter trip
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                From membership to doorstep delivery — every service runs through one platform.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {HOW_STEPS.map(step => (
                <div key={step.num} className="bg-white rounded-2xl border border-slate-200/80 p-6 shadow-xs">
                  <div className="w-10 h-10 rounded-full bg-[#04214d] text-[#ffd60a] font-['Poppins'] font-bold text-sm flex items-center justify-center mb-4">
                    {step.num}
                  </div>
                  <h4 className="font-['Poppins'] font-bold text-base text-[#04214d] mb-2">{step.title}</h4>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── MEMBERSHIP TIERS ── */}
        <section className="py-16 sm:py-20 bg-white border-b border-slate-100" id="tiers">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="mb-10">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0044cc] mb-2">MEMBERSHIP TIERS</p>
              <div className="w-10 h-[3px] bg-[#ffd60a] rounded-full mb-3" />
              <h2 className="font-['Poppins'] text-2xl sm:text-3xl font-bold text-[#04214d] mb-2">Choose your tier</h2>
              <p className="text-slate-600 text-sm sm:text-base max-w-3xl">
                One membership, five services — Lost &amp; Found, Air Express, door-to-door baggage, international shipping, and
                shopping bag delivery. We look after the goods; you look after the trip.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {TIERS.map(t => {
                const isActive = tier === t.key
                return (
                  <div
                    key={t.key}
                    id={`tier-${t.key}`}
                    onClick={() => selectTier(t.key)}
                    className={`relative rounded-2xl p-6 cursor-pointer transition-all flex flex-col justify-between border ${
                      isActive
                        ? 'bg-[#04214d] text-white border-[#ffd60a] ring-2 ring-[#ffd60a] shadow-xl'
                        : 'bg-white text-[#04214d] border-slate-200 hover:border-[#0044cc] hover:shadow-md'
                    }`}
                  >
                    {t.popular && (
                      <span className="absolute -top-3 right-5 bg-[#ffd60a] text-[#04214d] text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-xs">
                        Most popular
                      </span>
                    )}
                    <div>
                      <p className={`text-[11px] font-bold uppercase tracking-wider mb-1 ${isActive ? 'text-[#ffd60a]' : 'text-[#0044cc]'}`}>
                        {t.name}
                      </p>
                      <h3 className="font-['Poppins'] text-xl font-bold mb-1">{t.name}</h3>
                      <p className={`text-xs mb-5 ${isActive ? 'text-slate-300' : 'text-slate-500'}`}>{t.cover}</p>

                      <div className={`pb-5 mb-5 border-b ${isActive ? 'border-white/15' : 'border-slate-100'}`}>
                        <span className={`text-[11px] block ${isActive ? 'text-slate-300' : 'text-slate-400'}`}>From</span>
                        <div className="font-['Poppins'] text-3xl font-bold mt-0.5">
                          {t.rate}{' '}
                          <span className={`text-sm font-medium ${isActive ? 'text-[#ffd60a]' : 'text-slate-400'}`}>/ yr</span>
                        </div>
                        <span className={`text-[11px] ${isActive ? 'text-slate-300' : 'text-slate-400'}`}>billed annually · excl. GST</span>
                      </div>

                      <ul className="space-y-2.5 text-xs mb-6">
                        {t.features.map(f => (
                          <li key={f} className="flex items-start gap-2">
                            <i className={`fas fa-check-circle mt-0.5 flex-shrink-0 ${isActive ? 'text-[#ffd60a]' : 'text-[#0044cc]'}`} />
                            <span className={isActive ? 'text-slate-100' : 'text-slate-600'}>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => selectTier(t.key)}
                      className={`w-full py-2.5 rounded-lg text-xs font-bold transition-colors ${
                        isActive
                          ? 'bg-[#ffd60a] text-[#04214d]'
                          : 'bg-[#f4f7fe] text-[#04214d] hover:bg-[#04214d] hover:text-white'
                      }`}
                    >
                      {isActive ? 'Selected Plan' : `Select ${t.name}`}
                    </button>
                  </div>
                )
              })}
            </div>

            <p className="text-xs text-slate-500 mt-6">
              Each tier&apos;s discount applies on its own and replaces the rate of any lower tier — discounts are not
              cumulative and cannot be combined with other offers.
            </p>
          </div>
        </section>

        {/* ── MEMBERSHIP CALCULATOR ── */}
        <section className="py-16 sm:py-20 bg-[#f8fafc] border-b border-slate-100" id="calculator">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="mb-10">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0044cc] mb-2">STEP 2 — BUILD YOUR PLAN</p>
              <div className="w-10 h-[3px] bg-[#ffd60a] rounded-full mb-3" />
              <h2 className="font-['Poppins'] text-2xl sm:text-3xl font-bold text-[#04214d] mb-2">Membership calculator</h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Pick a tier and see your exact annual membership fee. ParcelGo memberships are billed once a year.
              </p>
            </div>

            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
              <div className="bg-[#04214d] text-white px-6 sm:px-8 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h3 className="font-['Poppins'] font-bold text-lg">Membership Calculator</h3>
                <div className="text-xs text-slate-300">
                  <span className="text-[#ffd60a] font-bold uppercase tracking-wider mr-2">Instant quote</span>
                  Tier fee × Members · Excl. GST
                </div>
              </div>

              <div className="p-6 sm:p-8 grid lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 space-y-6">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="cTier" className="block text-xs font-bold text-[#04214d] mb-1.5">
                        Membership tier
                      </label>
                      <select
                        id="cTier"
                        value={tier}
                        onChange={handleTierChange}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0044cc] text-sm font-medium bg-white"
                      >
                        <option value="waypoint">Waypoint — occasional traveller</option>
                        <option value="meridian">Meridian — most popular</option>
                        <option value="zenith">Zenith — power traveller</option>
                        <option value="sovereign">Sovereign — family &amp; business</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#04214d] mb-1.5">Billing cycle</label>
                      <select
                        disabled
                        defaultValue="annual"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-500 text-sm cursor-not-allowed"
                      >
                        <option value="annual">Annual — billed once a year</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label htmlFor="travSlider" className="text-xs font-bold text-[#04214d]">
                        Members on this plan
                      </label>
                      <strong id="travOut" className="text-sm font-bold text-[#0044cc] bg-blue-50 px-3 py-0.5 rounded-full">
                        {members} {members === 1 ? 'member' : 'members'}
                      </strong>
                    </div>
                    <input
                      type="range"
                      id="travSlider"
                      min="1"
                      max="5"
                      value={members}
                      onChange={handleSliderChange}
                      className="w-full accent-[#0044cc] cursor-pointer"
                    />
                    <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                      <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span>
                    </div>
                  </div>

                  {/* Rakhi Gift Toggle */}
                  <div className="bg-[#eff4fb] border border-blue-100 rounded-2xl p-5">
                    <div
                      className="flex items-center justify-between gap-4 cursor-pointer"
                      onClick={() => {
                        const newState = !isRakhiGift
                        setIsRakhiGift(newState)
                        logAnalyticsEvent('rakhi_gift_toggle', { enabled: newState })
                        if (!newState) setValidationError('')
                      }}
                    >
                      <div>
                        <p className="font-bold text-sm text-[#04214d]">🎁 Gift this for Rakhi?</p>
                        <p className="text-xs text-slate-500 mt-0.5">Personalize membership card &amp; WhatsApp message</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer" onClick={(e) => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          checked={isRakhiGift}
                          onChange={(e) => {
                            setIsRakhiGift(e.target.checked)
                            logAnalyticsEvent('rakhi_gift_toggle', { enabled: e.target.checked })
                            if (!e.target.checked) setValidationError('')
                          }}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-slate-300 peer-checked:bg-[#0044cc] rounded-full transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-5" />
                      </label>
                    </div>

                    {isRakhiGift && (
                      <div className="mt-4 pt-4 border-t border-blue-200/70">
                        <label htmlFor="sisterName" className="block text-xs font-bold text-[#04214d] mb-1.5">
                          Sister&apos;s Name
                        </label>
                        <input
                          ref={sisterNameInputRef}
                          id="sisterName"
                          type="text"
                          placeholder="Enter recipient's name"
                          value={recipientName}
                          onChange={(e) => {
                            setRecipientName(e.target.value)
                            setValidationError('')
                          }}
                          onBlur={() => {
                            const trimmed = recipientName.trim()
                            if (trimmed) logAnalyticsEvent('rakhi_recipient_name_entered')
                          }}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-[#0044cc] text-sm"
                        />
                        {validationError && (
                          <span className="text-xs font-semibold text-rose-600 mt-1.5 block">{validationError}</span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Quote Box */}
                <div className="lg:col-span-5 bg-[#04214d] text-white rounded-2xl p-6 sm:p-8 shadow-md">
                  <p className="text-xs font-medium text-slate-300 mb-1">Total payable now (excl. GST)</p>
                  <div className="font-['Poppins'] text-4xl font-bold text-[#ffd60a] mb-1" id="rTotal">
                    {fmt(total)}
                  </div>
                  <p className="text-xs text-slate-300 mb-5">
                    + 18% GST = <span id="rWithGST" className="font-semibold text-white">{fmt(gst)}</span>
                  </p>

                  <div className="grid grid-cols-3 gap-3 py-4 border-y border-white/15 mb-6 text-xs">
                    <div>
                      <span className="text-slate-400 block">Fee / member</span>
                      <strong id="rbRate" className="text-white mt-0.5 block">{fmt(rate)} / yr</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Billing cycle</span>
                      <strong id="rbDays" className="text-white mt-0.5 block">Annual</strong>
                    </div>
                    <div>
                      <span className="text-slate-400 block">Members</span>
                      <strong id="rbPax" className="text-white mt-0.5 block">{members}</strong>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <a
                      href="https://rzp.io/rzp/6EZktR5Q"
                      target="_blank"
                      rel="noopener noreferrer"
                      id="subscribeBtn"
                      className="w-full bg-[#ffd60a] hover:bg-[#f5cb00] text-[#04214d] font-bold text-sm py-3.5 rounded-lg text-center block transition-colors shadow-xs"
                      onClick={(e) => {
                        if (isRakhiGift) {
                          const trimmed = recipientName.trim()
                          if (!trimmed) {
                            e.preventDefault()
                            setValidationError("Please enter your sister's name.")
                            logAnalyticsEvent('rakhi_validation_failed', { reason: 'empty_name' })
                            sisterNameInputRef.current?.focus()
                            return
                          }
                          if (trimmed.length > 25) {
                            e.preventDefault()
                            setValidationError('Name is too long. Please use 25 characters or less.')
                            logAnalyticsEvent('rakhi_validation_failed', { reason: 'name_too_long' })
                            sisterNameInputRef.current?.focus()
                            return
                          }
                          setValidationError('')
                          logAnalyticsEvent('rakhi_payment_started', {
                            tier,
                            members,
                            recipient_name: trimmed,
                          })
                        } else {
                          logAnalyticsEvent('normal_payment_started', { tier, members })
                        }
                      }}
                    >
                      {isRakhiGift ? '🎁 Gift via Razorpay ↗' : 'Join via Razorpay ↗'}
                    </a>

                    {isRakhiGift && (
                      <a
                        href={`https://wa.me/918976323555?text=${encodeURIComponent(
                          recipientName.trim()
                            ? `Hi ParcelGo Global, I'm interested in gifting a Rakhi Membership to ${recipientName.trim()}.`
                            : "Hi ParcelGo Global, I'm interested in gifting a Rakhi Membership."
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full bg-[#0d8a4e] hover:bg-[#0a7140] text-white font-semibold text-sm py-3 rounded-lg inline-flex items-center justify-center gap-2 transition-colors"
                        onClick={(e) => {
                          const trimmed = recipientName.trim()
                          if (!trimmed) {
                            e.preventDefault()
                            setValidationError("Please enter your sister's name.")
                            logAnalyticsEvent('rakhi_whatsapp_failed', { reason: 'empty_name' })
                            sisterNameInputRef.current?.focus()
                            return
                          }
                          logAnalyticsEvent('rakhi_whatsapp_click', {
                            tier,
                            members,
                            recipient_name: trimmed,
                          })
                        }}
                      >
                        <i className="fab fa-whatsapp text-base" /> Ask About Rakhi Gift
                      </a>
                    )}
                    <p className="text-[11px] text-slate-300 text-center">Membership card issued instantly on payment</p>
                  </div>
                </div>
              </div>

              <div className="px-6 sm:px-8 py-4 bg-slate-50 border-t border-slate-100 text-[11px] text-slate-500 text-center">
                Up to 5 members per plan · Annual membership only · All fees exclusive of 18% GST · ParcelGo Membership issued by Neelam Integrated Business Solutions Pvt. Ltd.
              </div>
            </div>
          </div>
        </section>

        {/* ── CERTIFICATE / MEMBERSHIP CARD ── */}
        <section className="py-16 sm:py-20 bg-white" id="certificate">
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className="mb-10">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0044cc] mb-2">WHAT YOU RECEIVE</p>
              <div className="w-10 h-[3px] bg-[#ffd60a] rounded-full mb-3" />
              <h2 className="font-['Poppins'] text-2xl sm:text-3xl font-bold text-[#04214d] mb-2">The full membership package</h2>
              <p className="text-slate-600 text-sm sm:text-base">One card. Five services. One platform.</p>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-6 space-y-5">
                {[
                  {
                    icon: 'fas fa-credit-card',
                    title: 'ParcelGo Membership Card',
                    desc: 'Issued instantly on payment. Your card carries your tier, member ID, and included allowances — recognised by every ParcelGo agent, at every covered airport.',
                  },
                  {
                    icon: 'fas fa-box-open',
                    title: 'Every service, one account',
                    desc: 'Lost & Found, Air Express, door-to-door baggage, international shipping, and shopping bag delivery — all booked and billed through the same ParcelGo membership.',
                  },
                  {
                    icon: 'fas fa-shipping-fast',
                    title: 'Collect, pack & ship — worldwide',
                    desc: 'Our airport-trained agents locate and professionally pack your goods, then dispatch via express courier to any address in India or worldwide — fully tracked.',
                  },
                  {
                    icon: 'fab fa-whatsapp',
                    title: 'WhatsApp-first service',
                    desc: 'Book a pickup, report a loss, or track a shipment — all through a single WhatsApp thread. No apps to download. No call centres.',
                  },
                ].map(item => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[#eff4fb] text-[#0044cc] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <i className={`${item.icon} text-base`} />
                    </div>
                    <div>
                      <h3 className="font-['Poppins'] font-bold text-sm sm:text-base text-[#04214d] mb-1">{item.title}</h3>
                      <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="lg:col-span-6">
                <div
                  className={`relative rounded-3xl p-7 sm:p-9 text-white shadow-2xl overflow-hidden ${
                    isRakhiGift
                      ? 'bg-gradient-to-br from-[#4a0e2e] via-[#6b143e] to-[#04214d] border border-[#ffd60a]/50'
                      : 'bg-gradient-to-br from-[#04214d] via-[#072b61] to-[#0a367a] border border-[#ffd60a]/40'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute right-6 bottom-2 font-['Poppins'] font-bold text-[88px] leading-none text-white/5 select-none"
                  >
                    {isRakhiGift ? 'RAKHI' : 'PG'}
                  </span>

                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-3 mb-6">
                      <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#ffd60a]">
                        {isRakhiGift ? '✦ RAKHI SPECIAL ✦' : 'ParcelGo Global — Membership Card'}
                      </span>
                      <span className="w-12 h-12 rounded-full border border-[#ffd60a]/60 flex items-center justify-center text-[9px] font-bold text-center leading-tight text-[#ffd60a]">
                        {isRakhiGift ? 'HAPPY\nRAKHI' : 'PG\nMEMBER'}
                      </span>
                    </div>

                    <div className="font-['Poppins'] text-2xl sm:text-3xl font-bold mb-1" id="certTierDisplay">
                      {isRakhiGift ? 'Happy Rakhi' : TIER_NAMES[tier]}
                    </div>
                    <p className="font-mono text-xs text-slate-300 mb-6">
                      {isRakhiGift ? 'A Gift of Travel Protection' : `PG-${CERT_PREFIXES[tier].toUpperCase()}-2026-${certSuffix}`}
                    </p>

                    {isRakhiGift ? (
                      <div className="bg-white/10 rounded-2xl p-5 text-center border border-white/15">
                        <p className="text-[10px] uppercase tracking-widest text-[#ffd60a]">For</p>
                        <p className="font-['Poppins'] text-xl font-bold text-white mt-1">
                          {recipientName.trim() || "Sister's Name"}
                        </p>
                        <p className="text-xs text-slate-200 mt-2">One Year Membership · L&amp;F · Air Express · Baggage</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-4 pt-5 border-t border-white/15 text-xs">
                        <div>
                          <span className="text-slate-400 block">Member</span>
                          <strong className="text-white mt-0.5 block">Card Holder</strong>
                        </div>
                        <div>
                          <span className="text-slate-400 block">Billing cycle</span>
                          <strong id="certDays" className="text-white mt-0.5 block">Annual</strong>
                        </div>
                        <div>
                          <span className="text-slate-400 block">Coverage</span>
                          <strong id="certGeo" className="text-[#ffd60a] mt-0.5 block">
                            {tier === 'waypoint' ? 'Domestic Only' : 'Domestic + International'}
                          </strong>
                        </div>
                        <div>
                          <span className="text-slate-400 block">Services included</span>
                          <strong className="text-white mt-0.5 block">L&amp;F · Air Express · Shipping</strong>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ── FOOTER ── */}
      <footer className="bg-[#04214d] text-slate-300 py-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <img src="/logo.svg" alt="ParcelGo Global" className="h-9 w-auto mb-2 mx-auto md:mx-0 brightness-0 invert" />
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#ffd60a]">Travel. Recover. Deliver.</p>
          </div>
          <div className="text-xs leading-relaxed">
            Neelam Integrated Business Solutions Pvt. Ltd. · CIN: U53200MH2025PTC439250
            <br />
            26, Horniman Circle Chambers, SA Brelvi Road, Fort, Mumbai 400001
            <br />
            <a href="mailto:corporate@parcelgoglobal.com" className="text-white hover:text-[#ffd60a]">corporate@parcelgoglobal.com</a> · +91 89763-23555
            <br />
            <a href="https://www.parcelgoglobal.com" className="text-white hover:text-[#ffd60a]">parcelgoglobal.com</a> · 95 years of logistics heritage
          </div>
        </div>
      </footer>

      {/* ── FLOATING WHATSAPP ── */}
      <a
        href={`https://wa.me/918976323555?text=${encodeURIComponent(
          isRakhiGift
            ? recipientName.trim()
              ? `Hi ParcelGo Global, I'm interested in gifting a Rakhi Membership to ${recipientName.trim()}.`
              : "Hi ParcelGo Global, I'm interested in gifting a Rakhi Membership."
            : 'Hello, I need help with a lost item or shipment'
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with ParcelGo on WhatsApp"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] hover:bg-[#128C7E] rounded-full flex items-center justify-center text-white text-2xl shadow-xl transition-all duration-300 hover:scale-110"
      >
        <i className="fab fa-whatsapp" />
      </a>
    </div>
  )
}
