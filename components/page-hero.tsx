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
        "relative z-10 w-full px-5 pb-12 pt-36 md:px-10 md:pb-16 md:pt-44 lg:px-14 xl:px-20",
        className
      )}
    >
      {eyebrow ? (
        <p className="mb-6 text-[11px] font-semibold tracking-[0.22em] text-[#071009]/45 uppercase">
          {eyebrow}
        </p>
      ) : null}
      <h1 className="max-w-4xl text-[clamp(2.5rem,5vw,4.25rem)] font-semibold leading-[1.05] tracking-tight text-[#071009] text-balance">
        {title}
      </h1>
      {description ? (
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#071009]/60 md:text-lg">
          {description}
        </p>
      ) : null}
      {children}
    </header>
  )
}
