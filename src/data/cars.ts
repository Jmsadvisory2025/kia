export interface CarColor {
  name: string
  hex: string
  finish: 'Metallic' | 'Pearl' | 'Matte' | 'Dual-Tone'
}

export interface CarVariant {
  name: string
  fuel: string
  transmission: string
  exShowroom: number
}

export type KiaBodyStyle3D =
  | 'seltos'
  | 'sonet'
  | 'syros'
  | 'carens'
  | 'carens-clavis'
  | 'carens-clavis-ev'
  | 'carnival'
  | 'ev6'
  | 'ev9'

export interface KiaCar {
  slug: string
  name: string
  tagline: string
  category: 'SUV' | 'Compact SUV' | '7 Seater' | 'Electric'
  bodyStyle3D: KiaBodyStyle3D
  tags: string[]
  basePrice: number
  maxPrice: number
  priceDisplay: string
  ahmedabadOnRoadEstimate: number
  image: string
  powertrain: string
  transmission: string
  mileageOrRange: string
  seating: string
  sunroof: string
  safety: string
  bootSpace: string
  groundClearance: string
  highlights: string[]
  colors: CarColor[]
  variants: CarVariant[]
  featured?: boolean
}

export const KIA_MODELS: KiaCar[] = [
  {
    slug: 'seltos',
    name: 'Kia Seltos',
    tagline: 'The Badass. Reimagined with Level 2 ADAS & Dual-Pane Panoramic Sunroof.',
    category: 'SUV',
    bodyStyle3D: 'seltos',
    tags: ['SUV Cars', 'Automatic Car', 'Sunroof Car'],
    basePrice: 1125000,
    maxPrice: 2182000,
    priceDisplay: '₹11.25 – ₹21.82 Lakh',
    ahmedabadOnRoadEstimate: 1295000,
    image: '/images/hero-seltos.png',
    powertrain: '1.5L NA Petrol / 1.5L Turbo GDi / 1.5L CRDi Diesel',
    transmission: '6MT · 6iMT · IVT · 7DCT · 6AT',
    mileageOrRange: '17.0 – 20.7 km/l',
    seating: '5 Seater',
    sunroof: 'Dual-Pane Panoramic Sunroof',
    safety: '5-Star Bharat NCAP · 6 Airbags · Level 2 ADAS (19 Features)',
    bootSpace: '433 Litres',
    groundClearance: '190 mm',
    featured: true,
    highlights: [
      'Dual 26.03 cm (10.25") HD Touchscreen & Digital Cluster',
      '19 Autonomous Level 2 ADAS Features with 360° Camera',
      'Front Ventilated Seats & Bose 8-Speaker Premium Sound',
      'Star-Map LED DRLs & Sequential Turn Indicators',
    ],
    colors: [
      { name: 'Glacier White Pearl + Black Roof', hex: '#F4F6F8', finish: 'Dual-Tone' },
      { name: 'Intense Red', hex: '#BB162B', finish: 'Metallic' },
      { name: 'Pewter Olive', hex: '#5D6658', finish: 'Metallic' },
      { name: 'Imperial Blue', hex: '#1E3F66', finish: 'Metallic' },
      { name: 'Aurora Black Pearl', hex: '#14191F', finish: 'Pearl' },
    ],
    variants: [
      { name: 'HTE (O) 1.5 Petrol', fuel: 'Petrol', transmission: '6MT', exShowroom: 1125000 },
      { name: 'HTK+ 1.5 Petrol', fuel: 'Petrol', transmission: 'IVT', exShowroom: 1465000 },
      { name: 'HTX 1.5 Diesel', fuel: 'Diesel', transmission: '6AT', exShowroom: 1790000 },
      { name: 'GTX+ 1.5 Turbo GDi', fuel: 'Turbo Petrol', transmission: '7DCT', exShowroom: 2045000 },
      { name: 'X-Line 1.5 Turbo GDi', fuel: 'Turbo Petrol', transmission: '7DCT', exShowroom: 2182000 },
    ],
  },
  {
    slug: 'sonet',
    name: 'Kia Sonet',
    tagline: 'Wild. By Design. Segment-benchmark tech, ADAS & turbo thrill.',
    category: 'Compact SUV',
    bodyStyle3D: 'sonet',
    tags: ['Compact SUV', 'SUV Cars', 'Automatic Car', 'Sunroof Car'],
    basePrice: 745000,
    maxPrice: 1436000,
    priceDisplay: '₹7.45 – ₹14.36 Lakh',
    ahmedabadOnRoadEstimate: 855000,
    image: '/images/kia-sonet.png',
    powertrain: '1.2L Petrol / 1.0L Turbo GDi / 1.5L CRDi Diesel',
    transmission: '5MT · 6iMT · 7DCT · 6AT',
    mileageOrRange: '18.4 – 24.1 km/l',
    seating: '5 Seater',
    sunroof: 'Electric Sunroof',
    safety: '6 Airbags Std · Level 1 ADAS (10 Autonomous Features) · ESC',
    bootSpace: '385 Litres',
    groundClearance: '205 mm',
    featured: true,
    highlights: [
      'Level 1 ADAS with Forward Collision Avoidance & Lane Keep Assist',
      '4-Way Power Driver Seat & Front Ventilated Seats',
      'Bose 7-Speaker Audio with LED Sound Mood Lamps',
      '360° Camera with Blind View Monitor in Cluster',
    ],
    colors: [
      { name: 'Intense Red', hex: '#BB162B', finish: 'Metallic' },
      { name: 'Glacier White Pearl', hex: '#F3F5F7', finish: 'Pearl' },
      { name: 'Pewter Olive', hex: '#636D5E', finish: 'Metallic' },
      { name: 'Sparkling Silver', hex: '#B9C0C7', finish: 'Metallic' },
      { name: 'Aurora Black Pearl', hex: '#141A21', finish: 'Pearl' },
    ],
    variants: [
      { name: 'HTE 1.2 Petrol', fuel: 'Petrol', transmission: '5MT', exShowroom: 745000 },
      { name: 'HTK+ 1.0 Turbo', fuel: 'Turbo Petrol', transmission: '6iMT', exShowroom: 1049000 },
      { name: 'HTX 1.0 Turbo DCT', fuel: 'Turbo Petrol', transmission: '7DCT', exShowroom: 1245000 },
      { name: 'GTX+ 1.5 Diesel AT', fuel: 'Diesel', transmission: '6AT', exShowroom: 1410000 },
      { name: 'X-Line 1.0 Turbo DCT', fuel: 'Turbo Petrol', transmission: '7DCT', exShowroom: 1436000 },
    ],
  },
  {
    slug: 'syros',
    name: 'Kia Syros',
    tagline: 'A Breed Apart. Futuristic lounge-like urban SUV with rear ventilated seats.',
    category: 'Compact SUV',
    bodyStyle3D: 'syros',
    tags: ['Compact SUV', 'SUV Cars', 'Automatic Car', 'Sunroof Car'],
    basePrice: 842000,
    maxPrice: 1582000,
    priceDisplay: '₹8.42 – ₹15.82 Lakh',
    ahmedabadOnRoadEstimate: 965000,
    image: '/images/kia-syros.png',
    powertrain: '1.0L Smartstream Turbo GDi / 1.5L CRDi VGT Diesel',
    transmission: '6MT · 7DCT · 6AT',
    mileageOrRange: '17.6 – 20.8 km/l',
    seating: '5 Seater (Sliding & Reclining Rear Lounge)',
    sunroof: 'Dual-Pane Panoramic Sunroof',
    safety: '5-Star Bharat NCAP · Level 2 ADAS (16 Features) · 6 Airbags',
    bootSpace: '465 Litres (Expandable)',
    groundClearance: '190 mm',
    featured: true,
    highlights: [
      'Segment-First Rear Seat Ventilation + Sliding & Reclining 2nd Row',
      '76.2 cm (30") Trinity Panoramic Display Panel with Kia Connect 2.0',
      'OTA Software Updates Across 16 Vehicle Controllers',
      'Flush Door Handles & Vertical Star-Map LED Lighting',
    ],
    colors: [
      { name: 'Frost Blue', hex: '#7DA2BA', finish: 'Metallic' },
      { name: 'Glacier White Pearl', hex: '#F5F6F8', finish: 'Pearl' },
      { name: 'Intense Red', hex: '#B81B2C', finish: 'Metallic' },
      { name: 'Gravity Grey', hex: '#50575E', finish: 'Metallic' },
      { name: 'Aurora Black Pearl', hex: '#14191F', finish: 'Pearl' },
    ],
    variants: [
      { name: 'HTK 1.0 Turbo', fuel: 'Turbo Petrol', transmission: '6MT', exShowroom: 842000 },
      { name: 'HTK+ 1.0 Turbo DCT', fuel: 'Turbo Petrol', transmission: '7DCT', exShowroom: 1185000 },
      { name: 'HTX+ 1.0 Turbo DCT', fuel: 'Turbo Petrol', transmission: '7DCT', exShowroom: 1465000 },
      { name: 'HTX+(O) 1.5 Diesel AT', fuel: 'Diesel', transmission: '6AT', exShowroom: 1582000 },
    ],
  },
  {
    slug: 'carens',
    name: 'Kia Carens',
    tagline: 'From a Different World. Spacious 3-row family RV with Star-Map styling & 6 airbags standard.',
    category: '7 Seater',
    bodyStyle3D: 'carens',
    tags: ['7 Seater SUV', 'Automatic Car', 'Sunroof Car'],
    basePrice: 1112000,
    maxPrice: 1298000,
    priceDisplay: '₹11.12 – ₹12.98 Lakh',
    ahmedabadOnRoadEstimate: 1275000,
    image: '/images/kia-carens-classic.png',
    powertrain: '1.5L NA Petrol / 1.5L CRDi Diesel',
    transmission: '6MT · 6iMT',
    mileageOrRange: '16.2 – 21.3 km/l',
    seating: '7 Seater (2+3+2 Family Cabin)',
    sunroof: 'SkyLight Electric Sunroof',
    safety: '6 Airbags Std · All-Wheel Disc Brakes · Hill-Assist & DBC',
    bootSpace: '216 – 645 Litres',
    groundClearance: '195 mm',
    featured: true,
    highlights: [
      'One-Touch Easy Electric Tumble 2nd Row Seats',
      'Roof-Flushed Diffused 2nd & 3rd Row AC Vents',
      '64-Colour Ambient Mood Lighting & Kia Connect',
      'All-Wheel Disc Brakes & Robust High-Strength Steel Chassis',
    ],
    colors: [
      { name: 'Sparkling Silver', hex: '#C2C8CE', finish: 'Metallic' },
      { name: 'Glacier White Pearl', hex: '#F3F5F7', finish: 'Pearl' },
      { name: 'Imperial Blue', hex: '#1E3F66', finish: 'Metallic' },
      { name: 'Gravity Grey', hex: '#4F565E', finish: 'Metallic' },
      { name: 'Aurora Black Pearl', hex: '#14191F', finish: 'Pearl' },
    ],
    variants: [
      { name: 'Premium (O) 1.5 Petrol', fuel: 'Petrol', transmission: '6MT', exShowroom: 1112000 },
      { name: 'Premium (O) 1.5 Diesel', fuel: 'Diesel', transmission: '6MT', exShowroom: 1298000 },
    ],
  },
  {
    slug: 'carens-clavis',
    name: 'Kia Carens Clavis',
    tagline: 'Next-Gen 6 & 7-Seater Family RV with Level 2 ADAS & Dual-Pane Panoramic Sunroof.',
    category: '7 Seater',
    bodyStyle3D: 'carens-clavis',
    tags: ['7 Seater SUV', 'SUV Cars', 'Automatic Car', 'Sunroof Car'],
    basePrice: 1139000,
    maxPrice: 2179000,
    priceDisplay: '₹11.39 – ₹21.79 Lakh',
    ahmedabadOnRoadEstimate: 1315000,
    image: '/images/kia-carens.png',
    powertrain: '1.5L Petrol / 1.5L Turbo GDi / 1.5L CRDi Diesel',
    transmission: '6MT · 6iMT · 7DCT · 6AT',
    mileageOrRange: '16.5 – 21.0 km/l',
    seating: '6 & 7 Seater Configurations',
    sunroof: 'Dual-Pane Panoramic Sunroof',
    safety: 'Level 2 ADAS (20 Features) · 6 Airbags Std · 360° Camera',
    bootSpace: '216 – 645 Litres',
    groundClearance: '195 mm',
    featured: true,
    highlights: [
      'One-Touch Electric Tumble 2nd Row + Boss Mode Seat Adjustment',
      'Dual 26.6 cm Panoramic Display + Bose 8-Speaker Audio',
      'Smart Air Purifier with Virus & Bacteria Protection',
      'Walk-in Lever & Sliding Seat Back Tables for 2nd Row',
    ],
    colors: [
      { name: 'Imperial Blue', hex: '#23446B', finish: 'Metallic' },
      { name: 'Glacier White Pearl', hex: '#F3F5F7', finish: 'Pearl' },
      { name: 'Ivory Silver Gloss', hex: '#C7CDD3', finish: 'Metallic' },
      { name: 'Pewter Olive', hex: '#5D6658', finish: 'Metallic' },
    ],
    variants: [
      { name: 'HTE 1.5 Petrol 7-Seater', fuel: 'Petrol', transmission: '6MT', exShowroom: 1139000 },
      { name: 'HTK+ 1.5 Turbo iMT', fuel: 'Turbo Petrol', transmission: '6iMT', exShowroom: 1495000 },
      { name: 'HTX 1.5 Turbo 7DCT', fuel: 'Turbo Petrol', transmission: '7DCT', exShowroom: 1849000 },
      { name: 'HTX+ 6-Seater Diesel AT', fuel: 'Diesel', transmission: '6AT', exShowroom: 2179000 },
    ],
  },
  {
    slug: 'carens-clavis-ev',
    name: 'Kia Carens Clavis EV',
    tagline: 'India’s All-Electric 7-Seater Family RV with up to 490 km range & V2L.',
    category: 'Electric',
    bodyStyle3D: 'carens-clavis-ev',
    tags: ['Electric Car', '7 Seater SUV', 'Automatic Car', 'Sunroof Car'],
    basePrice: 1804000,
    maxPrice: 2500000,
    priceDisplay: '₹18.04 – ₹25.00 Lakh',
    ahmedabadOnRoadEstimate: 1915000,
    image: '/images/kia-clavis-ev.png',
    powertrain: '42 kWh / 51.4 kWh Lithium-Ion Battery · Front-Wheel Drive EV',
    transmission: 'Single-Speed Reduction Gear (Automatic)',
    mileageOrRange: '404 – 490 km MIDC Range',
    seating: '7 Seater Family EV',
    sunroof: 'Dual-Pane Panoramic Sunroof',
    safety: 'Level 2 ADAS · 6 Airbags Std · IP67 Dust & Water-Resistant Battery',
    bootSpace: '216 – 645 Litres + Frunk',
    groundClearance: '200 mm',
    featured: true,
    highlights: [
      '10% to 80% Fast DC Charging in 39 Minutes (100 kW Charger)',
      'Vehicle-to-Load (V2L) Internal & External Power Supply',
      'Paddle Shifters with i-Pedal One-Pedal Regenerative Braking',
      'Aero-Optimized Wheels & Illuminated Digital Tiger Face',
    ],
    colors: [
      { name: 'Glacier White Pearl EV', hex: '#F3F6FA', finish: 'Pearl' },
      { name: 'Frost Ice Blue', hex: '#7DA2BA', finish: 'Metallic' },
      { name: 'Ivory Silver Gloss', hex: '#C7CDD3', finish: 'Metallic' },
      { name: 'Aurora Black Pearl', hex: '#14191F', finish: 'Pearl' },
    ],
    variants: [
      { name: 'HTK+ EV 42 kWh', fuel: 'Electric (42 kWh)', transmission: 'Single-Speed AT', exShowroom: 1804000 },
      { name: 'HTX EV 51.4 kWh', fuel: 'Electric (51.4 kWh)', transmission: 'Single-Speed AT', exShowroom: 2199000 },
      { name: 'HTX+ ER EV 51.4 kWh', fuel: 'Electric (51.4 kWh)', transmission: 'Single-Speed AT', exShowroom: 2500000 },
    ],
  },
  {
    slug: 'carnival',
    name: 'Kia Carnival Limousine',
    tagline: 'First-Class Executive Travel. Crafted for families & leaders in Gujarat.',
    category: '7 Seater',
    bodyStyle3D: 'carnival',
    tags: ['7 Seater SUV', 'Automatic Car', 'Sunroof Car'],
    basePrice: 5945000,
    maxPrice: 5965000,
    priceDisplay: '₹59.45 – ₹59.65 Lakh',
    ahmedabadOnRoadEstimate: 6890000,
    image: '/images/kia-carnival.png',
    powertrain: '2.2L Smartstream CRDi Diesel (193 PS / 441 Nm)',
    transmission: '8-Speed Sportsmatic Automatic',
    mileageOrRange: '14.85 km/l',
    seating: '7 Seater (2+2+3 VIP Lounge)',
    sunroof: 'Dual Electric Panoramic Sunroof',
    safety: '8 Airbags · Level 2 ADAS (23 Autonomous Features) · 360° Camera',
    bootSpace: '627 Litres (All Rows Up)',
    groundClearance: '182 mm',
    highlights: [
      '2nd Row Powered Relaxation Seats with Ventilation, Heating & Leg Extension',
      'Smart Power Sliding Doors & Dual Panoramic Sunroof',
      'Bose 12-Speaker Premium Surround Sound + Head-Up Display',
      '3-Zone Automatic Climate Control with Rear Passenger Controls',
    ],
    colors: [
      { name: 'Glacier White Pearl', hex: '#F4F6F8', finish: 'Pearl' },
      { name: 'Fusion Black', hex: '#14181E', finish: 'Pearl' },
    ],
    variants: [
      { name: 'Limousine Plus 7-Seater', fuel: 'Diesel', transmission: '8AT', exShowroom: 5945000 },
      { name: 'Limousine Dual-Tone', fuel: 'Diesel', transmission: '8AT', exShowroom: 5965000 },
    ],
  },
  {
    slug: 'ev6',
    name: 'Kia EV6',
    tagline: 'Pure Electric Inspiration. 800V ultra-fast charging & 663 km range.',
    category: 'Electric',
    bodyStyle3D: 'ev6',
    tags: ['Electric Car', 'Automatic Car', 'Sunroof Car', 'SUV Cars'],
    basePrice: 6098000,
    maxPrice: 6598000,
    priceDisplay: '₹60.98 – ₹65.98 Lakh',
    ahmedabadOnRoadEstimate: 6450000,
    image: '/images/kia-ev6.png',
    powertrain: '84 kWh Battery · Dual-Motor AWD / RWD (Up to 325 PS)',
    transmission: 'Single-Speed Reduction Gear (Automatic)',
    mileageOrRange: '663 km ARAI Certified Range',
    seating: '5 Seater',
    sunroof: 'Wide Electric Sunroof',
    safety: '5-Star Euro NCAP · 8 Airbags · Level 2+ ADAS (27 Features)',
    bootSpace: '520 Litres + 52L Frunk',
    groundClearance: '178 mm',
    featured: true,
    highlights: [
      '10% to 80% Ultra-Fast DC Charging in Just 18 Minutes (350 kW)',
      'Vehicle-to-Load (V2L) External & Internal Power Supply',
      'Meridian 14-Speaker Surround Sound & Augmented Reality HUD',
      '0–100 km/h in 5.2 Seconds (AWD GT-Line)',
    ],
    colors: [
      { name: 'Moonscape Matte', hex: '#A5ABB2', finish: 'Matte' },
      { name: 'Snow White Pearl', hex: '#F2F4F7', finish: 'Pearl' },
      { name: 'Runway Red', hex: '#AE162B', finish: 'Metallic' },
      { name: 'Yacht Blue', hex: '#284A7A', finish: 'Metallic' },
    ],
    variants: [
      { name: 'GT-Line RWD', fuel: 'Electric (84 kWh)', transmission: 'Single-Speed AT', exShowroom: 6098000 },
      { name: 'GT-Line AWD', fuel: 'Electric (84 kWh)', transmission: 'Single-Speed AT', exShowroom: 6598000 },
    ],
  },
  {
    slug: 'ev9',
    name: 'Kia EV9',
    tagline: 'Flagship All-Electric 6-Seater Luxury SUV built on the dedicated E-GMP platform.',
    category: 'Electric',
    bodyStyle3D: 'ev9',
    tags: ['Electric Car', '7 Seater SUV', 'SUV Cars', 'Automatic Car', 'Sunroof Car'],
    basePrice: 12990000,
    maxPrice: 12990000,
    priceDisplay: '₹1.30 Crore',
    ahmedabadOnRoadEstimate: 13750000,
    image: '/images/kia-ev9.png',
    powertrain: '99.8 kWh Battery · Dual-Motor AWD (384 PS / 700 Nm)',
    transmission: 'Single-Speed Reduction Gear (Automatic)',
    mileageOrRange: '561 km ARAI Range',
    seating: '6 Seater (2nd Row Electric Lounge Captain Seats)',
    sunroof: 'Dual Electric Sunroof',
    safety: '5-Star Euro NCAP · 10 Airbags · Level 2 ADAS (27 Features)',
    bootSpace: '333 – 2,393 Litres + Frunk',
    groundClearance: '198 mm',
    highlights: [
      '2nd Row Relaxation Captain Seats with Massage & Leg Support',
      'Triple Panoramic Display + Digital Fingerprint Recognition',
      'Meridian 14-Speaker Acoustic Suite & Digital Pattern Lighting Grille',
      '0–100 km/h in 5.3 Seconds with Terrain Modes (Snow, Mud, Sand)',
    ],
    colors: [
      { name: 'Snow White Pearl', hex: '#F3F5F8', finish: 'Pearl' },
      { name: 'Ocean Blue', hex: '#2B5B84', finish: 'Metallic' },
      { name: 'Pebble Gray', hex: '#7A8189', finish: 'Metallic' },
      { name: 'Panthera Metal', hex: '#434950', finish: 'Metallic' },
    ],
    variants: [
      { name: 'GT-Line AWD 6-Seater', fuel: 'Electric (99.8 kWh)', transmission: 'Single-Speed AT', exShowroom: 12990000 },
    ],
  },
]

export function getCarBySlug(slug: string): KiaCar | undefined {
  return KIA_MODELS.find((car) => car.slug === slug)
}
