"use client"

import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import Image from "next/image"
import Link from "next/link"
import { useRef } from "react"

import { Cite } from "@/components/atlas/cite"
import { HeroPixelField } from "@/components/landing/hero-pixel-field"

/** Artistic asymmetry hero — Water Atlas home */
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
      className="relative z-20 flex min-h-svh items-center overflow-hidden px-5 pb-24 pt-28 md:px-8 md:pb-32 md:pt-32"
    >
      <HeroPixelField />

      <div className="relative z-20 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h1
            data-hero-reveal
            className="max-w-xl text-[clamp(2.5rem,5vw,4rem)] font-medium leading-[1.06] tracking-tight text-white text-balance"
          >
            Earth’s water, mapped as a system
          </h1>
          <p
            data-hero-reveal
            className="mt-6 max-w-md text-base leading-relaxed text-white/55"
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
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/15 px-7 text-sm text-white hover:border-cyan-200/30"
            >
              Open the library
            </Link>
          </div>
        </div>

        <div data-hero-reveal className="lg:col-span-6">
          <div className="relative aspect-[5/6] overflow-hidden rounded-[1.75rem] border border-cyan-200/15 lg:ml-auto lg:max-w-md">
            <Image
              src="https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=1200&q=80"
              alt="Deep blue ocean surface with gentle waves"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 420px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#061018] via-[#061018]/40 to-transparent" />
            <div className="absolute inset-0 bg-cyan-600/15 mix-blend-soft-light" />
            <div className="absolute bottom-0 p-6">
              <p className="text-[11px] tracking-[0.16em] text-cyan-100/50 uppercase">
                About 71% of Earth’s surface
              </p>
              <p className="mt-2 text-lg text-white">is ocean</p>
              <Cite ids={["noaa-ocean-coverage"]} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
