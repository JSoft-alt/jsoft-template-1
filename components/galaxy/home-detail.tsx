"use client"

import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { Bell, Home, Settings, Wind } from "lucide-react"

import { Portal } from "@/components/ui/portal"
import type { HomeWorld } from "@/lib/galaxy"
import { getRelatedWorlds } from "@/lib/galaxy"
import { cn } from "@/lib/utils"

const tabs = ["Overview", "Activity", "Settings"] as const

export function HomeDetail({ world }: { world: HomeWorld }) {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Overview")
  const [notify, setNotify] = useState(true)
  const [saved, setSaved] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const related = getRelatedWorlds(world.slug)

  return (
    <div className="relative z-10">
      <div className="relative h-[42vh] min-h-[280px] w-full md:h-[52vh]">
        <Image
          src={world.image}
          alt={world.imageAlt}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-[#070b14]/50 to-transparent" />
        <div
          className="absolute inset-0 mix-blend-soft-light opacity-30"
          style={{ backgroundColor: world.accent }}
        />
      </div>

      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="-mt-24 relative rounded-2xl border border-white/10 bg-[#0a101c]/90 p-6 backdrop-blur-xl md:-mt-28 md:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="text-[11px] tracking-[0.16em] text-white/40 uppercase">
                {world.region}
              </p>
              <h1 className="mt-2 text-3xl font-medium tracking-tight text-white md:text-4xl">
                {world.name}
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/50">
                {world.story}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {world.traits.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/55"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex shrink-0 flex-col gap-2 sm:flex-row md:flex-col">
              <button
                type="button"
                onClick={() => setSaved((v) => !v)}
                className={cn(
                  "h-11 rounded-full px-6 text-sm font-medium",
                  saved
                    ? "border border-cyan-300/40 bg-cyan-400/15 text-cyan-50"
                    : "bg-white text-zinc-950"
                )}
              >
                {saved ? "Saved to list" : "Save home"}
              </button>
              <button
                type="button"
                onClick={() => setDrawer(true)}
                className="h-11 rounded-full border border-white/15 px-6 text-sm text-white"
              >
                Room inventory
              </button>
              <Link
                href="/create"
                className="inline-flex h-11 items-center justify-center rounded-full border border-white/15 px-6 text-sm text-white/80"
              >
                Customize layout
              </Link>
            </div>
          </div>

          <div className="mt-8 flex gap-1 border-b border-white/[0.06]">
            {tabs.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={cn(
                  "px-4 py-2.5 text-sm",
                  tab === t
                    ? "border-b-2 border-cyan-300/70 text-white"
                    : "text-white/45 hover:text-white/70"
                )}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="mt-6 min-h-[200px]">
            {tab === "Overview" && (
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  { icon: Home, label: "Elevation", value: world.elevation },
                  { icon: Wind, label: "Climate", value: world.climate },
                  {
                    icon: Bell,
                    label: "Neighbors",
                    value: world.dwellers,
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4"
                  >
                    <stat.icon
                      className="size-4 text-white/40"
                      strokeWidth={1.5}
                    />
                    <p className="mt-3 text-xs text-white/40">{stat.label}</p>
                    <p className="mt-1 text-sm font-medium capitalize text-white">
                      {stat.value}
                    </p>
                  </div>
                ))}
                <p className="sm:col-span-3 text-sm leading-relaxed text-white/50">
                  {world.blurb}
                </p>
              </div>
            )}
            {tab === "Activity" && (
              <ul className="space-y-3 text-sm text-white/55">
                <li className="rounded-xl border border-white/[0.07] px-4 py-3">
                  Path light maintenance scheduled · sample log
                </li>
                <li className="rounded-xl border border-white/[0.07] px-4 py-3">
                  Neighbor lantern left on for late arrival · sample log
                </li>
                <li className="rounded-xl border border-white/[0.07] px-4 py-3">
                  Wind note updated for the north rail · sample log
                </li>
              </ul>
            )}
            {tab === "Settings" && (
              <div className="max-w-md space-y-4">
                <label className="flex items-center justify-between text-sm text-white/70">
                  Storm alerts
                  <button
                    type="button"
                    role="switch"
                    aria-checked={notify}
                    onClick={() => setNotify((v) => !v)}
                    className={cn(
                      "relative h-7 w-12 rounded-full transition-colors",
                      notify ? "bg-cyan-400/80" : "bg-white/15"
                    )}
                  >
                    <span
                      className={cn(
                        "absolute top-0.5 size-6 rounded-full bg-white transition-all",
                        notify ? "left-5" : "left-0.5"
                      )}
                    />
                  </button>
                </label>
                <p className="text-xs text-white/35">
                  Preference stored only in this session.
                </p>
                <Link
                  href="/account"
                  className="inline-flex items-center gap-2 text-sm text-cyan-100/70 hover:text-cyan-100"
                >
                  <Settings className="size-3.5" />
                  Full account settings
                </Link>
              </div>
            )}
          </div>
        </div>

        <section className="py-16 md:py-20">
          <h2 className="text-lg font-medium text-white">Nearby on the map</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {related.map((w) => (
              <Link
                key={w.slug}
                href={`/homes/${w.slug}`}
                className="group overflow-hidden rounded-xl border border-white/[0.08]"
              >
                <div className="relative aspect-[16/10]">
                  <Image
                    src={w.image}
                    alt={w.imageAlt}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="33vw"
                  />
                </div>
                <p className="p-3 text-sm text-white">{w.name}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <Portal>
        <div
          className={cn(
            "fixed inset-0 z-[120] transition",
            drawer ? "pointer-events-auto" : "pointer-events-none"
          )}
          aria-hidden={!drawer}
        >
          <button
            type="button"
            className={cn(
              "absolute inset-0 bg-black/50 transition-opacity",
              drawer ? "opacity-100" : "opacity-0"
            )}
            aria-label="Close inventory"
            onClick={() => setDrawer(false)}
          />
          <aside
            className={cn(
              "absolute right-0 top-0 flex h-full w-full max-w-sm flex-col border-l border-white/10 bg-[#0c1220] transition-transform duration-300",
              drawer ? "translate-x-0" : "translate-x-full"
            )}
          >
            <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-4">
              <p className="text-sm font-medium text-white">Room inventory</p>
              <button
                type="button"
                className="text-sm text-white/50"
                onClick={() => setDrawer(false)}
              >
                Close
              </button>
            </div>
            <ul className="flex-1 space-y-2 overflow-y-auto p-5 text-sm text-white/60">
              {[
                "Main room shell",
                "Sleep alcove",
                "Rail seating",
                "Storage bay",
                "Observation hatch",
              ].map((item) => (
                <li
                  key={item}
                  className="rounded-xl border border-white/[0.07] px-4 py-3"
                >
                  {item}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Portal>
    </div>
  )
}
