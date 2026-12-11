import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Calendar } from 'lucide-react'
import { ThreeShowroomStage } from '@/components/ThreeShowroomStage'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { KIA_MODELS, KiaCar } from '@/data/cars'
import { cn } from '@/lib/utils'

interface Car3DViewerModalProps {
  car: KiaCar | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onSelectCar: (car: KiaCar) => void
  onBookTestDrive: (slug: string) => void
}

export const Car3DViewerModal: React.FC<Car3DViewerModalProps> = ({
  car,
  open,
  onOpenChange,
  onSelectCar,
  onBookTestDrive,
}) => {
  const [colorIdx, setColorIdx] = useState(0)

  useEffect(() => {
    setColorIdx(0)
  }, [car?.slug])

  if (!car) return null
  const activeColor = car.colors[colorIdx] || car.colors[0]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl p-5 sm:p-6">
        <DialogHeader>
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="crimson">360° Interactive Kia 3D Showroom</Badge>
            <Badge variant="outline">{car.category}</Badge>
          </div>
          <DialogTitle className="mt-1 text-2xl">
            {car.name} — <span className="text-[#BB162B]">{car.priceDisplay}</span>
          </DialogTitle>
          <DialogDescription>{car.tagline}</DialogDescription>
        </DialogHeader>

        {/* All 9 Kia Models Switcher inside 3D Modal */}
        <div className="flex flex-wrap gap-1.5">
          {KIA_MODELS.map((m) => (
            <button
              key={m.slug}
              type="button"
              onClick={() => onSelectCar(m)}
              className={cn(
                'rounded-xl px-3 py-1.5 text-xs font-semibold transition',
                m.slug === car.slug
                  ? 'bg-[#05141F] text-white shadow-sm'
                  : 'bg-[#F6F7F9] text-[#52606D] hover:text-[#05141F]',
              )}
            >
              {m.name.replace('Kia ', '')}
            </button>
          ))}
        </div>

        <ThreeShowroomStage
          carImage={car.image}
          carName={car.name}
          carSlug={car.slug}
          accentHex={activeColor.hex}
          defaultMode="orbit3d"
          heightClass="h-[320px] sm:h-[390px]"
        />

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#52606D]">
              Paint ({activeColor.name}):
            </span>
            <div className="flex items-center gap-1.5">
              {car.colors.map((c, idx) => (
                <button
                  key={c.name}
                  type="button"
                  title={c.name}
                  onClick={() => setColorIdx(idx)}
                  className={cn(
                    'h-6 w-6 rounded-full border-2 transition-transform',
                    colorIdx === idx
                      ? 'scale-110 border-[#BB162B] ring-2 ring-[#BB162B]/25'
                      : 'border-[#E2E6EC] hover:scale-105',
                  )}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button variant="outline" size="sm" asChild onClick={() => onOpenChange(false)}>
              <Link to={`/models/${car.slug}`}>
                Full Specs & Variants <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
            <Button
              variant="crimson"
              size="sm"
              onClick={() => {
                onOpenChange(false)
                onBookTestDrive(car.slug)
              }}
            >
              <Calendar className="h-3.5 w-3.5" />
              Book Test Drive
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
