import React, { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  Alert,
  MenuItem,
  Snackbar,
  Step,
  StepLabel,
  Stepper,
  TextField,
} from '@mui/material'
import { Car, CheckCircle2, Home, MapPin } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { KIA_MODELS } from '@/data/cars'
import { DEALERSHIP_INFO } from '@/data/dealership'
import { cn } from '@/lib/utils'

export const TestDrivePage: React.FC = () => {
  const [searchParams] = useSearchParams()
  const initialModel = searchParams.get('model') || 'seltos'
  const initialType = searchParams.get('type') === 'home' ? 'home' : 'showroom'

  const [step, setStep] = useState(0)
  const [modelSlug, setModelSlug] = useState(initialModel)
  const [driveType, setDriveType] = useState<'showroom' | 'home'>(initialType)
  const [date, setDate] = useState('2026-12-12')
  const [slot, setSlot] = useState('11:00 AM')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null)
  const [snackOpen, setSnackOpen] = useState(false)

  const selectedCar = KIA_MODELS.find((m) => m.slug === modelSlug) || KIA_MODELS[0]

  const handleConfirm = () => {
    setConfirmedRef(`TD-${Math.floor(100000 + Math.random() * 900000)}`)
    setSnackOpen(true)
  }

  return (
    <div className="container py-12 lg:py-16">
      <div className="max-w-3xl mx-auto">
        <div className="text-center space-y-2">
          <Badge variant="crimson">Westcoast Kia, Ambawadi</Badge>
          <h1 className="font-display text-3xl font-bold text-[#05141F] sm:text-4xl">
            Book Your Kia Test Drive
          </h1>
          <p className="text-sm text-[#52606D] sm:text-base">
            Drive at our Shivalik Plaza Ambawadi showroom or request a complimentary sanitized Test Drive at Home anywhere in Ahmedabad.
          </p>
        </div>

        <div className="mt-8 rounded-3xl border border-[#E2E6EC] bg-white p-6 shadow-3d-card sm:p-10">
          <Stepper activeStep={step} alternativeLabel className="mb-8">
            <Step>
              <StepLabel>Choose Model</StepLabel>
            </Step>
            <Step>
              <StepLabel>Showroom or Home</StepLabel>
            </Step>
            <Step>
              <StepLabel>Confirm Slot</StepLabel>
            </Step>
          </Stepper>

          {confirmedRef ? (
            <div className="space-y-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
              <h2 className="font-display text-2xl font-bold text-[#05141F]">
                Booking Confirmed · {confirmedRef}
              </h2>
              <p className="text-sm text-[#52606D]">
                Your <strong>{selectedCar.name}</strong> test drive is scheduled for{' '}
                <strong>{date}</strong> at <strong>{slot}</strong> (
                {driveType === 'home' ? `Home Visit: ${address || 'Ahmedabad'}` : 'Ambawadi Showroom'}).
              </p>
              <Button
                variant="default"
                onClick={() => {
                  setConfirmedRef(null)
                  setStep(0)
                }}
              >
                Book Another Test Drive
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              {step === 0 && (
                <div className="grid gap-3 sm:grid-cols-2">
                  {KIA_MODELS.map((car) => (
                    <button
                      key={car.slug}
                      type="button"
                      onClick={() => setModelSlug(car.slug)}
                      className={cn(
                        'flex items-center gap-3 rounded-2xl border p-3 text-left transition',
                        modelSlug === car.slug
                          ? 'border-[#BB162B] bg-[#BB162B]/5 ring-1 ring-[#BB162B]'
                          : 'border-[#E2E6EC] bg-white hover:border-[#05141F]',
                      )}
                    >
                      <img
                        src={car.image}
                        alt={car.name}
                        className="h-14 w-20 object-contain mix-blend-multiply"
                      />
                      <div>
                        <div className="font-display text-sm font-bold text-[#05141F]">
                          {car.name}
                        </div>
                        <div className="text-xs font-semibold text-[#BB162B]">
                          {car.priceDisplay}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {step === 1 && (
                <div className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setDriveType('showroom')}
                      className={cn(
                        'rounded-2xl border p-5 text-left transition',
                        driveType === 'showroom'
                          ? 'border-[#05141F] bg-[#05141F] text-white'
                          : 'border-[#E2E6EC] bg-[#F6F7F9] text-[#05141F]',
                      )}
                    >
                      <MapPin className="h-5 w-5 text-[#BB162B]" />
                      <div className="mt-2 font-display text-base font-bold">
                        Ambawadi Showroom Drive
                      </div>
                      <p
                        className={cn(
                          'mt-1 text-xs',
                          driveType === 'showroom' ? 'text-white/80' : 'text-[#52606D]',
                        )}
                      >
                        {DEALERSHIP_INFO.shortAddress}
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDriveType('home')}
                      className={cn(
                        'rounded-2xl border p-5 text-left transition',
                        driveType === 'home'
                          ? 'border-[#BB162B] bg-[#BB162B] text-white'
                          : 'border-[#E2E6EC] bg-[#F6F7F9] text-[#05141F]',
                      )}
                    >
                      <Home className="h-5 w-5" />
                      <div className="mt-2 font-display text-base font-bold">
                        Test Drive at Home
                      </div>
                      <p
                        className={cn(
                          'mt-1 text-xs',
                          driveType === 'home' ? 'text-white/85' : 'text-[#52606D]',
                        )}
                      >
                        Sanitized car delivered to your doorstep anywhere in Ahmedabad.
                      </p>
                    </button>
                  </div>

                  {driveType === 'home' && (
                    <TextField
                      fullWidth
                      label="Your Ahmedabad Home / Office Address"
                      placeholder="e.g. B-402, Prahlad Nagar / Satellite / Bodakdev"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                    />
                  )}
                </div>
              )}

              {step === 2 && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <TextField
                    type="date"
                    fullWidth
                    label="Preferred Date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    InputLabelProps={{ shrink: true }}
                  />
                  <TextField
                    select
                    fullWidth
                    label="Time Slot"
                    value={slot}
                    onChange={(e) => setSlot(e.target.value)}
                  >
                    <MenuItem value="10:00 AM">10:00 AM</MenuItem>
                    <MenuItem value="11:00 AM">11:00 AM</MenuItem>
                    <MenuItem value="01:00 PM">01:00 PM</MenuItem>
                    <MenuItem value="04:00 PM">04:00 PM</MenuItem>
                    <MenuItem value="06:00 PM">06:00 PM</MenuItem>
                  </TextField>
                  <TextField
                    required
                    fullWidth
                    label="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  <TextField
                    required
                    fullWidth
                    label="Mobile Number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              )}

              <div className="flex justify-between pt-2">
                <Button
                  variant="outline"
                  disabled={step === 0}
                  onClick={() => setStep((s) => s - 1)}
                >
                  Back
                </Button>
                {step < 2 ? (
                  <Button variant="default" onClick={() => setStep((s) => s + 1)}>
                    Continue
                  </Button>
                ) : (
                  <Button variant="crimson" onClick={handleConfirm}>
                    <Car className="h-4 w-4" />
                    Confirm Test Drive
                  </Button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      <Snackbar
        open={snackOpen}
        autoHideDuration={4000}
        onClose={() => setSnackOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity="success" variant="filled" onClose={() => setSnackOpen(false)}>
          Test drive confirmed with Westcoast Kia, Ambawadi!
        </Alert>
      </Snackbar>
    </div>
  )
}
