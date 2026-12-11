import React, { useMemo, useState } from 'react'
import {
  Alert,
  Checkbox,
  FormControlLabel,
  MenuItem,
  Snackbar,
  Step,
  StepLabel,
  Stepper,
  TextField,
} from '@mui/material'
import {
  CheckCircle2,
  ExternalLink,
  Search,
  ShieldCheck,
  Truck,
  Wrench,
} from 'lucide-react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ALL_DEALERSHIP_SERVICES, DEALERSHIP_INFO } from '@/data/dealership'
import { KIA_MODELS } from '@/data/cars'
import { cn } from '@/lib/utils'

const CATEGORIES = [
  'All',
  'Showroom & Sales',
  'Vehicle Segments',
  'Finance, Insurance & Exchange',
  'After-Sales & Care',
] as const

const SERVICE_PACKAGES = [
  'Periodic Car Service (10,000 km / Annual)',
  'Car Extended Warranty & AMC Package',
  'Car Detailing (Ceramic / PPF / Deep Clean)',
  'Genuine Spare Parts & Accessories Fitment',
  'Roadside Assistance / Diagnostics Check',
]

export const ServicesPage: React.FC = () => {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All')
  const [search, setSearch] = useState('')

  // MUI Stepper State for Service Booking
  const [activeStep, setActiveStep] = useState(0)
  const [carModel, setCarModel] = useState('Kia Seltos')
  const [regNumber, setRegNumber] = useState('')
  const [serviceType, setServiceType] = useState(SERVICE_PACKAGES[0])
  const [freePickDrop, setFreePickDrop] = useState(true)
  const [pickupAddress, setPickupAddress] = useState('')
  const [date, setDate] = useState('2026-12-14')
  const [timeSlot, setTimeSlot] = useState('10:00 AM – 11:30 AM')
  const [customerName, setCustomerName] = useState('')
  const [phone, setPhone] = useState('')
  const [bookingCode, setBookingCode] = useState<string | null>(null)
  const [snackOpen, setSnackOpen] = useState(false)

  const filteredServices = useMemo(() => {
    return ALL_DEALERSHIP_SERVICES.filter((s) => {
      const catOk = category === 'All' || s.category === category
      const q = search.trim().toLowerCase()
      const qOk =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
      return catOk && qOk
    })
  }, [category, search])

  const handleConfirmBooking = () => {
    setBookingCode(`SVC-${Math.floor(100000 + Math.random() * 900000)}`)
    setSnackOpen(true)
  }

  return (
    <div className="container py-12 lg:py-16 space-y-16">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <Badge variant="crimson">Complete 360° Dealership Ecosystem</Badge>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#05141F] sm:text-4xl">
            Showroom, Sales & After-Sales Services
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#52606D] sm:text-base">
            From New Car Booking and Test Drive at Home to Free Car Pick & Drop, Extended Warranty,
            AMC Packages, Genuine Spare Parts, and Ceramic Detailing.
          </p>
        </div>
        <Button variant="outline" asChild>
          <a href={DEALERSHIP_INFO.appointmentsUrl} target="_blank" rel="noreferrer">
            Official Kia Service Portal <ExternalLink className="h-4 w-4" />
          </a>
        </Button>
      </div>

      {/* Multi-Step Service Booking (MUI Stepper) */}
      <section className="rounded-3xl border border-[#E2E6EC] bg-[#F6F7F9] p-6 shadow-3d-card sm:p-10">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Badge variant="success">
              <Truck className="h-3.5 w-3.5" />
              Complimentary Pick & Drop Available
            </Badge>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#05141F]">
              Book Car Service at Westcoast Kia, Ambawadi
            </h2>
          </div>
          <span className="text-xs font-semibold text-[#52606D]">
            Service Helpline: {DEALERSHIP_INFO.phoneDisplay}
          </span>
        </div>

        <div className="mt-6 rounded-2xl border border-[#E2E6EC] bg-white p-6">
          <Stepper activeStep={activeStep} alternativeLabel className="mb-8">
            <Step>
              <StepLabel>Vehicle Details</StepLabel>
            </Step>
            <Step>
              <StepLabel>Package & Pick-Drop</StepLabel>
            </Step>
            <Step>
              <StepLabel>Schedule & Confirm</StepLabel>
            </Step>
          </Stepper>

          {bookingCode ? (
            <div className="space-y-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
              <h3 className="font-display text-xl font-bold text-[#05141F]">
                Service Appointment Confirmed · {bookingCode}
              </h3>
              <p className="mx-auto max-w-lg text-sm text-[#52606D]">
                Booked for <strong>{carModel}</strong> ({regNumber || 'Registration TBD'}) on{' '}
                <strong>{date}</strong> ({timeSlot}).{' '}
                {freePickDrop
                  ? `Free chauffeur pickup & drop arranged at: ${pickupAddress || 'Ahmedabad address'}.`
                  : 'We look forward to welcoming you at Ambawadi.'}
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setBookingCode(null)
                  setActiveStep(0)
                }}
              >
                Book Another Appointment
              </Button>
            </div>
          ) : (
            <div className="space-y-6">
              {activeStep === 0 && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <TextField
                    select
                    fullWidth
                    label="Kia Model"
                    value={carModel}
                    onChange={(e) => setCarModel(e.target.value)}
                  >
                    {KIA_MODELS.map((m) => (
                      <MenuItem key={m.slug} value={m.name}>
                        {m.name}
                      </MenuItem>
                    ))}
                  </TextField>
                  <TextField
                    fullWidth
                    label="Vehicle Registration Number"
                    placeholder="e.g. GJ-01-XX-1234"
                    value={regNumber}
                    onChange={(e) => setRegNumber(e.target.value)}
                  />
                </div>
              )}

              {activeStep === 1 && (
                <div className="space-y-4">
                  <TextField
                    select
                    fullWidth
                    label="Select Service / Care Package"
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                  >
                    {SERVICE_PACKAGES.map((pkg) => (
                      <MenuItem key={pkg} value={pkg}>
                        {pkg}
                      </MenuItem>
                    ))}
                  </TextField>

                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={freePickDrop}
                        onChange={(e) => setFreePickDrop(e.target.checked)}
                        color="secondary"
                      />
                    }
                    label="Include Free Car Pick and Drop across Ahmedabad"
                  />

                  {freePickDrop && (
                    <TextField
                      fullWidth
                      label="Pickup & Drop Address"
                      placeholder="e.g. Navrangpura, Satellite, Vastrapur, Ambawadi"
                      value={pickupAddress}
                      onChange={(e) => setPickupAddress(e.target.value)}
                    />
                  )}
                </div>
              )}

              {activeStep === 2 && (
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
                    label="Preferred Time Slot"
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                  >
                    <MenuItem value="09:30 AM – 11:00 AM">09:30 AM – 11:00 AM</MenuItem>
                    <MenuItem value="11:30 AM – 01:00 PM">11:30 AM – 01:00 PM</MenuItem>
                    <MenuItem value="02:30 PM – 04:00 PM">02:30 PM – 04:00 PM</MenuItem>
                    <MenuItem value="04:30 PM – 06:00 PM">04:30 PM – 06:00 PM</MenuItem>
                  </TextField>
                  <TextField
                    fullWidth
                    required
                    label="Your Full Name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                  />
                  <TextField
                    fullWidth
                    required
                    label="Mobile Number"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              )}

              <div className="flex items-center justify-between pt-2">
                <Button
                  variant="outline"
                  disabled={activeStep === 0}
                  onClick={() => setActiveStep((s) => s - 1)}
                >
                  Back
                </Button>
                {activeStep < 2 ? (
                  <Button variant="default" onClick={() => setActiveStep((s) => s + 1)}>
                    Continue
                  </Button>
                ) : (
                  <Button variant="crimson" onClick={handleConfirmBooking}>
                    <Wrench className="h-4 w-4" />
                    Confirm Service Booking
                  </Button>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Complete 30 Services Directory */}
      <section>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#05141F] sm:text-3xl">
              All 30 Authorized Dealership Services
            </h2>
            <p className="mt-1 text-sm text-[#52606D]">
              Every capability available at Westcoast Kia, Ambawadi.
            </p>
          </div>
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52606D]" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search services (e.g. Warranty, AMC, Detailing)..."
              className="pl-10"
            />
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={cn(
                'rounded-full border px-4 py-1.5 text-xs font-semibold transition',
                category === cat
                  ? 'border-[#05141F] bg-[#05141F] text-white'
                  : 'border-[#E2E6EC] bg-white text-[#52606D] hover:border-[#05141F]',
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((srv) => (
            <div
              key={srv.id}
              className="rounded-2xl border border-[#E2E6EC] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-3d-card"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#52606D]">
                  {srv.category}
                </span>
                {srv.highlight && <Badge variant="crimson">{srv.highlight}</Badge>}
              </div>
              <h3 className="mt-2 font-display text-base font-bold text-[#05141F]">
                {srv.name}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#52606D]">
                {srv.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="max-w-3xl">
        <div className="flex items-center gap-2 mb-4">
          <ShieldCheck className="h-5 w-5 text-[#BB162B]" />
          <h2 className="font-display text-2xl font-bold text-[#05141F]">
            Service & Ownership FAQs
          </h2>
        </div>
        <Accordion type="single" collapsible>
          <AccordionItem value="item-1">
            <AccordionTrigger>How does Free Car Pick and Drop work in Ahmedabad?</AccordionTrigger>
            <AccordionContent>
              Once you book your service slot above or call {DEALERSHIP_INFO.phoneDisplay}, our trained
              Westcoast Kia driver arrives at your home or office, performs a digital walkaround video
              inspection, services your vehicle with Genuine Kia Spare Parts, and returns it sanitized.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>Do you offer Car Extended Warranty and AMC Packages?</AccordionTrigger>
            <AccordionContent>
              Yes! You can opt for Kia Extended Warranty up to 5 years and inflation-proof Annual
              Maintenance Contracts (AMC) covering scheduled parts, consumables, and labor at Westcoast Kia, Ambawadi.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>Can I trade in or sell my old car directly?</AccordionTrigger>
            <AccordionContent>
              Absolutely. We provide scientific same-day valuation for any brand under Car Exchange Offer
              and Sell Your Old Car, plus Certified Used Kia Cars with verified service records.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      <Snackbar
        open={snackOpen}
        autoHideDuration={4500}
        onClose={() => setSnackOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity="success" variant="filled" onClose={() => setSnackOpen(false)}>
          Service appointment scheduled with Westcoast Kia, Ambawadi!
        </Alert>
      </Snackbar>
    </div>
  )
}
