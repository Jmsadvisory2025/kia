import React from 'react'
import { Link } from 'react-router-dom'
import {
  MapPin,
  Phone,
  Clock,
  ExternalLink,
  Star,
  ArrowUpRight,
  ShieldCheck,
} from 'lucide-react'
import { KiaLogo } from '@/components/KiaLogo'
import { DEALERSHIP_INFO } from '@/data/dealership'
import { KIA_MODELS } from '@/data/cars'

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#E2E6EC] bg-[#F6F7F9] text-[#05141F]">
      <div className="container py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand & Trust */}
          <div className="space-y-4">
            <KiaLogo />
            <p className="text-sm leading-relaxed text-[#52606D]">
              Authorized Kia Car Dealership in Ambawadi, Ahmedabad offering new Kia SUVs & EVs,
              doorstep test drives, instant finance, exchange offers, and certified after-sales care.
            </p>
            <div className="inline-flex items-center gap-3 rounded-2xl border border-[#E2E6EC] bg-white px-4 py-3 shadow-sm">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-500">
                <Star className="h-5 w-5 fill-amber-400" />
              </div>
              <div>
                <div className="font-display text-base font-bold text-[#05141F]">
                  {DEALERSHIP_INFO.rating} / 5.0
                </div>
                <div className="text-xs font-medium text-[#52606D]">
                  {DEALERSHIP_INFO.reviewCount.toLocaleString()} Google Reviews
                </div>
              </div>
            </div>
          </div>

          {/* Models */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#05141F]">
              Kia Lineup
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {KIA_MODELS.map((car) => (
                <li key={car.slug}>
                  <Link
                    to={`/models/${car.slug}`}
                    className="inline-flex items-center justify-between gap-2 text-[#52606D] hover:text-[#BB162B] transition"
                  >
                    <span>{car.name}</span>
                    <span className="text-xs font-medium text-[#7D8A97]">{car.category}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#05141F]">
              Showroom & Services
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#52606D]">
              <li>
                <Link to="/book-test-drive" className="hover:text-[#BB162B] transition">
                  Book Test Drive / Home Visit
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#BB162B] transition">
                  Car Service & Free Pick-Drop
                </Link>
              </li>
              <li>
                <Link to="/finance" className="hover:text-[#BB162B] transition">
                  Car Loan & EMI Calculator
                </Link>
              </li>
              <li>
                <Link to="/compare" className="hover:text-[#BB162B] transition">
                  Compare Kia Cars
                </Link>
              </li>
              <li>
                <a
                  href={DEALERSHIP_INFO.appointmentsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#BB162B] transition"
                >
                  Official Service Portal <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={DEALERSHIP_INFO.websiteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#BB162B] transition"
                >
                  Kia India Dealer Page <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          {/* Location & Contact */}
          <div className="space-y-3.5">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-[#05141F]">
              Visit Ambawadi Showroom
            </h4>
            <div className="flex items-start gap-2.5 text-sm text-[#52606D]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#BB162B]" />
              <span>{DEALERSHIP_INFO.address}</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm font-semibold text-[#05141F]">
              <Phone className="h-4 w-4 shrink-0 text-[#BB162B]" />
              <a href={DEALERSHIP_INFO.phoneHref} className="hover:text-[#BB162B] transition">
                {DEALERSHIP_INFO.phoneDisplay}
              </a>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-[#52606D]">
              <Clock className="h-4 w-4 shrink-0 text-emerald-600" />
              <span>{DEALERSHIP_INFO.hoursFull}</span>
            </div>
            <div className="pt-2 flex flex-wrap gap-2">
              <a
                href={DEALERSHIP_INFO.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E6EC] bg-white px-3.5 py-2 text-xs font-semibold text-[#05141F] hover:border-[#05141F] transition"
              >
                Get Directions <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#05141F] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#132636] transition"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#E2E6EC] pt-6 text-xs text-[#52606D] sm:flex-row">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#BB162B]" />
            <span>© {new Date().getFullYear()} Westcoast Kia, Ambawadi, Ahmedabad. Authorized Kia Dealership.</span>
          </div>
          <span>Prices shown are indicative ex-showroom Ahmedabad. T&C apply.</span>
        </div>
      </div>
    </footer>
  )
}
