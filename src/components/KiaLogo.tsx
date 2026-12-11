import React from 'react'
import { cn } from '@/lib/utils'

interface KiaLogoProps {
  className?: string
  showSubtitle?: boolean
}

export const KiaLogo: React.FC<KiaLogoProps> = ({
  className,
  showSubtitle = true,
}) => {
  return (
    <div className={cn('inline-flex items-center gap-3 select-none', className)}>
      {/* Modern geometric K I A wordmark matching Kia's signature sharp diagonal identity */}
      <div className="flex h-10 items-center rounded-xl bg-[#05141F] px-3 shadow-sm">
        <svg
          width="74"
          height="20"
          viewBox="0 0 148 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="KIA Logo"
        >
          {/* K */}
          <path
            d="M6 34V6H14.5V19.2L29.5 6H40.5L23.5 20.4L40.8 34H29.2L14.5 21.8V34H6Z"
            fill="#FFFFFF"
          />
          {/* I connecting to A */}
          <path
            d="M52 34V10.5L60.5 6V34H52Z"
            fill="#FFFFFF"
          />
          {/* Diagonal bar from I to A + A peak */}
          <path
            d="M71 34V10.5L97.5 26.2V6H106V34L79.5 18.2V34H71Z"
            fill="#FFFFFF"
          />
          {/* Signature Crimson Accent Slash */}
          <path d="M117 34L129.5 6H139L126.5 34H117Z" fill="#BB162B" />
        </svg>
      </div>

      {showSubtitle && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-sm font-bold tracking-wide text-[#05141F] sm:text-base">
            WESTCOAST KIA
          </span>
          <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#52606D]">
            Ambawadi · Ahmedabad
          </span>
        </div>
      )}
    </div>
  )
}
