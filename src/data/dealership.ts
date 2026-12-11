export interface DealershipService {
  id: string
  name: string
  category:
    | 'Showroom & Sales'
    | 'Vehicle Segments'
    | 'Finance, Insurance & Exchange'
    | 'After-Sales & Care'
  description: string
  highlight?: string
}

export interface ReviewItem {
  id: string
  author: string
  badge: string
  rating: number
  date: string
  text: string
  modelBought?: string
}

export const DEALERSHIP_INFO = {
  name: 'Westcoast Kia, Ambawadi',
  shortName: 'Westcoast Kia',
  subtitle: 'Authorized Kia Car Dealership · Ambawadi, Ahmedabad',
  rating: 4.8,
  reviewCount: 3668,
  phoneDisplay: '096199 17160',
  phoneHref: 'tel:+919619917160',
  hoursDisplay: 'Open · Closes 7 PM',
  hoursFull: 'Open Daily · 9:30 AM – 7:00 PM',
  address:
    'G/1 & 2, Shivalik Plaza, No B, IIM Rd, near Jay Hind Sweets, Panjrapol, Ambawadi, Ahmedabad, Gujarat 380015',
  shortAddress: 'Shivalik Plaza, IIM Rd, Panjrapol, Ambawadi, Ahmedabad',
  websiteUrl:
    'https://kiaindia-dealers.com/kia-car-showroom-west-kia-ambawadi-west-kia-car-dealer-ambawadi-ahmedabad-334874/Home',
  appointmentsUrl:
    'https://kiaindia-dealers.com/kia-car-showroom-west-kia-ambawadi-west-kia-car-dealer-ambawadi-ahmedabad-334874/page/bookservice',
  mapsUrl:
    'https://maps.google.com/?q=Westcoast+Kia+Shivalik+Plaza+IIM+Rd+Panjrapol+Ambawadi+Ahmedabad+380015',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=Shivalik+Plaza,+IIM+Rd,+Panjrapol,+Ambawadi,+Ahmedabad,+Gujarat+380015&t=&z=15&ie=UTF8&iwloc=&output=embed',
}

