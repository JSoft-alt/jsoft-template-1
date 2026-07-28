/**
 * Editorial product visual — pure HTML/CSS, no stock photography.
 * Represents the JSoft workspace: think → design → handoff → release.
 */
export function WorkspaceVisual() {
  return (
    <div
      className="glass-panel relative overflow-hidden rounded-2xl border border-indigo-200/[0.1]"
      aria-hidden="true"
    >
      <div className="glass-highlight absolute inset-0 z-10" />

      <div className="relative z-10 grid gap-px bg-indigo-300/[0.07] lg:grid-cols-12">
        {/* Sidebar rail */}
        <aside className="hidden bg-[#0d1629] p-5 lg:col-span-3 lg:block lg:min-h-[420px]">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/30">
            Workspace
          </p>
          <ul className="mt-6 space-y-1">
            {[
              { label: "Product brief", active: true },
              { label: "Interface map", active: false },
              { label: "Engineering", active: false },
              { label: "Release train", active: false },
            ].map((item) => (
              <li
                key={item.label}
                className={`rounded-lg px-3 py-2.5 text-sm ${
                  item.active
                    ? "bg-white/[0.06] text-white"
                    : "text-white/40"
                }`}
              >
                {item.label}
              </li>
            ))}
          </ul>
          <div className="mt-10 rounded-xl border border-cyan-200/10 bg-cyan-400/[0.04] p-4">
            <p className="text-[11px] uppercase tracking-[0.16em] text-cyan-100/40">
              Thread
            </p>
            <p className="mt-2 text-xs leading-relaxed text-white/50">
              Intent stays attached to every artifact in the flow.
            </p>
          </div>
        </aside>

        {/* Main canvas */}
        <div className="bg-[#10182c] p-5 sm:p-7 lg:col-span-6 lg:min-h-[420px]">
          <div className="flex items-center justify-between gap-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/30">
              Active system
            </p>
            <span className="rounded-full border border-indigo-200/15 px-2.5 py-1 text-[10px] font-medium tracking-wide text-indigo-100/50">
              Live draft
            </span>
          </div>

          <div className="mt-6 space-y-3">
            <div className="h-3 w-2/3 rounded-full bg-white/[0.08]" />
            <div className="h-3 w-1/2 rounded-full bg-white/[0.05]" />
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {[
              { h: "h-24", label: "Think" },
              { h: "h-32", label: "Design" },
              { h: "h-28", label: "Build" },
            ].map((card) => (
              <div
                key={card.label}
                className={`${card.h} flex flex-col justify-between rounded-xl border border-white/[0.06] bg-[#0d1629]/80 p-3`}
              >
                <span className="text-[10px] uppercase tracking-[0.14em] text-white/30">
                  {card.label}
                </span>
                <div className="space-y-1.5">
                  <div className="h-1.5 w-full rounded-full bg-gradient-to-r from-cyan-300/50 to-violet-300/40" />
                  <div className="h-1.5 w-3/4 rounded-full bg-white/[0.06]" />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 overflow-hidden rounded-xl border border-white/[0.06] bg-[#0a1224]">
            <div className="flex items-center gap-2 border-b border-white/[0.05] px-3 py-2">
              <span className="size-1.5 rounded-full bg-cyan-300/60" />
              <span className="font-mono text-[10px] text-white/35">
                handoff.diff
              </span>
            </div>
            <div className="space-y-1.5 p-3 font-mono text-[11px] leading-relaxed">
              <p className="text-emerald-300/70">+ export function ReleaseGate</p>
              <p className="text-white/35">  accepts: Spec · Review · Rollout</p>
              <p className="text-rose-300/50">- // orphaned status meeting</p>
            </div>
          </div>
        </div>

        {/* Right inspector */}
        <div className="bg-[#0d1629] p-5 lg:col-span-3 lg:min-h-[420px]">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/30">
            Clarity
          </p>
          <ol className="mt-6 space-y-4">
            {[
              { step: "01", title: "Problem frame", meta: "Locked" },
              { step: "02", title: "Interface contract", meta: "In review" },
              { step: "03", title: "Ship narrative", meta: "Queued" },
            ].map((row) => (
              <li key={row.step} className="flex gap-3">
                <span className="font-mono text-xs text-cyan-200/40">
                  {row.step}
                </span>
                <div>
                  <p className="text-sm text-white/80">{row.title}</p>
                  <p className="mt-0.5 text-xs text-white/35">{row.meta}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-10 h-24 rounded-xl border border-violet-300/10 bg-gradient-to-br from-indigo-500/10 via-transparent to-cyan-400/10" />
        </div>
      </div>
    </div>
  )
}
