import { cn } from "@/lib/utils"

const moods = {
  cobalt: "from-transparent via-[#102818]/08 to-[#f4f1ea]",
  moss: "from-transparent via-[#183f24]/10 to-[#f4f1ea]",
  teal: "from-transparent via-[#102818]/08 to-[#f4f1ea]",
  plum: "from-transparent via-[#102818]/06 to-[#f4f1ea]",
  graphite: "from-transparent via-[#071009]/05 to-[#f4f1ea]",
  amber: "from-transparent via-[#ffe779]/15 to-[#f4f1ea]",
  violet: "from-transparent via-[#102818]/06 to-[#f4f1ea]",
} as const

export type PageMood = keyof typeof moods

/** Quiet closing atmosphere — cream field fade */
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
        "pointer-events-none relative z-[1] -mb-px h-32 w-full bg-gradient-to-b md:h-48",
        moods[mood],
        className
      )}
    />
  )
}
