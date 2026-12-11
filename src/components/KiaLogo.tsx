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
      <img
        src="/images/kia-logo.png"
        alt="Kia"
        width={96}
        height={24}
        className="h-6 w-auto object-contain sm:h-7"
        draggable={false}
      />

      {showSubtitle && (
        <div className="flex flex-col border-l border-[#E2E6EC] pl-3 leading-none">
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
