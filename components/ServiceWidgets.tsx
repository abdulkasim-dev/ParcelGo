'use client'

import { useState, useEffect } from 'react'
import { airports } from '@/data/airports'
import pincodeDataRaw from '@/data/pincodes.json'

interface PincodeEntry {
  f: number;
  c: string;
  s: string;
}

const pincodes = pincodeDataRaw as Record<string, PincodeEntry>;

const POPULAR_COUNTRIES = [
  { code: 'IN', name: 'India', flag: '🇮🇳' },
  { code: 'AE', name: 'UAE', flag: '🇦🇪' },
  { code: 'SG', name: 'Singapore', flag: '🇸🇬' },
  { code: 'US', name: 'United States', flag: '🇺🇸' },
  { code: 'GB', name: 'United Kingdom', flag: '🇬🇧' },
  { code: 'AU', name: 'Australia', flag: '🇦🇺' },
  { code: 'CA', name: 'Canada', flag: '🇨🇦' },
  { code: 'JP', name: 'Japan', flag: '🇯🇵' },
  { code: 'DE', name: 'Germany', flag: '🇩🇪' },
  { code: 'FR', name: 'France', flag: '🇫🇷' },
];

const SERVICE_TIERS = {
  domestic: [
    { key: 'economy', name: 'Economy (3-5 days)', base: 4290, addlRate: 500, desc: 'Standard air delivery' },
    { key: 'prem_econ', name: 'Premium Economy (2 days)', base: 7000, addlRate: 500, desc: 'Faster air shipping' },
    { key: 'first', name: 'First Class (12-24 hours)', base: 15000, addlRate: 500, desc: 'Priority hand-carried / express' }
  ],
  intl: [
    { key: 'economy', name: 'Economy (4-10 working days) - India Post', base: 10000, addlRate: 2500, desc: 'Postal service tracking' },
    { key: 'premium', name: 'Premium (4-6 working days) - DHL / FedEx', base: 15000, addlRate: 2500, desc: 'Express courier tracking' }
  ],
  cross: [
    { key: 'economy', name: 'Economy (4-10 working days)', base: 20000, addlRate: 4500, desc: 'Standard cross-border express' },
    { key: 'premium', name: 'Premium (4-6 working days)', base: 25000, addlRate: 4500, desc: 'Priority cross-border courier' }
  ]
}

