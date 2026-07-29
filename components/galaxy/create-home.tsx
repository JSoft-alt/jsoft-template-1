"use client"

import { useState, type FormEvent } from "react"
import Image from "next/image"
import Link from "next/link"
import { Check } from "lucide-react"

import { worlds } from "@/lib/galaxy"
import { cn } from "@/lib/utils"

const steps = ["Shell", "Light", "View", "Review"] as const

export function CreateHome() {
  const [step, setStep] = useState(0)
  const [shell, setShell] = useState("timber")
  const [light, setLight] = useState("warm")
  const [view, setView] = useState(worlds[0]!.slug)
  const [name, setName] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState(false)

  const viewWorld = worlds.find((w) => w.slug === view) ?? worlds[0]!

  function next() {
    setError(null)
    if (step === 3) return
    if (step === 2 && !view) {
      setError("Pick a view world.")
      return
    }
    setStep((s) => s + 1)
  }

  function finish(e: FormEvent) {
    e.preventDefault()
    if (!name.trim()) {
      setError("Name your home before saving the draft.")
      return
    }
    setError(null)
    setDone(true)
  }

  if (done) {
    return (
      <div className="mx-auto max-w-lg px-5 py-32 text-center md:px-8">
        <span className="inline-flex size-12 items-center justify-center rounded-full bg-white text-zinc-950">
          <Check className="size-5" />
        </span>
        <h1 className="mt-6 text-2xl font-medium text-white">Draft saved</h1>
        <p className="mt-3 text-sm text-white/50">
          “{name.trim()}” uses a {shell} shell, {light} light, and a view toward{" "}
          {viewWorld.name}. Stored only in this session.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href={`/homes/${viewWorld.slug}`}
            className="inline-flex h-11 items-center justify-center rounded-full bg-white px-6 text-sm font-medium text-zinc-950"
          >
            Open that world
          </Link>
          <button
            type="button"
            className="h-11 rounded-full border border-white/15 px-6 text-sm text-white"
            onClick={() => {
              setDone(false)
              setStep(0)
              setName("")
            }}
          >
            Start another draft
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-28 pt-32 md:grid-cols-12 md:px-8 md:pb-36 md:pt-40">
      <div className="md:col-span-5">
        <h1 className="text-[clamp(2rem,3.5vw,3rem)] font-medium tracking-tight text-white">
          Shape your home
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-white/50">
          Four short steps. You are drafting a layout, not signing a lease.
        </p>
        <ol className="mt-10 space-y-2">
          {steps.map((label, i) => (
            <li
              key={label}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm",
                i === step
                  ? "bg-white/[0.06] text-white"
                  : i < step
                    ? "text-cyan-100/60"
                    : "text-white/35"
              )}
            >
              <span className="font-mono text-xs">{i + 1}</span>
              {label}
            </li>
          ))}
        </ol>
      </div>

      <form onSubmit={finish} className="md:col-span-7" noValidate>
        <div className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a101c]">
          <div className="relative h-40 border-b border-white/[0.06]">
            <Image
              src={viewWorld.image}
              alt={viewWorld.imageAlt}
              fill
              className="object-cover opacity-90"
              sizes="600px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a101c] to-transparent" />
            <p className="absolute bottom-3 left-4 text-xs text-white/70">
              Preview view · {viewWorld.name}
            </p>
          </div>

          <div className="space-y-6 p-6 md:p-8">
            {step === 0 && (
              <div>
                <p className="text-xs text-white/40">Shell material</p>
                <div className="mt-3 grid gap-2 sm:grid-cols-3">
                  {[
                    { id: "timber", label: "Timber" },
                    { id: "stone", label: "Stone" },
                    { id: "glass", label: "Glass" },
                  ].map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setShell(s.id)}
                      className={cn(
                        "rounded-xl border px-4 py-4 text-sm",
                        shell === s.id
                          ? "border-cyan-300/40 bg-cyan-400/10 text-white"
                          : "border-white/10 text-white/55"
                      )}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 1 && (
              <div>
                <p className="text-xs text-white/40">Interior light</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[
                    { id: "warm", label: "Warm lamp" },
                    { id: "cool", label: "Cool day" },
                    { id: "dim", label: "Dim for stars" },
                  ].map((l) => (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => setLight(l.id)}
                      className={cn(
                        "rounded-full border px-4 py-2 text-sm",
                        light === l.id
                          ? "border-white bg-white text-zinc-950"
                          : "border-white/12 text-white/60"
                      )}
                    >
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <p className="text-xs text-white/40">Primary view</p>
                <div className="mt-3 space-y-2">
                  {worlds.slice(0, 4).map((w) => (
                    <button
                      key={w.slug}
                      type="button"
                      onClick={() => setView(w.slug)}
                      className={cn(
                        "flex w-full items-center gap-3 rounded-xl border px-3 py-3 text-left",
                        view === w.slug
                          ? "border-cyan-300/35 bg-cyan-400/10"
                          : "border-white/10"
                      )}
                    >
                      <span
                        className="size-10 shrink-0 rounded-lg bg-cover bg-center"
                        style={{ backgroundImage: `url(${w.image})` }}
                      />
                      <span>
                        <span className="block text-sm text-white">{w.name}</span>
                        <span className="text-xs text-white/40">{w.region}</span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <label className="block text-xs text-white/40">
                  Home name
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={cn(
                      "mt-1.5 h-11 w-full rounded-xl border bg-white/[0.04] px-3 text-sm text-white",
                      error ? "border-red-400/50" : "border-white/12"
                    )}
                    placeholder="e.g. North rail room"
                  />
                </label>
                <ul className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 text-sm text-white/55">
                  <li>Shell: {shell}</li>
                  <li>Light: {light}</li>
                  <li>View: {viewWorld.name}</li>
                </ul>
              </div>
            )}

            {error && (
              <p className="text-sm text-red-300/90" role="alert">
                {error}
              </p>
            )}

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                disabled={step === 0}
                onClick={() => {
                  setError(null)
                  setStep((s) => Math.max(0, s - 1))
                }}
                className="h-11 rounded-full border border-white/15 px-5 text-sm text-white disabled:opacity-30"
              >
                Back
              </button>
              {step < 3 ? (
                <button
                  type="button"
                  onClick={next}
                  className="h-11 rounded-full bg-white px-5 text-sm font-medium text-zinc-950"
                >
                  Continue
                </button>
              ) : (
                <button
                  type="submit"
                  className="h-11 rounded-full bg-white px-5 text-sm font-medium text-zinc-950"
                >
                  Save draft
                </button>
              )}
            </div>
          </div>
        </div>
      </form>
    </div>
  )
}
