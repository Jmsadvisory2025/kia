import * as THREE from 'three'
import type { KiaBodyStyle3D } from '@/data/cars'

interface ModelSpec {
  plateLabel: string
  length: number
  width: number
  hoodHeight: number
  roofHeight: number
  wheelRadius: number
  wheelBaseHalf: number
  rearOverhang: 'fastback' | 'boxy' | 'suv' | 'mpv'
  hasRoofRails: boolean
  hasContrastRoof: boolean
  drlStyle: 'starmap' | 'vertical' | 'pixel' | 'amber' | 'evbar' | 'boomerang'
  caliperColor: number
  isEV: boolean
}

const MODEL_SPECS: Record<KiaBodyStyle3D, ModelSpec> = {
  seltos: {
    plateLabel: 'KIA SELTOS',
    length: 4.36,
    width: 1.8,
    hoodHeight: 0.78,
    roofHeight: 1.38,
    wheelRadius: 0.42,
    wheelBaseHalf: 1.34,
    rearOverhang: 'suv',
    hasRoofRails: true,
    hasContrastRoof: true,
    drlStyle: 'starmap',
    caliperColor: 0xbb162b,
    isEV: false,
  },
  sonet: {
    plateLabel: 'KIA SONET',
    length: 3.99,
    width: 1.76,
    hoodHeight: 0.76,
    roofHeight: 1.36,
    wheelRadius: 0.4,
    wheelBaseHalf: 1.24,
    rearOverhang: 'suv',
    hasRoofRails: true,
    hasContrastRoof: true,
    drlStyle: 'boomerang',
    caliperColor: 0xbb162b,
    isEV: false,
  },
  syros: {
    plateLabel: 'KIA SYROS',
    length: 4.02,
    width: 1.82,
    hoodHeight: 0.84,
    roofHeight: 1.46,
    wheelRadius: 0.41,
    wheelBaseHalf: 1.28,
    rearOverhang: 'boxy',
    hasRoofRails: true,
    hasContrastRoof: false,
    drlStyle: 'vertical',
    caliperColor: 0xbb162b,
    isEV: false,
  },
  carens: {
    plateLabel: 'KIA CARENS',
    length: 4.54,
    width: 1.8,
    hoodHeight: 0.76,
    roofHeight: 1.42,
    wheelRadius: 0.41,
    wheelBaseHalf: 1.44,
    rearOverhang: 'mpv',
    hasRoofRails: true,
    hasContrastRoof: false,
    drlStyle: 'starmap',
    caliperColor: 0x52606d,
    isEV: false,
  },
  'carens-clavis': {
    plateLabel: 'KIA CLAVIS',
    length: 4.55,
    width: 1.82,
    hoodHeight: 0.82,
    roofHeight: 1.44,
    wheelRadius: 0.42,
    wheelBaseHalf: 1.45,
    rearOverhang: 'mpv',
    hasRoofRails: true,
    hasContrastRoof: true,
    drlStyle: 'vertical',
    caliperColor: 0xbb162b,
    isEV: false,
  },
  'carens-clavis-ev': {
    plateLabel: 'CLAVIS EV',
    length: 4.55,
    width: 1.82,
    hoodHeight: 0.82,
    roofHeight: 1.44,
    wheelRadius: 0.42,
    wheelBaseHalf: 1.45,
    rearOverhang: 'mpv',
    hasRoofRails: true,
    hasContrastRoof: true,
    drlStyle: 'evbar',
    caliperColor: 0x3b82f6,
    isEV: true,
  },
  carnival: {
    plateLabel: 'KIA CARNIVAL',
    length: 5.15,
    width: 1.98,
    hoodHeight: 0.82,
    roofHeight: 1.5,
    wheelRadius: 0.44,
    wheelBaseHalf: 1.66,
    rearOverhang: 'mpv',
    hasRoofRails: true,
    hasContrastRoof: false,
    drlStyle: 'amber',
    caliperColor: 0x52606d,
    isEV: false,
  },
  ev6: {
    plateLabel: 'KIA EV6',
    length: 4.68,
    width: 1.88,
    hoodHeight: 0.66,
    roofHeight: 1.24,
    wheelRadius: 0.43,
    wheelBaseHalf: 1.52,
    rearOverhang: 'fastback',
    hasRoofRails: false,
    hasContrastRoof: true,
    drlStyle: 'evbar',
    caliperColor: 0xbb162b,
    isEV: true,
  },
  ev9: {
    plateLabel: 'KIA EV9',
    length: 5.01,
    width: 1.98,
    hoodHeight: 0.92,
    roofHeight: 1.54,
    wheelRadius: 0.46,
    wheelBaseHalf: 1.62,
    rearOverhang: 'boxy',
    hasRoofRails: true,
    hasContrastRoof: true,
    drlStyle: 'pixel',
    caliperColor: 0x3b82f6,
    isEV: true,
  },
}

