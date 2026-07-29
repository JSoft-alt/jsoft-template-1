import { cn } from "@/lib/utils"

const moods = {
  cobalt: "from-transparent via-blue-950/40 to-[#0a1628]",
  moss: "from-transparent via-amber-950/35 to-[#12180f]",
  teal: "from-transparent via-teal-950/40 to-[#0a1a1c]",
  plum: "from-transparent via-purple-950/40 to-[#140f1c]",
  graphite: "from-transparent via-zinc-800/30 to-[#101218]",
  amber: "from-transparent via-orange-950/30 to-[#1a140e]",
  violet: "from-transparent via-violet-950/35 to-[#120f1a]",
} as const

export type PageMood = keyof typeof moods

/** Quiet closing atmosphere — not a giant disconnected gradient. */
export function PageMood({
  mood,
  className,
}: {
  mood: PageMood
  className?: string
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none relative z-[1] -mb-px h-48 w-full bg-gradient-to-b md:h-64",
        moods[mood],
        className
      )}
    />
  )
}
