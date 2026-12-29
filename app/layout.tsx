import type { Metadata } from 'next'
import Script from 'next/script'
import WhatsAppFilterModal from '@/components/WhatsAppFilterModal'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://www.parcelgoglobal.com'),
  title: {
    default: 'ParcelGo Global | Airport Lost & Found Recovery + International Express Delivery',
    template: '%s | ParcelGo Global',
  },
  description: 'Lost something at the airport? ParcelGo Global recovers lost items from any airport and delivers them to you worldwide. Also India\'s trusted B2B, last-mile & international express delivery partner.',
  keywords: ['airport lost and found India', 'lost item airport recovery', 'international express delivery India', 'ParcelGo Global', 'Mumbai airport lost found'],
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
  openGraph: {
    type: 'website',
    siteName: 'ParcelGo Global',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image' },
  icons: { icon: '/favicon.png?v=2', shortcut: '/favicon.png?v=2', apple: '/favicon.png?v=2' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Poppins:wght@400;500;600;700;800&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Outfit:wght@300;400;500;600&family=DM+Mono:wght@300;400&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </head>
      <body className="flex flex-col min-h-screen">
        {/* Google Analytics 4 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-RFZEZHF8PE"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-RFZEZHF8PE');
          `}
        </Script>

        {/* Google Ads Tag */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-18376073580"
          strategy="afterInteractive"
        />
        <Script id="google-ads" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-18376073580');
          `}
        </Script>

        {children}
        <WhatsAppFilterModal />
      </body>
    </html>
  )
}

