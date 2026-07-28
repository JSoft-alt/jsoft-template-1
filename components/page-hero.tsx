import { cn } from "@/lib/utils"

type PageHeroProps = {
  eyebrow?: string
  title: string
  description?: string
  className?: string
  children?: React.ReactNode
}

export function PageHero({
  eyebrow,
  title,
  description,
  className,
  children,
}: PageHeroProps) {
  return (
    <header
      className={cn(
        "relative z-10 mx-auto w-full max-w-5xl px-5 pb-12 pt-36 md:px-8 md:pb-16 md:pt-44",
        className
      )}
    >
      {eyebrow ? (
        <p className="mb-6 text-[13px] font-medium uppercase tracking-[0.22em] text-white/40">
          {eyebrow}
        </p>
      ) : null}
      <h1 className="max-w-4xl text-[clamp(2.5rem,5vw,4.25rem)] font-medium leading-[1.05] tracking-tight text-white text-balance">
        {title}
      </h1>
      {description ? (
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/55 md:text-lg">
          {description}
        </p>
      ) : null}
      {children}
    </header>
  )
}
