import React, { useState } from 'react'
import { Alert, MenuItem, Snackbar, TextField } from '@mui/material'
import {
  Clock,
  ExternalLink,
  MapPin,
  Phone,
  Send,
  Star,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { DEALERSHIP_INFO } from '@/data/dealership'

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [topic, setTopic] = useState('New Car Booking & Price Quote')
  const [message, setMessage] = useState('')
  const [snackOpen, setSnackOpen] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSnackOpen(true)
    setName('')
    setPhone('')
    setMessage('')
  }

  return (
    <div className="container py-12 lg:py-16 space-y-12">
      <div>
        <Badge variant="crimson">Visit Us in Ahmedabad</Badge>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#05141F] sm:text-4xl">
          Westcoast Kia, Ambawadi — Location & Contact
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#52606D] sm:text-base">
          Located right near Jay Hind Sweets & Panjrapol Cross Roads on IIM Road, Ambawadi. Open daily until 7 PM.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Info & Map */}
        <div className="lg:col-span-7 space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#E2E6EC] bg-white p-5 shadow-sm">
              <MapPin className="h-5 w-5 text-[#BB162B]" />
              <h2 className="mt-2 font-display text-base font-bold text-[#05141F]">
                Showroom Address
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#52606D]">
                {DEALERSHIP_INFO.address}
              </p>
              <a
                href={DEALERSHIP_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-[#BB162B] hover:underline"
              >
                Open in Google Maps <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="rounded-2xl border border-[#E2E6EC] bg-white p-5 shadow-sm space-y-3">
              <div>
                <Phone className="h-5 w-5 text-[#BB162B]" />
                <h2 className="mt-2 font-display text-base font-bold text-[#05141F]">
                  Direct Showroom Desk
                </h2>
                <a
                  href={DEALERSHIP_INFO.phoneHref}
                  className="mt-0.5 block font-display text-lg font-extrabold text-[#BB162B]"
                >
                  {DEALERSHIP_INFO.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
                <Clock className="h-4 w-4" />
                {DEALERSHIP_INFO.hoursFull}
              </div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#05141F]">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                {DEALERSHIP_INFO.rating} ({DEALERSHIP_INFO.reviewCount.toLocaleString()} Google Reviews)
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-[#E2E6EC] bg-[#F6F7F9] shadow-3d-card">
            <iframe
              title="Westcoast Kia Ambawadi Google Map"
              src={DEALERSHIP_INFO.mapEmbedUrl}
              className="h-[340px] w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-5 rounded-3xl border border-[#E2E6EC] bg-white p-6 shadow-3d-card sm:p-8">
          <h2 className="font-display text-2xl font-bold text-[#05141F]">
            Request a Callback or Quote
          </h2>
          <p className="mt-1 text-sm text-[#52606D]">
            Ask about on-road prices in Ahmedabad, festive offers, corporate discounts, or test drives.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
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
            <TextField
              select
              fullWidth
              label="Inquiry Type"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
            >
              <MenuItem value="New Car Booking & Price Quote">New Car Booking & Price Quote</MenuItem>
              <MenuItem value="Test Drive at Home">Test Drive at Home</MenuItem>
              <MenuItem value="Car Loan & Finance">Car Loan & Finance</MenuItem>
              <MenuItem value="Car Exchange / Sell Old Car">Car Exchange / Sell Old Car</MenuItem>
              <MenuItem value="Car Service & Free Pick-Drop">Car Service & Free Pick-Drop</MenuItem>
            </TextField>
            <TextField
              multiline
              rows={4}
              fullWidth
              label="Message (Optional)"
              placeholder="Tell us which Kia model or service you're interested in..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <Button type="submit" variant="crimson" className="w-full h-12">
              <Send className="h-4 w-4" />
              Send Message to Showroom
            </Button>
          </form>

          <div className="mt-6 overflow-hidden rounded-2xl border border-[#E2E6EC]">
            <img
              src="/images/showroom-ambawadi.png"
              alt="Westcoast Kia Ambawadi Showroom"
              className="h-36 w-full object-cover"
            />
          </div>
        </div>
      </div>

      <Snackbar
        open={snackOpen}
        autoHideDuration={4000}
        onClose={() => setSnackOpen(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert severity="success" variant="filled" onClose={() => setSnackOpen(false)}>
          Thank you! Our Ambawadi showroom team will call you back shortly.
        </Alert>
      </Snackbar>
    </div>
  )
}
