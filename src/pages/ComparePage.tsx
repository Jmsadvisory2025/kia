import React, { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Check, GitCompare, Plus } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { KIA_MODELS, KiaCar } from '@/data/cars'
import { formatINR } from '@/lib/utils'

interface ComparePageProps {
  onQuickBook: (slug?: string) => void
}

export const ComparePage: React.FC<ComparePageProps> = ({ onQuickBook }) => {
  const [searchParams] = useSearchParams()
  const initialParam = searchParams.get('cars')?.split(',').filter(Boolean) || []

  const [slugs, setSlugs] = useState<[string, string, string]>([
    initialParam[0] || 'seltos',
    initialParam[1] || 'sonet',
    initialParam[2] || 'syros',
  ])

  const selectedCars = useMemo(
    () =>
      slugs.map((slug) => KIA_MODELS.find((m) => m.slug === slug) || KIA_MODELS[0]) as [
        KiaCar,
        KiaCar,
        KiaCar,
      ],
    [slugs],
  )

  const updateSlot = (index: 0 | 1 | 2, val: string) => {
    setSlugs((prev) => {
      const next: [string, string, string] = [...prev] as [string, string, string]
      next[index] = val
      return next
    })
  }

  const rows: { label: string; render: (c: KiaCar) => string }[] = [
    { label: 'Segment', render: (c) => c.category },
    { label: 'Ex-Showroom Price', render: (c) => c.priceDisplay },
    { label: 'Est. On-Road Ahmedabad', render: (c) => formatINR(c.ahmedabadOnRoadEstimate) },
    { label: 'Powertrain', render: (c) => c.powertrain },
    { label: 'Transmission', render: (c) => c.transmission },
    { label: 'Mileage / Electric Range', render: (c) => c.mileageOrRange },
    { label: 'Seating Capacity', render: (c) => c.seating },
    { label: 'Sunroof', render: (c) => c.sunroof },
    { label: 'Safety & ADAS', render: (c) => c.safety },
    { label: 'Boot Space', render: (c) => c.bootSpace },
    { label: 'Ground Clearance', render: (c) => c.groundClearance },
  ]

  return (
    <div className="container py-12 lg:py-16">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <Badge variant="crimson">
            <GitCompare className="h-3.5 w-3.5" />
            Side-by-Side Comparison
          </Badge>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#05141F] sm:text-4xl">
            Compare Kia Models
          </h1>
          <p className="mt-1.5 text-sm text-[#52606D] sm:text-base">
            Pick up to 3 Kia models to compare specs, Ahmedabad pricing, safety, and features side by side.
          </p>
        </div>
        <Button variant="outline" asChild>
          <Link to="/models">
            <Plus className="h-4 w-4" /> Browse All Models
          </Link>
        </Button>
      </div>

      {/* Selector Cards */}
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {selectedCars.map((car, idx) => (
          <div
            key={idx}
            className="rounded-3xl border border-[#E2E6EC] bg-white p-5 shadow-3d-card"
          >
            <Select value={car.slug} onValueChange={(v) => updateSlot(idx as 0 | 1 | 2, v)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {KIA_MODELS.map((m) => (
                  <SelectItem key={m.slug} value={m.slug}>
                    {m.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="mt-4 flex h-40 items-center justify-center rounded-2xl bg-[#F6F7F9] p-3">
              <img
                src={car.image}
                alt={car.name}
                className="max-h-full w-auto object-contain mix-blend-multiply drop-shadow-[0_12px_18px_rgba(5,20,31,0.14)]"
              />
            </div>

            <div className="mt-4 text-center">
              <h3 className="font-display text-lg font-bold text-[#05141F]">{car.name}</h3>
              <p className="text-sm font-bold text-[#BB162B]">{car.priceDisplay}</p>
              <div className="mt-3 flex gap-2">
                <Button variant="outline" size="sm" className="flex-1" asChild>
                  <Link to={`/models/${car.slug}`}>Details</Link>
                </Button>
                <Button
                  variant="crimson"
                  size="sm"
                  className="flex-1"
                  onClick={() => onQuickBook(car.slug)}
                >
                  Test Drive
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Comparison Matrix */}
      <div className="mt-8 overflow-x-auto rounded-3xl border border-[#E2E6EC] bg-white shadow-3d-card">
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead className="border-b border-[#E2E6EC] bg-[#F6F7F9]">
            <tr>
              <th className="w-56 px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#52606D]">
                Specification
              </th>
              {selectedCars.map((car, i) => (
                <th key={i} className="px-6 py-4 font-display text-base font-bold text-[#05141F]">
                  {car.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E6EC]">
            {rows.map((row) => (
              <tr key={row.label} className="hover:bg-[#F6F7F9]/50">
                <td className="px-6 py-4 font-semibold text-[#52606D]">{row.label}</td>
                {selectedCars.map((car, i) => (
                  <td key={i} className="px-6 py-4 font-medium text-[#05141F]">
                    {row.render(car)}
                  </td>
                ))}
              </tr>
            ))}
            <tr>
              <td className="px-6 py-4 font-semibold text-[#52606D]">Top Highlights</td>
              {selectedCars.map((car, i) => (
                <td key={i} className="px-6 py-4 align-top">
                  <ul className="space-y-1.5 text-xs text-[#52606D]">
                    {car.highlights.slice(0, 3).map((h) => (
                      <li key={h} className="flex items-start gap-1.5">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#BB162B]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}
