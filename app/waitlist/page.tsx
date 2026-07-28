import type { Metadata } from "next"

import { WaitlistForm } from "@/components/landing/waitlist-form"
import { PageHero } from "@/components/page-hero"

export const metadata: Metadata = {
  title: "Waitlist",
  description:
    "Join the JSoft waitlist demo. Client-side validation only — no data is transmitted.",
}

export default function WaitlistPage() {
  return (
    <>
      <PageHero
        eyebrow="Waitlist"
        title="Request early access."
        description="This is a demonstration and template experience. Submissions are validated in the browser, show a loading and success state, and never leave your device."
        className="pb-8 md:pb-10"
      />

      <section className="relative z-10 px-5 pb-28 md:px-8 md:pb-40">
        <div className="mx-auto max-w-xl">
          <div className="mb-6 rounded-xl border border-amber-200/15 bg-amber-400/[0.06] px-4 py-3 text-sm leading-relaxed text-amber-50/70">
            <strong className="font-medium text-amber-50/90">Demo only.</strong>{" "}
            No emails are collected or stored. Customize this form before using
            it in production.
          </div>
          <WaitlistForm />
          <p className="mt-8 text-center text-xs leading-relaxed text-white/30">
            Template waitlist · client-side simulation · nothing transmitted
          </p>
        </div>
      </section>
    </>
  )
}
