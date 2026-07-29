import { cn } from "@/lib/utils"

export function ChapterHero({
  kicker,
  title,
  lead,
  children,
}: {
  kicker?: string
  title: string
  lead?: string
  children?: React.ReactNode
}) {
  return (
    <header className="w-full px-5 pb-12 pt-32 md:px-10 md:pb-16 md:pt-40 lg:px-14 xl:px-20">
      {kicker ? (
        <p className="mb-5 text-[11px] font-semibold tracking-[0.2em] text-[#071009]/45 uppercase">
          {kicker}
        </p>
      ) : null}
      <h1 className="max-w-4xl text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-[#071009] text-balance">
        {title}
      </h1>
      {lead ? (
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#071009]/60 md:text-lg">
          {lead}
        </p>
      ) : null}
      {children}
    </header>
  )
}

export function Prose({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "mx-auto max-w-2xl space-y-5 text-[15px] leading-[1.8] text-[#071009]/65",
        className
      )}
    >
      {children}
    </div>
  )
}

export function Panel({
  children,
  className,
  label,
}: {
  children: React.ReactNode
  className?: string
  label?: string
}) {
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-2xl border border-[#071009]/10 bg-white/50 backdrop-blur-md",
        className
      )}
    >
      {label ? (
        <figcaption className="border-b border-[#071009]/08 px-4 py-2.5 text-[11px] font-semibold tracking-[0.14em] text-[#071009]/45 uppercase">
          {label}
        </figcaption>
      ) : null}
      <div className="p-4 md:p-6">{children}</div>
    </figure>
  )
}
