import type { Metadata } from "next"
import Image from "next/image"

import { Cite } from "@/components/atlas/cite"
import { ChapterHero, Panel, Prose } from "@/components/atlas/section"
import { SeaLevelChart } from "@/components/atlas/water-charts"
import { PageMood } from "@/components/layout/page-mood"

export const metadata: Metadata = {
  title: "Water and climate",
  description:
    "Sea level, ocean heat, and the changing water cycle—with NASA and NOAA references.",
}

export default function ClimatePage() {
  return (
    <>
      <ChapterHero
        kicker="Chapter"
        title="Water and climate"
        lead="The ocean stores heat. Ice and snow store freshwater. Precipitation patterns shift as the atmosphere warms. These links are measured, monitored, and regionally uneven."
      />
      <div className="relative z-10 space-y-20 px-5 pb-24 md:px-8 md:pb-36">
        <div className="mx-auto max-w-6xl">
          <div className="relative aspect-[2/1] overflow-hidden rounded-2xl border border-[#071009]/10">
            <Image
              src="https://images.unsplash.com/photo-1483347756197-71ef80e95f73?auto=format&fit=crop&w=1600&q=80"
              alt="Icebergs in cold water"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-[#102818]/40" />
          </div>
          <Prose className="mt-12">
            <p>
              NASA tracks global mean sea level using satellites and supporting
              observations. The long-term record shows rising sea level, with
              contributions from thermal expansion of seawater and added water
              from land ice.
            </p>
            <Cite ids={["nasa-sea-level"]} />
            <p>
              The ocean also absorbs large amounts of heat. Ocean heat content
              is a key climate indicator because water’s heat capacity is high
              compared with the atmosphere.
            </p>
            <Cite ids={["nasa-ocean-heat"]} />
          </Prose>
        </div>

        <div className="mx-auto max-w-6xl">
          <h2 className="mb-4 text-2xl font-medium text-[#071009]">
            Sea level change (demo interaction)
          </h2>
          <Panel>
            <SeaLevelChart />
          </Panel>
          <p className="mt-4 max-w-2xl text-sm text-[#071009]/50">
            Regional sea-level change can differ from the global mean because of
            currents, land motion, and gravity changes. Always check local
            assessments for planning.
          </p>
        </div>

        <div className="mx-auto max-w-3xl space-y-6">
          <h2 className="text-2xl font-medium text-[#071009]">Extremes</h2>
          <p className="text-sm leading-relaxed text-[#071009]/55">
            A warmer atmosphere can hold more water vapor, which influences heavy
            precipitation potential. Drought risk depends on precipitation,
            temperature, soils, snowpack, and human water use. NOAA’s Drought.gov
            consolidates U.S. drought monitoring products.
          </p>
          <Cite ids={["noaa-drought", "epa-water-cycle"]} />
        </div>
      </div>
      <PageMood mood="graphite" />
    </>
  )
}
