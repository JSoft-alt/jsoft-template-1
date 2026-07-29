"use client"

import Image from "next/image"
import Link from "next/link"
import { useMemo, useState } from "react"

import { CLIMATES, worlds, type Climate } from "@/lib/galaxy"
import { cn } from "@/lib/utils"

export function ExploreMap() {
  const [climate, setClimate] = useState<"all" | Climate>("all")
  const [query, setQuery] = useState("")
  const [saved, setSaved] = useState<string[]>(["solstice-ledge"])

  const list = useMemo(() => {
    return worlds.filter((w) => {
      if (climate !== "all" && w.climate !== climate) return false
      if (
        query &&
        !`${w.name} ${w.region} ${w.blurb}`
          .toLowerCase()
          .includes(query.toLowerCase())
      )
        return false
      return true
    })
  }, [climate, query])

  function toggleSave(slug: string) {
    setSaved((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 md:px-8 md:pb-32">
      <header className="max-w-2xl pb-12 pt-32 md:pb-16 md:pt-40">
        <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] font-medium tracking-tight text-white">
          Explore the sky map
        </h1>
        <p className="mt-4 text-base text-white/50">
          Filter by climate, search by name or region, and save worlds to your
          list. Open any home for rooms, activity, and settings.
        </p>
      </header>

      <div className="flex flex-col gap-4 border-b border-white/[0.07] pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Climate">
          {CLIMATES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setClimate(c.id)}
              aria-pressed={climate === c.id}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-sm",
                climate === c.id
                  ? "bg-white text-zinc-950"
                  : "border border-white/12 text-white/55 hover:border-white/25"
              )}
            >
              {c.label}
            </button>
          ))}
        </div>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search worlds"
          className="h-10 w-full max-w-xs rounded-full border border-white/12 bg-white/[0.04] px-4 text-sm text-white placeholder:text-white/30 outline-none focus:border-cyan-300/40"
        />
      </div>

      {/* Spatial map strip */}
      <div className="relative mt-10 overflow-hidden rounded-2xl border border-white/[0.08]">
        <div className="relative h-48 md:h-64">
          <Image
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1800&q=80"
            alt="Earth limb and atmosphere from orbit"
            fill
            className="object-cover opacity-80"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[#070b14]/50" />
          <div className="absolute inset-0 bg-gradient-to-r from-violet-900/30 via-transparent to-cyan-900/30" />
          {/* Simple spatial pins */}
          {list.slice(0, 5).map((w, i) => (
            <Link
              key={w.slug}
              href={`/homes/${w.slug}`}
              className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
              style={{
                left: `${18 + i * 16}%`,
                top: `${35 + (i % 3) * 15}%`,
              }}
            >
              <span
                className="size-3 rounded-full border-2 border-white/80 shadow-lg"
                style={{ backgroundColor: w.accent }}
              />
              <span className="mt-1 whitespace-nowrap rounded-full bg-black/50 px-2 py-0.5 text-[10px] text-white/90 backdrop-blur-sm">
                {w.name}
              </span>
            </Link>
          ))}
        </div>
        <p className="border-t border-white/[0.06] bg-[#0a101c] px-4 py-2 text-xs text-white/35">
          Sky map · pins match the filtered list below
        </p>
      </div>

      <p className="mt-10 text-sm text-white/40">
        {list.length} world{list.length === 1 ? "" : "s"}
        {saved.length > 0 ? ` · ${saved.length} saved` : ""}
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((w) => {
          const isSaved = saved.includes(w.slug)
          return (
            <article
              key={w.slug}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a101c]"
            >
              <Link
                href={`/homes/${w.slug}`}
                className="relative aspect-[16/11] overflow-hidden"
              >
                <Image
                  src={w.image}
                  alt={w.imageAlt}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-transparent to-transparent" />
                <span className="absolute left-3 top-3 rounded-full bg-black/40 px-2.5 py-1 text-[11px] text-white/80 backdrop-blur-sm">
                  {w.climate}
                </span>
              </Link>
              <div className="flex flex-1 flex-col p-5">
                <Link href={`/homes/${w.slug}`}>
                  <h2 className="text-lg font-medium text-white">{w.name}</h2>
                  <p className="mt-1 text-sm text-white/45">
                    {w.region} · {w.elevation}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-white/50">
                    {w.blurb}
                  </p>
                </Link>
                <div className="mt-auto flex gap-2 pt-5">
                  <Link
                    href={`/homes/${w.slug}`}
                    className="inline-flex h-9 flex-1 items-center justify-center rounded-full bg-white text-sm font-medium text-zinc-950"
                  >
                    Open
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleSave(w.slug)}
                    className={cn(
                      "h-9 rounded-full border px-4 text-sm",
                      isSaved
                        ? "border-cyan-300/40 bg-cyan-400/10 text-cyan-100"
                        : "border-white/15 text-white/60 hover:text-white"
                    )}
                  >
                    {isSaved ? "Saved" : "Save"}
                  </button>
                </div>
              </div>
            </article>
          )
        })}
      </div>

      {list.length === 0 && (
        <p className="py-16 text-center text-sm text-white/45">
          No worlds match. Clear search or pick another climate.
        </p>
      )}
    </div>
  )
}
