import React from 'react'
// 3D WebGL imports commented out per user request ("comment the 3D effect")
// import { useEffect, useRef, useState } from 'react'
// import * as THREE from 'three'
// import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
// import { Box, Rotate3d, Sparkles } from 'lucide-react'
// import { buildKiaCar3D } from '@/components/three/kiaCarBuilders'
import { cn } from '@/lib/utils'

interface ThreeShowroomStageProps {
  carImage: string
  carName: string
  carSlug?: string
  accentHex?: string
  className?: string
  defaultMode?: 'studio' | 'orbit3d'
  heightClass?: string
}

/**
 * Showroom Stage (3D WebGL & 360° Orbit effects commented out).
 * Displays a crisp light-theme studio showcase with subtle paint-color ambient glow.
 */
export const ThreeShowroomStage: React.FC<ThreeShowroomStageProps> = ({
  carImage,
  carName,
  // carSlug = 'seltos',
  accentHex = '#BB162B',
  className,
  // defaultMode = 'studio',
  heightClass = 'h-[360px] sm:h-[430px] lg:h-[470px]',
}) => {
  /*
  const [mode, setMode] = useState<'studio' | 'orbit3d'>(defaultMode)
  const [webglSupported, setWebglSupported] = useState(true)
  const mountRef = useRef<HTMLDivElement | null>(null)
  const bodyMaterialRef = useRef<THREE.MeshPhysicalMaterial | null>(null)
  const ringMaterialRef = useRef<THREE.MeshBasicMaterial | null>(null)

  useEffect(() => {
    if (bodyMaterialRef.current) {
      bodyMaterialRef.current.color.set(accentHex)
    }
    if (ringMaterialRef.current) {
      ringMaterialRef.current.color.set(accentHex)
    }
  }, [accentHex])

  useEffect(() => {
    // Three.js WebGL 3D Turntable & 360° Interactive Orbit scene disabled
    // ... buildKiaCar3D(carSlug, bodyPaint) ...
  }, [mode, carSlug])
  */

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-3xl border border-[#E2E6EC] bg-gradient-to-b from-white via-[#F9FAFC] to-[#F2F4F8] shadow-3d-card',
        heightClass,
        className,
      )}
    >
      {/* Subtle architectural radial glow tinted gently by selected paint */}
      <div
        className="pointer-events-none absolute inset-0 opacity-75 transition-all duration-500"
        style={{
          background: `radial-gradient(circle at 50% 55%, ${accentHex}18 0%, rgba(255,255,255,0.92) 60%, rgba(242,244,248,0.4) 100%)`,
        }}
      />

      {/* 3D WebGL Canvas commented out
      {webglSupported ? (
        <div ref={mountRef} className="absolute inset-0 h-full w-full" />
      ) : null}
      */}

      {/* Clean Studio Vehicle Showcase */}
      <div className="relative z-10 flex h-full w-full items-center justify-center px-4 py-6">
        <img
          src={carImage}
          alt={carName}
          className="max-h-[88%] w-auto max-w-[92%] object-contain mix-blend-multiply drop-shadow-[0_24px_32px_rgba(5,20,31,0.16)] transition-transform duration-500 hover:scale-[1.02]"
        />
      </div>

      {/* 3D Mode Switcher Pill commented out
      <div className="absolute bottom-3.5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1 rounded-full border border-[#E2E6EC] bg-white/95 p-1 shadow-md backdrop-blur-md">
        <button type="button">Studio 3D View</button>
        <button type="button">360° Interactive WebGL</button>
      </div>
      */}
    </div>
  )
}
