import { cn } from "@/lib/utils"

export function DemoFrame({
  label,
  children,
  className,
  bodyClassName,
}: {
  label: string
  children: React.ReactNode
  className?: string
  bodyClassName?: string
}) {
  return (
    <figure
      className={cn(
        "overflow-hidden rounded-2xl border border-indigo-200/[0.1] bg-[#0c1424]",
        className
      )}
    >
      <figcaption className="flex items-center justify-between gap-3 border-b border-white/[0.06] px-4 py-2.5">
        <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-white/40">
          {label}
        </span>
        <span className="font-mono text-[10px] text-cyan-200/40">Demo UI</span>
      </figcaption>
      <div className={cn("p-4 md:p-6", bodyClassName)}>{children}</div>
    </figure>
  )
}

export function DemoBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-white/50">
      {children}
    </span>
  )
}
