import React, { useState } from 'react'
import { TextField, MenuItem, Snackbar, Alert } from '@mui/material'
import { Car, CheckCircle2, Home, MapPin } from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { KIA_MODELS } from '@/data/cars'
import { DEALERSHIP_INFO } from '@/data/dealership'
import { cn } from '@/lib/utils'

interface QuickBookingModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  defaultModel?: string
}

export const QuickBookingModal: React.FC<QuickBookingModalProps> = ({
  open,
  onOpenChange,
  defaultModel = 'seltos',
}) => {
  const [driveType, setDriveType] = useState<'showroom' | 'home'>('showroom')
  const [modelSlug, setModelSlug] = useState(defaultModel)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [date, setDate] = useState('2026-12-12')
  const [area, setArea] = useState('Ambawadi / Panjrapol')
  const [submittedRef, setSubmittedRef] = useState<string | null>(null)
  const [snackOpen, setSnackOpen] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const code = `WK-${Math.floor(100000 + Math.random() * 900000)}`
    setSubmittedRef(code)
    setSnackOpen(true)
  }

  const handleReset = () => {
    setSubmittedRef(null)
    setName('')
    setPhone('')
    onOpenChange(false)
  }

  return (
    <>
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Book a Kia Test Drive</DialogTitle>
            <DialogDescription>
              Experience your favorite Kia at Westcoast Kia, Ambawadi or request a sanitized Test Drive at Home anywhere in Ahmedabad.
            </DialogDescription>
          </DialogHeader>

          {submittedRef ? (
            <div className="space-y-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 text-center">
              <CheckCircle2 className="mx-auto h-11 w-11 text-emerald-600" />
              <div>
                <h4 className="font-display text-lg font-bold text-[#05141F]">
                  Test Drive Confirmed · {submittedRef}
                </h4>
                <p className="mt-1 text-sm text-[#52606D]">
                  Our Ambawadi product specialist will reach out on{' '}
                  <span className="font-semibold text-[#05141F]">{phone || 'your number'}</span>{' '}
                  shortly. Showroom desk: {DEALERSHIP_INFO.phoneDisplay}.
                </p>
              </div>
              <Button variant="default" className="w-full" onClick={handleReset}>
                Done
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Toggle Showroom vs Home */}
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setDriveType('showroom')}
                  className={cn(
                    'flex items-center justify-center gap-2 rounded-xl border p-3 text-xs font-semibold transition',
                    driveType === 'showroom'
                      ? 'border-[#05141F] bg-[#05141F] text-white'
                      : 'border-[#E2E6EC] bg-[#F6F7F9] text-[#52606D] hover:text-[#05141F]',
                  )}
                >
                  <MapPin className="h-4 w-4" />
                  Ambawadi Showroom
                </button>
                <button
                  type="button"
                  onClick={() => setDriveType('home')}
                  className={cn(
                    'flex items-center justify-center gap-2 rounded-xl border p-3 text-xs font-semibold transition',
                    driveType === 'home'
                      ? 'border-[#BB162B] bg-[#BB162B] text-white'
                      : 'border-[#E2E6EC] bg-[#F6F7F9] text-[#52606D] hover:text-[#05141F]',
                  )}
                >
                  <Home className="h-4 w-4" />
                  Test Drive at Home
                </button>
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <TextField
                  select
                  fullWidth
                  label="Select Kia Model"
                  value={modelSlug}
                  onChange={(e) => setModelSlug(e.target.value)}
                >
                  {KIA_MODELS.map((car) => (
                    <MenuItem key={car.slug} value={car.slug}>
                      {car.name} ({car.priceDisplay})
                    </MenuItem>
                  ))}
                </TextField>

                <TextField
                  type="date"
                  fullWidth
                  label="Preferred Date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  InputLabelProps={{ shrink: true }}
                />
              </div>

              <div className="grid gap-3.5 sm:grid-cols-2">
                <TextField
                  required
                  fullWidth
                  label="Full Name"
                  placeholder="e.g. Aarav Mehta"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <TextField
                  required
                  fullWidth
                  label="Mobile Number"
                  placeholder="10-digit mobile"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              {driveType === 'home' && (
                <TextField
                  fullWidth
                  label="Ahmedabad Area / Landmark"
                  placeholder="e.g. Satellite, Prahlad Nagar, Navrangpura"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                />
              )}

              <Button type="submit" variant="crimson" className="w-full h-12">
                <Car className="h-4 w-4" />
                Confirm {driveType === 'home' ? 'Doorstep' : 'Showroom'} Test Drive
              </Button>
            </form>
          )}
        </DialogContent>
      </Dialog>

      <Snackbar
        open={snackOpen}
        autoHideDuration={4000}
        onClose={() => setSnackOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity="success" variant="filled" onClose={() => setSnackOpen(false)}>
          Booking request received by Westcoast Kia, Ambawadi!
        </Alert>
      </Snackbar>
    </>
  )
}
