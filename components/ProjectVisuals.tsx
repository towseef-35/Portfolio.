function VisualLabel({ name }: { name: string }) {
  return (
    <div className="flex items-center justify-between gap-3 font-mono text-[10px] tracking-[0.16em] text-white/70 uppercase">
      <span>{name}</span>
      <span className="rounded-full border border-white/15 px-2 py-1 text-glow">Concept visual</span>
    </div>
  );
}

export function SecureScanVisual() {
  return (
    <div className="mock relative flex h-full min-h-[320px] flex-col overflow-hidden bg-[#070b14] p-5 sm:p-6" aria-hidden>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(79,140,255,0.16),transparent_58%)]" />
      <VisualLabel name="SecureScan" />
      <div className="relative mx-auto mt-6 grid h-36 w-36 place-items-center">
        <span className="absolute inset-0 rounded-full border border-glow/30" />
        <span className="absolute inset-4 rounded-full border border-white/10" />
        <span className="absolute inset-9 rounded-full border border-accent/50" />
        <span className="scan-sweep absolute inset-0 rounded-full" />
        <span className="h-2 w-2 rounded-full bg-glow" />
      </div>
      <ul className="relative mt-auto space-y-2 pt-6">
        {["Repository scanning", "Vulnerability detection", "VAPT reporting"].map((item) => (
          <li
            key={item}
            className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-ink"
          >
            <span>{item}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-glow" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PerveVisual() {
  const tiles = ["Employees", "Attendance", "Resources", "Visibility"];

  return (
    <div className="mock flex h-full min-h-[320px] flex-col bg-[#0c121c] p-5 sm:p-6" aria-hidden>
      <VisualLabel name="PERVE" />
      <div className="mt-5 grid grid-cols-2 gap-2">
        {tiles.map((tile) => (
          <div key={tile} className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <p className="text-xs text-muted">{tile}</p>
            <svg viewBox="0 0 80 28" className="mt-3 h-7 w-full text-glow" fill="none" stroke="currentColor">
              <path d="M2 20c8-12 12-2 20-8s10 6 18-2 12 4 18-6 12 2 20 4" strokeWidth="1.5" />
            </svg>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-xl border border-white/10 p-3">
        <p className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">Workforce</p>
        <div className="mt-3 flex gap-2">
          {["A", "B", "C", "D", "E"].map((mark) => (
            <span
              key={mark}
              className="grid h-8 w-8 place-items-center rounded-full border border-white/10 bg-white/[0.04] font-display text-xs text-ink"
            >
              {mark}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function GoGoVisual() {
  return (
    <div className="mock flex h-full min-h-[320px] flex-col bg-[#14110e] p-5 sm:p-6" aria-hidden>
      <VisualLabel name="GoGo Motor" />
      <svg viewBox="0 0 360 140" className="mt-4 w-full text-glow" fill="none" stroke="currentColor">
        <path d="M40 96h280" strokeWidth="1.2" opacity="0.4" />
        <path
          d="M70 96 V78 H120 L150 58 H230 L268 78 H300 V96"
          strokeWidth="1.6"
        />
        <path d="M150 58 V78 H230" strokeWidth="1.2" opacity="0.7" />
        <circle cx="128" cy="96" r="14" strokeWidth="1.6" />
        <circle cx="128" cy="96" r="5" strokeWidth="1.4" />
        <circle cx="250" cy="96" r="14" strokeWidth="1.6" />
        <circle cx="250" cy="96" r="5" strokeWidth="1.4" />
      </svg>
      <ul className="mt-auto grid grid-cols-3 gap-2 pt-4 text-center">
        {["Frontend", "Responsive UI", "API"].map((item) => (
          <li key={item} className="rounded-lg border border-white/10 px-2 py-3 text-xs text-ink">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function MiracoVisual() {
  return (
    <div className="mock flex h-full min-h-[320px] flex-col bg-[#0e1412] p-4 sm:p-5" aria-hidden>
      <VisualLabel name="Miracobiocare" />
      <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-[#f3f0e8] text-[#1a1d16]">
        <div className="flex items-center gap-1.5 border-b border-black/10 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-[#d7cfc3]" />
          <span className="h-2 w-2 rounded-full bg-[#d7cfc3]" />
          <span className="h-2 w-2 rounded-full bg-[#d7cfc3]" />
          <span className="ml-2 font-display text-[11px] tracking-wide">Miracobiocare</span>
        </div>
        <div className="grid gap-3 p-4 sm:grid-cols-[1.3fr_0.7fr]">
          <div>
            <div className="h-2 w-16 rounded-full bg-[#1f6f62]" />
            <div className="mt-3 h-3 w-4/5 rounded-full bg-[#1a1d16]" />
            <div className="mt-2 h-3 w-3/5 rounded-full bg-[#1a1d16]/80" />
            <div className="mt-4 h-8 w-24 rounded-full bg-[#1a1d16]" />
          </div>
          <div className="hidden rounded-lg bg-[#e4efe9] sm:block" />
        </div>
        <div className="grid grid-cols-3 gap-2 px-4 pb-4">
          {["Experience", "Performance", "Modern UI"].map((item) => (
            <div key={item} className="rounded-lg bg-white px-2 py-3 text-center text-[10px] tracking-wide">
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
