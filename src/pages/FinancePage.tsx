import React, { useState } from 'react'
import { Alert, MenuItem, Slider, Snackbar, TextField } from '@mui/material'
import {
  Briefcase,
  Calculator,
  CheckCircle2,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { KIA_MODELS } from '@/data/cars'
import { calculateEMI, formatINR } from '@/lib/utils'

export const FinancePage: React.FC = () => {
  const [selectedSlug, setSelectedSlug] = useState('seltos')
  const [downPercent, setDownPercent] = useState(20)
  const [interestRate, setInterestRate] = useState(8.85)
  const [tenureMonths, setTenureMonths] = useState(60)

  // Exchange / Sell Old Car Form
  const [oldCarMake, setOldCarMake] = useState('')
  const [oldCarYear, setOldCarYear] = useState('2020')
  const [oldCarKm, setOldCarKm] = useState('45,000')
  const [ownerPhone, setOwnerPhone] = useState('')
  const [exchangeSent, setExchangeSent] = useState(false)
  const [snackOpen, setSnackOpen] = useState(false)

  const selectedCar = KIA_MODELS.find((m) => m.slug === selectedSlug) || KIA_MODELS[0]
  const carPrice = selectedCar.ahmedabadOnRoadEstimate
  const downPayment = Math.round((carPrice * downPercent) / 100)
  const loanPrincipal = carPrice - downPayment
  const { emi, totalInterest, totalPayable } = calculateEMI(
    loanPrincipal,
    interestRate,
    tenureMonths,
  )

  const principalRatio = totalPayable > 0 ? Math.round((loanPrincipal / totalPayable) * 100) : 80

  const handleExchangeSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setExchangeSent(true)
    setSnackOpen(true)
  }

  return (
    <div className="container py-12 lg:py-16 space-y-16">
      <div>
        <Badge variant="crimson">
          <Calculator className="h-3.5 w-3.5" />
          Finance, EMI, Exchange & Insurance
        </Badge>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#05141F] sm:text-4xl">
          Kia Car Loan EMI Calculator & Offers
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#52606D] sm:text-base">
          Estimate your Ahmedabad on-road EMI, explore attractive Car Exchange Offers, Corporate Car
          Offers, and zero-depreciation Car Insurance.
        </p>
      </div>

      {/* Interactive EMI Calculator */}
      <section className="grid gap-8 rounded-3xl border border-[#E2E6EC] bg-white p-6 shadow-3d-card sm:p-10 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-6">
          <TextField
            select
            fullWidth
            label="Choose Kia Model (Est. On-Road Ahmedabad)"
            value={selectedSlug}
            onChange={(e) => setSelectedSlug(e.target.value)}
          >
            {KIA_MODELS.map((car) => (
              <MenuItem key={car.slug} value={car.slug}>
                {car.name} — Est. On-Road {formatINR(car.ahmedabadOnRoadEstimate)}
              </MenuItem>
            ))}
          </TextField>

          <div>
            <div className="flex justify-between text-sm font-semibold">
              <span className="text-[#52606D]">Down Payment ({downPercent}%)</span>
              <span className="text-[#05141F]">{formatINR(downPayment)}</span>
            </div>
            <Slider
              value={downPercent}
              min={10}
              max={70}
              step={5}
              onChange={(_, v) => setDownPercent(v as number)}
            />
          </div>

          <div>
            <div className="flex justify-between text-sm font-semibold">
              <span className="text-[#52606D]">Interest Rate (p.a.)</span>
              <span className="text-[#05141F]">{interestRate.toFixed(2)}%</span>
            </div>
            <Slider
              value={interestRate}
              min={7.5}
              max={13.5}
              step={0.15}
              onChange={(_, v) => setInterestRate(v as number)}
            />
          </div>

          <div>
            <div className="flex justify-between text-sm font-semibold">
              <span className="text-[#52606D]">Loan Tenure</span>
              <span className="text-[#05141F]">
                {tenureMonths} Months ({(tenureMonths / 12).toFixed(1)} Years)
              </span>
            </div>
            <Slider
              value={tenureMonths}
              min={12}
              max={84}
              step={6}
              onChange={(_, v) => setTenureMonths(v as number)}
            />
          </div>
        </div>

        {/* Summary Card */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[#E2E6EC] bg-[#F6F7F9] p-6">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#52606D]">
              Your Monthly Kia EMI
            </div>
            <div className="mt-2 font-display text-4xl font-extrabold text-[#BB162B]">
              {formatINR(emi)}
              <span className="text-base font-semibold text-[#52606D]"> / month</span>
            </div>

            {/* Visual Ratio Bar */}
            <div className="mt-6">
              <div className="flex justify-between text-[11px] font-semibold text-[#52606D] mb-1.5">
                <span>Principal ({principalRatio}%)</span>
                <span>Interest ({100 - principalRatio}%)</span>
              </div>
              <div className="flex h-3 overflow-hidden rounded-full bg-[#E2E6EC]">
                <div
                  className="bg-[#05141F] transition-all duration-300"
                  style={{ width: `${principalRatio}%` }}
                />
                <div
                  className="bg-[#BB162B] transition-all duration-300"
                  style={{ width: `${100 - principalRatio}%` }}
                />
              </div>
            </div>

            <div className="mt-6 space-y-2.5 border-t border-[#E2E6EC] pt-4 text-sm">
              <div className="flex justify-between">
                <span className="text-[#52606D]">On-Road Price (Est.)</span>
                <span className="font-bold text-[#05141F]">{formatINR(carPrice)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#52606D]">Loan Principal</span>
                <span className="font-bold text-[#05141F]">{formatINR(loanPrincipal)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#52606D]">Total Interest Payable</span>
                <span className="font-bold text-[#BB162B]">{formatINR(totalInterest)}</span>
              </div>
              <div className="flex justify-between border-t border-[#E2E6EC] pt-2.5">
                <span className="font-bold text-[#05141F]">Total Amount Payable</span>
                <span className="font-extrabold text-[#05141F]">{formatINR(totalPayable)}</span>
              </div>
            </div>
          </div>

          <p className="mt-4 text-[11px] text-[#52606D]">
            *Indicative figures. Visit Westcoast Kia Ambawadi for custom corporate & bank-partner offers.
          </p>
        </div>
      </section>

      {/* Exchange / Sell Old Car + Corporate & Insurance */}
      <section className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7 rounded-3xl border border-[#E2E6EC] bg-white p-6 shadow-3d-card sm:p-8">
          <div className="flex items-center gap-2 text-[#BB162B] text-xs font-bold uppercase tracking-wider">
            <RefreshCw className="h-4 w-4" />
            Car Exchange Offer & Sell Your Old Car
          </div>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#05141F]">
            Get an Instant Old Car Valuation
          </h2>
          <p className="mt-1 text-sm text-[#52606D]">
            Upgrade to a new Kia with an attractive Exchange Bonus, or sell your existing car outright with instant RC transfer.
          </p>

          {exchangeSent ? (
            <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
              <h3 className="mt-2 font-display text-lg font-bold text-[#05141F]">
                Valuation Request Submitted!
              </h3>
              <p className="mt-1 text-sm text-[#52606D]">
                Our Certified Used Cars & Exchange evaluator will contact {ownerPhone} within 30 minutes.
              </p>
              <Button className="mt-4" variant="outline" onClick={() => setExchangeSent(false)}>
                Evaluate Another Vehicle
              </Button>
            </div>
          ) : (
            <form onSubmit={handleExchangeSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
              <TextField
                required
                fullWidth
                label="Current Car Make & Model"
                placeholder="e.g. Your current car make & model"
                value={oldCarMake}
                onChange={(e) => setOldCarMake(e.target.value)}
              />
              <TextField
                fullWidth
                label="Manufacturing Year"
                value={oldCarYear}
                onChange={(e) => setOldCarYear(e.target.value)}
              />
              <TextField
                fullWidth
                label="Odometer (km)"
                value={oldCarKm}
                onChange={(e) => setOldCarKm(e.target.value)}
              />
              <TextField
                required
                fullWidth
                label="Mobile Number"
                placeholder="10-digit mobile"
                value={ownerPhone}
                onChange={(e) => setOwnerPhone(e.target.value)}
              />
              <div className="sm:col-span-2">
                <Button type="submit" variant="crimson" className="w-full h-12">
                  Get Free Valuation & Exchange Bonus
                </Button>
              </div>
            </form>
          )}
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-3xl border border-[#E2E6EC] bg-[#F6F7F9] p-6">
            <Briefcase className="h-6 w-6 text-[#BB162B]" />
            <h3 className="mt-3 font-display text-xl font-bold text-[#05141F]">
              Corporate Car Offers
            </h3>
            <p className="mt-1.5 text-sm text-[#52606D]">
              Exclusive corporate employee discounts, GST input benefits for businesses, and fleet
              pricing for CAs, doctors, and enterprise teams in Gujarat.
            </p>
          </div>
          <div className="rounded-3xl border border-[#E2E6EC] bg-[#F6F7F9] p-6">
            <ShieldCheck className="h-6 w-6 text-[#BB162B]" />
            <h3 className="mt-3 font-display text-xl font-bold text-[#05141F]">
              Kia Cashless Car Insurance
            </h3>
            <p className="mt-1.5 text-sm text-[#52606D]">
              Zero-depreciation, engine protect, return-to-invoice, and seamless cashless claim
              settlement right at Westcoast Kia Ambawadi bodyshop.
            </p>
          </div>
        </div>
      </section>

      <Snackbar
        open={snackOpen}
        autoHideDuration={4000}
        onClose={() => setSnackOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity="success" variant="filled" onClose={() => setSnackOpen(false)}>
          Exchange valuation request received!
        </Alert>
      </Snackbar>
    </div>
  )
}
