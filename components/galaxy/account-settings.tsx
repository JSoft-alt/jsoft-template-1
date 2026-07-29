"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"

import {
  DemoLineChart,
  DemoProgressRings,
} from "@/components/demo/charts"
import { cn } from "@/lib/utils"

export function AccountSettings() {
  const [tab, setTab] = useState<"profile" | "notifications" | "usage">(
    "profile"
  )
  const [displayName, setDisplayName] = useState("Sky resident")
  const [emailDigests, setEmailDigests] = useState(true)
  const [stormAlerts, setStormAlerts] = useState(true)
  const [saved, setSaved] = useState(false)

  function onSave(e: FormEvent) {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="mx-auto max-w-6xl px-5 pb-28 pt-32 md:px-8 md:pb-36 md:pt-40">
      <h1 className="text-[clamp(2rem,3.5vw,3rem)] font-medium tracking-tight text-white">
        Account
      </h1>
      <p className="mt-3 max-w-lg text-sm text-white/50">
        Profile, alerts, and a small usage chart for this concept product.
        Changes stay in the browser.
      </p>

      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        <nav className="flex gap-2 lg:col-span-3 lg:flex-col" aria-label="Account">
          {(
            [
              { id: "profile" as const, label: "Profile" },
              { id: "notifications" as const, label: "Notifications" },
              { id: "usage" as const, label: "Usage" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={cn(
                "rounded-xl px-4 py-2.5 text-left text-sm",
                tab === item.id
                  ? "bg-white/[0.08] text-white"
                  : "text-white/50 hover:bg-white/[0.04] hover:text-white"
              )}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="rounded-2xl border border-white/[0.08] bg-[#0a101c] p-6 md:p-8 lg:col-span-9">
          {tab === "profile" && (
            <form onSubmit={onSave} className="max-w-md space-y-5">
              <label className="block text-xs text-white/40">
                Display name
                <input
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="mt-1.5 h-11 w-full rounded-xl border border-white/12 bg-white/[0.04] px-3 text-sm text-white"
                />
              </label>
              <label className="block text-xs text-white/40">
                Contact email
                <input
                  type="email"
                  defaultValue="you@example.com"
                  className="mt-1.5 h-11 w-full rounded-xl border border-white/12 bg-white/[0.04] px-3 text-sm text-white"
                />
              </label>
              <button
                type="submit"
                className="h-11 rounded-full bg-white px-6 text-sm font-medium text-zinc-950"
              >
                Save profile
              </button>
              {saved && (
                <p className="text-sm text-cyan-100/80" role="status">
                  Saved for this session.
                </p>
              )}
            </form>
          )}

          {tab === "notifications" && (
            <div className="max-w-md space-y-5">
              <label className="flex items-center justify-between text-sm text-white/70">
                Weekly journal digests
                <Toggle on={emailDigests} onChange={setEmailDigests} />
              </label>
              <label className="flex items-center justify-between text-sm text-white/70">
                Storm alerts on saved homes
                <Toggle on={stormAlerts} onChange={setStormAlerts} />
              </label>
              <p className="text-xs text-white/35">
                Toggles are local UI only in this concept.
              </p>
            </div>
          )}

          {tab === "usage" && (
            <div className="space-y-8">
              <p className="text-sm text-white/45">
                Sample activity for a quiet week of exploring—not real traffic.
              </p>
              <DemoLineChart />
              <DemoProgressRings />
              <Link
                href="/explore"
                className="inline-flex text-sm text-cyan-100/70 hover:text-cyan-100"
              >
                Back to the map
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function Toggle({
  on,
  onChange,
}: {
  on: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className={cn(
        "relative h-7 w-12 rounded-full transition-colors",
        on ? "bg-cyan-400/80" : "bg-white/15"
      )}
    >
      <span
        className={cn(
          "absolute top-0.5 size-6 rounded-full bg-white transition-all",
          on ? "left-5" : "left-0.5"
        )}
      />
    </button>
  )
}
