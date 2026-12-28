"use client";

import { useState } from "react";
import { Icon } from "../icons";

export function BeforeAfter({
  before,
  after,
  beforeLabel = "Filmsiz",
  afterLabel = "Filmli",
  className = "aspect-[4/3] sm:aspect-[16/10]",
}: {
  before: React.ReactNode;
  after: React.ReactNode;
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
}) {
  const [position, setPosition] = useState(50);

  return (
    <div className={`relative isolate select-none overflow-hidden rounded-2xl bg-slate-200 ${className}`}>
      <div className="absolute inset-0">{before}</div>
      <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${position}%)` }}>
        {after}
      </div>
      <span className="absolute bottom-4 left-4 rounded-full bg-black/65 px-3 py-1 text-xs font-semibold text-white">
        {beforeLabel}
      </span>
      <span className="absolute bottom-4 right-4 rounded-full bg-sky-500 px-3 py-1 text-xs font-semibold text-white">
        {afterLabel}
      </span>
      <div className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_12px_rgb(0_0_0/0.5)]" style={{ left: `${position}%` }}>
        <span className="absolute left-1/2 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-sky-600 shadow-xl">
          <Icon name="drag" />
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label="Öncesi ve sonrası karşılaştırma kaydırıcısı"
        className="absolute inset-0 size-full cursor-ew-resize touch-pan-y opacity-0"
      />
    </div>
  );
}
