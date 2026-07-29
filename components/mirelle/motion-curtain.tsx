"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"

/** 8s tabular clock preloader — DESIGN.md motionCurtain */
export function MotionCurtain({ onReady }: { onReady?: () => void }) {
  const curtainRef = useRef<HTMLDivElement>(null)
  const clockRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const curtain = curtainRef.current
    const clock = clockRef.current
    if (!curtain || !clock) return

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const state = { t: 0 }

    if (reduce) {
      gsap.set(curtain, { autoAlpha: 0, pointerEvents: "none" })
      const id = requestAnimationFrame(() => onReady?.())
      return () => cancelAnimationFrame(id)
    }

    const tl = gsap.timeline({
      onComplete: () => onReady?.(),
    })

    tl.to(state, {
      t: 8,
      duration: 8,
      ease: "none",
      onUpdate: () => {
        const n = Math.min(8, Math.floor(state.t))
        clock.textContent = String(n).padStart(4, "0")
      },
    })
      .to(
        curtain,
        {
          yPercent: -100,
          duration: 1.15,
          ease: "expo.inOut",
        },
        "-=0.15"
      )
      .set(curtain, { autoAlpha: 0, pointerEvents: "none" })
      .from(
        "[data-enter]",
        {
          y: 36,
          opacity: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: "power3.out",
        },
        "-=0.55"
      )

    return () => {
      tl.kill()
    }
  }, [onReady])

  return (
    <div
      ref={curtainRef}
      className="motionCurtain fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0c1f12]"
    >
      <p className="mb-4 text-xs tracking-[0.28em] text-white/50 uppercase">
        Water&nbsp;Atlas
      </p>
      <span
        ref={clockRef}
        className="tabular-num text-6xl font-medium tracking-tight text-white md:text-8xl"
      >
        0000
      </span>
      <p className="mt-4 text-sm text-white/40">Motion edit loading</p>
    </div>
  )
}
