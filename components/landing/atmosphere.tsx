/** Fluid, scientific night-water atmosphere */
export function Atmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[#061018]" />
      <div
        className="absolute left-1/2 top-[-18%] h-[75vh] w-[95vw] -translate-x-1/2 opacity-90"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.32 0.09 230 / 0.45) 0%, oklch(0.22 0.06 220 / 0.2) 45%, transparent 70%)",
          filter: "blur(42px)",
        }}
      />
      <div
        className="absolute bottom-[-8%] right-[-12%] h-[50vh] w-[55vw] opacity-45"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.4 0.08 200 / 0.28) 0%, transparent 65%)",
          filter: "blur(64px)",
        }}
      />
      <div
        className="absolute bottom-[8%] left-[-8%] h-[38vh] w-[40vw] opacity-30"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.45 0.08 30 / 0.12) 0%, transparent 70%)",
          filter: "blur(70px)",
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-[48vh]"
        style={{
          background:
            "linear-gradient(to bottom, transparent, #061018 0%, #061018 80%, transparent)",
          maskImage:
            "linear-gradient(to bottom, transparent, black 0%, black 80%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent, black 0%, black 80%, transparent)",
          opacity: 0.8,
        }}
      />
      <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-cyan-200/[0.07] to-transparent" />
      <div className="noise-overlay absolute inset-0" />
    </div>
  )
}
