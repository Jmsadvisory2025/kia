import React, { useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowRight, GitCompare, Search, SlidersHorizontal, X } from 'lucide-react'
// import { Rotate3d } from 'lucide-react'
import { Tilt3DCard } from '@/components/Tilt3DCard'
// import { Car3DViewerModal } from '@/components/Car3DViewerModal'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { KIA_MODELS } from '@/data/cars'
// import type { KiaCar } from '@/data/cars'
import { cn, formatLakhs } from '@/lib/utils'

interface ModelsPageProps {
  onQuickBook: (slug?: string) => void
}

const TAG_FILTERS = [
  'All',
  'SUV Cars',
  'Compact SUV',
  '7 Seater SUV',
  'Electric Car',
  'Automatic Car',
  'Sunroof Car',
]

export const ModelsPage: React.FC<ModelsPageProps> = ({ onQuickBook }) => {
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()
  const initialTag = searchParams.get('tag') || 'All'

  const [activeTag, setActiveTag] = useState(initialTag)
  const [query, setQuery] = useState('')
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured')
  const [compareSlugs, setCompareSlugs] = useState<string[]>([])
  // const [viewerCar, setViewerCar] = useState<KiaCar | null>(null)

  const filteredModels = useMemo(() => {
    let list = [...KIA_MODELS]
    if (activeTag !== 'All') {
      list = list.filter((car) => car.tags.includes(activeTag))
    }
    if (query.trim()) {
      const q = query.toLowerCase()
      list = list.filter(
        (car) =>
          car.name.toLowerCase().includes(q) ||
          car.tagline.toLowerCase().includes(q) ||
          car.powertrain.toLowerCase().includes(q),
      )
    }
    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.basePrice - b.basePrice)
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.basePrice - a.basePrice)
    }
    return list
  }, [activeTag, query, sortBy])

  const handleTagClick = (tag: string) => {
    setActiveTag(tag)
    if (tag === 'All') {
      searchParams.delete('tag')
      setSearchParams(searchParams)
    } else {
      setSearchParams({ tag })
    }
  }

  const toggleCompare = (slug: string) => {
    setCompareSlugs((prev) => {
      if (prev.includes(slug)) return prev.filter((s) => s !== slug)
      if (prev.length >= 3) return [...prev.slice(1), slug]
      return [...prev, slug]
    })
  }

  return (
    <div className="container py-12 lg:py-16">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <Badge variant="crimson">Westcoast Kia Ambawadi Showroom</Badge>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#05141F] sm:text-4xl">
            Explore All Kia Cars in Ahmedabad
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#52606D] sm:text-base">
            Filter by SUV, Compact SUV, 7-Seater, Electric, Automatic, or Sunroof options. Select up to 3 models to compare side by side.
          </p>
        </div>
        <Button variant="outline" asChild>
          <Link to="/compare">
            <GitCompare className="h-4 w-4 text-[#BB162B]" />
            Compare Models
          </Link>
        </Button>
      </div>

      {/* Controls Bar */}
      <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-[#E2E6EC] bg-[#F6F7F9] p-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52606D]" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Seltos, Sonet, Syros, EV6, Diesel, ADAS..."
            className="pl-10 bg-white"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#52606D]">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Sort:
          </div>
          <div className="w-48">
            <Select
              value={sortBy}
              onValueChange={(v) => setSortBy(v as 'featured' | 'price-asc' | 'price-desc')}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Recommended</SelectItem>
                <SelectItem value="price-asc">Price: Low to High</SelectItem>
                <SelectItem value="price-desc">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Filter Chips */}
      <div className="mt-4 flex flex-wrap gap-2">
        {TAG_FILTERS.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => handleTagClick(tag)}
            className={cn(
              'rounded-full border px-4 py-1.5 text-xs font-semibold transition',
              activeTag === tag
                ? 'border-[#05141F] bg-[#05141F] text-white shadow-sm'
                : 'border-[#E2E6EC] bg-white text-[#52606D] hover:border-[#05141F] hover:text-[#05141F]',
            )}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filteredModels.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-[#E2E6EC] bg-[#F6F7F9] p-12 text-center">
          <p className="font-display text-lg font-bold text-[#05141F]">
            No matching Kia models found
          </p>
          <p className="mt-1 text-sm text-[#52606D]">
            Try clearing your search or selecting “All” segments.
          </p>
          <Button
            className="mt-4"
            onClick={() => {
              setQuery('')
              handleTagClick('All')
            }}
          >
            Reset Filters
          </Button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredModels.map((car) => {
            const isSelected = compareSlugs.includes(car.slug)
            return (
              <Tilt3DCard key={car.slug} className="flex h-full flex-col">
                <div className="relative bg-gradient-to-b from-[#F8F9FB] to-white px-5 pt-5 pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="secondary">{car.category}</Badge>
                    <button
                      type="button"
                      onClick={() => toggleCompare(car.slug)}
                      className={cn(
                        'rounded-full border px-3 py-1 text-[11px] font-semibold transition',
                        isSelected
                          ? 'border-[#BB162B] bg-[#BB162B] text-white'
                          : 'border-[#E2E6EC] bg-white text-[#52606D] hover:border-[#05141F]',
                      )}
                    >
                      {isSelected ? '✓ In Compare' : '+ Compare'}
                    </button>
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
                    <h2 className="font-display text-xl font-bold text-[#05141F]">{car.name}</h2>
                    <div className="mt-1 flex items-center justify-between">
                      <span className="text-sm font-bold text-[#BB162B]">{car.priceDisplay}</span>
                      <span className="text-[11px] text-[#52606D]">
                        On-Road ~{formatLakhs(car.ahmedabadOnRoadEstimate)}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#52606D]">{car.tagline}</p>

                    <div className="mt-3 space-y-1.5 border-t border-[#F1F3F6] pt-3 text-xs text-[#52606D]">
                      <div className="flex justify-between">
                        <span>Powertrain</span>
                        <span className="font-semibold text-[#05141F] text-right max-w-[60%] truncate">
                          {car.powertrain.split('/')[0]}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Seating</span>
                        <span className="font-semibold text-[#05141F]">{car.seating.split('(')[0]}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Range / Mileage</span>
                        <span className="font-semibold text-[#05141F]">{car.mileageOrRange.split('(')[0]}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-2.5">
                    <Button variant="outline" size="sm" asChild>
                      <Link to={`/models/${car.slug}`}>
                        Specs & Variants <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                    {/* 360° 3D Button commented out
                    <Button variant="secondary" size="sm" onClick={() => setViewerCar(car)}>
                      <Rotate3d className="h-3.5 w-3.5 text-[#BB162B]" />
                      360° 3D
                    </Button>
                    */}
                    <Button variant="crimson" size="sm" onClick={() => onQuickBook(car.slug)}>
                      Test Drive
                    </Button>
                  </div>
                </div>
              </Tilt3DCard>
            )
          })}
        </div>
      )}

      {/* Floating Bottom Compare Tray */}
      {compareSlugs.length > 0 && (
        <div className="fixed bottom-5 left-1/2 z-40 flex w-[92vw] max-w-2xl -translate-x-1/2 items-center justify-between gap-3 rounded-2xl border border-[#05141F]/15 bg-white/95 p-3.5 shadow-3d-float backdrop-blur-xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-[#05141F]">
              Compare ({compareSlugs.length}/3):
            </span>
            {compareSlugs.map((slug) => {
              const c = KIA_MODELS.find((m) => m.slug === slug)
              return (
                <span
                  key={slug}
                  className="inline-flex items-center gap-1 rounded-full bg-[#F6F7F9] px-3 py-1 text-xs font-semibold text-[#05141F]"
                >
                  {c?.name.replace('Kia ', '')}
                  <button
                    type="button"
                    onClick={() => toggleCompare(slug)}
                    aria-label={`Remove ${c?.name}`}
                  >
                    <X className="h-3 w-3 text-[#52606D] hover:text-[#BB162B]" />
                  </button>
                </span>
              )
            })}
          </div>
          <Button
            variant="crimson"
            size="sm"
            onClick={() => navigate(`/compare?cars=${compareSlugs.join(',')}`)}
          >
            Compare Now
          </Button>
        </div>
      )}

      {/* 360° 3D Viewer Modal commented out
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
