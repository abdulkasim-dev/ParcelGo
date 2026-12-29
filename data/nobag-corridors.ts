export type CorridorTier = 'country-hub' | 'origin-city' | 'arrival-corridor' | 'destination-city'

export interface CorridorFaq {
  q: string
  a: string
}

export interface NobagCorridor {
  slug: string
  tier: CorridorTier
  tierLabel: string
  metaTitle: string
  metaDesc: string
  eyebrow: string
  h1: string
  lead: string
  originLabel: string
  arrivalAirport: string
  destinationLabel: string
  uniqueSectionTitle: string
  uniqueSectionIntro: string
  uniquePoints: { title: string; body: string }[]
  handoverInfo: {
    airport: string
    collectionPoint: string
    operatingHours: string
    transitRange: string
    coverageNote: string
  }
  faqs: CorridorFaq[]
  relatedSlugs: string[]
}

export const NOBAG_CORRIDORS: NobagCorridor[] = [
  // ─── TIER 1: COUNTRY HUBS ──────────────────────────────────────────────────
  {
    slug: 'us-to-india-luggage-delivery',
    tier: 'country-hub',
    tierLabel: 'Country Hub',
    metaTitle: 'US to India Luggage Delivery (Airport-to-Destination) | NoBag by ParcelGo',
    metaDesc: 'Flying from the US to India and continuing to another Indian city? Land in India, collect your luggage after customs, and hand eligible bags to ParcelGo for onward delivery.',
    eyebrow: 'UNITED STATES → INDIA · AIRPORT-TO-DESTINATION',
    h1: 'You fly from the US to India. Your bags take the road ahead.',
    lead: 'Arriving at Mumbai, Delhi, Bengaluru, or Hyderabad from the US and travelling onwards to another Indian city? After you collect your luggage and complete customs formalities, ParcelGo can deliver eligible bags to your destination.',
    originLabel: 'United States (JFK, EWR, ORD, SFO, DFW, IAH, SEA, LAX, IAD)',
    arrivalAirport: 'Approved Indian Gateways (BOM, DEL, BLR, HYD)',
    destinationLabel: 'Serviceable Indian Cities & PIN Codes',
    uniqueSectionTitle: 'How US-to-India airport-to-destination handover works',
    uniqueSectionIntro: 'NoBag by ParcelGo does not collect luggage in the United States or intercept airline-checked baggage. Instead, you fly with your bags to your Indian arrival airport and hand them over only after clearing customs.',
    uniquePoints: [
      {
        title: 'Check airline through-checking first',
        body: 'If your US–India itinerary is on a single ticket, ask your operating airline whether your bags are already checked through to your final Indian city. NoBag is built for passengers who collect bags at the arrival gateway and do not want to carry them onward.',
      },
      {
        title: 'Authorised post-customs handover',
        body: 'Collect your suitcases from the arrival belt, complete customs and airport formalities, and meet authorised ParcelGo staff at the approved airport handover point.',
      },
      {
        title: 'Verified lane & PIN-code serviceability',
        body: 'Every booking checks arrival airport coverage, collection window, and destination PIN-code serviceability before any quote is confirmed or payment is collected.',
      },
    ],
    handoverInfo: {
      airport: 'Mumbai (BOM), Delhi (DEL), Bengaluru (BLR), Hyderabad (HYD)',
      collectionPoint: 'Approved post-customs arrival handover zone (confirmed on booking)',
      operatingHours: 'Scheduled arrival handover windows (24-hour advance request recommended)',
      transitRange: 'Indicative 2–5 days depending on destination lane and mode',
      coverageNote: 'Only approved Indian arrival airports and serviceable destination PIN codes are accepted.',
    },
    faqs: [
      {
        q: 'Does NoBag pick up luggage from my home in the USA?',
        a: 'No. In this phase, NoBag by ParcelGo operates strictly as an airport-to-destination service in India. You bring your luggage on your flight to India and hand it to authorised ParcelGo staff after collecting it and clearing customs.',
      },
      {
        q: 'What if my airline already checks my bags through to my final Indian city?',
        a: 'If your bags are through-checked by your airline, you do not need NoBag. Always verify your baggage routing with the operating airline before booking.',
      },
      {
        q: 'Which US departure cities does this serve?',
        a: 'Passengers flying from New York/New Jersey, San Francisco Bay Area, Chicago, Dallas, Houston, Seattle, Los Angeles, Washington DC, and other US gateways landing at supported Indian arrival airports.',
      },
      {
        q: 'When do I pay for NoBag?',
        a: 'Payment is collected only after your arrival airport, handover window, and destination PIN code pass serviceability checks.',
      },
    ],
    relatedSlugs: [
      'new-york-to-india-luggage-delivery',
      'chicago-to-india-luggage-delivery',
      'mumbai-airport-to-ahmedabad-luggage-delivery',
      'delhi-airport-to-jaipur-luggage-delivery',
    ],
  },
  {
    slug: 'canada-to-india-luggage-delivery',
    tier: 'country-hub',
    tierLabel: 'Country Hub',
    metaTitle: 'Canada to India Luggage Delivery (Airport-to-Destination) | NoBag by ParcelGo',
    metaDesc: 'Flying from Canada to India and continuing to another city? Collect your luggage after customs at your Indian arrival airport and let ParcelGo deliver eligible bags onward.',
    eyebrow: 'CANADA → INDIA · AIRPORT-TO-DESTINATION',
    h1: 'You fly from Canada to India. Your bags take the road ahead.',
    lead: 'Travelling from Toronto, Vancouver, Calgary, Edmonton, Montreal, or Ottawa into an Indian gateway airport? After you collect your bags and clear customs, ParcelGo delivers eligible luggage onward to your destination city.',
    originLabel: 'Canada (YYZ, YVR, YYC, YEG, YUL, YOW)',
    arrivalAirport: 'Approved Indian Gateways (DEL, BOM, BLR, HYD)',
    destinationLabel: 'Serviceable Indian Cities & PIN Codes',
    uniqueSectionTitle: 'Built for Canada–India multi-leg journeys',
    uniqueSectionIntro: 'Many Canada-to-India passengers land in Delhi or Mumbai before continuing by domestic flight, train, or road to Punjab, Gujarat, Maharashtra, or South India. NoBag removes the heavy suitcase leg after arrival.',
    uniquePoints: [
      {
        title: 'Ideal for family & senior travellers',
        body: 'Travelling with multiple suitcases, winter layers, or gifts? Hand over eligible bags after customs so your domestic connection or road transfer is stress-free.',
      },
      {
        title: 'No pre-departure pickup claims',
        body: 'ParcelGo never collects bags in Canada or intercepts airline-checked luggage. Handover happens strictly after you collect your bags in India.',
      },
      {
        title: 'Route-checked quotes only',
        body: 'Enter your Indian arrival airport and destination PIN code to check feasibility and receive a confirmed handover plan.',
      },
    ],
    handoverInfo: {
      airport: 'Delhi (DEL), Mumbai (BOM), Bengaluru (BLR), Hyderabad (HYD)',
      collectionPoint: 'Approved post-customs arrival handover zone (confirmed on booking)',
      operatingHours: 'Scheduled arrival handover windows aligned with international landings',
      transitRange: 'Indicative 2–5 days depending on destination lane and mode',
      coverageNote: 'Available for serviceable destination PIN codes across supported Indian corridors.',
    },
    faqs: [
      {
        q: 'Do you pick up bags in Toronto or Vancouver?',
        a: 'No. NoBag operates strictly from approved Indian arrival airports to Indian destination addresses after you collect your luggage and clear customs.',
      },
      {
        q: 'Can I use NoBag when landing in Delhi and travelling to Chandigarh or Jaipur?',
        a: 'Yes, provided your arrival handover window and destination PIN code pass serviceability checks. You can check your exact route in the guided flow.',
      },
      {
        q: 'Can I book before I leave Canada or after I land in India?',
        a: 'Both. Use "Plan ahead" before departure for an eligibility check and booking request, or "I have arrived / I am travelling" for immediate feasibility and WhatsApp support.',
      },
    ],
    relatedSlugs: [
      'toronto-to-india-luggage-delivery',
      'delhi-airport-to-chandigarh-luggage-delivery',
      'delhi-airport-to-jaipur-luggage-delivery',
      'mumbai-airport-to-ahmedabad-luggage-delivery',
    ],
  },

  // ─── TIER 2: ORIGIN CITY PAGES ─────────────────────────────────────────────
  {
    slug: 'new-york-to-india-luggage-delivery',
    tier: 'origin-city',
    tierLabel: 'Origin City Guide',
    metaTitle: 'New York & New Jersey to India Luggage Delivery | NoBag by ParcelGo',
    metaDesc: 'Flying from JFK or Newark (EWR) to India with onward travel? Hand over eligible bags at your Indian arrival airport after customs and let ParcelGo deliver them onward.',
    eyebrow: 'NEW YORK / NEW JERSEY → INDIA',
    h1: 'Flying from New York or Newark to India? Travel onward without the suitcases.',
    lead: 'Whether you fly direct from JFK or EWR into Mumbai or Delhi, or transit via Dubai, Doha, or Europe, NoBag by ParcelGo lets you hand over eligible bags after Indian customs for onward delivery.',
    originLabel: 'New York / New Jersey (JFK, EWR)',
    arrivalAirport: 'Mumbai (BOM), Delhi (DEL), Bengaluru (BLR), Hyderabad (HYD)',
    destinationLabel: 'Ahmedabad, Pune, Jaipur, Kochi & serviceable PIN codes',
    uniqueSectionTitle: 'Route planning guidance for JFK & Newark travellers',
    uniqueSectionIntro: 'Passengers departing the NY/NJ metro area often carry multiple 23 kg suitcases for family visits, weddings, and extended stays—then face strict domestic baggage limits or tiring road/train connections after landing.',
    uniquePoints: [
      {
        title: 'International vs. domestic baggage gap',
        body: 'US-to-India international tickets often include two checked bags, while separate domestic Indian flights allow 15 kg. NoBag bridges that gap after you land and clear customs.',
      },
      {
        title: 'Verify through-check on connecting tickets',
        body: 'If your domestic leg is on the same PNR, confirm with your airline whether bags are checked through. If you must collect and re-check at Mumbai or Delhi, NoBag can take eligible bags from arrivals.',
      },
      {
        title: 'Plan ahead or book in transit',
        body: 'Request your handover slot 1–7 days before departure from JFK/EWR, or check availability during your transit stop.',
      },
    ],
    handoverInfo: {
      airport: 'Mumbai (BOM), Delhi (DEL), Bengaluru (BLR), Hyderabad (HYD)',
      collectionPoint: 'Authorised ParcelGo handover point outside arrivals after customs',
      operatingHours: 'Aligned with late-night and early-morning US/transit arrivals',
      transitRange: 'Indicative 1–5 days depending on destination city',
      coverageNote: 'Check your exact destination PIN code before confirming payment.',
    },
    faqs: [
      {
        q: 'Does ParcelGo pick up luggage from my address in New York or New Jersey?',
        a: 'No. You check your bags on your flight from JFK/EWR, collect them after customs in India, and hand eligible bags to authorised ParcelGo staff at the Indian arrival airport.',
      },
      {
        q: 'What if I transit through Dubai, Doha, or London?',
        a: 'Your transit hub does not affect NoBag eligibility. Handover takes place only after you land at your Indian arrival airport and complete customs formalities.',
      },
      {
        q: 'Can I send wedding outfits or family gifts onward from Mumbai or Delhi airport?',
        a: 'Yes, provided items pass restricted-goods screening and comply with Indian customs and carrier rules.',
      },
    ],
    relatedSlugs: [
      'us-to-india-luggage-delivery',
      'mumbai-airport-to-ahmedabad-luggage-delivery',
      'mumbai-airport-to-pune-luggage-delivery',
      'delhi-airport-to-jaipur-luggage-delivery',
    ],
  },
  {
    slug: 'toronto-to-india-luggage-delivery',
    tier: 'origin-city',
    tierLabel: 'Origin City Guide',
    metaTitle: 'Toronto to India Luggage Delivery | NoBag by ParcelGo',
    metaDesc: 'Flying from Toronto (YYZ) to India with onward travel to Punjab, Rajasthan, or Gujarat? Hand eligible bags to ParcelGo after customs at your Indian arrival airport.',
    eyebrow: 'TORONTO / GTA → INDIA',
    h1: 'Flying from Toronto to India? Leave the onward suitcase carry to us.',
    lead: 'Passengers flying from Toronto Pearson (YYZ) into Delhi or Mumbai often continue onward by domestic flight, train, or car. After you collect your luggage and clear customs, ParcelGo delivers eligible bags to your destination.',
    originLabel: 'Toronto / GTA (YYZ)',
    arrivalAirport: 'Delhi (DEL), Mumbai (BOM), Bengaluru (BLR)',
    destinationLabel: 'Chandigarh, Jaipur, Ahmedabad, Pune & serviceable PIN codes',
    uniqueSectionTitle: 'Travel patterns for Toronto-to-India passengers',
    uniqueSectionIntro: 'Direct and one-stop flights from Toronto frequently arrive in Delhi or Mumbai late at night. Carrying multiple heavy bags onto a morning domestic flight or highway transfer adds unnecessary friction.',
    uniquePoints: [
      {
        title: 'Ideal for senior & family travel',
        body: 'Seniors and families travelling with children can hand over heavy suitcases right after customs in Delhi or Mumbai and travel light to their hometown.',
      },
      {
        title: 'Transparent eligibility & screening',
        body: 'Confirm bag count, weight, and contents category online so our operations team can verify lane feasibility and handover timing.',
      },
      {
        title: 'WhatsApp support at arrival',
        body: 'If your flight into India is delayed or you book after landing, our arrival flow and WhatsApp support help coordinate handover quickly.',
      },
    ],
    handoverInfo: {
      airport: 'Delhi (DEL), Mumbai (BOM), Bengaluru (BLR)',
      collectionPoint: 'Authorised ParcelGo handover point after customs clearance',
      operatingHours: 'Scheduled windows matching international arrivals from YYZ and transit hubs',
      transitRange: 'Indicative 1–5 days depending on destination corridor',
      coverageNote: 'Subject to destination PIN-code serviceability and approved handover timing.',
    },
    faqs: [
      {
        q: 'Can ParcelGo collect my bags at Toronto Pearson Airport?',
        a: 'No. NoBag operates strictly at approved Indian arrival airports after you collect your luggage and complete customs.',
      },
      {
        q: 'Which destinations are popular for Toronto arrivals?',
        a: 'Delhi Airport to Chandigarh and Jaipur, and Mumbai Airport to Ahmedabad and Pune are among the most common onward lanes.',
      },
      {
        q: 'How soon should I submit my route before flying from Toronto?',
        a: 'We recommend checking your route 1–7 days before departure so your handover window and destination PIN code are pre-verified.',
      },
    ],
    relatedSlugs: [
      'canada-to-india-luggage-delivery',
      'delhi-airport-to-chandigarh-luggage-delivery',
      'delhi-airport-to-jaipur-luggage-delivery',
      'mumbai-airport-to-ahmedabad-luggage-delivery',
    ],
  },
  {
    slug: 'chicago-to-india-luggage-delivery',
    tier: 'origin-city',
    tierLabel: 'Origin City Guide',
    metaTitle: 'Chicago to India Luggage Delivery | NoBag by ParcelGo',
    metaDesc: 'Flying from Chicago (ORD) to India and continuing to another city? Collect your bags after customs at your Indian arrival airport and let ParcelGo deliver them onward.',
    eyebrow: 'CHICAGO → INDIA',
    h1: 'Flying from Chicago to India? Travel onward without extra bags.',
    lead: 'Arriving in Delhi, Mumbai, Bengaluru, or Hyderabad from Chicago O’Hare (ORD) and heading onward to another Indian city? Hand over eligible bags after customs clearance and continue light.',
    originLabel: 'Chicago (ORD)',
    arrivalAirport: 'Delhi (DEL), Mumbai (BOM), Bengaluru (BLR), Hyderabad (HYD)',
    destinationLabel: 'Ahmedabad, Jaipur, Pune, Kochi & serviceable PIN codes',
    uniqueSectionTitle: 'Planning luggage for Chicago-to-India itineraries',
    uniqueSectionIntro: 'Chicago-to-India travellers frequently land at a major Indian metro gateway before taking a domestic connection or road journey to Gujarat, Rajasthan, Maharashtra, or Kerala.',
    uniquePoints: [
      {
        title: 'Avoid domestic excess-baggage fees',
        body: 'When your domestic Indian flight or train journey makes extra suitcases expensive or difficult, NoBag lets you hand them off at arrivals after customs.',
      },
      {
        title: 'Confirm airline through-check rules',
        body: 'Always verify with your airline whether bags are checked through to your final city. ParcelGo only accepts bags after you personally collect them at arrivals.',
      },
      {
        title: 'Documented handover & tracking',
        body: 'Every handover includes identity verification, handover acknowledgement, and milestone notifications through to delivery.',
      },
    ],
    handoverInfo: {
      airport: 'Delhi (DEL), Mumbai (BOM), Bengaluru (BLR), Hyderabad (HYD)',
      collectionPoint: 'Approved arrival handover point outside customs',
      operatingHours: 'Scheduled arrival handover windows',
      transitRange: 'Indicative 2–5 days depending on destination PIN code',
      coverageNote: 'Serviceability is confirmed by arrival airport and destination PIN code.',
    },
    faqs: [
      {
        q: 'Does NoBag pick up luggage in Chicago?',
        a: 'No. NoBag is an India airport-to-destination service. You bring your bags on your flight and hand them to authorised ParcelGo staff after customs in India.',
      },
      {
        q: 'What if I am already in transit from Chicago?',
        a: 'Select the "I have arrived / I am travelling" path to run an immediate feasibility check and connect with our support team.',
      },
    ],
    relatedSlugs: [
      'us-to-india-luggage-delivery',
      'mumbai-airport-to-ahmedabad-luggage-delivery',
      'delhi-airport-to-jaipur-luggage-delivery',
      'bengaluru-airport-to-kochi-luggage-delivery',
    ],
  },

  // ─── TIER 3: ARRIVAL AIRPORT → DESTINATION CITY CORRIDORS ──────────────────
  {
    slug: 'mumbai-airport-to-ahmedabad-luggage-delivery',
    tier: 'arrival-corridor',
    tierLabel: 'Arrival Airport → Destination Corridor',
    metaTitle: 'Mumbai Airport to Ahmedabad Luggage Delivery | NoBag by ParcelGo',
    metaDesc: 'Landing at Mumbai Airport (BOM) and travelling onward to Ahmedabad? Collect your luggage after customs and hand eligible bags to ParcelGo for reliable delivery to Ahmedabad.',
    eyebrow: 'MUMBAI AIRPORT (BOM) → AHMEDABAD',
    h1: 'Mumbai Airport to Ahmedabad luggage delivery.',
    lead: 'Arriving at Chhatrapati Shivaji Maharaj International Airport (BOM) from the US or Canada and continuing to Ahmedabad by flight, train, or car? Hand eligible bags to authorised ParcelGo staff after customs and travel light.',
    originLabel: 'US / Canada & International Arrivals',
    arrivalAirport: 'Mumbai Airport — Terminal 2 (BOM)',
    destinationLabel: 'Ahmedabad (Serviceable PIN codes)',
    uniqueSectionTitle: 'Mumbai Airport (BOM) handover & Ahmedabad delivery details',
    uniqueSectionIntro: 'Mumbai Terminal 2 handles high volumes of US and Canada arrivals connecting onward to Gujarat. Instead of hauling multiple suitcases onto a domestic flight, Vande Bharat train, or highway cab, hand them over at BOM arrivals.',
    uniquePoints: [
      {
        title: 'BOM Terminal 2 handover procedure',
        body: 'After collecting your bags from the international carousel and clearing customs, meet our authorised representative at the approved BOM handover point with your booking reference and ID.',
      },
      {
        title: 'Ahmedabad PIN-code serviceability',
        body: 'We verify your exact Ahmedabad delivery PIN code, recipient phone number, and access instructions before issuing a final quote or accepting payment.',
      },
      {
        title: 'Indicative transit & tracking',
        body: 'Shipments move on the Mumbai–Ahmedabad corridor with milestone updates from airport handover to doorstep delivery.',
      },
    ],
    handoverInfo: {
      airport: 'Mumbai International Airport (BOM) — Terminal 2',
      collectionPoint: 'Approved post-customs handover point outside T2 Arrivals',
      operatingHours: 'Scheduled windows matching international arrival banks',
      transitRange: 'Indicative 1–3 days depending on service mode and PIN code',
      coverageNote: 'Confirm exact Ahmedabad PIN code in the route form for instant feasibility.',
    },
    faqs: [
      {
        q: 'Where at Mumbai Airport do I hand over my bags?',
        a: 'Only after you collect your bags from the baggage belt and complete customs formalities. Exact meeting instructions and staff details are shared upon booking confirmation.',
      },
      {
        q: 'Can ParcelGo intercept my bags before customs at BOM?',
        a: 'No. By law and airport rules, passengers must personally collect their luggage and complete customs clearance before ParcelGo can accept handover.',
      },
      {
        q: 'Do you deliver to all Ahmedabad PIN codes?',
        a: 'Most urban Ahmedabad PIN codes are serviceable. Enter your exact PIN code in the route checker to confirm serviceability before paying.',
      },
      {
        q: 'What if I am landing at BOM today?',
        a: 'Use the "I have arrived / I am travelling" option or contact WhatsApp support for immediate availability checks.',
      },
    ],
    relatedSlugs: [
      'mumbai-airport-to-pune-luggage-delivery',
      'us-to-india-luggage-delivery',
      'new-york-to-india-luggage-delivery',
      'delhi-airport-to-jaipur-luggage-delivery',
    ],
  },
  {
    slug: 'mumbai-airport-to-pune-luggage-delivery',
    tier: 'arrival-corridor',
    tierLabel: 'Arrival Airport → Destination Corridor',
    metaTitle: 'Mumbai Airport to Pune Luggage Delivery | NoBag by ParcelGo',
    metaDesc: 'Landing at Mumbai Airport (BOM) and heading to Pune? Hand over eligible luggage after customs at BOM and let ParcelGo deliver it to your Pune address.',
    eyebrow: 'MUMBAI AIRPORT (BOM) → PUNE',
    h1: 'Mumbai Airport to Pune luggage delivery.',
    lead: 'Arriving at Mumbai Airport (BOM) with extra suitcases and travelling to Pune by cab, bus, or train? Hand eligible bags to authorised ParcelGo staff after customs and continue your Pune journey comfortably.',
    originLabel: 'US / Canada & International Arrivals',
    arrivalAirport: 'Mumbai Airport — Terminal 2 (BOM)',
    destinationLabel: 'Pune (Serviceable PIN codes)',
    uniqueSectionTitle: 'Mumbai Airport (BOM) handover & Pune delivery details',
    uniqueSectionIntro: 'Many international travellers landing in Mumbai head straight to Pune via the Expressway. When luggage exceeds car boot space or you have onward stops in Mumbai, NoBag handles the heavy bags.',
    uniquePoints: [
      {
        title: 'Post-customs BOM handover',
        body: 'Collect your bags, clear customs at Mumbai T2, and complete a quick documented identity & handover check with authorised ParcelGo staff.',
      },
      {
        title: 'Pune doorstep delivery',
        body: 'Deliveries cover serviceable Pune residential, hotel, and corporate addresses once PIN-code serviceability is confirmed.',
      },
      {
        title: 'No unsupported instant quotes',
        body: 'If your Pune PIN code or requested handover time falls outside standard coverage, our ops team reviews it manually before confirming.',
      },
    ],
    handoverInfo: {
      airport: 'Mumbai International Airport (BOM) — Terminal 2',
      collectionPoint: 'Approved post-customs handover point outside T2 Arrivals',
      operatingHours: 'Scheduled windows aligned with international landings',
      transitRange: 'Indicative 1–2 days depending on handover time and Pune PIN code',
      coverageNote: 'Enter your Pune PIN code in the route form to check availability.',
    },
    faqs: [
      {
        q: 'Can I hand over bags at Mumbai Airport if I am taking a cab to Pune?',
        a: 'Yes. Many passengers hand over excess suitcases at BOM arrivals so they can travel light to Pune or stop in Mumbai first.',
      },
      {
        q: 'How is handover verified at Mumbai Airport?',
        a: 'Our staff conducts a documented identity check and handover acknowledgement before accepting eligible bags.',
      },
      {
        q: 'Are restricted or undeclared items accepted?',
        a: 'No. All bags undergo contents screening and must comply with carrier and regulatory rules.',
      },
    ],
    relatedSlugs: [
      'mumbai-airport-to-ahmedabad-luggage-delivery',
      'us-to-india-luggage-delivery',
      'new-york-to-india-luggage-delivery',
    ],
  },
  {
    slug: 'delhi-airport-to-jaipur-luggage-delivery',
    tier: 'arrival-corridor',
    tierLabel: 'Arrival Airport → Destination Corridor',
    metaTitle: 'Delhi Airport to Jaipur Luggage Delivery | NoBag by ParcelGo',
    metaDesc: 'Landing at Delhi Airport (DEL) and travelling onward to Jaipur? Hand eligible bags to ParcelGo after customs at DEL Terminal 3 and travel light to Jaipur.',
    eyebrow: 'DELHI AIRPORT (DEL) → JAIPUR',
    h1: 'Delhi Airport to Jaipur luggage delivery.',
    lead: 'Arriving at Indira Gandhi International Airport (DEL) and continuing to Jaipur by road, train, or domestic flight? Collect your bags after customs, hand eligible luggage to authorised ParcelGo staff, and enjoy the journey.',
    originLabel: 'US / Canada & International Arrivals',
    arrivalAirport: 'Delhi Airport — Terminal 3 (DEL)',
    destinationLabel: 'Jaipur (Serviceable PIN codes)',
    uniqueSectionTitle: 'Delhi Airport (DEL) handover & Jaipur delivery details',
    uniqueSectionIntro: 'Delhi Terminal 3 is the primary gateway for North India arrivals heading to Jaipur for family visits, tourism, and destination weddings. NoBag lets you skip hauling heavy suitcases through trains, cabs, or domestic connections.',
    uniquePoints: [
      {
        title: 'DEL Terminal 3 post-customs handover',
        body: 'Collect your luggage from the T3 arrival carousel, complete customs formalities, and meet authorised ParcelGo staff at the approved arrival collection point.',
      },
      {
        title: 'Wedding & tourist luggage friendly',
        body: 'Ideal for destination-wedding guests and tourists travelling onward around Rajasthan who want heavy bags delivered directly to their Jaipur residence or hotel.',
      },
      {
        title: 'Realistic delivery windows',
        body: 'We publish indicative transit ranges and confirm exact serviceability by Jaipur PIN code before collecting payment.',
      },
    ],
    handoverInfo: {
      airport: 'Delhi International Airport (DEL) — Terminal 3',
      collectionPoint: 'Approved post-customs handover point outside T3 Arrivals',
      operatingHours: 'Scheduled windows matching international arrivals',
      transitRange: 'Indicative 1–3 days depending on service mode and PIN code',
      coverageNote: 'Confirm your Jaipur PIN code and hotel/home access details during booking.',
    },
    faqs: [
      {
        q: 'Can ParcelGo collect my bags from the Delhi Airport baggage carousel?',
        a: 'No. You must personally collect your bags and clear customs at DEL Terminal 3 before handing them over to authorised ParcelGo staff.',
      },
      {
        q: 'Can you deliver to a hotel or wedding venue in Jaipur?',
        a: 'Yes, provided the PIN code is serviceable and recipient/concierge contact details are provided for delivery acknowledgement.',
      },
      {
        q: 'How do I check if my arrival time is covered?',
        a: 'Enter your arrival date, time, and Jaipur PIN code in the NoBag route checker to verify handover window feasibility.',
      },
    ],
    relatedSlugs: [
      'delhi-airport-to-chandigarh-luggage-delivery',
      'canada-to-india-luggage-delivery',
      'us-to-india-luggage-delivery',
      'toronto-to-india-luggage-delivery',
    ],
  },
  {
    slug: 'delhi-airport-to-chandigarh-luggage-delivery',
    tier: 'arrival-corridor',
    tierLabel: 'Arrival Airport → Destination Corridor',
    metaTitle: 'Delhi Airport to Chandigarh Luggage Delivery | NoBag by ParcelGo',
    metaDesc: 'Landing at Delhi Airport (DEL) and travelling onward to Chandigarh? Hand eligible luggage to ParcelGo after customs at DEL and travel light to Chandigarh.',
    eyebrow: 'DELHI AIRPORT (DEL) → CHANDIGARH',
    h1: 'Delhi Airport to Chandigarh luggage delivery.',
    lead: 'Flying from Canada or the US into Delhi Airport (DEL) and continuing to Chandigarh by Shatabdi, Vande Bharat, cab, or flight? Hand eligible bags to authorised ParcelGo staff after customs and travel comfortably.',
    originLabel: 'Canada / US & International Arrivals',
    arrivalAirport: 'Delhi Airport — Terminal 3 (DEL)',
    destinationLabel: 'Chandigarh (Serviceable PIN codes)',
    uniqueSectionTitle: 'Delhi Airport (DEL) handover & Chandigarh delivery details',
    uniqueSectionIntro: 'For Canada and US families landing at Delhi Terminal 3, the onward trip to Chandigarh and nearby sectors is much easier without 3–4 heavy suitcases.',
    uniquePoints: [
      {
        title: 'Seamless DEL T3 handover',
        body: 'Once you clear customs at Delhi T3, hand over eligible bags to authorised ParcelGo personnel at the approved collection point.',
      },
      {
        title: 'Built for train & road connections',
        body: 'Avoid struggling with oversized suitcases at New Delhi Railway Station or in shared highway cabs.',
      },
      {
        title: 'Confirmed PIN-code coverage',
        body: 'Verify your Chandigarh PIN code upfront so only serviceable lanes proceed to payment.',
      },
    ],
    handoverInfo: {
      airport: 'Delhi International Airport (DEL) — Terminal 3',
      collectionPoint: 'Approved post-customs handover point outside T3 Arrivals',
      operatingHours: 'Scheduled windows matching North America & transit landings',
      transitRange: 'Indicative 1–3 days depending on service mode and PIN code',
      coverageNote: 'Check Chandigarh PIN-code serviceability in the route form.',
    },
    faqs: [
      {
        q: 'Do I have to clear customs at Delhi before handing over my bags?',
        a: 'Yes. All passengers must personally collect their luggage and complete customs formalities before ParcelGo can accept handover.',
      },
      {
        q: 'Can senior travellers book this in advance from Canada?',
        a: 'Yes. Families can pre-plan the route 1–7 days before travel so handover instructions and staff contact details are ready before landing.',
      },
    ],
    relatedSlugs: [
      'delhi-airport-to-jaipur-luggage-delivery',
      'canada-to-india-luggage-delivery',
      'toronto-to-india-luggage-delivery',
    ],
  },
  {
    slug: 'bengaluru-airport-to-kochi-luggage-delivery',
    tier: 'arrival-corridor',
    tierLabel: 'Arrival Airport → Destination Corridor',
    metaTitle: 'Bengaluru Airport to Kochi Luggage Delivery | NoBag by ParcelGo',
    metaDesc: 'Landing at Bengaluru Airport (BLR) and travelling onward to Kochi? Collect your luggage after customs and hand eligible bags to ParcelGo for onward delivery.',
    eyebrow: 'BENGALURU AIRPORT (BLR) → KOCHI',
    h1: 'Bengaluru Airport to Kochi luggage delivery.',
    lead: 'Arriving at Kempegowda International Airport (BLR) and continuing to Kochi by domestic flight, train, or road? After clearing customs, hand eligible bags to authorised ParcelGo staff for onward delivery.',
    originLabel: 'US / Canada & International Arrivals',
    arrivalAirport: 'Bengaluru Airport — Terminal 2 (BLR)',
    destinationLabel: 'Kochi (Serviceable PIN codes)',
    uniqueSectionTitle: 'Bengaluru Airport (BLR) handover & Kochi delivery details',
    uniqueSectionIntro: 'International travellers arriving in Bengaluru often face tighter baggage allowances on domestic hops to Kerala or overnight bus/train connections. NoBag delivers your eligible suitcases directly to your Kochi address.',
    uniquePoints: [
      {
        title: 'BLR Terminal 2 post-customs handover',
        body: 'Collect your bags at BLR T2 arrivals, complete customs, and hand over eligible bags to authorised ParcelGo staff.',
      },
      {
        title: 'Kochi PIN-code verification',
        body: 'Enter your Kochi delivery PIN code and recipient details to confirm serviceability before any payment is taken.',
      },
      {
        title: 'End-to-end milestone tracking',
        body: 'Receive updates from airport handover through transit and final delivery confirmation.',
      },
    ],
    handoverInfo: {
      airport: 'Bengaluru International Airport (BLR) — Terminal 2',
      collectionPoint: 'Approved post-customs handover point outside T2 Arrivals',
      operatingHours: 'Scheduled arrival handover windows',
      transitRange: 'Indicative 1–3 days depending on service mode and PIN code',
      coverageNote: 'Available for serviceable Kochi PIN codes.',
    },
    faqs: [
      {
        q: 'Can I use NoBag if my flight lands at BLR and I fly domestically to COK?',
        a: 'Yes, if your bags are not already checked through to COK by your airline. Collect them at BLR, clear customs, and hand eligible bags to ParcelGo.',
      },
      {
        q: 'What happens if my Kochi PIN code is outside instant coverage?',
        a: 'Your enquiry is routed to our operations team for manual review—no unsupported instant payment is taken.',
      },
    ],
    relatedSlugs: [
      'us-to-india-luggage-delivery',
      'mumbai-airport-to-ahmedabad-luggage-delivery',
      'delhi-airport-to-jaipur-luggage-delivery',
    ],
  },
]




export function getNobagCorridorBySlug(slug: string): NobagCorridor | undefined {
  return NOBAG_CORRIDORS.find((c) => c.slug === slug)
}