function createTextTexture(
  text: string,
  bg: string,
  fg: string,
  fontPx = 44,
  width = 320,
  height = 80,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')
  if (ctx) {
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, width, height)
    ctx.fillStyle = fg
    ctx.font = `700 ${fontPx}px Outfit, system-ui, sans-serif`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(text, width / 2, height / 2 + 2)
  }
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

export function buildKiaCar3D(
  slug: string,
  bodyPaint: THREE.MeshPhysicalMaterial,
): { carGroup: THREE.Group; wheels: THREE.Group[] } {
  const key = (slug in MODEL_SPECS ? slug : 'seltos') as KiaBodyStyle3D
  const spec = MODEL_SPECS[key]

  const carGroup = new THREE.Group()
  const wheels: THREE.Group[] = []

  const halfL = spec.length / 2
  const bodyDepth = spec.width - 0.16

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x0b1a26,
    metalness: 0.25,
    roughness: 0.05,
    clearcoat: 1.0,
    transparent: true,
    opacity: 0.88,
  })

  const darkTrimMat = new THREE.MeshStandardMaterial({
    color: 0x101820,
    metalness: 0.35,
    roughness: 0.48,
  })

  const chromeMat = new THREE.MeshStandardMaterial({
    color: 0xe6ebf0,
    metalness: 0.9,
    roughness: 0.16,
  })

  const ledWhiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff })
  const ledIceBlueMat = new THREE.MeshBasicMaterial({ color: 0xbfe6ff })
  const ledAmberMat = new THREE.MeshBasicMaterial({ color: 0xffb347 })
  const ledRedMat = new THREE.MeshBasicMaterial({ color: 0xe61c34 })

  // 1. Model-specific extruded body profile (+X is front, -X is rear)
  const profile = new THREE.Shape()
  profile.moveTo(-halfL + 0.08, 0.0)
  profile.lineTo(halfL - 0.05, 0.0)

  if (spec.rearOverhang === 'fastback') {
    profile.quadraticCurveTo(halfL + 0.12, 0.16, halfL, spec.hoodHeight)
    profile.quadraticCurveTo(halfL - 0.35, spec.hoodHeight + 0.1, 0.58, spec.hoodHeight + 0.14)
    profile.lineTo(-0.08, spec.roofHeight)
    profile.quadraticCurveTo(-0.9, spec.roofHeight + 0.04, -halfL + 0.2, spec.hoodHeight + 0.24)
    profile.lineTo(-halfL - 0.06, spec.hoodHeight + 0.05)
    profile.quadraticCurveTo(-halfL - 0.08, 0.25, -halfL + 0.08, 0.0)
  } else if (spec.rearOverhang === 'boxy') {
    profile.quadraticCurveTo(halfL + 0.1, 0.16, halfL + 0.04, spec.hoodHeight)
    profile.lineTo(halfL - 0.12, spec.hoodHeight + 0.08)
    profile.lineTo(halfL - 0.95, spec.hoodHeight + 0.1)
    profile.lineTo(halfL - 1.48, spec.roofHeight)
    profile.lineTo(-halfL + 0.24, spec.roofHeight)
    profile.lineTo(-halfL + 0.04, spec.hoodHeight + 0.18)
    profile.lineTo(-halfL, 0.25)
    profile.quadraticCurveTo(-halfL, 0.05, -halfL + 0.08, 0.0)
  } else if (spec.rearOverhang === 'mpv') {
    profile.quadraticCurveTo(halfL + 0.12, 0.16, halfL + 0.04, spec.hoodHeight)
    profile.quadraticCurveTo(halfL - 0.25, spec.hoodHeight + 0.08, halfL - 0.9, spec.hoodHeight + 0.12)
    profile.lineTo(halfL - 1.48, spec.roofHeight)
    profile.lineTo(-halfL + 0.32, spec.roofHeight - 0.02)
    profile.lineTo(-halfL + 0.05, spec.hoodHeight + 0.05)
    profile.quadraticCurveTo(-halfL - 0.04, 0.22, -halfL + 0.08, 0.0)
  } else {
    // SUV (Seltos, Sonet)
    profile.quadraticCurveTo(halfL + 0.14, 0.16, halfL + 0.05, spec.hoodHeight)
    profile.quadraticCurveTo(halfL - 0.24, spec.hoodHeight + 0.12, halfL - 0.92, spec.hoodHeight + 0.14)
    profile.lineTo(halfL - 1.52, spec.roofHeight)
    profile.quadraticCurveTo(-0.35, spec.roofHeight + 0.04, -halfL + 0.45, spec.roofHeight - 0.05)
    profile.lineTo(-halfL + 0.05, spec.hoodHeight - 0.05)
    profile.quadraticCurveTo(-halfL - 0.06, 0.28, -halfL + 0.08, 0.0)
  }

  const extrudeSettings: THREE.ExtrudeGeometryOptions = {
    depth: bodyDepth,
    bevelEnabled: true,
    bevelThickness: 0.11,
    bevelSize: 0.08,
    bevelSegments: 5,
  }

  const lowerBodyGeo = new THREE.ExtrudeGeometry(profile, extrudeSettings)
  lowerBodyGeo.translate(0, 0, -bodyDepth / 2)
  const lowerBody = new THREE.Mesh(lowerBodyGeo, bodyPaint)
  lowerBody.castShadow = true
  carGroup.add(lowerBody)

  // 2. Cabin Window Greenhouse
  const cabinLen = spec.rearOverhang === 'fastback' ? spec.length * 0.48 : spec.length * 0.58
  const cabinHeight = spec.roofHeight - spec.hoodHeight - 0.06
  const cabinGeo = new THREE.BoxGeometry(cabinLen, Math.max(0.32, cabinHeight), bodyDepth - 0.04)
  const cabin = new THREE.Mesh(cabinGeo, glassMat)
  cabin.position.set(-0.28, spec.hoodHeight + cabinHeight / 2 + 0.04, 0)
  carGroup.add(cabin)

  // Contrast or body-matched Roof Cap + Panoramic Sunroof Glass
  const roofCap = new THREE.Mesh(
    new THREE.BoxGeometry(cabinLen - 0.06, 0.055, bodyDepth - 0.08),
    spec.hasContrastRoof ? darkTrimMat : bodyPaint,
  )
  roofCap.position.set(-0.32, spec.roofHeight + 0.015, 0)
  carGroup.add(roofCap)

  const sunroofPanel = new THREE.Mesh(
    new THREE.BoxGeometry(cabinLen * 0.56, 0.02, bodyDepth * 0.62),
    glassMat,
  )
  sunroofPanel.position.set(-0.28, spec.roofHeight + 0.042, 0)
  carGroup.add(sunroofPanel)

  // Roof Rails
  if (spec.hasRoofRails) {
    const railGeo = new THREE.BoxGeometry(cabinLen * 0.72, 0.035, 0.045)
    const railL = new THREE.Mesh(railGeo, chromeMat)
    railL.position.set(-0.32, spec.roofHeight + 0.055, bodyDepth * 0.4)
    const railR = railL.clone()
    railR.position.z = -bodyDepth * 0.4
    carGroup.add(railL, railR)
  }

  // Side Wing Mirrors
  const mirrorGeo = new THREE.BoxGeometry(0.14, 0.09, 0.18)
  const mirrorL = new THREE.Mesh(mirrorGeo, darkTrimMat)
  mirrorL.position.set(halfL - 1.25, spec.hoodHeight + 0.14, bodyDepth / 2 + 0.12)
  const mirrorR = mirrorL.clone()
  mirrorR.position.z = -(bodyDepth / 2 + 0.12)
  carGroup.add(mirrorL, mirrorR)

  // Lower Body Cladding & Silver Skid Plates
  const skirt = new THREE.Mesh(
    new THREE.BoxGeometry(spec.length - 0.12, 0.16, spec.width - 0.02),
    darkTrimMat,
  )
  skirt.position.set(0, 0.02, 0)
  carGroup.add(skirt)

  const frontSkid = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.12, bodyDepth * 0.62),
    chromeMat,
  )
  frontSkid.position.set(halfL + 0.04, 0.04, 0)
  const rearSkid = frontSkid.clone()
  rearSkid.position.x = -halfL - 0.02
  carGroup.add(frontSkid, rearSkid)

  // 3. Signature Front Grille & Kia Lighting
  const frontX = halfL + 0.08
  if (!spec.isEV) {
    const tigerGrille = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, 0.24, bodyDepth * 0.66),
      darkTrimMat,
    )
    tigerGrille.position.set(frontX - 0.02, spec.hoodHeight * 0.56, 0)
    carGroup.add(tigerGrille)
  } else {
    const sealedNose = new THREE.Mesh(
      new THREE.BoxGeometry(0.04, 0.22, bodyDepth * 0.66),
      bodyPaint,
    )
    sealedNose.position.set(frontX - 0.01, spec.hoodHeight * 0.56, 0)
    carGroup.add(sealedNose)
  }

  if (spec.drlStyle === 'vertical') {
    const vBladeL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.28, 0.07), ledWhiteMat)
    vBladeL.position.set(frontX, spec.hoodHeight * 0.68, bodyDepth * 0.42)
    const vBladeR = vBladeL.clone()
    vBladeR.position.z = -bodyDepth * 0.42
    carGroup.add(vBladeL, vBladeR)
  } else if (spec.drlStyle === 'pixel') {
    for (let row = 0; row < 3; row++) {
      for (let col = -3; col <= 3; col++) {
        if (col === 0) continue
        const dot = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.035, 0.045), ledIceBlueMat)
        dot.position.set(frontX, spec.hoodHeight * 0.5 + row * 0.065, col * 0.13)
        carGroup.add(dot)
      }
    }
  } else if (spec.drlStyle === 'amber') {
    const amberBarL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.24, 0.07), ledAmberMat)
    amberBarL.position.set(frontX, spec.hoodHeight * 0.64, bodyDepth * 0.42)
    const amberBarR = amberBarL.clone()
    amberBarR.position.z = -bodyDepth * 0.42
    const topStrip = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.04, bodyDepth * 0.84), ledAmberMat)
    topStrip.position.set(frontX, spec.hoodHeight * 0.8, 0)
    carGroup.add(amberBarL, amberBarR, topStrip)
  } else if (spec.drlStyle === 'evbar') {
    const evBar = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.045, bodyDepth * 0.86), ledIceBlueMat)
    evBar.position.set(frontX, spec.hoodHeight * 0.74, 0)
    carGroup.add(evBar)
  } else {
    const starmapBar = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.045, bodyDepth * 0.86), ledWhiteMat)
    starmapBar.position.set(frontX, spec.hoodHeight * 0.74, 0)
    carGroup.add(starmapBar)
  }

  // Headlight pods
  const headL = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.14, 0.26), ledWhiteMat)
  headL.position.set(frontX - 0.01, spec.hoodHeight * 0.62, bodyDepth * 0.36)
  const headR = headL.clone()
  headR.position.z = -bodyDepth * 0.36
  carGroup.add(headL, headR)

  // Rear Connected LED Tailbar
  const rearBar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.065, bodyDepth * 0.88), ledRedMat)
  rearBar.position.set(-halfL - 0.04, spec.hoodHeight * 0.86, 0)
  carGroup.add(rearBar)

  // 4. KIA Chrome Emblem & Model Nameplates
  const kiaLogoTex = createTextTexture('K I Λ', '#05141F', '#FFFFFF', 46, 220, 72)
  const plateTex = createTextTexture(spec.plateLabel, '#FFFFFF', '#05141F', 38, 340, 84)

  const badgeMat = new THREE.MeshBasicMaterial({ map: kiaLogoTex })
  const plateMat = new THREE.MeshBasicMaterial({ map: plateTex })

  const frontBadge = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.1), badgeMat)
  frontBadge.position.set(frontX + 0.02, spec.hoodHeight * 0.9, 0)
  frontBadge.rotation.y = Math.PI / 2
  carGroup.add(frontBadge)

  const frontPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.12), plateMat)
  frontPlate.position.set(frontX + 0.02, 0.26, 0)
  frontPlate.rotation.y = Math.PI / 2
  carGroup.add(frontPlate)

  const rearPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.12), plateMat)
  rearPlate.position.set(-halfL - 0.05, 0.36, 0)
  rearPlate.rotation.y = -Math.PI / 2
  carGroup.add(rearPlate)

  // 5. Four Detailed Metallic Alloy Wheels + Brake Calipers
  const wheelZ = spec.width / 2 - 0.04
  const wheelCoords: [number, number, number][] = [
    [spec.wheelBaseHalf, 0.02, wheelZ],
    [spec.wheelBaseHalf, 0.02, -wheelZ],
    [-spec.wheelBaseHalf, 0.02, wheelZ],
    [-spec.wheelBaseHalf, 0.02, -wheelZ],
  ]

  const tireGeo = new THREE.CylinderGeometry(spec.wheelRadius, spec.wheelRadius, 0.25, 32)
  tireGeo.rotateX(Math.PI / 2)
  const rimGeo = new THREE.CylinderGeometry(spec.wheelRadius * 0.66, spec.wheelRadius * 0.66, 0.26, 24)
  rimGeo.rotateX(Math.PI / 2)
  const hubGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.275, 16)
  hubGeo.rotateX(Math.PI / 2)

  const caliperMat = new THREE.MeshStandardMaterial({
    color: spec.caliperColor,
    metalness: 0.45,
    roughness: 0.3,
  })

  wheelCoords.forEach(([wx, wy, wz]) => {
    const wGroup = new THREE.Group()
    wGroup.position.set(wx, wy, wz)
    const tire = new THREE.Mesh(tireGeo, darkTrimMat)
    tire.castShadow = true
    const rim = new THREE.Mesh(rimGeo, chromeMat)
    const hub = new THREE.Mesh(hubGeo, darkTrimMat)
    const caliper = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.19, 0.12), caliperMat)
    caliper.position.set(-0.08, 0.06, wz > 0 ? 0.07 : -0.07)
    wGroup.add(tire, rim, hub, caliper)
    carGroup.add(wGroup)
    wheels.push(wGroup)
  })

  return { carGroup, wheels }
}
