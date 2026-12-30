import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  trailingSlash: false,

  /**
   * 301 Permanent Redirects — old React/Vite .html URLs → new Next.js clean URLs
   *
   * These are the 23 pages stuck as "Page with redirect" in Google Search Console.
   * 301 redirects tell Google to permanently transfer ranking authority (link juice)
   * from the old URLs to the new ones.
   *
   * NEVER change these to 302 (temporary) — that prevents PageRank transfer.
   */
  async redirects() {
    return [
      // ─── Airport Pages (old .html → new clean slug) ─────────────────────────
      {
        source: '/airports/lost-found-mumbai-airport.html',
        destination: '/airports/mumbai',
        permanent: true,
      },
      {
        source: '/airports/lost-found-delhi-airport.html',
        destination: '/airports/delhi',
        permanent: true,
      },
      {
        source: '/airports/lost-found-bangalore-airport.html',
        destination: '/airports/bangalore',
        permanent: true,
      },
      {
        source: '/airports/lost-found-hyderabad-airport.html',
        destination: '/airports/hyderabad',
        permanent: true,
      },
      {
        source: '/airports/lost-found-chennai-airport.html',
        destination: '/airports/chennai',
        permanent: true,
      },
      {
        source: '/airports/lost-found-kolkata-airport.html',
        destination: '/airports/kolkata',
        permanent: true,
      },
      {
        source: '/airports/lost-found-goa-airport.html',
        destination: '/airports/goa',
        permanent: true,
      },
      {
        source: '/airports/lost-found-kochi-airport.html',
        destination: '/airports/kochi',
        permanent: true,
      },
      {
        source: '/airports/lost-found-pune-airport.html',
        destination: '/airports/pune',
        permanent: true,
      },
      {
        source: '/airports/lost-found-ahmedabad-airport.html',
        destination: '/airports/ahmedabad',
        permanent: true,
      },
      {
        source: '/airports/lost-found-dubai-airport.html',
        destination: '/airports/dubai',
        permanent: true,
      },
      {
        source: '/airports/lost-found-london-heathrow-airport.html',
        destination: '/airports/london-heathrow',
        permanent: true,
      },
      {
        source: '/airports/lost-found-paris-cdg-airport.html',
        destination: '/airports/paris-cdg',
        permanent: true,
      },
      {
        source: '/airports/lost-found-singapore-airport.html',
        destination: '/airports/singapore',
        permanent: true,
      },
      {
        source: '/airports/lost-found-singapore-changi-airport.html',
        destination: '/airports/singapore',
        permanent: true,
      },
      {
        source: '/airports/lost-found-hong-kong-airport.html',
        destination: '/airports/hong-kong',
        permanent: true,
      },
      {
        source: '/airports/lost-found-frankfurt-airport.html',
        destination: '/airports/frankfurt',
        permanent: true,
      },
      {
        source: '/airports/lost-found-amsterdam-airport.html',
        destination: '/airports/amsterdam',
        permanent: true,
      },

      // ─── Blog Pages (old .html → new clean slug) ─────────────────────────────
      {
        source: '/blog/airport-lost-items-recovery.html',
        destination: '/blog/airport-lost-items-recovery',
        permanent: true,
      },
      {
        source: '/blog/delhi-airport-lost-and-found-guide.html',
        destination: '/blog/delhi-airport-lost-and-found-guide',
        permanent: true,
      },
      {
        source: '/blog/mumbai-airport-lost-and-found.html',
        destination: '/blog/mumbai-airport-lost-and-found',
        permanent: true,
      },
      {
        source: '/blog/bangalore-airport-lost-and-found.html',
        destination: '/blog/bangalore-airport-lost-and-found',
        permanent: true,
      },
      {
        source: '/blog/hyderabad-airport-lost-and-found.html',
        destination: '/blog/hyderabad-airport-lost-and-found',
        permanent: true,
      },
      {
        source: '/blog/lost-passport-at-airport.html',
        destination: '/blog/lost-passport-at-airport',
        permanent: true,
      },

      // ─── Other legacy pages ───────────────────────────────────────────────────
      {
        source: '/about.html',
        destination: '/about',
        permanent: true,
      },
      {
        source: '/contact.html',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/services.html',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/faq.html',
        destination: '/faq',
        permanent: true,
      },
      {
        source: '/partner-with-us.html',
        destination: '/partner-with-us',
        permanent: true,
      },
      {
        source: '/privacy-policy.html',
        destination: '/privacy-policy',
        permanent: true,
      },
      {
        source: '/terms-of-use.html',
        destination: '/terms-of-use',
        permanent: true,
      },
      {
        source: '/cookie-policy.html',
        destination: '/cookie-policy',
        permanent: true,
      },
      {
        source: '/airports.html',
        destination: '/airports',
        permanent: true,
      },
      {
        source: '/blog.html',
        destination: '/blog',
        permanent: true,
      },
      // ─── Google Ads Campaign Redirects ───────────────────────────────────────
      {
        source: '/lost-and-found',
        destination: '/airports',
        permanent: true,
      },
      {
        source: '/air-express',
        destination: '/services',
        permanent: true,
      },
      {
        source: '/ship-worldwide',
        destination: '/services',
        permanent: true,
      },
      // ─── Legacy NoBag Diwali Pages → Model A Evergreen Hubs & Corridors ──────
      {
        source: '/nobag/new-york-to-india-diwali-luggage',
        destination: '/nobag/new-york-to-india-luggage-delivery',
        permanent: true,
      },
      {
        source: '/nobag/new-york-to-mumbai-diwali-luggage',
        destination: '/nobag/new-york-to-india-luggage-delivery',
        permanent: true,
      },
      {
        source: '/nobag/newark-to-india-diwali-luggage',
        destination: '/nobag/new-york-to-india-luggage-delivery',
        permanent: true,
      },
      {
        source: '/nobag/newark-to-mumbai-diwali-luggage',
        destination: '/nobag/new-york-to-india-luggage-delivery',
        permanent: true,
      },
      {
        source: '/nobag/chicago-to-india-diwali-luggage',
        destination: '/nobag/chicago-to-india-luggage-delivery',
        permanent: true,
      },
      {
        source: '/nobag/chicago-to-mumbai-diwali-luggage',
        destination: '/nobag/chicago-to-india-luggage-delivery',
        permanent: true,
      },
      {
        source: '/nobag/san-francisco-to-india-diwali-luggage',
        destination: '/nobag/us-to-india-luggage-delivery',
        permanent: true,
      },
      {
        source: '/nobag/san-francisco-to-mumbai-diwali-luggage',
        destination: '/nobag/us-to-india-luggage-delivery',
        permanent: true,
      },
      {
        source: '/nobag/los-angeles-to-india-diwali-luggage',
        destination: '/nobag/us-to-india-luggage-delivery',
        permanent: true,
      },
      {
        source: '/nobag/toronto-to-india-diwali-luggage',
        destination: '/nobag/toronto-to-india-luggage-delivery',
        permanent: true,
      },
      {
        source: '/nobag/toronto-to-mumbai-diwali-luggage',
        destination: '/nobag/toronto-to-india-luggage-delivery',
        permanent: true,
      },
      {
        source: '/nobag/vancouver-to-india-diwali-luggage',
        destination: '/nobag/canada-to-india-luggage-delivery',
        permanent: true,
      },
      {
        source: '/nobag/vancouver-to-mumbai-diwali-luggage',
        destination: '/nobag/canada-to-india-luggage-delivery',
        permanent: true,
      },
      // Off-market / seasonal non-US-Canada Diwali pages → /nobag
      { source: '/nobag/abu-dhabi-to-india-diwali-luggage', destination: '/nobag', permanent: true },
      { source: '/nobag/ajman-to-india-diwali-luggage', destination: '/nobag', permanent: true },
      { source: '/nobag/al-ain-to-india-diwali-luggage', destination: '/nobag', permanent: true },
      { source: '/nobag/auckland-to-india-diwali-luggage', destination: '/nobag', permanent: true },
      { source: '/nobag/birmingham-to-india-diwali-luggage', destination: '/nobag', permanent: true },
      { source: '/nobag/brisbane-to-india-diwali-luggage', destination: '/nobag', permanent: true },
      { source: '/nobag/dammam-to-india-diwali-luggage', destination: '/nobag', permanent: true },
      { source: '/nobag/doha-to-india-diwali-luggage', destination: '/nobag', permanent: true },
      { source: '/nobag/dubai-to-india-diwali-luggage', destination: '/nobag', permanent: true },
      { source: '/nobag/jeddah-to-india-diwali-luggage', destination: '/nobag', permanent: true },
      { source: '/nobag/kuwait-city-to-india-diwali-luggage', destination: '/nobag', permanent: true },
      { source: '/nobag/london-to-india-diwali-luggage', destination: '/nobag', permanent: true },
      { source: '/nobag/manama-bahrain-to-india-diwali-luggage', destination: '/nobag', permanent: true },
      { source: '/nobag/manchester-to-india-diwali-luggage', destination: '/nobag', permanent: true },
      { source: '/nobag/melbourne-to-india-diwali-luggage', destination: '/nobag', permanent: true },
      { source: '/nobag/muscat-to-india-diwali-luggage', destination: '/nobag', permanent: true },
      { source: '/nobag/riyadh-to-india-diwali-luggage', destination: '/nobag', permanent: true },
      { source: '/nobag/sharjah-to-india-diwali-luggage', destination: '/nobag', permanent: true },
      { source: '/nobag/singapore-to-india-diwali-luggage', destination: '/nobag', permanent: true },
      { source: '/nobag/sydney-to-india-diwali-luggage', destination: '/nobag', permanent: true },
      // ─── Catch-all: any remaining .html page (strips the extension) ──────────
      // This handles any .html URL not explicitly listed above
      /* {
        source: '/:path*.html',
        destination: '/:path*',
        permanent: true,
      }, */
    ]
  },
  async headers() {
    return [
      {
        source: '/sitemap.xml',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }],
      },
      {
        source: '/sitemap-0.xml',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, follow' }],
      },
      {
        source: '/:all*(svg|jpg|jpeg|png|webp|ico)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }],
      },
    ]
  },
  async rewrites() {
    return [
      {
        source: '/order-embed-ready',
        destination: '/order-embed-ready.html',
      },
    ]
  },
}

export default nextConfig
