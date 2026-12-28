export default function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#09090B]"
    >
      {/* Electric Emerald Orb */}
      <div
        className="animate-orb-1 absolute -top-[18%] -left-[12%] h-[520px] w-[520px] rounded-full opacity-30 blur-[130px] md:h-[680px] md:w-[680px]"
        style={{
          background:
            'radial-gradient(circle, rgba(16,185,129,0.75) 0%, rgba(16,185,129,0.18) 55%, transparent 75%)',
        }}
      />

      {/* Cyan Orb */}
      <div
        className="animate-orb-2 absolute top-[28%] -right-[14%] h-[480px] w-[480px] rounded-full opacity-25 blur-[130px] md:h-[640px] md:w-[640px]"
        style={{
          background:
            'radial-gradient(circle, rgba(6,182,212,0.72) 0%, rgba(6,182,212,0.15) 55%, transparent 75%)',
        }}
      />

      {/* Deep Slate / Emerald Lower Orb */}
      <div
        className="animate-orb-3 absolute -bottom-[18%] left-[22%] h-[460px] w-[580px] rounded-full opacity-25 blur-[140px] md:h-[600px] md:w-[760px]"
        style={{
          background:
            'radial-gradient(circle, rgba(15,23,42,0.95) 0%, rgba(16,185,129,0.32) 45%, transparent 75%)',
        }}
      />

      {/* Subtle Architectural Grid Overlay */}
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Top Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#09090B]/30 via-transparent to-[#09090B]/80" />
    </div>
  );
}
