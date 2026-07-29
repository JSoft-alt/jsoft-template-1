"use client"

import { useEffect, useState } from "react"

import { HeroMagneticField } from "@/components/landing/hero-magnetic-field"
import { PixelCanvas } from "@/components/ui/pixel-canvas"

/** Water-tinted pixel trail + bathymetric magnetic contours */
export function HeroPixelField() {
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReducedMotion(media.matches)
    update()
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [])

  if (reducedMotion) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 40%, oklch(0.3 0.08 220 / 0.35), transparent 70%)",
        }}
      />
    )
  }

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 opacity-45">
        <PixelCanvas
          className="h-full w-full"
          gap={8}
          speed={0.02}
          variant="glow"
          colors={["#67e8f9", "#2dd4bf", "#38bdf8", "#a5f3fc"]}
        />
      </div>
      <HeroMagneticField />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 42%, transparent 0%, transparent 40%, #061018 92%)",
        }}
      />
    </div>
  )
}
