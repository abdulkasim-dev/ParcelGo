import type { Metadata } from 'next'
import WhatsAppFloat from '@/components/WhatsAppFloat'

export const metadata: Metadata = {
  title: 'NoBag by ParcelGo — You Fly to India. Your Bags Take the Road Ahead.',
  description: "Arriving at an Indian airport and travelling onward to another city? After you collect your luggage and complete customs formalities, hand eligible bags to authorised ParcelGo staff for onward delivery.",
  alternates: {
    canonical: 'https://www.parcelgoglobal.com/nobag',
  },
  openGraph: {
    title: 'NoBag by ParcelGo — India Arrival. Luggage Delivered Onward.',
    description: "You fly to India. Your bags take the road ahead. Hand over eligible bags after customs clearance at approved Indian arrival airports for onward delivery.",
    url: 'https://www.parcelgoglobal.com/nobag',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NoBag by ParcelGo — India Arrival. Luggage Delivered Onward.',
    description: "Airport-to-destination luggage delivery in India after arrival, baggage collection, and customs clearance.",
  },
}

export default function NobagLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <WhatsAppFloat />
    </>
  )
}


