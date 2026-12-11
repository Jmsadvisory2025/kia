import React, { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'
import { Rating, Slider } from '@mui/material'
import {
  ArrowRight,
  ArrowUpRight,
  BatteryCharging,
  Calculator,
  Calendar,
  Car,
  CheckCircle2,
  Home,
  MapPin,
  Phone,
  // Rotate3d,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
  Wrench,
  Zap,
} from 'lucide-react'
import { ThreeShowroomStage } from '@/components/ThreeShowroomStage'
import { Tilt3DCard } from '@/components/Tilt3DCard'
// import { Car3DViewerModal } from '@/components/Car3DViewerModal'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { KIA_MODELS, KiaCar } from '@/data/cars'
import {
  DEALERSHIP_INFO,
  RATING_DISTRIBUTION,
  REVIEW_HIGHLIGHTS,
} from '@/data/dealership'
import { calculateEMI, cn, formatINR } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

interface HomePageProps {
  onQuickBook: (slug?: string) => void
}

const SEGMENT_CHIPS = [
  { label: 'SUV Cars', filter: 'SUV Cars', icon: Car },
  { label: 'Compact SUV', filter: 'Compact SUV', icon: Sparkles },
  { label: '7 Seater SUV', filter: '7 Seater SUV', icon: CheckCircle2 },
  { label: 'Electric Car', filter: 'Electric Car', icon: Zap },
  { label: 'Automatic Car', filter: 'Automatic Car', icon: BatteryCharging },
  { label: 'Sunroof Car', filter: 'Sunroof Car', icon: ArrowUpRight },
]

export const HomePage: React.FC<HomePageProps> = ({ onQuickBook }) => {
  const rootRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()

  // Hero & Interactive Showroom Switcher state
  const [heroCar, setHeroCar] = useState<KiaCar>(KIA_MODELS[0])
  const [heroColorIdx, setHeroColorIdx] = useState(0)
  // const [viewerCar, setViewerCar] = useState<KiaCar | null>(null)

  // Quick Homepage EMI state
  const [emiCarSlug, setEmiCarSlug] = useState('seltos')
  const [downPaymentPercent, setDownPaymentPercent] = useState(20)
  const [tenureYears, setTenureYears] = useState(5)

  const emiCar = KIA_MODELS.find((c) => c.slug === emiCarSlug) || KIA_MODELS[0]
  const downPayment = Math.round((emiCar.basePrice * downPaymentPercent) / 100)
  const loanAmount = emiCar.basePrice - downPayment
  const emiResult = calculateEMI(loanAmount, 8.85, tenureYears * 12)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
      })

      gsap.from('.story-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.story-section',
          start: 'top 78%',
          once: true,
        },
      })

      gsap.from('.bento-card', {
        scale: 0.96,
        y: 28,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.bento-section',
          start: 'top 80%',
          once: true,
        },
      })
    }, rootRef)

    return () => ctx.revert()
  }, [])

  const activeColor = heroCar.colors[heroColorIdx] || heroCar.colors[0]

  const renderCarGrid = (cars: KiaCar[]) => (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {cars.map((car) => (
        <Tilt3DCard key={car.slug} className="flex h-full flex-col">
          <div className="relative bg-gradient-to-b from-[#F8F9FB] to-white px-5 pt-5 pb-3">
            <div className="flex items-center justify-between gap-2">
              <Badge variant="secondary">{car.category}</Badge>
              <span className="text-xs font-semibold text-[#BB162B]">
                {car.mileageOrRange.split('(')[0].trim()}
              </span>
            </div>
            <div className="mt-3 flex h-44 items-center justify-center">
              <img
                src={car.image}
                alt={car.name}
                className="max-h-full w-auto object-contain mix-blend-multiply drop-shadow-[0_18px_24px_rgba(5,20,31,0.14)] transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-between p-5 pt-3">
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-xl font-bold text-[#05141F]">{car.name}</h3>
                <span className="text-xs font-semibold text-[#52606D]">{car.seating.split('(')[0]}</span>
              </div>
              <p className="mt-1 text-sm font-bold text-[#BB162B]">{car.priceDisplay}</p>
              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#52606D]">
                {car.tagline}
              </p>

              <div className="mt-3.5 flex flex-wrap gap-1.5">
                <span className="rounded-lg bg-[#F6F7F9] px-2.5 py-1 text-[11px] font-medium text-[#05141F]">
                  {car.sunroof}
                </span>
                <span className="rounded-lg bg-[#F6F7F9] px-2.5 py-1 text-[11px] font-medium text-[#52606D]">
                  {car.transmission.split('·')[0].trim()} / AT
                </span>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2.5">
              <Button variant="outline" size="sm" asChild>
                <Link to={`/models/${car.slug}`}>Explore Specs</Link>
              </Button>
              {/* 360° 3D Viewer Button commented out
              <Button variant="secondary" size="sm" onClick={() => setViewerCar(car)}>
                <Rotate3d className="h-3.5 w-3.5 text-[#BB162B]" />
                360° 3D
              </Button>
              */}
              <Button variant="default" size="sm" onClick={() => onQuickBook(car.slug)}>
                Test Drive
              </Button>
            </div>
          </div>
        </Tilt3DCard>
      ))}
    </div>
  )

  return (
    <div ref={rootRef} className="overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative border-b border-[#E2E6EC] bg-white bg-showroom-grid">
        {/* Soft white radial fade */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 68% 35%, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.92) 72%)',
          }}
        />

        <div className="container relative z-10 py-10 lg:py-16">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Copy */}
            <div className="lg:col-span-5 space-y-6">
              <div className="hero-stagger flex flex-wrap items-center gap-2.5">
                <Badge variant="outline" className="glass-3d-pill px-3.5 py-1.5">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  <span className="font-bold text-[#05141F]">{DEALERSHIP_INFO.rating}</span>
                  <span className="text-[#52606D]">
                    ({DEALERSHIP_INFO.reviewCount.toLocaleString()} Google Reviews)
                  </span>
                </Badge>
                <Badge variant="success" className="px-3 py-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  {DEALERSHIP_INFO.hoursDisplay}
                </Badge>
              </div>

              <div className="hero-stagger space-y-3">
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#BB162B]">
                  Authorized Kia Dealership · Ambawadi, Ahmedabad
                </p>
                <h1 className="font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-[#05141F] sm:text-5xl xl:text-[54px]">
                  Movement That Inspires.{' '}
                  <span className="text-[#BB162B]">Drive the Complete Kia Lineup.</span>
                </h1>
                <p className="text-base leading-relaxed text-[#52606D] sm:text-lg">
                  Welcome to <strong className="text-[#05141F]">Westcoast Kia, Ambawadi</strong> — Shivalik Plaza, IIM Road.
                  Explore the latest SUVs, 7-seaters, and electric icons, book a doorstep test drive,
                  or schedule service with free pickup & drop.
                </p>
              </div>

              <div className="hero-stagger flex flex-wrap gap-3">
                <Button variant="crimson" size="lg" onClick={() => onQuickBook(heroCar.slug)}>
                  <Calendar className="h-4 w-4" />
                  Book Test Drive
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/models">
                    Explore All Models <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>

              {/* Trust Strip */}
              <div className="hero-stagger grid grid-cols-3 gap-3 pt-2">
                <div className="rounded-2xl border border-[#E2E6EC] bg-white/90 p-3.5 shadow-sm">
                  <div className="font-display text-xl font-bold text-[#05141F]">All {KIA_MODELS.length} Models</div>
                  <div className="text-xs text-[#52606D]">SUV, MPV & EV</div>
                </div>
                <div className="rounded-2xl border border-[#E2E6EC] bg-white/90 p-3.5 shadow-sm">
                  <div className="font-display text-xl font-bold text-[#BB162B]">Home Drive</div>
                  <div className="text-xs text-[#52606D]">Across Ahmedabad</div>
                </div>
                <div className="rounded-2xl border border-[#E2E6EC] bg-white/90 p-3.5 shadow-sm">
                  <div className="font-display text-xl font-bold text-[#05141F]">Free Pick</div>
                  <div className="text-xs text-[#52606D]">& Drop Service</div>
                </div>
              </div>
            </div>

            {/* Right Interactive 3D Stage */}
            <div className="hero-stagger lg:col-span-7 space-y-4">
              <div className="relative">
                <ThreeShowroomStage
                  carImage={heroCar.image}
                  carName={heroCar.name}
                  carSlug={heroCar.slug}
                  accentHex={activeColor.hex}
                />

                {/* Floating 3D Glass Callout Badges */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute left-4 top-4 z-20 hidden rounded-2xl px-4 py-2.5 sm:block glass-3d-pill"
                >
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#52606D]">
                    Featured Showcase
                  </div>
                  <div className="font-display text-base font-bold text-[#05141F]">
                    {heroCar.name}
                  </div>
                  <div className="text-xs font-bold text-[#BB162B]">{heroCar.priceDisplay}</div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
                  className="pointer-events-none absolute right-4 bottom-16 z-20 hidden rounded-2xl px-4 py-2.5 sm:block glass-3d-pill"
                >
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#52606D]">
                    Safety & Tech
                  </div>
                  <div className="text-xs font-bold text-[#05141F]">
                    {heroCar.safety.split('·')[0]}
                  </div>
                </motion.div>
              </div>

              {/* Live Model + Color Switcher Bar (All Kia Models) */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E2E6EC] bg-white p-3.5 shadow-sm">
                <div className="flex flex-wrap items-center gap-1.5">
                  {KIA_MODELS.map((car) => (
                    <button
                      key={car.slug}
                      type="button"
                      onClick={() => {
                        setHeroCar(car)
                        setHeroColorIdx(0)
                      }}
                      className={cn(
                        'rounded-xl px-2.5 py-1.5 text-xs font-semibold transition',
                        heroCar.slug === car.slug
                          ? 'bg-[#05141F] text-white shadow-sm'
                          : 'bg-[#F6F7F9] text-[#52606D] hover:text-[#05141F]',
                      )}
                    >
                      {car.name.replace('Kia ', '')}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-[#52606D]">Paint:</span>
                  <div className="flex items-center gap-1.5">
                    {heroCar.colors.map((c, idx) => (
                      <button
                        key={c.name}
                        type="button"
                        title={c.name}
                        onClick={() => setHeroColorIdx(idx)}
                        className={cn(
                          'h-6 w-6 rounded-full border-2 transition-transform',
                          heroColorIdx === idx
                            ? 'scale-110 border-[#BB162B] ring-2 ring-[#BB162B]/25'
                            : 'border-[#E2E6EC] hover:scale-105',
                        )}
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. QUICK SEGMENT FILTER STRIP */}
      <section className="border-b border-[#E2E6EC] bg-[#F6F7F9]/75 py-5">
        <div className="container">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#52606D]">
              Explore by Segment:
            </span>
            <div className="flex flex-wrap gap-2">
              {SEGMENT_CHIPS.map((chip) => {
                const Icon = chip.icon
                return (
                  <button
                    key={chip.label}
                    type="button"
                    onClick={() => navigate(`/models?tag=${encodeURIComponent(chip.filter)}`)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E6EC] bg-white px-4 py-2 text-xs font-semibold text-[#05141F] shadow-sm transition hover:-translate-y-0.5 hover:border-[#BB162B] hover:text-[#BB162B]"
                  >
                    <Icon className="h-3.5 w-3.5 text-[#BB162B]" />
                    {chip.label}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. 3D MODEL LINEUP SHOWCASE */}
      <section className="container py-16 lg:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <Badge variant="crimson">2026 Kia India Lineup</Badge>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#05141F] sm:text-4xl">
              Explore Our Kia Showroom Lineup
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#52606D] sm:text-base">
              Explore all {KIA_MODELS.length} official Kia India models, compare variants side by side, or book a showroom or home test drive.
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link to="/compare">
              Compare Models <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <Tabs defaultValue="all" className="mt-8">
          <TabsList className="flex-wrap h-auto">
            <TabsTrigger value="all">All Models ({KIA_MODELS.length})</TabsTrigger>
            <TabsTrigger value="suv">SUV & Compact SUV</TabsTrigger>
            <TabsTrigger value="seven">7-Seater Family</TabsTrigger>
            <TabsTrigger value="ev">Electric Vehicles</TabsTrigger>
          </TabsList>

          <TabsContent value="all">{renderCarGrid(KIA_MODELS)}</TabsContent>
          <TabsContent value="suv">
            {renderCarGrid(
              KIA_MODELS.filter((c) => c.category === 'SUV' || c.category === 'Compact SUV'),
            )}
          </TabsContent>
          <TabsContent value="seven">
            {renderCarGrid(
              KIA_MODELS.filter((c) => c.tags.includes('7 Seater SUV')),
            )}
          </TabsContent>
          <TabsContent value="ev">
            {renderCarGrid(
              KIA_MODELS.filter((c) => c.tags.includes('Electric Car')),
            )}
          </TabsContent>
        </Tabs>
      </section>

      {/* 4. AMBAWADI SHOWROOM STORY (GSAP ScrollTrigger) */}
      <section className="story-section border-y border-[#E2E6EC] bg-[#F6F7F9] py-16 lg:py-20">
        <div className="container grid items-center gap-10 lg:grid-cols-12">
          <div className="story-reveal lg:col-span-6">
            <div className="relative overflow-hidden rounded-3xl border border-[#E2E6EC] bg-white p-2 shadow-3d-float">
              <img
                src="/images/showroom-ambawadi.png"
                alt="Westcoast Kia Ambawadi Showroom Interior"
                className="h-[320px] w-full rounded-2xl object-cover sm:h-[400px]"
              />
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl p-4 glass-3d-pill">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#BB162B]">
                      Shivalik Plaza · IIM Road
                    </div>
                    <div className="font-display text-base font-bold text-[#05141F]">
                      Welcoming Ambawadi Lounge & Delivery Bay
                    </div>
                  </div>
                  <Button size="sm" variant="crimson" asChild>
                    <a href={DEALERSHIP_INFO.mapsUrl} target="_blank" rel="noreferrer">
                      Directions
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <div className="story-reveal lg:col-span-6 space-y-6">
            <Badge variant="outline">Why Ahmedabad Chooses Westcoast Kia</Badge>
            <h2 className="font-display text-3xl font-bold text-[#05141F] sm:text-4xl">
              Treated Like Family. Delivered On Time.
            </h2>
            <p className="text-base leading-relaxed text-[#52606D]">
              Across <strong>3,668+ verified Google reviews</strong>, Ahmedabad drivers highlight our
              polite, knowledgeable product specialists, transparent pricing, organized documentation,
              and memorable family car delivery celebrations right near Panjrapol Cross Roads.
            </p>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="rounded-2xl border border-[#E2E6EC] bg-white p-4 text-center shadow-sm">
                <div className="font-display text-2xl font-extrabold text-[#05141F]">4.8★</div>
                <div className="mt-1 text-xs font-medium text-[#52606D]">Google Rating</div>
              </div>
              <div className="rounded-2xl border border-[#E2E6EC] bg-white p-4 text-center shadow-sm">
                <div className="font-display text-2xl font-extrabold text-[#BB162B]">3,668+</div>
                <div className="mt-1 text-xs font-medium text-[#52606D]">Happy Reviews</div>
              </div>
              <div className="rounded-2xl border border-[#E2E6EC] bg-white p-4 text-center shadow-sm">
                <div className="font-display text-2xl font-extrabold text-[#05141F]">30+</div>
                <div className="mt-1 text-xs font-medium text-[#52606D]">Showroom Services</div>
              </div>
              <div className="rounded-2xl border border-[#E2E6EC] bg-white p-4 text-center shadow-sm">
                <div className="font-display text-2xl font-extrabold text-[#05141F]">100%</div>
                <div className="mt-1 text-xs font-medium text-[#52606D]">Genuine Kia Parts</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Button variant="default" asChild>
                <Link to="/book-test-drive">Schedule Showroom Visit</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/services">Explore All 30 Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SERVICES HUB BENTO GRID */}
      <section className="bento-section container py-16 lg:py-20">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <Badge variant="crimson">End-to-End Ownership Care</Badge>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#05141F] sm:text-4xl">
              Complete Sales, Finance & After-Sales Suite
            </h2>
          </div>
          <Button variant="outline" asChild>
            <Link to="/services">
              View All 30 Services <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Home,
              title: 'Test Drive at Home',
              desc: 'We bring the sanitized Seltos, Syros, Sonet, Carens, or EV6 straight to your home or office in Ahmedabad.',
              badge: 'Doorstep Free',
              to: '/book-test-drive',
            },
            {
              icon: Truck,
              title: 'Free Car Pick & Drop',
              desc: 'Busy schedule? Book periodic maintenance and our chauffeur picks up and drops your Kia at zero extra fee.',
              badge: 'Service Care',
              to: '/services',
            },
            {
              icon: Calculator,
              title: 'Car Loan, Exchange & Insurance',
              desc: 'Low-rate auto loans, instant old-car exchange bonus, corporate offers & cashless zero-dep insurance.',
              badge: 'From 8.65% p.a.',
              to: '/finance',
            },
            {
              icon: Wrench,
              title: 'AMC, Warranty, RSA & Detailing',
              desc: 'Extended Warranty, 24×7 Roadside Assistance, Genuine Spare Parts, Accessories & Ceramic Car Detailing.',
              badge: 'Kia Certified',
              to: '/services',
            },
          ].map((item) => {
            const Icon = item.icon
            return (
              <Link key={item.title} to={item.to} className="bento-card group">
                <div className="flex h-full flex-col justify-between rounded-3xl border border-[#E2E6EC] bg-white p-6 shadow-3d-card transition duration-300 hover:-translate-y-1 hover:border-[#05141F]/30 hover:shadow-3d-float">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F6F7F9] text-[#BB162B] transition group-hover:bg-[#BB162B] group-hover:text-white">
                        <Icon className="h-6 w-6" />
                      </div>
                      <Badge variant="secondary">{item.badge}</Badge>
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-[#05141F]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#52606D]">{item.desc}</p>
                  </div>
                  <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#BB162B]">
                    Explore Service <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      {/* 6. QUICK INTERACTIVE EMI ESTIMATOR STRIP */}
      <section className="border-y border-[#E2E6EC] bg-[#F6F7F9] py-14">
        <div className="container">
          <div className="rounded-3xl border border-[#E2E6EC] bg-white p-6 shadow-3d-card sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-5">
                <Badge variant="crimson">Quick Car Loan EMI Calculator</Badge>
                <h2 className="font-display text-2xl font-bold text-[#05141F] sm:text-3xl">
                  Plan Your Monthly Kia EMI in Seconds
                </h2>

                {/* Model Selector Pills (All Kia Models) */}
                <div className="flex flex-wrap gap-2">
                  {KIA_MODELS.map((car) => (
                    <button
                      key={car.slug}
                      type="button"
                      onClick={() => setEmiCarSlug(car.slug)}
                      className={cn(
                        'rounded-xl px-3 py-1.5 text-xs font-semibold transition',
                        emiCarSlug === car.slug
                          ? 'bg-[#05141F] text-white'
                          : 'bg-[#F6F7F9] text-[#52606D] hover:text-[#05141F]',
                      )}
                    >
                      {car.name}
                    </button>
                  ))}
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-[#52606D]">Down Payment ({downPaymentPercent}%)</span>
                      <span className="text-[#05141F]">{formatINR(downPayment)}</span>
                    </div>
                    <Slider
                      value={downPaymentPercent}
                      min={10}
                      max={60}
                      step={5}
                      onChange={(_, v) => setDownPaymentPercent(v as number)}
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-[#52606D]">Loan Tenure</span>
                      <span className="text-[#05141F]">{tenureYears} Years ({tenureYears * 12} mo)</span>
                    </div>
                    <Slider
                      value={tenureYears}
                      min={1}
                      max={7}
                      step={1}
                      onChange={(_, v) => setTenureYears(v as number)}
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl border border-[#E2E6EC] bg-[#F6F7F9] p-6">
                <div className="text-xs font-bold uppercase tracking-wider text-[#52606D]">
                  Estimated Monthly EMI (@ 8.85% p.a.)
                </div>
                <div className="mt-2 font-display text-4xl font-extrabold text-[#BB162B]">
                  {formatINR(emiResult.emi)}
                  <span className="text-base font-semibold text-[#52606D]"> / mo</span>
                </div>
                <div className="mt-4 space-y-2 border-t border-[#E2E6EC] pt-4 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#52606D]">Selected Ex-Showroom</span>
                    <span className="font-semibold text-[#05141F]">{formatINR(emiCar.basePrice)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#52606D]">Loan Principal</span>
                    <span className="font-semibold text-[#05141F]">{formatINR(loanAmount)}</span>
                  </div>
                </div>
                <Button variant="default" className="mt-5 w-full" asChild>
                  <Link to="/finance">
                    Open Full Finance & Exchange Hub <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. GOOGLE REVIEWS & RATING BREAKDOWN */}
      <section className="container py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-5">
            <Badge variant="outline">Google Customer Rating</Badge>
            <div className="rounded-3xl border border-[#E2E6EC] bg-white p-6 shadow-3d-card">
              <div className="flex items-end gap-3">
                <span className="font-display text-5xl font-extrabold text-[#05141F]">
                  {DEALERSHIP_INFO.rating}
                </span>
                <div className="pb-1">
                  <Rating value={4.8} precision={0.1} readOnly size="medium" />
                  <p className="text-xs font-semibold text-[#52606D]">
                    Based on {DEALERSHIP_INFO.reviewCount.toLocaleString()} Google reviews
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-2">
                {RATING_DISTRIBUTION.map((row) => (
                  <div key={row.stars} className="flex items-center gap-2.5 text-xs">
                    <span className="w-6 font-semibold text-[#05141F]">{row.stars}★</span>
                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#F6F7F9]">
                      <div
                        className="h-full rounded-full bg-amber-400"
                        style={{ width: `${row.percent}%` }}
                      />
                    </div>
                    <span className="w-10 text-right text-[#52606D]">{row.count}</span>
                  </div>
                ))}
              </div>

              <p className="mt-5 text-xs leading-relaxed text-[#52606D]">
                AI Summary: Customers praise the smooth, professional car-buying journey, timely delivery,
                polite staff, and responsive after-sales support.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8 grid gap-4 sm:grid-cols-2">
            {REVIEW_HIGHLIGHTS.map((rev) => (
              <div
                key={rev.id}
                className="flex flex-col justify-between rounded-3xl border border-[#E2E6EC] bg-white p-6 shadow-sm transition hover:shadow-3d-card"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Rating value={rev.rating} readOnly size="small" />
                    <span className="text-[11px] font-medium text-[#7D8A97]">{rev.date}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#05141F]">“{rev.text}”</p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#F1F3F6] pt-3">
                  <div>
                    <div className="text-sm font-bold text-[#05141F]">{rev.author}</div>
                    <div className="text-[11px] text-[#52606D]">{rev.badge}</div>
                  </div>
                  {rev.modelBought && (
                    <Badge variant="secondary" className="text-[10px]">
                      {rev.modelBought}
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. VISIT SHOWROOM CTA BANNER */}
      <section className="container pb-16">
        <div className="rounded-3xl border border-[#E2E6EC] bg-gradient-to-br from-[#F6F7F9] via-white to-[#F6F7F9] p-8 shadow-3d-card sm:p-12">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="space-y-2.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#BB162B]">
                <MapPin className="h-4 w-4" />
                Visit Westcoast Kia, Ambawadi Today
              </div>
              <h2 className="font-display text-2xl font-bold text-[#05141F] sm:text-3xl">
                {DEALERSHIP_INFO.shortAddress}
              </h2>
              <p className="text-sm text-[#52606D]">
                {DEALERSHIP_INFO.address} · <strong className="text-emerald-700">{DEALERSHIP_INFO.hoursFull}</strong>
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button variant="crimson" size="lg" onClick={() => onQuickBook()}>
                Book Test Drive
              </Button>
              <Button variant="outline" size="lg" asChild>
                <a href={DEALERSHIP_INFO.phoneHref}>
                  <Phone className="h-4 w-4 text-[#BB162B]" />
                  {DEALERSHIP_INFO.phoneDisplay}
                </a>
              </Button>
              <Button variant="default" size="lg" asChild>
                <Link to="/contact">
                  <ShieldCheck className="h-4 w-4" />
                  Map & Contact
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 360° 3D Modal commented out
      <Car3DViewerModal
        car={viewerCar}
        open={Boolean(viewerCar)}
        onOpenChange={(open) => {
          if (!open) setViewerCar(null)
        }}
        onSelectCar={(c) => setViewerCar(c)}
        onBookTestDrive={(slug) => onQuickBook(slug)}
      />
      */}
    </div>
  )
}
