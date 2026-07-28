const capabilities = [
  "Interface contracts",
  "Living specs",
  "Branch context",
  "Review rituals",
  "Release trains",
  "Change narratives",
  "Design tokens",
  "Staging gates",
  "Traceable decisions",
  "Calm ops",
]

export function CapabilitiesMarquee() {
  const loop = [...capabilities, ...capabilities]

  return (
    <section
      className="relative z-10 overflow-hidden border-y border-indigo-200/[0.08] py-8 md:py-10"
      aria-label="Platform capabilities"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0a1020] to-transparent md:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0a1020] to-transparent md:w-28" />

      <div className="marquee-track flex w-max items-center gap-10 md:gap-14">
        {loop.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center gap-10 text-sm font-medium tracking-tight text-white/40 md:gap-14 md:text-base"
          >
            <span>{item}</span>
            <span
              aria-hidden="true"
              className="inline-block size-1 rounded-full bg-white/20"
            />
          </span>
        ))}
      </div>
    </section>
  )
}
