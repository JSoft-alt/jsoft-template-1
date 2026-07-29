"use client"

import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import Image from "next/image"
import Link from "next/link"
import { useRef } from "react"

import { HeroPixelField } from "@/components/landing/hero-pixel-field"

/**
 * Artistic asymmetry hero (gpt-taste).
 * Product: Galaxy Home. Magnetic field + pixel signature preserved.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      if (reduce || !root.current) return
      const ctx = gsap.context(() => {
        gsap.fromTo(
          "[data-hero-reveal]",
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.1,
            ease: "power3.out",
          }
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
            className="max-w-xl text-[clamp(2.75rem,5vw,4.25rem)] font-medium leading-[1.05] tracking-tight text-white text-balance"
          >
            A quiet home among the stars
          </h1>
          <p
            data-hero-reveal
            className="mt-6 max-w-md text-base leading-relaxed text-white/55"
          >
            Galaxy Home helps you find a place in the sky, save worlds you like,
            and shape rooms that fit how you sleep, work, and watch the night.
          </p>
          <div
            data-hero-reveal
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <Link
              href="/explore"
              className="btn-dual inline-flex h-12 items-center justify-center rounded-full bg-white px-7 text-sm font-medium text-zinc-950"
            >
              <span className="btn-dual-label">Explore worlds</span>
              <span className="btn-dual-clone" aria-hidden="true">
                Explore worlds
              </span>
            </Link>
            <Link
              href="/create"
              className="inline-flex h-12 items-center justify-center rounded-full border border-white/15 px-7 text-sm font-medium text-white transition-colors hover:border-cyan-200/30 hover:bg-white/[0.04]"
            >
              Shape your home
            </Link>
          </div>
        </div>

        <div data-hero-reveal className="relative lg:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-white/10 sm:aspect-[5/6] lg:ml-auto lg:max-w-md">
            <Image
              src="https://images.unsplash.com/photo-1464802686167-b939a6910659?auto=format&fit=crop&w=1200&q=80"
              alt="Aurora over a dark ridge"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 420px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-[#070b14]/35 to-transparent" />
            <div className="absolute inset-0 bg-cyan-500/10 mix-blend-soft-light" />
            <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6">
              <p className="text-[11px] tracking-[0.18em] text-cyan-100/50 uppercase">
                Featured world
              </p>
              <p className="mt-2 text-xl font-medium text-white">Solstice Ledge</p>
              <p className="mt-1 text-sm text-white/55">
                Northern Arc · aurora climate · 41 km
              </p>
              <Link
                href="/homes/solstice-ledge"
                className="mt-4 inline-flex text-sm font-medium text-cyan-100/90 underline-offset-4 hover:underline"
              >
                Open this home
              </Link>
            </div>
          </div>
          {/* Soft overlapping plate */}
          <div className="pointer-events-none absolute -bottom-4 -left-4 hidden w-40 rounded-2xl border border-white/10 bg-[#0c1220]/90 p-3 backdrop-blur-md sm:block lg:-left-8">
            <p className="text-[10px] text-white/40">Your saves</p>
            <p className="mt-1 text-sm text-white/80">3 worlds · 1 draft room</p>
          </div>
        </div>
      </div>
    </section>
  )
}
