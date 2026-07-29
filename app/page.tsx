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

      <section className="relative z-10 w-full px-5 py-24 md:px-10 md:py-36 lg:px-14 xl:px-20">
        <div className="grid w-full gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-medium tracking-tight text-white">
              Most water is ocean; little is easily usable freshwater
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/50">
              USGS inventories show oceans hold the vast majority of Earth’s
              water. Freshwater is a small share, and much of it is locked in ice
              and deep groundwater.
            </p>
            <Cite ids={["usgs-how-much"]} />
          </div>
          <WaterShareChart />
        </div>
      </section>

      <section className="relative z-10 w-full px-5 pb-24 md:px-10 md:pb-36 lg:px-14 xl:px-20">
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
      </section>

      {/* Full-bleed bottom feature — no card border */}
      <section className="relative z-10 w-full pb-0">
        <div className="relative min-h-[42vh] w-full overflow-hidden md:min-h-[52vh]">
          <Image
            src="https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=2400&q=80"
            alt="Calm lake reflecting sky and clouds"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#061018] via-[#061018]/75 to-[#061018]/20" />
          <div className="absolute inset-0 flex items-center px-5 py-16 md:px-10 lg:px-14 xl:px-20">
            <div className="max-w-lg">
              <p className="text-base leading-relaxed text-white/85 md:text-lg">
                The water cycle is powered mainly by the Sun and gravity. It has
                no true beginning or end—only pathways and storage times.
              </p>
              <Cite ids={["usgs-water-cycle", "nasa-water-cycle"]} />
            </div>
          </div>
        </div>
      </section>

      <PageMood mood="cobalt" />
    </>
  )
}