export const ALL_DEALERSHIP_SERVICES: DealershipService[] = [
  // Showroom & Sales
  {
    id: 'new-car-booking',
    name: 'New Car Booking',
    category: 'Showroom & Sales',
    description: 'Priority allotment and transparent digital booking across the entire Kia India range.',
    highlight: 'Instant Docket',
  },
  {
    id: 'car-test-drive',
    name: 'Car Test Drive',
    category: 'Showroom & Sales',
    description: 'Experience Kia vehicles along curated Ambawadi & SG Highway test routes.',
  },
  {
    id: 'test-drive-at-home',
    name: 'Test Drive at Home',
    category: 'Showroom & Sales',
    description: 'Doorstep sanitized test drive delivered to your home or office across Ahmedabad.',
    highlight: 'Doorstep Free',
  },
  {
    id: 'new-car-launch',
    name: 'New Car Launch',
    category: 'Showroom & Sales',
    description: 'Exclusive previews and first-look walkarounds for newly launched Kia models like Syros & Carens Clavis.',
  },
  {
    id: 'car-comparison',
    name: 'Car Comparison',
    category: 'Showroom & Sales',
    description: 'Side-by-side variant, powertrain, and feature comparisons guided by product specialists.',
  },
  {
    id: 'car-features-explained',
    name: 'Car Features Explained',
    category: 'Showroom & Sales',
    description: 'Hands-on ADAS Level 2, Kia Connect, panoramic sunroof, and infotainment walkthroughs.',
  },
  {
    id: 'car-colour-options',
    name: 'Car Colour Options',
    category: 'Showroom & Sales',
    description: 'Inspect authentic Kia metallic, pearl, dual-tone, and matte paint finishes in natural daylight.',
  },
  {
    id: 'car-delivery-experience',
    name: 'Car Delivery Experience',
    category: 'Showroom & Sales',
    description: 'Signature family celebration unveilings with timely paperwork and warm hospitality.',
    highlight: '4.8★ Rated',
  },

  // Vehicle Segments
  {
    id: 'suv-cars',
    name: 'SUV Cars',
    category: 'Vehicle Segments',
    description: 'Bold mid-size and flagship Kia SUVs engineered for urban presence and highway poise.',
  },
  {
    id: 'compact-suv',
    name: 'Compact SUV',
    category: 'Vehicle Segments',
    description: 'Agile city-friendly compact SUVs including Kia Sonet and the futuristic Kia Syros.',
  },
  {
    id: '7-seater-suv',
    name: '7 Seater SUV',
    category: 'Vehicle Segments',
    description: 'Spacious 6 & 7-seater family cabins including Carens Clavis, Carnival, and EV9.',
  },
  {
    id: 'electric-car',
    name: 'Electric Car',
    category: 'Vehicle Segments',
    description: 'Zero-emission E-GMP electric icons: Kia EV6, EV9, and electrified urban solutions.',
    highlight: 'EV Ready',
  },
  {
    id: 'automatic-car',
    name: 'Automatic Car',
    category: 'Vehicle Segments',
    description: 'Smooth iMT, 6-speed AT, IVT, and lightning-fast 7-speed DCT automatic powertrains.',
  },
  {
    id: 'sunroof-car',
    name: 'Sunroof Car',
    category: 'Vehicle Segments',
    description: 'Single-pane electric and dual-pane panoramic sunroof models across trims.',
  },

  // Finance, Insurance & Exchange
  {
    id: 'car-price-and-offers',
    name: 'Car Price and Offers',
    category: 'Finance, Insurance & Exchange',
    description: 'Up-to-date Ahmedabad on-road pricing, festive benefits, and seasonal showroom deals.',
  },
  {
    id: 'car-loan-and-finance',
    name: 'Car Loan and Finance',
    category: 'Finance, Insurance & Exchange',
    description: 'Low-interest financing via leading banks with rapid approval and minimal paperwork.',
    highlight: 'From 8.65% p.a.',
  },
  {
    id: 'car-loan-emi-calculator',
    name: 'Car Loan EMI Calculator',
    category: 'Finance, Insurance & Exchange',
    description: 'Transparent down-payment, tenure, and monthly EMI planning before you book.',
  },
  {
    id: 'corporate-car-offers',
    name: 'Corporate Car Offers',
    category: 'Finance, Insurance & Exchange',
    description: 'Special fleet, corporate, and doctor/professional privileges for Ahmedabad buyers.',
  },
  {
    id: 'car-exchange-offer',
    name: 'Car Exchange Offer',
    category: 'Finance, Insurance & Exchange',
    description: 'Instant scientific valuation of your existing car with attractive loyalty exchange bonuses.',
  },
  {
    id: 'sell-your-old-car',
    name: 'Sell Your Old Car',
    category: 'Finance, Insurance & Exchange',
    description: 'Hassle-free RC transfer and immediate payout even if you are not buying a replacement.',
  },
  {
    id: 'certified-used-cars',
    name: 'Certified Used Cars',
    category: 'Finance, Insurance & Exchange',
    description: 'Multi-point inspected pre-owned Kia vehicles with verified history and warranty.',
  },
  {
    id: 'car-insurance',
    name: 'Car Insurance',
    category: 'Finance, Insurance & Exchange',
    description: 'Cashless zero-depreciation policies and instant policy renewals at competitive premiums.',
  },

  // After-Sales & Care
  {
    id: 'car-service-booking',
    name: 'Car Service Booking',
    category: 'After-Sales & Care',
    description: 'Scheduled periodic maintenance by Kia-certified technicians with digital job cards.',
    highlight: 'Quick Turnaround',
  },
  {
    id: 'free-car-pick-and-drop',
    name: 'Free Car Pick and Drop',
    category: 'After-Sales & Care',
    description: 'Complimentary chauffeur pickup and doorstep drop-off for scheduled service appointments.',
    highlight: 'Complimentary',
  },
  {
    id: 'car-extended-warranty',
    name: 'Car Extended Warranty',
    category: 'After-Sales & Care',
    description: 'Extend peace of mind up to 5 years / unlimited km coverage on powertrain & electronics.',
  },
  {
    id: 'roadside-assistance',
    name: 'Roadside Assistance',
    category: 'After-Sales & Care',
    description: '24×7 emergency mechanical support, flat-tyre aid, battery jumpstart, and towing.',
  },
  {
    id: 'car-amc-packages',
    name: 'Car AMC Packages',
    category: 'After-Sales & Care',
    description: 'Inflation-proof Annual Maintenance Contracts locking in genuine service savings.',
  },
  {
    id: 'genuine-spare-parts',
    name: 'Genuine Spare Parts',
    category: 'After-Sales & Care',
    description: '100% authentic Kia Mobis parts backed by manufacturer warranty and exact fitment.',
  },
  {
    id: 'car-accessories',
    name: 'Car Accessories',
    category: 'After-Sales & Care',
    description: 'Official Kia styling kits, 3D floor mats, dashcams, ambient lighting, and roof carriers.',
  },
  {
    id: 'car-detailing',
    name: 'Car Detailing',
    category: 'After-Sales & Care',
    description: 'Ceramic coating, PPF paint protection, deep interior sanitization, and gloss restoration.',
  },
]

export const RATING_DISTRIBUTION = [
  { stars: 5, percent: 87, count: '3,191' },
  { stars: 4, percent: 9, count: '330' },
  { stars: 3, percent: 2, count: '73' },
  { stars: 2, percent: 1, count: '37' },
  { stars: 1, percent: 1, count: '37' },
]

export const REVIEW_HIGHLIGHTS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Rohan Patel',
    badge: 'Local Guide · Ahmedabad',
    rating: 5,
    date: '2 weeks ago',
    modelBought: 'Kia Seltos GTX+',
    text: 'Smooth and professional car-buying experience at Ambawadi! Timely delivery right on our auspicious date, well-organized paperwork, and the team explained every ADAS feature clearly.',
  },
  {
    id: 'rev-2',
    author: 'Meera & Siddharth Shah',
    badge: 'Verified Buyer',
    rating: 5,
    date: '1 month ago',
    modelBought: 'Kia Carens Clavis',
    text: 'Welcoming showroom ambiance right near Panjrapol. The staff was polite, helpful, and genuinely treated us like family during our car delivery celebration.',
  },
  {
    id: 'rev-3',
    author: 'Kunal Deshmukh',
    badge: 'Local Guide · 42 reviews',
    rating: 5,
    date: '3 weeks ago',
    modelBought: 'Kia Sonet HTX',
    text: 'Quick response from sales and equally great after-sales service. Free pick-and-drop for periodic maintenance saved my entire workday.',
  },
  {
    id: 'rev-4',
    author: 'Dr. Ananya Trivedi',
    badge: 'Verified Owner',
    rating: 5,
    date: '1 month ago',
    modelBought: 'Kia EV6 GT-Line',
    text: 'Booked a test drive at home in Satellite and had the EV6 at my doorstep within hours. Transparent finance breakdown and zero hidden charges.',
  },
]
