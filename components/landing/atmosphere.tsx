export function Atmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[#0a1020]" />

      {/* Restrained indigo / violet / cyan depth — not colorful blobs */}
      <div
        className="absolute left-1/2 top-[-14%] h-[72vh] w-[88vw] -translate-x-1/2 rounded-full opacity-80"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.34 0.1 262 / 0.42) 0%, oklch(0.28 0.08 250 / 0.18) 42%, transparent 70%)",
          filter: "blur(44px)",
        }}
      />
      <div
        className="absolute bottom-[-12%] right-[-10%] h-[52vh] w-[52vw] rounded-full opacity-55"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.32 0.09 215 / 0.32) 0%, transparent 72%)",
          filter: "blur(64px)",
        }}
      />
      <div
        className="absolute bottom-[8%] left-[-12%] h-[40vh] w-[40vw] rounded-full opacity-40"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.3 0.1 285 / 0.22) 0%, transparent 70%)",
          filter: "blur(70px)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-[48vh]"
        style={{
          background:
            "linear-gradient(to bottom, transparent, #0a1020 0%, #0a1020 80%, transparent)",
          maskImage:
            "linear-gradient(to bottom, transparent, black 0%, black 80%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent, black 0%, black 80%, transparent)",
          opacity: 0.6,
        }}
      />

      {/* Editorial axis with a cool indigo wash */}
      <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-indigo-300/[0.09] to-transparent" />

      <div className="noise-overlay absolute inset-0" />
    </div>
  )
}
