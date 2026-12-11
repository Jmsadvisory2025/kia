import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
// import { useSearchParams } from 'react-router-dom'
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Fuel,
  Gauge,
  Home,
  Shield,
  Sparkles,
  Users,
} from 'lucide-react'
import { ThreeShowroomStage } from '@/components/ThreeShowroomStage'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { getCarBySlug, KIA_MODELS } from '@/data/cars'
import { calculateEMI, cn, formatINR } from '@/lib/utils'

interface ModelDetailPageProps {
  onQuickBook: (slug?: string) => void
}

export const ModelDetailPage: React.FC<ModelDetailPageProps> = ({ onQuickBook }) => {
  const { slug } = useParams<{ slug: string }>()
  // const [searchParams] = useSearchParams()
  const car = getCarBySlug(slug || '') || KIA_MODELS[0]
  // const defaultView = searchParams.get('view') === '3d' ? 'orbit3d' : 'studio'
  const [selectedColorIdx, setSelectedColorIdx] = useState(0)
  const activeColor = car.colors[selectedColorIdx] || car.colors[0]

  const sampleEMI = calculateEMI(Math.round(car.basePrice * 0.8), 8.85, 60)

  return (
    <div className="container py-10 lg:py-14">
      <Link
        to="/models"
        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#52606D] hover:text-[#05141F] transition"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to All Kia Models
      </Link>

      <div className="mt-6 grid items-start gap-10 lg:grid-cols-12">
        {/* Left: 3D Showroom Stage + Color Picker */}
        <div className="lg:col-span-7 space-y-4">
          <ThreeShowroomStage
            carImage={car.image}
            carName={car.name}
            carSlug={car.slug}
            accentHex={activeColor.hex}
            // defaultMode={defaultView}
            heightClass="h-[360px] sm:h-[450px]"
          />

          <div className="rounded-2xl border border-[#E2E6EC] bg-[#F6F7F9] p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#52606D]">
                  Exterior Colour Option
                </span>
                <div className="mt-0.5 text-sm font-bold text-[#05141F]">
                  {activeColor.name}{' '}
                  <span className="text-xs font-medium text-[#52606D]">({activeColor.finish})</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {car.colors.map((c, i) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColorIdx(i)}
                    title={c.name}
                    className={cn(
                      'h-8 w-8 rounded-full border-2 transition-transform',
                      selectedColorIdx === i
                        ? 'scale-110 border-[#BB162B] ring-2 ring-[#BB162B]/25'
                        : 'border-white shadow-sm hover:scale-105',
                    )}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Pricing & Action Card */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <div className="flex items-center gap-2">
              <Badge variant="crimson">{car.category}</Badge>
              <Badge variant="outline">Westcoast Kia Ambawadi</Badge>
            </div>
            <h1 className="mt-3 font-display text-3xl font-extrabold text-[#05141F] sm:text-4xl">
              {car.name}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[#52606D]">{car.tagline}</p>
          </div>

          <div className="rounded-3xl border border-[#E2E6EC] bg-[#F6F7F9] p-5 space-y-3">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#52606D]">
                Ex-Showroom Ahmedabad
              </span>
              <span className="font-display text-2xl font-extrabold text-[#BB162B]">
                {car.priceDisplay}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-[#52606D]">
              <span>Estimated On-Road Starting</span>
              <span className="font-bold text-[#05141F]">
                {formatINR(car.ahmedabadOnRoadEstimate)}
              </span>
            </div>
            <div className="flex items-center justify-between border-t border-[#E2E6EC] pt-3 text-xs">
              <span className="text-[#52606D]">EMI Starts From (20% Down, 5 Yr)</span>
              <Link to="/finance" className="font-bold text-[#BB162B] hover:underline">
                {formatINR(sampleEMI.emi)}/mo →
              </Link>
            </div>
          </div>

          {/* Key Specs Mini Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-[#E2E6EC] bg-white p-3.5">
              <Fuel className="h-4 w-4 text-[#BB162B]" />
              <div className="mt-1.5 text-[11px] text-[#52606D]">Mileage / Range</div>
              <div className="text-xs font-bold text-[#05141F]">{car.mileageOrRange}</div>
            </div>
            <div className="rounded-2xl border border-[#E2E6EC] bg-white p-3.5">
              <Users className="h-4 w-4 text-[#BB162B]" />
              <div className="mt-1.5 text-[11px] text-[#52606D]">Seating</div>
              <div className="text-xs font-bold text-[#05141F]">{car.seating}</div>
            </div>
            <div className="rounded-2xl border border-[#E2E6EC] bg-white p-3.5">
              <Sparkles className="h-4 w-4 text-[#BB162B]" />
              <div className="mt-1.5 text-[11px] text-[#52606D]">Sunroof</div>
              <div className="text-xs font-bold text-[#05141F]">{car.sunroof}</div>
            </div>
            <div className="rounded-2xl border border-[#E2E6EC] bg-white p-3.5">
              <Shield className="h-4 w-4 text-[#BB162B]" />
              <div className="mt-1.5 text-[11px] text-[#52606D]">Safety Suite</div>
              <div className="text-xs font-bold text-[#05141F]">{car.safety.split('·')[0]}</div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <Button variant="crimson" size="lg" onClick={() => onQuickBook(car.slug)}>
              <Calendar className="h-4 w-4" />
              Book Showroom Drive
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to={`/book-test-drive?model=${car.slug}&type=home`}>
                <Home className="h-4 w-4 text-[#BB162B]" />
                Test Drive at Home
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Detailed Tabs */}
      <div className="mt-12">
        <Tabs defaultValue="variants">
          <TabsList>
            <TabsTrigger value="variants">Variants & Pricing</TabsTrigger>
            <TabsTrigger value="highlights">Key Features & Safety</TabsTrigger>
            <TabsTrigger value="specs">Technical Specifications</TabsTrigger>
          </TabsList>

          <TabsContent value="variants">
            <div className="overflow-hidden rounded-2xl border border-[#E2E6EC] bg-white shadow-sm">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F6F7F9] text-xs font-bold uppercase tracking-wider text-[#52606D]">
                  <tr>
                    <th className="px-5 py-3.5">Variant</th>
                    <th className="px-5 py-3.5">Fuel / Powertrain</th>
                    <th className="px-5 py-3.5">Transmission</th>
                    <th className="px-5 py-3.5 text-right">Ex-Showroom</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E6EC]">
                  {car.variants.map((v) => (
                    <tr key={v.name} className="hover:bg-[#F6F7F9]/60">
                      <td className="px-5 py-3.5 font-semibold text-[#05141F]">{v.name}</td>
                      <td className="px-5 py-3.5 text-[#52606D]">{v.fuel}</td>
                      <td className="px-5 py-3.5 text-[#52606D]">{v.transmission}</td>
                      <td className="px-5 py-3.5 text-right font-bold text-[#BB162B]">
                        {formatINR(v.exShowroom)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </TabsContent>

          <TabsContent value="highlights">
            <div className="grid gap-4 sm:grid-cols-2">
              {car.highlights.map((h) => (
                <div
                  key={h}
                  className="flex items-start gap-3 rounded-2xl border border-[#E2E6EC] bg-white p-4 shadow-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#BB162B]" />
                  <span className="text-sm font-medium text-[#05141F]">{h}</span>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="specs">
            <div className="grid gap-4 rounded-2xl border border-[#E2E6EC] bg-white p-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { label: 'Powertrain Options', value: car.powertrain, icon: Gauge },
                { label: 'Transmission Options', value: car.transmission, icon: Gauge },
                { label: 'Boot Space', value: car.bootSpace, icon: Gauge },
                { label: 'Ground Clearance', value: car.groundClearance, icon: Gauge },
                { label: 'Safety & ADAS', value: car.safety, icon: Shield },
                { label: 'Sunroof Configuration', value: car.sunroof, icon: Sparkles },
              ].map((spec) => (
                <div key={spec.label} className="rounded-xl bg-[#F6F7F9] p-4">
                  <div className="text-xs font-semibold text-[#52606D]">{spec.label}</div>
                  <div className="mt-1 text-sm font-bold text-[#05141F]">{spec.value}</div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
