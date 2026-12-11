import React from 'react'
// 3D perspective tilt imports commented out per user request ("comment the 3D effect")
// import { useRef } from 'react'
// import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { cn } from '@/lib/utils'

interface Tilt3DCardProps {
  children: React.ReactNode
  className?: string
  maxTilt?: number
}

export const Tilt3DCard: React.FC<Tilt3DCardProps> = ({
  children,
  className,
  // maxTilt = 8,
}) => {
  /*
  const cardRef = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0.5)
  const y = useMotionValue(0.5)

  const springConfig = { stiffness: 260, damping: 24, mass: 0.6 }
  const smoothX = useSpring(x, springConfig)
  const smoothY = useSpring(y, springConfig)

  const rotateX = useTransform(smoothY, [0, 1], [maxTilt, -maxTilt])
  const rotateY = useTransform(smoothX, [0, 1], [-maxTilt, maxTilt])
  const glareX = useTransform(smoothX, [0, 1], ['0%', '100%'])
  const glareY = useTransform(smoothY, [0, 1], ['0%', '100%'])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    x.set((e.clientX - rect.left) / rect.width)
    y.set((e.clientY - rect.top) / rect.height)
  }

  const handleMouseLeave = () => {
    x.set(0.5)
    y.set(0.5)
  }
  */

  return (
    /* <div className="perspective-1200"> */
    <div
      className={cn(
        'group relative overflow-hidden rounded-3xl border border-[#E2E6EC] bg-white shadow-3d-card transition-all duration-300 hover:-translate-y-1 hover:border-[#05141F]/25 hover:shadow-3d-float',
        className,
      )}
    >
      {/* 3D Specular Light Glare commented out
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      */}
      {children}
    </div>
    /* </div> */
  )
}
