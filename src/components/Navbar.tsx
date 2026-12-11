import React, { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Calendar, Menu, Phone, Clock, MapPin } from 'lucide-react'
import { KiaLogo } from '@/components/KiaLogo'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet'
import { DEALERSHIP_INFO } from '@/data/dealership'
import { cn } from '@/lib/utils'

interface NavbarProps {
  onQuickBook: () => void
}

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Models', to: '/models' },
  { label: 'Compare', to: '/compare' },
  { label: 'Services', to: '/services' },
  { label: 'Finance & EMI', to: '/finance' },
  { label: 'Contact', to: '/contact' },
]

export const Navbar: React.FC<NavbarProps> = ({ onQuickBook }) => {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E2E6EC]/90 bg-white/88 backdrop-blur-xl">
      {/* Top Dealership Strip */}
      <div className="hidden border-b border-[#E2E6EC]/70 bg-[#F6F7F9] lg:block">
        <div className="container flex h-8 items-center justify-between text-xs text-[#52606D]">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#05141F]">
              <MapPin className="h-3.5 w-3.5 text-[#BB162B]" />
              Shivalik Plaza, IIM Rd, Panjrapol, Ambawadi, Ahmedabad
            </span>
            <span className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              {DEALERSHIP_INFO.hoursDisplay}
            </span>
          </div>
          <div className="flex items-center gap-5">
            <span className="font-semibold text-[#05141F]">
              ★ {DEALERSHIP_INFO.rating} Google Rating ({DEALERSHIP_INFO.reviewCount.toLocaleString()} Reviews)
            </span>
            <a
              href={DEALERSHIP_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-[#05141F] hover:text-[#BB162B] transition"
            >
              <Phone className="h-3.5 w-3.5 text-[#BB162B]" />
              {DEALERSHIP_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="container flex h-[72px] items-center justify-between gap-4">
        <Link to="/" className="shrink-0">
          <KiaLogo />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'rounded-xl px-3.5 py-2 text-sm font-semibold transition-all',
                  isActive
                    ? 'bg-[#05141F] text-white shadow-sm'
                    : 'text-[#52606D] hover:bg-[#F6F7F9] hover:text-[#05141F]',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <Button variant="outline" size="sm" asChild>
            <a href={DEALERSHIP_INFO.phoneHref}>
              <Phone className="h-3.5 w-3.5 text-[#BB162B]" />
              Call Showroom
            </a>
          </Button>
          <Button variant="crimson" size="sm" onClick={onQuickBook}>
            <Calendar className="h-3.5 w-3.5" />
            Book Test Drive
          </Button>
        </div>

        {/* Mobile Menu */}
        <div className="flex items-center gap-2 lg:hidden">
          <Button variant="crimson" size="sm" asChild>
            <Link to="/book-test-drive">Test Drive</Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" aria-label="Open navigation">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <div className="mt-2 flex flex-col gap-6">
                <KiaLogo />
                <div className="rounded-xl bg-[#F6F7F9] p-3.5 text-xs text-[#52606D] space-y-1.5">
                  <div className="flex items-center gap-1.5 font-semibold text-emerald-700">
                    <Clock className="h-3.5 w-3.5" />
                    {DEALERSHIP_INFO.hoursFull}
                  </div>
                  <p>{DEALERSHIP_INFO.shortAddress}</p>
                </div>

                <nav className="flex flex-col gap-1.5">
                  {NAV_LINKS.map((item) => (
                    <SheetClose asChild key={item.to}>
                      <NavLink
                        to={item.to}
                        className={({ isActive }) =>
                          cn(
                            'rounded-xl px-4 py-3 text-base font-semibold transition',
                            isActive
                              ? 'bg-[#05141F] text-white'
                              : 'text-[#05141F] hover:bg-[#F6F7F9]',
                          )
                        }
                      >
                        {item.label}
                      </NavLink>
                    </SheetClose>
                  ))}
                </nav>

                <div className="mt-auto flex flex-col gap-2.5">
                  <Button variant="crimson" onClick={() => { setOpen(false); onQuickBook() }}>
                    <Calendar className="h-4 w-4" />
                    Book Showroom / Home Test Drive
                  </Button>
                  <Button variant="outline" asChild>
                    <a href={DEALERSHIP_INFO.phoneHref}>
                      <Phone className="h-4 w-4 text-[#BB162B]" />
                      {DEALERSHIP_INFO.phoneDisplay}
                    </a>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
