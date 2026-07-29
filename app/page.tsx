import Image from "next/image"
import Link from "next/link"

import { Cite } from "@/components/atlas/cite"
import { WaterShareChart } from "@/components/atlas/water-charts"
import { Hero } from "@/components/landing/hero"
import { PageMood } from "@/components/layout/page-mood"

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

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="relative z-10 px-5 py-24 md:px-8 md:py-36">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-medium tracking-tight text-white">
                Most water is ocean; little is easily usable freshwater
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-white/50">
                USGS inventories show oceans hold the vast majority of Earth’s
                water. Freshwater is a small share, and much of it is locked in
                ice and deep groundwater.
              </p>
              <Cite ids={["usgs-how-much"]} />
            </div>
            <WaterShareChart />
          </div>
        </div>
      </section>

      <section className="relative z-10 px-5 pb-24 md:px-8 md:pb-36">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-medium tracking-tight text-white">
            Chapters
          </h2>
          <ol className="mt-12 divide-y divide-white/[0.07] border-y border-white/[0.07]">
            {paths.map((p, i) => (
              <li key={p.href}>
                <Link
                  href={p.href}
                  className="group flex flex-col gap-2 py-7 sm:flex-row sm:items-baseline sm:gap-10"
                >
                  <span className="w-8 font-mono text-xs text-white/30">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex-1">
                    <p className="text-lg font-medium text-white group-hover:text-cyan-50">
                      {p.title}
                    </p>
                    <p className="mt-1 max-w-xl text-sm text-white/45">{p.body}</p>
                  </div>
                  <span className="text-sm text-white/30 group-hover:text-white/60">
                    Open
                  </span>
                </Link>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap gap-4 text-sm">
            <Link href="/library" className="text-cyan-100/70 hover:underline">
              Reference library
            </Link>
            <Link href="/about" className="text-white/45 hover:text-white">
              About & methods
            </Link>
          </div>
        </div>
      </section>

      <section className="relative z-10 px-5 pb-28 md:px-8 md:pb-40">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-cyan-200/10">
          <div className="relative aspect-[21/9] min-h-[200px]">
            <Image
              src="https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=1800&q=80"
              alt="Calm lake reflecting sky and clouds"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#061018] via-[#061018]/70 to-transparent" />
            <div className="absolute inset-0 flex items-center p-8 md:p-12">
              <div className="max-w-md">
                <p className="text-sm text-white/80">
                  The water cycle is powered mainly by the Sun and gravity. It
                  has no true beginning or end—only pathways and storage times.
                </p>
                <Cite ids={["usgs-water-cycle", "nasa-water-cycle"]} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <PageMood mood="cobalt" />
    </>
  )
}
