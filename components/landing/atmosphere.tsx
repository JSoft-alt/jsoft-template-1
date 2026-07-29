/** Space-dusk atmosphere for Galaxy Home */
export function Atmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[#070b14]" />
      <div
        className="absolute left-1/2 top-[-20%] h-[80vh] w-[100vw] -translate-x-1/2 opacity-80"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.28 0.1 265 / 0.55) 0%, oklch(0.2 0.06 250 / 0.2) 45%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute bottom-[-5%] right-[-15%] h-[50vh] w-[60vw] opacity-50"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.35 0.1 200 / 0.25) 0%, transparent 65%)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="absolute bottom-[10%] left-[-10%] h-[40vh] w-[45vw] opacity-40"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.4 0.12 350 / 0.18) 0%, transparent 70%)",
          filter: "blur(70px)",
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-[45vh]"
        style={{
          background:
            "linear-gradient(to bottom, transparent, #070b14 0%, #070b14 80%, transparent)",
          maskImage:
            "linear-gradient(to bottom, transparent, black 0%, black 80%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent, black 0%, black 80%, transparent)",
          opacity: 0.75,
        }}
      />
      <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-cyan-200/[0.06] to-transparent" />
      <div className="noise-overlay absolute inset-0" />
    </div>
  )
}
