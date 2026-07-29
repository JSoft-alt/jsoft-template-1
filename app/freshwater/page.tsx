import type { Metadata } from "next"
import Image from "next/image"

import { AquiferDiagram } from "@/components/atlas/aquifer-diagram"
import { Cite } from "@/components/atlas/cite"
import { ChapterHero, Prose } from "@/components/atlas/section"
import { PageMood } from "@/components/layout/page-mood"

export const metadata: Metadata = {
  title: "Freshwater",
  description:
    "Rivers, lakes, glaciers, aquifers, and watersheds—with USGS sources.",
}

export default function FreshwaterPage() {
  return (
    <>
      <ChapterHero
        kicker="Chapter"
        title="Freshwater"
        lead="Rivers, lakes, wetlands, glaciers, and groundwater form the small share of Earth’s water that is fresh—and the part most people manage day to day."
      />
      <div className="relative z-10 space-y-20 px-5 pb-24 md:px-8 md:pb-36">
        <div className="mx-auto max-w-6xl">
          <div className="relative aspect-[2/1] overflow-hidden rounded-2xl border border-[#071009]/10">
            <Image
              src="https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1600&q=80"
              alt="Mountain lake with clear water"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-[#102818]/30" />
          </div>
          <Prose className="mt-12">
            <p>
              USGS water inventories show freshwater is only a small fraction of
              Earth’s water. Much of that freshwater is frozen in glaciers and
              ice caps or stored as groundwater.
            </p>
            <Cite ids={["usgs-how-much", "usgs-glaciers"]} />
          </Prose>
        </div>

        <div className="mx-auto max-w-6xl">
          <h2 className="mb-4 text-2xl font-medium text-[#071009]">Watersheds</h2>
          <p className="max-w-2xl text-sm leading-relaxed text-[#071009]/55">
            A watershed is land that drains to a common outlet. Rain that falls
            inside the boundary contributes to the same river system—whether it
            runs off quickly or moves slowly underground.
          </p>
          <Cite ids={["usgs-rivers"]} />
          <div className="mt-8 overflow-hidden rounded-2xl border border-teal-200/10 bg-[#08141a] p-6">
            <svg viewBox="0 0 480 200" className="h-auto w-full" aria-hidden="true">
              <path
                d="M40 40 L120 30 L200 50 L280 25 L360 45 L440 35 L420 160 L60 170 Z"
                fill="oklch(0.35 0.05 160 / 0.25)"
                stroke="oklch(0.7 0.08 200 / 0.4)"
              />
              <path
                d="M100 50 Q160 90 200 140"
                fill="none"
                stroke="oklch(0.75 0.1 210)"
                strokeWidth="2"
              />
              <path
                d="M220 55 Q240 100 260 145"
                fill="none"
                stroke="oklch(0.75 0.1 210)"
                strokeWidth="2"
              />
              <path
                d="M200 140 Q280 150 340 130"
                fill="none"
                stroke="oklch(0.7 0.1 220)"
                strokeWidth="3"
              />
              <text x="300" y="125" className="fill-[#102818]/60 text-[11px]">
                Main stem
              </text>
              <text x="70" y="90" className="fill-white/40 text-[10px]">
                Tributaries
              </text>
            </svg>
            <p className="mt-2 text-xs text-[#071009]/40">
              Schematic watershed—not a specific basin map.
            </p>
          </div>
        </div>

        <div className="mx-auto max-w-6xl">
          <h2 className="mb-8 text-2xl font-medium text-[#071009]">
            Groundwater and aquifers
          </h2>
          <AquiferDiagram />
        </div>
      </div>
      <PageMood mood="teal" />
    </>
  )
}
