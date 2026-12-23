'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { indianAirports, internationalAirports } from '@/data/airports'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [lostFoundOpen, setLostFoundOpen] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)
  const [desktopDropdown, setDesktopDropdown] = useState<'about' | 'lostfound' | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setLostFoundOpen(false)
    setAboutOpen(false)
    setDesktopDropdown(null)
  }, [pathname])

  const navLinkClass = (href: string) => {
    const isActive = pathname === href || (href !== '/' && pathname.startsWith(href))
    return `text-sm font-semibold transition-colors duration-150 ${isActive ? 'text-blue-600' : 'text-slate-700 hover:text-blue-600'}`
  }

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-slate-100' : 'bg-white border-b border-slate-100'}`}>
      <div className="w-full px-6 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <img src="/logo.svg" alt="ParcelGo Global" className="h-14 sm:h-16 w-auto max-w-[200px]" />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-6">
            <Link href="/" className={navLinkClass('/')}>Home</Link>
            
            {/* About Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setDesktopDropdown('about')}
              onMouseLeave={() => setDesktopDropdown(null)}
            >
              <Link
                href="/about"
                onClick={() => setDesktopDropdown(null)}
                className="flex items-center gap-1 text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors duration-150"
              >
                About
                <i className="fas fa-chevron-down text-[10px] mt-0.5 text-slate-400" />
              </Link>
              <div
                className={`absolute top-full left-1/2 -translate-x-1/2 pt-3 transition-all duration-200 ${
                  desktopDropdown === 'about'
                    ? 'opacity-100 visible translate-y-0 pointer-events-auto'
                    : 'opacity-0 invisible -translate-y-2 pointer-events-none'
                }`}
              >
                <div className="bg-white rounded-xl shadow-2xl border border-slate-100 p-2 w-48 flex flex-col gap-1">
                  <Link href="/about" onClick={() => setDesktopDropdown(null)} className="px-3 py-2 rounded-lg text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors">About Us</Link>
                  <Link href="/about/philosophy" onClick={() => setDesktopDropdown(null)} className="px-3 py-2 rounded-lg text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors">Core Philosophy</Link>
                </div>
              </div>
            </div>

            <Link href="/services" className={navLinkClass('/services')}>
              Services
            </Link>

            {/* Lost and Found Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setDesktopDropdown('lostfound')}
              onMouseLeave={() => setDesktopDropdown(null)}
            >
              <button
                type="button"
                onClick={() => setDesktopDropdown(prev => (prev === 'lostfound' ? null : 'lostfound'))}
                className="flex items-center gap-1 text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors duration-150"
              >
                Lost & Found
                <i className="fas fa-chevron-down text-[10px] mt-0.5 text-slate-400" />
              </button>
              <div
                className={`absolute top-full left-1/2 -translate-x-1/2 pt-3 transition-all duration-200 ${
                  desktopDropdown === 'lostfound'
                    ? 'opacity-100 visible translate-y-0 pointer-events-auto'
                    : 'opacity-0 invisible -translate-y-2 pointer-events-none'
                }`}
              >
                <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 w-[580px] flex flex-col overflow-hidden max-h-[72vh]">
                  {/* Scrollable airport columns */}
                  <div className="p-4 grid grid-cols-2 gap-4 overflow-y-auto max-h-[420px]">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-2 px-2 sticky top-0 bg-white/95 backdrop-blur-sm py-1 border-b border-slate-100 flex items-center justify-between">
                        <span>🇮🇳 Indian Airports</span>
                        <span className="text-[10px] font-semibold text-slate-400">({indianAirports.length})</span>
                      </p>
                      <div className="space-y-0.5">
                        {indianAirports.map(a => (
                          <Link
                            key={a.slug}
                            href={`/airports/${a.slug}`}
                            onClick={() => setDesktopDropdown(null)}
                            className="flex items-center gap-2 px-2 py-1.5 rounded-lg text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                          >
                            <span className="text-[10px] font-bold bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded">{a.iata}</span>
                            {a.city}
                          </Link>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-widest text-slate-500 mb-2 px-2 sticky top-0 bg-white/95 backdrop-blur-sm py-1 border-b border-slate-100 flex items-center justify-between">
                        <span>🌍 International</span>
                        <span className="text-[10px] font-semibold text-slate-400">({internationalAirports.length})</span>
                      </p>
                      <div className="space-y-0.5">
                        {internationalAirports.map(a => (
                          <Link
                            key={a.slug}
                            href={`/airports/${a.slug}`}
                            onClick={() => setDesktopDropdown(null)}
                            className="flex items-center gap-2 px-2 py-1.5 rounded-lg text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                          >
                            <span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">{a.iata}</span>
                            {a.city}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Sticky Footer Bar with Directory Links */}
                  <div className="bg-slate-50 border-t border-slate-100 px-4 py-3 flex items-center justify-between shrink-0">
                    <Link
                      href="/airports"
                      onClick={() => setDesktopDropdown(null)}
                      className="text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors flex items-center gap-1.5"
                    >
                      <span>View All 100 Airports Directory</span>
                      <i className="fas fa-arrow-right text-[10px]" />
                    </Link>
                    <Link
                      href="/airlines"
                      onClick={() => setDesktopDropdown(null)}
                      className="text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors flex items-center gap-1.5"
                    >
                      <i className="fas fa-plane text-[10px]" />
                      <span>Airline Baggage Directory</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <Link href="/nobag" className={navLinkClass('/nobag')}>NoBag</Link>
            <Link href="/partner-with-us" className={navLinkClass('/partner-with-us')}>Partner With Us</Link>
            <Link href="/faq" className={navLinkClass('/faq')}>FAQs</Link>
            <Link href="/blog" className={navLinkClass('/blog')}>Blog</Link>
            <Link href="/contact" className={navLinkClass('/contact')}>Contact Us</Link>

            <a href="https://wa.me/918976323555?text=Hello%2C%20I%20need%20help%20with%20a%20lost%20item%20or%20shipment" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#16c25b] hover:bg-[#14ae51] text-white font-semibold text-sm py-2 px-5 rounded-md transition-colors">
              <i className="fab fa-whatsapp text-base" /> WhatsApp
            </a>
          </div>

          {/* Mobile hamburger */}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden flex flex-col gap-1.5 p-2 rounded-lg hover:bg-slate-100 transition-colors" aria-label="Toggle menu">
            <span className={`block w-6 h-0.5 bg-slate-800 transition-all duration-200 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-0.5 bg-slate-800 transition-all duration-200 ${mobileOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-slate-800 transition-all duration-200 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 shadow-xl max-h-[80vh] overflow-y-auto">
          <div className="px-4 py-4 space-y-1">
            <MobileLink href="/" label="Home" pathname={pathname} />
            <div>
              <button onClick={() => setAboutOpen(!aboutOpen)} className="w-full flex items-center justify-between py-2.5 px-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 rounded-lg">
                About
                <i className={`fas fa-chevron-down text-xs transition-transform ${aboutOpen ? 'rotate-180' : ''}`} />
              </button>
              {aboutOpen && (
                <div className="ml-4 mt-1 space-y-0.5">
                  <MobileLink href="/about" label="About Us" pathname={pathname} />
                  <MobileLink href="/about/philosophy" label="Core Philosophy" pathname={pathname} />
                </div>
              )}
            </div>
            <MobileLink href="/services" label="Services" pathname={pathname} />
            <MobileLink href="/nobag" label="NoBag" pathname={pathname} />
            <div>
              <button onClick={() => setLostFoundOpen(!lostFoundOpen)} className="w-full flex items-center justify-between py-2.5 px-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 rounded-lg">
                Lost & Found
                <i className={`fas fa-chevron-down text-xs transition-transform ${lostFoundOpen ? 'rotate-180' : ''}`} />
              </button>
              {lostFoundOpen && (
                <div className="ml-4 mt-1 space-y-0.5 max-h-[340px] overflow-y-auto pr-2 border-l-2 border-blue-100 pl-1">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 px-3 py-1">Indian Airports</p>
                  {indianAirports.map(a => (
                    <Link key={a.slug} href={`/airports/${a.slug}`} className="flex items-center gap-2 py-2 px-3 text-sm text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg">
                      <span className="text-[10px] font-bold bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded">{a.iata}</span>
                      {a.city}
                    </Link>
                  ))}
                  <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 px-3 py-1 mt-2">International</p>
                  {internationalAirports.map(a => (
                    <Link key={a.slug} href={`/airports/${a.slug}`} className="flex items-center gap-2 py-2 px-3 text-sm text-slate-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg">
                      <span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">{a.iata}</span>
                      {a.city}
                    </Link>
                  ))}
                  <div className="pt-2 pb-1 border-t border-slate-100 space-y-1">
                    <Link href="/airports" className="flex items-center gap-1 py-2 px-3 text-sm font-semibold text-blue-600 hover:text-blue-800 rounded-lg">
                      View All 100 Airports →
                    </Link>
                    <Link href="/airlines" className="flex items-center gap-1 py-1.5 px-3 text-sm font-semibold text-indigo-600 hover:text-indigo-800 rounded-lg">
                      Airline Baggage Directory →
                    </Link>
                  </div>
                </div>
              )}
            </div>
            <MobileLink href="/partner-with-us" label="Partner With Us" pathname={pathname} />
            <MobileLink href="/faq" label="FAQs" pathname={pathname} />
            <MobileLink href="/blog" label="Blog" pathname={pathname} />
            <MobileLink href="/contact" label="Contact Us" pathname={pathname} />
            <div className="pt-3">
              <a href="https://wa.me/918976323555?text=Hello%2C%20I%20need%20help%20with%20a%20lost%20item%20or%20shipment" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-[#25D366] text-white font-bold py-3 px-4 rounded-xl w-full text-sm">
                <i className="fab fa-whatsapp text-base" /> Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
    </>
  )
}

function MobileLink({ href, label, pathname }: { href: string; label: string; pathname: string }) {
  const isActive = pathname === href || (href !== '/' && pathname.startsWith(href))
  return (
    <Link href={href} className={`block py-2.5 px-3 text-sm font-semibold rounded-lg transition-colors ${isActive ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50 hover:text-blue-600'}`}>
      {label}
    </Link>
  )
}
