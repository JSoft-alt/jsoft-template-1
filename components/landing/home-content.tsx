"use client"

import { useEffect, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Image from "next/image"
import Link from "next/link"
import { Icon } from "@iconify/react"

import { Cite } from "@/components/atlas/cite"
import { WaterShareChart } from "@/components/atlas/water-charts"
import { Hero } from "@/components/landing/hero"
import { cn } from "@/lib/utils"

gsap.registerPlugin(ScrollTrigger)

const paths = [
  {
    href: "/cycle",
    title: "The water cycle",
    body: "How water moves between ocean, air, land, ice, and underground stores.",
  },
  {
    href: "/oceans",
    title: "Oceans",
    body: "Currents, salinity, depth zones, tides, and the ocean’s climate role.",
  },
  {
    href: "/freshwater",
    title: "Freshwater",
    body: "Rivers, lakes, glaciers, aquifers, and watersheds at human scale.",
  },
  {
    href: "/climate",
    title: "Water and climate",
    body: "Sea level, heat storage, extremes, and how the cycle is shifting.",
  },
  {
    href: "/people",
    title: "Water and people",
    body: "Drinking water, sanitation, agriculture, cities, and access.",
  },
  {
    href: "/science",
    title: "Science of water",
    body: "Molecules, phases, density, and surface tension—drawn simply.",
  },
]

const TABS = ["All", "Systems", "Climate", "People"] as const

export function HomeContent() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("All")

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) return

    const ctx = gsap.context(() => {
      gsap.from("[data-season-word]", {
        y: 24,
        opacity: 0,
        duration: 0.7,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "[data-season]",
          start: "top 75%",
        },
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <>
      <Hero />

      <section
        data-season
        className="relative z-10 border-t border-[#071009]/10 px-5 py-20 md:px-10 md:py-28 lg:px-14 xl:px-20"
      >
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#071009]/45 uppercase">
              Season&nbsp;motion&nbsp;edit
            </p>
            <h2 className="mt-5 text-3xl font-semibold leading-[1.15] tracking-tight text-[#071009] md:text-4xl">
              {"A quieter way to read the planet."
                .split(" ")
                .map((word, i) => (
                  <span
                    key={`${word}-${i}`}
                    data-season-word
                    className="mr-[0.3em] inline-block"
                  >
                    {word}
                  </span>
                ))}
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-[#071009]/60">
              Most water is ocean; little is easily usable freshwater. USGS
              inventories show oceans hold the vast majority of Earth’s water.
            </p>
            <Cite ids={["usgs-how-much"]} />
          </div>
          <div className="lg:col-span-7">
            <div className="relative z-20 overflow-hidden rounded-3xl border border-white/40 bg-white/40 p-4 shadow-2xl backdrop-blur-md md:p-6">
              <WaterShareChart />
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 border-t border-[#071009]/10 px-5 py-16 md:px-10 md:py-24 lg:px-14 xl:px-20">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#071009]/45 uppercase">
              Capsule&nbsp;board
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#071009] md:text-3xl">
              Boarded&nbsp;chapters
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {TABS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                  tab === t
                    ? "capsule-tab-active text-[#071009]"
                    : "border border-[#071009]/12 bg-white/40 text-[#071009]/65 backdrop-blur-md"
                )}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {paths.map((p, i) => (
            <Link
              key={p.href}
              href={p.href}
              className="group overflow-hidden rounded-2xl border border-[#071009]/10 bg-white/40 backdrop-blur-md"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#102818]/10">
                <Image
                  src={
                    i % 2 === 0
                      ? "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=800&q=80"
                      : "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=800&q=80"
                  }
                  alt=""
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes="33vw"
                />
                <div className="absolute top-3 left-3 rounded-full border border-white/30 bg-white/25 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-md">
                  {String(i + 1).padStart(2, "0")}
                </div>
              </div>
              <div className="px-4 py-4">
                <p className="text-sm font-semibold text-[#071009]">{p.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#071009]/50">
                  {p.body}
                </p>
                <p className="mt-3 flex items-center gap-1 text-xs font-semibold text-[#102818]">
                  Open
                  <Icon icon="solar:arrow-right-linear" className="size-3.5" />
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="relative z-10 w-full">
        <div className="relative min-h-[42vh] w-full overflow-hidden md:min-h-[52vh]">
          <Image
            src="https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=2400&q=80"
            alt="Calm lake reflecting sky and clouds"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[#102818]/55" />
          <div className="absolute inset-0 flex items-center px-5 py-16 md:px-10 lg:px-14 xl:px-20">
            <div className="max-w-lg">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-white/50 uppercase">
                Cycle&nbsp;note
              </p>
              <p className="mt-4 text-base leading-relaxed text-white/90 md:text-lg">
                The water cycle is powered mainly by the Sun and gravity. It has
                no true beginning or end—only pathways and storage times.
              </p>
              <div className="mt-3 [&_a]:text-white/80 [&_p]:text-white/55">
                <Cite ids={["usgs-water-cycle", "nasa-water-cycle"]} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
