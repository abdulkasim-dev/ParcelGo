'use client'
import { useState } from 'react'

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<null | 'success'>(null)
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    const msg = `New enquiry from website:\nName: ${form.name}\nEmail: ${form.email}\nSubject: ${form.subject}\nMessage: ${form.message}`
    window.open(`https://wa.me/918976323555?text=${encodeURIComponent(msg)}`, '_blank')
    setStatus('success')
    setLoading(false)
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <main id="main-content">
      <section className="relative pt-24 sm:pt-28 pb-16 sm:pb-20 min-h-[calc(100vh-4rem)] flex items-center overflow-hidden bg-[#dbeafe]">
        <img
          src="/Skybound Airport Horizon.png"
          alt="Skybound airport horizon"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover object-bottom"
        />

        <div className="w-full max-w-[1360px] mx-auto px-5 sm:px-10 lg:px-14 relative z-10">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* ── LEFT COLUMN: CONTACT INFORMATION ── */}
            <div className="lg:col-span-5 space-y-4">
              <div className="mb-6">
                <h1 className="font-['Poppins'] text-3xl sm:text-4xl font-bold text-[#04214d] leading-tight mb-2">
                  Contact <span className="text-[#0044cc]">Information</span>
                </h1>
                <p className="text-slate-700 text-sm sm:text-base">
                  Reach out via WhatsApp for the fastest response.
                </p>
                <div className="w-14 h-[3px] bg-[#0044cc] rounded-full mt-3.5" />
              </div>

              {[
                {
                  icon: 'fas fa-map-marker-alt',
                  color: 'bg-[#eef4fc] text-[#0044cc]',
                  title: 'Our Address',
                  content: '26, Horniman Circle Chambers, SA Brelvi Road,\nFort, Mumbai 400001, India',
                },
                {
                  icon: 'fas fa-phone-alt',
                  color: 'bg-[#ecfdf5] text-[#0d8a4e]',
                  title: 'Phone / WhatsApp',
                  href: 'tel:+918976323555',
                  hrefLabel: '+91 89763 23555 (24/7)',
                },
                {
                  icon: 'fas fa-envelope',
                  color: 'bg-[#eef4fc] text-[#04214d]',
                  title: 'Email',
                  href: 'mailto:corporate@parcelgoglobal.com',
                  hrefLabel: 'corporate@parcelgoglobal.com',
                  href2: 'mailto:support@parcelgo.co.in',
                  href2Label: 'support@parcelgo.co.in',
                },
                {
                  icon: 'fas fa-clock',
                  color: 'bg-[#fef3c7] text-[#b45309]',
                  title: 'Office Hours',
                  content: 'Mon–Sat: 8:00 AM – 9:00 PM IST\nWhatsApp support: 24/7',
                },
              ].map(item => (
                <div
                  key={item.title}
                  className="bg-white/95 backdrop-blur-xs rounded-2xl border border-blue-100/80 p-4 sm:p-5 shadow-sm flex items-start gap-4"
                >
                  <div className={`w-11 h-11 rounded-xl ${item.color} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                    <i className={`${item.icon} text-base`} />
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-bold text-[#04214d] mb-1 font-['Poppins'] text-sm">{item.title}</h2>
                    {item.content && <p className="text-xs sm:text-sm text-slate-600 whitespace-pre-line leading-relaxed">{item.content}</p>}
                    {item.href && (
                      <a href={item.href} className="text-xs sm:text-sm text-[#0044cc] hover:underline font-medium block truncate">
                        {item.hrefLabel}
                      </a>
                    )}
                    {item.href2 && (
                      <a href={item.href2} className="text-xs sm:text-sm text-[#0044cc] hover:underline font-medium block truncate mt-0.5">
                        {item.href2Label}
                      </a>
                    )}
                  </div>
                </div>
              ))}

              <a
                href="https://wa.me/918976323555?text=Hello%2C%20I%20would%20like%20to%20know%20more%20about%20your%20services"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#0d8a4e] hover:bg-[#0a7140] text-white font-semibold text-sm px-6 py-3.5 rounded-full shadow-lg flex items-center justify-between transition-colors mt-2"
              >
                <span className="inline-flex items-center gap-3">
                  <i className="fab fa-whatsapp text-lg" />
                  <span>Chat on WhatsApp — Instant Reply</span>
                </span>
                <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center">
                  <i className="fas fa-arrow-right text-[11px]" />
                </span>
              </a>
            </div>

            {/* ── RIGHT COLUMN: SEND A MESSAGE FORM ── */}
            <div className="lg:col-span-7 bg-white/95 backdrop-blur-sm rounded-3xl border border-blue-100/80 shadow-2xl p-6 sm:p-9">
              <div className="flex items-center gap-4 pb-5 mb-6 border-b border-slate-100">
                <div className="w-11 h-11 rounded-full bg-[#00338d] text-white flex items-center justify-center flex-shrink-0 shadow-xs">
                  <i className="fas fa-paper-plane text-sm" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#04214d] font-['Poppins']">Send a Message</h2>
                  <p className="text-xs sm:text-sm text-slate-500">We&apos;ll get back to you as soon as possible.</p>
                </div>
              </div>

              {status === 'success' && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 mb-6 flex items-center gap-3 text-emerald-800 text-sm font-semibold">
                  <i className="fas fa-check-circle text-emerald-600" /> Message sent! Opening WhatsApp…
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-bold text-[#04214d] mb-1.5">
                      Your Name <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <i className="far fa-user absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs" />
                      <input
                        className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0044cc] text-sm text-[#04214d] bg-white"
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Full name"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#04214d] mb-1.5">
                      Email Address <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <i className="far fa-envelope absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs" />
                      <input
                        className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0044cc] text-sm text-[#04214d] bg-white"
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@parcelgo.co.in"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#04214d] mb-1.5">
                    Subject <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <i className="fas fa-list-ul absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs" />
                    <select
                      className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0044cc] text-sm text-[#04214d] bg-white"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Choose a topic…</option>
                      <option>Airport Lost Item Recovery</option>
                      <option>International Shipping Quote</option>
                      <option>Domestic Delivery</option>
                      <option>Business / B2B Enquiry</option>
                      <option>Franchise Enquiry</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#04214d] mb-1.5">
                    Message <span className="text-rose-500">*</span>
                  </label>
                  <div className="relative">
                    <i className="far fa-comment-alt absolute left-3.5 top-3.5 text-slate-400 text-xs" />
                    <textarea
                      className="w-full pl-9 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0044cc] text-sm text-[#04214d] bg-white"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Describe your shipment, lost item, or enquiry…"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#00338d] hover:bg-[#0044cc] text-white font-semibold text-sm py-3.5 rounded-full transition-colors shadow-md inline-flex items-center justify-center gap-2 disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <i className="fas fa-spinner fa-spin" /> Sending…
                    </>
                  ) : (
                    <>
                      <i className="far fa-paper-plane text-xs" />
                      <span>Send Message</span>
                      <i className="fas fa-chevron-right text-[10px]" />
                    </>
                  )}
                </button>

                <p className="text-xs text-slate-500 text-center flex items-center justify-center gap-1.5">
                  <i className="fas fa-shield-alt text-[#00338d]" />
                  <span>This will open WhatsApp with your message pre-filled for the fastest response.</span>
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
