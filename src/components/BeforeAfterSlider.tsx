import { useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

interface BeforeAfterSliderProps {
  beforeSrc: string;
  beforeAlt: string;
  beforeLabel: string;
  afterSrc: string;
  afterAlt: string;
  afterLabel: string;
}

export function BeforeAfterSlider({
  beforeSrc,
  beforeAlt,
  beforeLabel,
  afterSrc,
  afterAlt,
  afterLabel,
}: BeforeAfterSliderProps) {
  const [position, setPosition] = useState(52);

  return (
    <div className="space-y-4">
      <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden border border-[#D9D5CD] select-none bg-[#0F2136]">
        {/* After Layer (Full Background) */}
        <ResilientImage
          src={afterSrc}
          alt={afterAlt}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Before Layer (Clipped by slider position) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <ResilientImage
            src={beforeSrc}
            alt={beforeAlt}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Vertical Divider & Handle */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.65)] pointer-events-none"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[var(--brand-cta-bg)] text-[var(--brand-cta-text)] border-2 border-white shadow-lg flex items-center justify-center">
            <MoveHorizontal className="w-5 h-5" aria-hidden="true" />
          </div>
        </div>

        {/* Interactive Range Input Overlay */}
        <input
          type="range"
          min={5}
          max={95}
          value={position}
          aria-label="Compare before and after drain pipe repair"
          onChange={(e) => setPosition(Number(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[13.5px] font-display font-semibold">
        <span className="text-[var(--brand-accent-2)]">{beforeLabel}</span>
        <span className="text-[var(--brand-accent-3)]">{afterLabel}</span>
      </div>
    </div>
  );
}
