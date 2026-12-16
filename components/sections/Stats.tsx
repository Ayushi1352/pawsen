"use client";

import { useEffect, useRef, useState } from "react";
import type { StatsData } from "@/types/templates.types";
import { container, sectionSpace } from "@/components/ui/classes";
import { prefersReducedMotion } from "@/components/ui/motion";
import { formatNumber } from "@/components/ui/text";

type Props = {
  data?: StatsData;
};

const CountUp = ({ value }: { value: number }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || el.getBoundingClientRect().top < window.innerHeight) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / 1400);
        setShown(value * (1 - Math.pow(1 - progress, 3)));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    frame = requestAnimationFrame(() => setShown(0));
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return <span ref={ref}>{formatNumber(shown)}</span>;
};

export const Stats = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`relative isolate overflow-hidden bg-[var(--color-ink)] ${sectionSpace}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(196,81,59,0.32),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(168,93,36,0.28),transparent_55%)]"
      />
      <div className={container}>
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {data.items.map((item, index) => (
            <div
              key={item.id}
              data-reveal
              data-reveal-delay={index * 80}
              className={`min-w-0 border-[var(--color-chalk-14)] ${
                index % 2 === 0 ? "pl-0 pr-4 sm:pl-0 sm:pr-6" : "pl-4 pr-0 sm:pl-6 sm:pr-0"
              } lg:px-[2.8rem] ${index < 2 ? "pb-6 lg:pb-0" : "pt-6 lg:pt-0"} ${
                index % 2 ? "border-l" : ""
              } ${index > 1 ? "border-t lg:border-t-0" : ""} ${index ? "lg:border-l-[0.0625rem]" : "lg:pl-0"}`}
            >
              <dt className="sr-only">{item.label}</dt>
              <dd className="whitespace-nowrap font-display text-[clamp(1.5rem,6.5vw,2rem)] font-bold leading-none tracking-[-0.02em] text-[var(--color-white)] sm:text-[2.5rem] lg:text-[4.6rem]">
                <CountUp value={item.value} />
                <span className="text-[var(--color-gold)]">{item.suffix}</span>
              </dd>
              <dd className="mt-2 font-display text-[0.95rem] font-semibold text-[var(--color-brand-light)] sm:text-[1.06rem] lg:mt-[1.1rem] lg:text-[1.48rem]">
                {item.label}
              </dd>
              <dd className="mt-1 font-sans text-[0.8rem] leading-snug text-[var(--color-chalk-75)] sm:text-[0.9rem] lg:mt-[0.4rem] lg:text-[1.16rem]">
                {item.text}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
