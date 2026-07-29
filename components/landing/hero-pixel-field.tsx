"use client"

import { useEffect, useState } from "react"

import { HeroMagneticField } from "@/components/landing/hero-magnetic-field"
import { PixelCanvas } from "@/components/ui/pixel-canvas"

/**
 * Combined hero atmosphere signature:
 * 1) Magnetic-field contour lines + cyan–violet bloom (pointer-reactive)
 * 2) Pixel canvas glow trail
 * Both pointer-events: none; reduced under prefers-reduced-motion.
 */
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
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 40%, oklch(0.35 0.08 250 / 0.35), transparent 70%)",
          }}
        />
      </div>
    )
  }

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 opacity-55">
        <PixelCanvas
          className="h-full w-full"
          gap={7}
          speed={0.018}
          variant="glow"
          colors={["#22d3ee", "#38bdf8", "#818cf8", "#a78bfa"]}
        />
      </div>
      <HeroMagneticField />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 42%, transparent 0%, transparent 35%, #09090b 90%)",
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#09090b] to-transparent" />
    </div>
  )
}
