"use client";

import Image from "next/image";
import { useState, type PointerEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import { radius } from "@/components/ui/classes";

type Props = {
  beforeImage: string;
  beforeImageAlt: string;
  afterImage: string;
  afterImageAlt: string;
  beforeLabel: string;
  afterLabel: string;
  sliderLabel: string;
};

export const CompareSlider = ({
  beforeImage,
  beforeImageAlt,
  afterImage,
  afterImageAlt,
  beforeLabel,
  afterLabel,
  sliderLabel,
}: Props) => {
  const [pos, setPos] = useState(50);

  const update = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const pct = ((event.clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(8, Math.min(92, pct)));
  };

  return (
    <div
      className={`relative aspect-[4/3] w-full select-none overflow-hidden bg-[var(--color-bg-tint)] shadow-[0_12px_32px_var(--color-shadow)] touch-none ${radius}`}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        update(e);
      }}
      onPointerMove={(e) => {
        if (e.buttons > 0 || e.pointerType === "touch") update(e);
      }}
    >
      <Image src={afterImage} alt={afterImageAlt} fill sizes="(min-width: 1024px) 46vw, 94vw" className="object-cover" />
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={beforeImage} alt={beforeImageAlt} fill sizes="(min-width: 1024px) 46vw, 94vw" className="object-cover" />
      </div>

      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-[var(--color-ink-92)] px-3 py-1 font-sans text-[0.72rem] font-bold uppercase tracking-[0.12em] text-[var(--color-white)] lg:left-[1.6rem] lg:top-[1.6rem] lg:px-[1.2rem] lg:py-[0.45rem] lg:text-[0.95rem]">
        {beforeLabel}
      </span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-[var(--color-brand)] px-3 py-1 font-sans text-[0.72rem] font-bold uppercase tracking-[0.12em] text-[var(--color-white)] lg:right-[1.6rem] lg:top-[1.6rem] lg:px-[1.2rem] lg:py-[0.45rem] lg:text-[0.95rem]">
        {afterLabel}
      </span>

      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-[2px] bg-[var(--color-white)] shadow-[0_0_12px_rgba(0,0,0,0.4)]" style={{ left: `${pos}%` }}>
        <div className="absolute left-1/2 top-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-[var(--color-white)] bg-[var(--color-brand)] text-[var(--color-white)] shadow-lg lg:size-[3.8rem]">
          <Icon name="PiArrowsOutCardinal" className="size-4 lg:size-[1.5rem]" />
        </div>
      </div>

      <input
        type="range"
        min={8}
        max={92}
        value={Math.round(pos)}
        aria-label={sliderLabel}
        onChange={(e) => setPos(Number(e.target.value))}
        className="sr-only"
      />
    </div>
  );
};
