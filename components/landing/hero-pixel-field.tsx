"use client"

import { useEffect, useState } from "react"

import { PixelCanvas } from "@/components/ui/pixel-canvas"

/**
 * Hero background animation using Componentry PixelCanvas.
 * Pointer-reactive pixel field — sits behind content, never blocks clicks.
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
    return null
  }

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <PixelCanvas
        className="h-full w-full opacity-70"
        gap={7}
        speed={0.018}
        variant="glow"
        colors={["#22d3ee", "#38bdf8", "#818cf8", "#a78bfa"]}
      />
      {/* Soft vignette so pixels dissolve at edges and never overpower type */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 42%, transparent 0%, transparent 35%, #0a1020 88%)",
        }}
      />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0a1020] to-transparent" />
    </div>
  )
}
