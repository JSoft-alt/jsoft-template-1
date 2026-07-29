"use client"

import { useCallback, useState } from "react"

import { SiteFooter } from "@/components/landing/site-footer"
import { SiteNav } from "@/components/landing/site-nav"
import { AuraCanvas } from "@/components/mirelle/aura-canvas"
import { FrameGuides } from "@/components/mirelle/frame-guides"
import { MotionCurtain } from "@/components/mirelle/motion-curtain"

/** Full-bleed shell — Mirelle field + cream surface, no outer border frame */
export function SiteShell({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false)
  const onReady = useCallback(() => setReady(true), [])

  return (
    <div className="relative min-h-svh w-full max-w-none overflow-x-hidden bg-[#102818]">
      <AuraCanvas />
      <div
        className="mirelle-dot-grid pointer-events-none fixed inset-0 z-[1] opacity-70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed inset-0 z-[1] bg-[radial-gradient(ellipse_at_top,_rgba(200,230,160,0.08),_transparent_55%)]"
        aria-hidden="true"
      />
      <FrameGuides />
      <MotionCurtain onReady={onReady} />

      <SiteNav ready={ready} />
      <main
        className="atlas-surface relative z-10 min-h-svh w-full"
        data-shell-ready={ready ? "true" : "false"}
      >
        {children}
      </main>
      <SiteFooter />
    </div>
  )
}
