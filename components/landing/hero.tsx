"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import Image from "next/image"
import Link from "next/link"
import { Icon } from "@iconify/react"

import { Cite } from "@/components/atlas/cite"

/** Full-viewport hero — Mirelle typography + editorial media */
export function Hero() {
  const root = useRef<HTMLElement>(null)
  const typeRef = useRef<HTMLDivElement>(null)
  const mediaRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce || !root.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-hero-reveal]",
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.95,
          stagger: 0.08,
          ease: "power3.out",
          delay: 0.15,
        }
      )
    }, root)

    const host = root.current
    const onMove = (e: MouseEvent) => {
      const rect = host.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2
      if (mediaRef.current) {
        gsap.to(mediaRef.current, {
          rotationY: x * 8,
          rotationX: -y * 6,
          duration: 0.6,
          ease: "power2.out",
          overwrite: "auto",
          transformPerspective: 1000,
        })
      }
      if (typeRef.current) {
        gsap.to(typeRef.current, {
          x: -x * 14,
          y: y * 10,
          duration: 0.6,
          ease: "power2.out",
          overwrite: "auto",
        })
      }
    }
    host.addEventListener("mousemove", onMove)

    return () => {
      host.removeEventListener("mousemove", onMove)
      ctx.revert()
    }
  }, [])

  return (
    <section
      ref={root}
      id="top"
      className="relative z-20 flex min-h-svh w-full flex-col overflow-hidden bg-[#f4f1ea]"
    >
      {/* Giant display type — mix-blend */}
      <div
        ref={typeRef}
        className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center mix-blend-multiply"
      >
        <h1 className="max-w-[95%] text-center font-extralight leading-[0.8] tracking-tight text-[#071009] select-none">
          <span className="block text-[clamp(3.5rem,14vw,14rem)]">Water</span>
          <span className="studio-gradient-text block text-[clamp(3.5rem,14vw,14rem)] italic">
            Atlas
          </span>
        </h1>
      </div>

      <div className="relative z-20 flex min-h-svh w-full flex-col justify-between px-5 pt-28 pb-10 md:px-10 md:pt-32 md:pb-14 lg:px-14 xl:px-20">
        <div data-hero-reveal data-enter className="max-w-md">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-[#071009]/45 uppercase">
            Motion&nbsp;Edit · Educational
          </p>
          <p className="mt-3 text-sm font-medium leading-relaxed text-[#071009]/75">
            Earth’s water, mapped as a system—cycle, oceans, freshwater,
            climate, people, and science.
          </p>
        </div>

        <div className="relative z-20 grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5" data-hero-reveal>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/cycle"
                className="btn-dual inline-flex h-12 items-center justify-center rounded-full bg-[#102818] px-7 text-sm font-semibold text-white"
              >
                <span className="btn-dual-label">Start with the&nbsp;cycle</span>
                <span className="btn-dual-clone" aria-hidden="true">
                  Start with the&nbsp;cycle
                </span>
              </Link>
              <Link
                href="/library"
                className="inline-flex h-12 items-center justify-center rounded-full border border-[#071009]/15 bg-white/50 px-7 text-sm font-semibold text-[#071009] backdrop-blur-md"
              >
                Open the&nbsp;library
              </Link>
            </div>
            <div className="mt-8 border-t border-[#071009]/10 pt-5">
              <p className="text-[11px] tracking-[0.16em] text-[#071009]/45 uppercase">
                About 71% of Earth’s surface
              </p>
              <p className="mt-1 text-lg font-semibold text-[#071009]">
                is&nbsp;ocean
              </p>
              <Cite ids={["noaa-ocean-coverage"]} />
            </div>
          </div>

          <div className="lg:col-span-7" data-hero-reveal>
            <div
              ref={mediaRef}
              className="relative ml-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl border border-white/40 shadow-2xl md:aspect-[5/6]"
              style={{ transformStyle: "preserve-3d" }}
            >
              <Image
                src="https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=1200&q=80"
                alt="Deep blue ocean surface with gentle waves"
                fill
                priority
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                sizes="(max-width: 768px) 100vw, 420px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#102818]/50 to-transparent" />
              <div className="absolute top-4 left-4 flex items-center gap-2 rounded-full border border-white/30 bg-white/25 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                Look&nbsp;01
                <Icon icon="solar:play-circle-linear" className="size-4" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