export default function ServiceWidgets() {
  // Pincode Checker State
  const [pincodeInput, setPincodeInput] = useState('')
  const [pinResult, setPinResult] = useState<{
    searched: boolean;
    found: boolean;
    city?: string;
    state?: string;
    sameDay?: boolean;
    nextDay?: boolean;
    intl?: boolean;
  } | null>(null)

  // Shipping Calculator State
  const [originAirport, setOriginAirport] = useState('BOM')
  const [destCountry, setDestCountry] = useState('IN')
  const [weight, setWeight] = useState<number>(1)
  const [length, setLength] = useState<number>(10)
  const [width, setWidth] = useState<number>(10)
  const [height, setHeight] = useState<number>(10)
  const [selectedTier, setSelectedTier] = useState('economy')

  // Auto-calculated variables
  const [volWeight, setVolWeight] = useState(0)
  const [chargeableWeight, setChargeableWeight] = useState(0)
  const [pricing, setPricing] = useState<{
    base: number;
    addl: number;
    subtotal: number;
    gst: number;
    platform: number;
    total: number;
  } | null>(null)

  // Handle Pincode Check
  const handlePincodeCheck = (e: React.FormEvent) => {
    e.preventDefault()
    const pin = pincodeInput.trim()
    if (!/^\d{6}$/.test(pin)) {
      alert('Please enter a valid 6-digit Indian pincode.')
      return
    }

    const match = pincodes[pin]
    if (match) {
      const flags = match.f
      setPinResult({
        searched: true,
        found: true,
        city: match.c,
        state: match.s,
        sameDay: (flags & 1) !== 0,
        nextDay: (flags & 2) !== 0,
        intl: (flags & 4) !== 0,
      })
    } else {
      setPinResult({
        searched: true,
        found: false,
      })
    }
  }

  // Handle Calculator Calculations
  useEffect(() => {
    if (weight <= 0 || length <= 0 || width <= 0 || height <= 0) {
      setPricing(null)
      return
    }

    const calculatedVolWeight = Math.round((length * width * height / 5000) * 100) / 100
    setVolWeight(calculatedVolWeight)

    const finalChargeable = Math.max(weight, calculatedVolWeight)
    setChargeableWeight(finalChargeable)

    // Determine Route Type
    // Origin is defined by originAirport's country. Let's find origin airport country
    const originAp = airports.find(a => a.iata === originAirport)
    const isOriginIndia = originAp ? originAp.country === 'India' : true
    const isDestIndia = destCountry === 'IN'

    let routeType: 'domestic' | 'intl' | 'cross' = 'cross'
    if (isOriginIndia && isDestIndia) {
      routeType = 'domestic'
    } else if (isOriginIndia && !isDestIndia) {
      routeType = 'intl'
    }

    const tiers = SERVICE_TIERS[routeType]
    const matchedTier = tiers.find(t => t.key === selectedTier) || tiers[0]

    const base = matchedTier.base
    const extraWeight = Math.max(0, finalChargeable - 1)
    const addl = Math.ceil(extraWeight) * matchedTier.addlRate

    const subtotal = base + addl
    const gst = Math.round(subtotal * 0.18)
    const platform = Math.round(subtotal * 0.04)
    const total = subtotal + gst + platform

    setPricing({
      base,
      addl,
      subtotal,
      gst,
      platform,
      total,
    })

  }, [originAirport, destCountry, weight, length, width, height, selectedTier])

  const formatCurrency = (val: number) => {
    return '₹' + val.toLocaleString('en-IN')
  }

  const originAp = airports.find(a => a.iata === originAirport)
  const isOriginIndia = originAp ? originAp.country === 'India' : true

  const isDestIndia = destCountry === 'IN'

  let routeType: 'domestic' | 'intl' | 'cross' = 'cross'
  if (isOriginIndia && isDestIndia) {
    routeType = 'domestic'
  } else if (isOriginIndia && !isDestIndia) {
    routeType = 'intl'
  }

  const currentTiers = SERVICE_TIERS[routeType]

  return (
    <section className="py-16 bg-[#f8fafc] border-t border-slate-100" id="service-tools">
      <div className="container-lg font-sans">
        <div className="mb-10">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0044cc] mb-2">Interactive Tools</p>
          <div className="w-10 h-[3px] bg-[#ffd60a] rounded-full mb-3" />
          <h2 className="text-2xl sm:text-3xl font-bold text-[#04214d] font-['Poppins'] mb-2">Check Serviceability &amp; Rates</h2>
          <p className="text-slate-500 text-sm sm:text-base max-w-2xl">
            Use our quick widgets to verify pickup availability in your area and estimate shipping costs instantly.
          </p>
        </div>

        <div className="space-y-6">
          {/* Pincode Checker Card (Full-width horizontal card) */}
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center text-[#0044cc] flex-shrink-0">
                  <i className="fas fa-map-marker-alt text-lg" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-[#04214d] font-['Poppins']">Pincode Serviceability</h3>
                  <p className="text-xs text-slate-500">Check availability in India</p>
                </div>
              </div>

              <form onSubmit={handlePincodeCheck} className="flex-1 lg:max-w-2xl">
                <label htmlFor="pincode" className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Enter 6-digit Indian Pincode
                </label>
                <div className="flex gap-2.5">
                  <input
                    type="text"
                    id="pincode"
                    maxLength={6}
                    value={pincodeInput}
                    onChange={(e) => setPincodeInput(e.target.value.replace(/\D/g, ''))}
                    placeholder="e.g. 400001"
                    className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-800 text-sm font-medium"
                    required
                  />
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-[#ffd60a] hover:bg-[#f5cb00] text-[#04214d] font-bold text-sm transition-colors shadow-xs flex-shrink-0"
                  >
                    Check
                  </button>
                </div>
              </form>
            </div>

            {/* Results display */}
            {pinResult && (
              <div className="mt-6 pt-6 border-t border-slate-100 animate-fade-in">
                {pinResult.found ? (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-emerald-600 font-semibold text-sm">
                      <i className="fas fa-check-circle text-lg" />
                      <span>Serviceable Area Detected — {pinResult.city}, {pinResult.state}</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="flex items-center justify-between text-xs p-3 rounded-xl border border-slate-100 bg-slate-50">
                        <span className="font-semibold text-slate-700">Same-Day Express Pickup</span>
                        {pinResult.sameDay ? (
                          <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-bold uppercase tracking-wide text-[10px]">Active</span>
                        ) : (
                          <span className="px-2.5 py-1 rounded-full bg-slate-200/70 text-slate-500 font-medium text-[10px]">Not Available</span>
                        )}
                      </div>

                      <div className="flex items-center justify-between text-xs p-3 rounded-xl border border-slate-100 bg-slate-50">
                        <span className="font-semibold text-slate-700">Next-Day Doorstep Pickup</span>
                        {pinResult.nextDay ? (
                          <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-bold uppercase tracking-wide text-[10px]">Active</span>
                        ) : (
                          <span className="px-2.5 py-1 rounded-full bg-slate-200/70 text-slate-500 font-medium text-[10px]">Not Available</span>
                        )}
                      </div>

                      <div className="flex items-center justify-between text-xs p-3 rounded-xl border border-slate-100 bg-slate-50">
                        <span className="font-semibold text-slate-700">Worldwide International Cargo</span>
                        {pinResult.intl ? (
                          <span className="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 font-bold uppercase tracking-wide text-[10px]">Active</span>
                        ) : (
                          <span className="px-2.5 py-1 rounded-full bg-slate-200/70 text-slate-500 font-medium text-[10px]">Not Available</span>
                        )}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-rose-600 font-semibold text-sm">
                        <i className="fas fa-exclamation-circle text-lg" />
                        <span>Area Not Directly Serviceable</span>
                      </div>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        We do not have automated courier pickup services for this pincode yet. However, we may be able to arrange custom airport recovery. Please contact our support team.
                      </p>
                    </div>
                    <a
                      href="https://wa.me/918976323555"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 transition-colors border border-emerald-200 flex-shrink-0"
                    >
                      <i className="fab fa-whatsapp text-sm" /> Chat on WhatsApp
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Calculator Card (Full width with dark navy price estimate panel on right) */}
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-8">
            <div className="flex items-center gap-3.5 mb-6">
              <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center text-[#0044cc]">
                <i className="fas fa-calculator text-lg" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#04214d] font-['Poppins']">Shipping Cost Estimator</h3>
                <p className="text-xs text-slate-500">Live rate estimate based on volumetric weight</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Controls (8 Cols) */}
              <div className="lg:col-span-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
                  {/* Pickup Airport */}
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Pickup Airport</label>
                    <select
                      value={originAirport}
                      onChange={(e) => setOriginAirport(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-700 text-sm bg-white font-medium"
                    >
                      <optgroup label="India (Domestic Origin)">
                        {airports.filter(a => a.country === 'India').map(a => (
                          <option key={a.slug} value={a.iata}>
                            IN · {a.city} ({a.iata})
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="International Origin">
                        {airports.filter(a => a.country !== 'India').map(a => (
                          <option key={a.slug} value={a.iata}>
                            INTL · {a.city} ({a.iata})
                          </option>
                        ))}
                      </optgroup>
                    </select>
                  </div>

                  {/* Dest Country */}
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Destination Country</label>
                    <select
                      value={destCountry}
                      onChange={(e) => setDestCountry(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-700 text-sm bg-white font-medium"
                    >
                      {POPULAR_COUNTRIES.map(c => (
                        <option key={c.code} value={c.code}>
                          {c.code} · {c.name}
                        </option>
                      ))}
                      <option value="OTHER">Other Destination</option>
                    </select>
                  </div>
                </div>

                {/* Shipping Service Tier Selection */}
                <div className="mb-5">
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">Shipping Service Tier</label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {currentTiers.map((tier) => {
                      const isActive = selectedTier === tier.key || (selectedTier !== 'economy' && !currentTiers.some(t => t.key === selectedTier) && tier.key === 'economy');
                      return (
                        <button
                          key={tier.key}
                          type="button"
                          onClick={() => setSelectedTier(tier.key)}
                          className={`flex flex-col p-3.5 rounded-2xl border text-left transition-all duration-200 ${
                            isActive
                              ? 'border-[#0044cc] bg-blue-50/40 ring-1 ring-[#0044cc]'
                              : 'border-slate-200 hover:border-slate-300 bg-white'
                          }`}
                        >
                          <div className="flex items-start gap-2">
                            <span
                              className={`mt-0.5 w-3.5 h-3.5 rounded-full border flex items-center justify-center flex-shrink-0 ${
                                isActive ? 'border-[#0044cc]' : 'border-slate-300'
                              }`}
                            >
                              {isActive && <span className="w-2 h-2 rounded-full bg-[#0044cc]" />}
                            </span>
                            <span className="font-bold text-[#04214d] text-xs font-['Poppins'] leading-snug">{tier.name}</span>
                          </div>
                          <span className="text-[11px] text-slate-500 mt-1.5 leading-tight pl-5">{tier.desc}</span>
                          <span className="text-[11px] text-[#0044cc] font-semibold mt-2 pl-5">
                            Base: ₹{tier.base.toLocaleString('en-IN')} (+₹{tier.addlRate}/kg)
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Weight & Dimensions */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Weight (kg)</label>
                    <input
                      type="number"
                      min="0.1"
                      step="0.1"
                      value={weight}
                      onChange={(e) => setWeight(Math.max(0.1, parseFloat(e.target.value) || 0))}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 text-sm font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Length (cm)</label>
                    <input
                      type="number"
                      min="1"
                      value={length}
                      onChange={(e) => setLength(Math.max(1, parseInt(e.target.value) || 0))}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 text-sm font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Width (cm)</label>
                    <input
                      type="number"
                      min="1"
                      value={width}
                      onChange={(e) => setWidth(Math.max(1, parseInt(e.target.value) || 0))}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 text-sm font-medium"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Height (cm)</label>
                    <input
                      type="number"
                      min="1"
                      value={height}
                      onChange={(e) => setHeight(Math.max(1, parseInt(e.target.value) || 0))}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 text-sm font-medium"
                    />
                  </div>
                </div>

                {/* Weight Summary Bar */}
                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-4 items-center">
                  <div>
                    <div className="text-[11px] text-slate-500">Volumetric Weight:</div>
                    <div className="text-xs font-bold text-slate-800 mt-0.5">{volWeight} kg</div>
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-500">Actual Weight:</div>
                    <div className="text-xs font-bold text-slate-800 mt-0.5">{weight} kg</div>
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-500">Chargeable Weight:</div>
                    <div className="text-xs font-bold text-[#0044cc] mt-0.5">{chargeableWeight} kg</div>
                  </div>
                  <p className="text-[10px] text-slate-400 italic leading-snug">
                    * Higher of actual vs volumetric weight (L×W×H÷5000) is charged.
                  </p>
                </div>
              </div>

              {/* Right Price Estimate Card (4 Cols) */}
              <div className="lg:col-span-4 bg-[#04214d] text-white rounded-2xl p-6 shadow-md">
                <div className="flex items-center gap-2 mb-5">
                  <i className="fas fa-tag text-[#ffd60a] text-sm" />
                  <h4 className="font-['Poppins'] font-bold text-base">Price estimate</h4>
                </div>

                {pricing ? (
                  <div className="space-y-3">
                    <div className="flex justify-between text-xs text-slate-300 pb-2.5 border-b border-white/10">
                      <span>Base Freight</span>
                      <span className="font-semibold text-white">{formatCurrency(pricing.base)}</span>
                    </div>
                    {pricing.addl > 0 && (
                      <div className="flex justify-between text-xs text-slate-300 pb-2.5 border-b border-white/10">
                        <span>Addl. Weight Charges</span>
                        <span className="font-semibold text-white">{formatCurrency(pricing.addl)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-xs text-slate-300 pb-2.5 border-b border-white/10">
                      <span>GST @ 18%</span>
                      <span className="font-semibold text-white">{formatCurrency(pricing.gst)}</span>
                    </div>
                    <div className="flex justify-between text-xs text-slate-300 pb-2.5 border-b border-white/10">
                      <span>Platform Fee @ 4%</span>
                      <span className="font-semibold text-white">{formatCurrency(pricing.platform)}</span>
                    </div>
                    <div className="flex items-baseline justify-between pt-2">
                      <span className="text-sm font-bold text-white">Estimated Total</span>
                      <span className="text-2xl font-bold text-[#ffd60a] font-['Poppins']">{formatCurrency(pricing.total)}</span>
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-xs text-slate-300 py-8">
                    Enter valid dimensions to compute estimate.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
