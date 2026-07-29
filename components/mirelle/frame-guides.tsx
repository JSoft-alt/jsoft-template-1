/** Structural L-brackets + 15%/85% guides — full-bleed, no page border */
export function FrameGuides() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-40"
      aria-hidden="true"
    >
      <div className="absolute top-0 bottom-0 left-[15%] w-px bg-[#071009]/08" />
      <div className="absolute top-0 bottom-0 left-[85%] w-px bg-[#071009]/08" />
      <Corner className="top-5 left-5" />
      <Corner className="top-5 right-5 rotate-90" />
      <Corner className="bottom-5 left-5 -rotate-90" />
      <Corner className="right-5 bottom-5 rotate-180" />
    </div>
  )
}

function Corner({ className }: { className?: string }) {
  return (
    <div className={`absolute size-8 ${className ?? ""}`}>
      <div className="absolute top-0 left-0 h-px w-8 bg-[#071009]/30" />
      <div className="absolute top-0 left-0 h-8 w-px bg-[#071009]/30" />
    </div>
  )
}
