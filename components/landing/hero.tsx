"use client"

import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import Image from "next/image"
import Link from "next/link"
import { useRef } from "react"

import { Cite } from "@/components/atlas/cite"
import { HeroPixelField } from "@/components/landing/hero-pixel-field"

/** Full-viewport hero — edge-to-edge, no framed shell */
export function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      if (reduce || !root.current) return
      const ctx = gsap.context(() => {
        gsap.fromTo(
          "[data-hero-reveal]",
          { opacity: 0, y: 26 },
          { opacity: 1, y: 0, duration: 0.95, stagger: 0.09, ease: "power3.out" }
        )
      }, root)
      return () => ctx.revert()
    },
    { scope: root }
  )

  return (
    <section
      ref={root}
      id="top"
      className="relative z-20 flex min-h-svh w-full items-end overflow-hidden md:items-center"
    >
      {/* Full-bleed photographic layer — no border / rounded frame */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=2400&q=80"
          alt=""
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#061018]/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#061018] via-[#061018]/75 to-[#061018]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061018] via-transparent to-[#061018]/50" />
        <div className="absolute inset-0 bg-cyan-600/10 mix-blend-soft-light" />
      </div>

      <HeroPixelField />

      <div className="relative z-20 flex min-h-svh w-full flex-col justify-end px-5 pb-16 pt-28 md:justify-center md:px-10 md:pb-24 md:pt-32 lg:px-14 xl:px-20">
        <div className="w-full max-w-3xl">
          <h1
            data-hero-reveal
            className="text-[clamp(2.75rem,6vw,5rem)] font-medium leading-[1.04] tracking-tight text-white text-balance"
          >
            Earth’s water, mapped as a system
          </h1>
          <p
            data-hero-reveal
            className="mt-6 max-w-lg text-base leading-relaxed text-white/60 md:text-lg"
          >
            Water Atlas is an educational guide to the water cycle, oceans,
            freshwater, climate links, and how people use water—built with cited
            sources and interactive diagrams.
          </p>
          <div
            data-hero-reveal
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <Link
              href="/cycle"
              className="btn-dual inline-flex h-12 items-center justify-center rounded-full bg-white px-7 text-sm font-medium text-zinc-950"
            >
              <span className="btn-dual-label">Start with the cycle</span>
              <span className="btn-dual-clone" aria-hidden="true">
                Start with the cycle
              </span>
            </Link>
            <Link
              href="/library"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/20 bg-white/5 px-7 text-sm text-white backdrop-blur-sm hover:border-cyan-200/35 hover:bg-white/10"
            >
              Open the library
            </Link>
          </div>
          <div data-hero-reveal className="mt-12 border-t border-white/10 pt-6">
            <p className="text-[11px] tracking-[0.16em] text-cyan-100/55 uppercase">
              About 71% of Earth’s surface
            </p>
            <p className="mt-2 text-lg text-white">is ocean</p>
            <Cite ids={["noaa-ocean-coverage"]} />
          </div>
        </div>
      </div>
    </section>
  )
}
