"use client"

import { useId, useState, type FormEvent } from "react"
import { Check, Loader2 } from "lucide-react"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

type FormState = "idle" | "loading" | "success"

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

export function WaitlistForm() {
  const emailId = useId()
  const errorId = useId()
  const successId = useId()

  const [email, setEmail] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [state, setState] = useState<FormState>("idle")

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    event.stopPropagation()

    const form = event.currentTarget
    const formData = new FormData(form)
    const raw = String(formData.get("email") ?? email).trim()

    if (!raw) {
      setError("Enter your work email to join the waitlist.")
      return
    }
    if (!isValidEmail(raw)) {
      setError("That email does not look valid. Check the format and try again.")
      return
    }

    setEmail(raw)
    setError(null)
    setState("loading")

    // Fake network latency — no data is sent anywhere
    await new Promise((resolve) => setTimeout(resolve, 1100))

    setState("success")
  }

  if (state === "success") {
    return (
      <div
        id={successId}
        role="status"
        aria-live="polite"
        className="glass-panel relative overflow-hidden rounded-2xl border border-cyan-200/[0.12] p-8 md:p-12"
      >
        <div className="glass-highlight absolute inset-0" />
        <div className="relative z-10 flex flex-col items-start gap-5">
          <span className="inline-flex size-12 items-center justify-center rounded-full bg-white text-zinc-950">
            <Check className="size-5" strokeWidth={2.25} aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-2xl font-medium tracking-tight text-white md:text-3xl">
              You are on the list.
            </h3>
            <p className="mt-3 max-w-md text-base leading-relaxed text-white/55">
              We will reach out at{" "}
              <span className="text-white/85">{email.trim()}</span> when early
              access opens. No spam — just a quiet invitation when it is ready.
            </p>
          </div>
          <p className="font-mono text-xs tracking-wide text-white/30">
            Confirmation is local only · nothing was transmitted
          </p>
        </div>
      </div>
    )
  }

  return (
    <form
      onSubmit={onSubmit}
      method="post"
      action="#"
      noValidate
      className="glass-panel relative overflow-hidden rounded-2xl border border-cyan-200/[0.12] p-8 md:p-12"
      aria-busy={state === "loading"}
    >
      <div className="glass-highlight absolute inset-0" />
      <div className="relative z-10">
        <Label htmlFor={emailId} className="text-sm font-medium text-white/80">
          Work email
        </Label>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row">
          <Input
            id={emailId}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@company.com"
            value={email}
            disabled={state === "loading"}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? errorId : undefined}
            onChange={(e) => {
              setEmail(e.target.value)
              if (error) setError(null)
            }}
            className={cn(
              "h-12 flex-1 rounded-full border-white/10 bg-white/[0.04] px-5 text-base text-white placeholder:text-white/30 focus-visible:border-white/25 focus-visible:ring-white/15 md:text-base",
              error && "border-red-400/50 focus-visible:border-red-400/60"
            )}
          />
          <button
            type="submit"
            disabled={state === "loading"}
            className={cn(
              "btn-dual inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-white px-8 text-sm font-medium text-zinc-950 transition-opacity hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-70"
            )}
          >
            {state === "loading" ? (
              <span className="inline-flex items-center gap-2">
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                Joining…
              </span>
            ) : (
              <>
                <span className="btn-dual-label">Request access</span>
                <span className="btn-dual-clone" aria-hidden="true">
                  Request access
                </span>
              </>
            )}
          </button>
        </div>
        {error ? (
          <p id={errorId} role="alert" className="mt-3 text-sm text-red-300/90">
            {error}
          </p>
        ) : (
          <p className="mt-3 text-sm text-white/35">
            Early access is limited. We will only use this to invite you.
          </p>
        )}
      </div>
    </form>
  )
}

export function WaitlistSection() {
  return (
    <section id="waitlist" className="relative z-10 section-pad px-5 md:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center md:mb-16">
          <h2 className="mx-auto max-w-3xl text-[clamp(2.25rem,5vw,4rem)] font-medium leading-[1.05] tracking-tight text-white text-balance">
            Join the waitlist.
          </h2>
          <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-white/50 md:text-lg">
            JSoft is in private preparation. Leave your email for early access
            when we open the doors.
          </p>
        </div>
        <WaitlistForm />
      </div>
    </section>
  )
}
