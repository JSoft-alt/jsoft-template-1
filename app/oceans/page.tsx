import type { Metadata } from "next"
import Image from "next/image"

import { DepthZones } from "@/components/atlas/depth-zones"
import { Cite } from "@/components/atlas/cite"
import { ChapterHero, Panel, Prose } from "@/components/atlas/section"
import { SalinityNote } from "@/components/atlas/water-charts"
import { PageMood } from "@/components/layout/page-mood"

export const metadata: Metadata = {
  title: "Oceans",
  description:
    "Ocean coverage, currents, salinity, tides, and depth zones—with NOAA and NASA references.",
}

export default function OceansPage() {
  return (
    <>
      <ChapterHero
        kicker="Chapter"
        title="Oceans"
        lead="The ocean covers most of Earth’s surface, stores heat, moves water and salt in vast currents, and supports layered ecosystems from sunlit waters to deep trenches."
      />
      <div className="relative z-10 space-y-20 px-5 pb-24 md:px-8 md:pb-36">
        <div className="mx-auto max-w-6xl">
          <div className="relative aspect-[2/1] overflow-hidden rounded-2xl border border-[#071009]/10">
            <Image
              src="https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=1600&q=80"
              alt="Open ocean surface"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#102818] via-transparent to-transparent" />
          </div>
          <Prose className="mt-12">
            <p>
              NOAA notes that the ocean covers about 71% of Earth’s surface.
              Much of the deep ocean remains poorly observed compared with land
              and the upper ocean.
            </p>
            <Cite ids={["noaa-ocean-coverage"]} />
            <p>
              Surface currents are driven largely by winds; density differences
              from temperature and salinity help drive deeper circulation.
              Together these systems redistribute heat around the planet.
            </p>
            <Cite ids={["noaa-currents"]} />
          </Prose>
        </div>

        <div className="mx-auto max-w-6xl">
          <h2 className="mb-8 text-2xl font-medium text-[#071009]">Depth zones</h2>
          <DepthZones />
        </div>

        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-medium text-[#071009]">Salinity</h2>
            <p className="mt-4 text-sm leading-relaxed text-[#071009]/55">
              Seawater is salty because dissolved ions from weathered rock and
              other sources accumulate in the ocean. Salinity varies with
              evaporation, precipitation, ice, and river inputs.
            </p>
            <div className="mt-6">
              <SalinityNote />
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-medium text-[#071009]">Tides</h2>
            <p className="mt-4 text-sm leading-relaxed text-[#071009]/55">
              Tides are the periodic rise and fall of sea level caused mainly by
              the gravitational pull of the Moon and Sun, combined with Earth’s
              rotation. Local coast shape strongly changes the observed tide.
            </p>
            <Cite ids={["noaa-tides"]} />
            <Panel className="mt-6" label="Coastal tide idea (schematic)">
              <div className="flex h-24 items-end gap-1">
                {[40, 70, 55, 85, 60, 90, 50, 75].map((h, i) => (
                  <div
                    key={i}
                    className="flex-1 rounded-t bg-[#102818]/45"
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
              <p className="mt-3 text-xs text-[#071009]/40">
                Schematic only—not a station forecast.
              </p>
            </Panel>
          </div>
        </div>
      </div>
      <PageMood mood="cobalt" />
    </>
  )
}
