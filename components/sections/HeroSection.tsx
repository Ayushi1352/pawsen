"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { HeroData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { buttonArrow, buttonClass, buttonSize, container, lightOutlineButtonClass, radius } from "@/components/ui/classes";
import { prefersReducedMotion } from "@/components/ui/motion";
import { fill } from "@/components/ui/text";

type Props = {
  data?: HeroData;
};

const SLIDE_TIME = 5500;

export const HeroSection = ({ data }: Props) => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = data?.slides.length ?? 0;

  useEffect(() => {
    if (count < 2 || paused || prefersReducedMotion()) return;
    const timer = window.setTimeout(() => setIndex((c) => (c + 1) % count), SLIDE_TIME);
    return () => window.clearTimeout(timer);
  }, [index, paused, count]);

  if (!data) return null;
  const slide = data.slides[index];
  const go = (step: number) => setIndex((c) => (c + step + count) % count);

  return (
    <section
      aria-roledescription="carousel"
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setPaused(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setPaused(false);
      }}
      className="relative overflow-hidden bg-[var(--color-bg-main)] pb-[var(--section-gap)] pt-24 sm:pt-28 lg:pt-[11.2rem]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 -z-10 h-full w-full bg-[radial-gradient(circle_at_top_right,var(--color-bg-tint)_0%,transparent_60%)] lg:w-[55%]"
      />

      <div className={`${container} grid items-center gap-6 lg:grid-cols-[0.96fr_1.04fr] lg:gap-x-[4.4rem] lg:gap-y-[2.6rem]`}>
        <div key={slide.id} aria-live="polite" className="min-w-0 transition-[opacity,transform] duration-500 starting:translate-y-3 starting:opacity-0 lg:col-start-1 lg:row-start-1">
          <span className="inline-flex max-w-full items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--color-border)] bg-[var(--color-bg-tint)] px-2.5 py-1 font-sans text-[0.58rem] font-bold uppercase tracking-[0.06em] text-[var(--color-brand)] sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-[0.82rem] sm:tracking-[0.14em] lg:border-[0.0625rem] lg:px-[1.4rem] lg:py-[0.55rem] lg:text-[1.1rem]">
            <Icon name="PiPawPrint" className="size-3 shrink-0 text-[var(--color-coral)] sm:size-3.5 lg:size-[1.2rem]" />
            {data.label}
          </span>

          <h1 className="mt-4 break-words font-display text-[clamp(1.55rem,5.6vw,1.9rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-[var(--color-ink)] [text-wrap:balance] sm:text-[2.35rem] lg:mt-[1.6rem] lg:text-[4.9rem] lg:leading-[1.04]">
            {slide.title}{" "}
            <span className="block text-[var(--color-brand)]">{slide.titleHighlight}</span>
          </h1>

          <p className="mt-3.5 max-w-[36rem] font-sans text-[0.94rem] leading-[1.6] text-[var(--color-text-soft)] sm:text-[1.04rem] lg:mt-[1.6rem] lg:max-w-[54rem] lg:text-[1.38rem] lg:leading-[2.1rem]">
            {slide.text}
          </p>

          <div className="mt-6 flex flex-wrap gap-3 lg:mt-[2.4rem] lg:gap-[1.1rem]">
            <Link href={data.primaryButton.url} className={`${buttonClass} ${buttonSize} max-[400px]:w-full`}>
              {data.primaryButton.text}
              <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.3rem]`} />
            </Link>
            <Link href={data.secondaryButton.url} className={`${lightOutlineButtonClass} ${buttonSize} max-[400px]:w-full`}>
              <Icon name="PiStethoscope" className="size-4 text-[var(--color-brand)] transition-colors group-hover:text-[var(--color-white)] lg:size-[1.35rem]" />
              {data.secondaryButton.text}
            </Link>
          </div>
        </div>

        <dl className="order-3 grid grid-cols-3 gap-3 border-t border-[var(--color-border)] pt-5 lg:order-none lg:col-start-1 lg:row-start-2 lg:gap-[2rem] lg:border-t-[0.0625rem] lg:pt-[2rem]">
          {data.trustItems.map((item) => (
            <div key={item.id} className="min-w-0">
              <dt className="flex items-center gap-1 whitespace-nowrap font-display text-[0.88rem] font-bold text-[var(--color-ink)] sm:gap-1.5 sm:text-[1.15rem] lg:gap-[0.5rem] lg:text-[2.05rem]">
                <Icon name={item.icon} className="size-3.5 shrink-0 text-[var(--color-coral)] sm:size-4 lg:size-[1.6rem]" />
                <span>{item.value}</span>
              </dt>
              <dd className="mt-0.5 font-sans text-[0.74rem] leading-snug text-[var(--color-text-muted)] sm:text-[0.84rem] lg:text-[1.1rem]">{item.label}</dd>
            </div>
          ))}
        </dl>

        <div className="order-2 mx-auto w-full max-w-[34rem] min-w-0 lg:order-none lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:max-w-none lg:self-center">
          <div className={`relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-bg-tint)] shadow-[0_18px_48px_var(--color-shadow)] ${radius}`}>
            {data.slides.map((item, slideIndex) => (
              <div
                key={item.id}
                aria-hidden={slideIndex !== index}
                className={`absolute inset-0 transition-opacity duration-700 ${slideIndex === index ? "opacity-100" : "pointer-events-none opacity-0"}`}
              >
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  priority={slideIndex === 0}
                  sizes="(min-width: 1024px) 48vw, 94vw"
                  className="object-cover"
                />
              </div>
            ))}

            <div className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between gap-2 rounded-lg bg-[var(--color-glass)] px-3 py-2 backdrop-blur-md sm:inset-x-3 sm:bottom-3 sm:gap-3 sm:rounded-xl sm:px-4 sm:py-3 lg:inset-x-[1.6rem] lg:bottom-[1.6rem] lg:rounded-[1.1rem] lg:px-[1.8rem] lg:py-[1.2rem]">
              <div className="min-w-0">
                <span className="block font-sans text-[0.62rem] font-bold uppercase tracking-[0.12em] text-[var(--color-brand)] sm:text-[0.7rem] lg:text-[0.92rem]">
                  {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                </span>
                <p className="truncate font-display text-[0.82rem] font-semibold text-[var(--color-ink)] sm:text-[1rem] lg:text-[1.4rem]">{slide.tag}</p>
              </div>

              <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 lg:gap-[0.8rem]">
                <div className="hidden gap-1.5 sm:flex lg:gap-[0.5rem]">
                  {data.slides.map((item, slideIndex) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setIndex(slideIndex)}
                      aria-label={fill(data.showLabel, { number: slideIndex + 1 })}
                      aria-current={slideIndex === index ? "true" : undefined}
                      className={`h-1.5 rounded-full transition-[width,background-color] duration-300 lg:h-[0.4rem] ${slideIndex === index ? "w-7 bg-[var(--color-brand)] lg:w-[2.6rem]" : "w-2.5 bg-[var(--color-border-strong)] hover:bg-[var(--color-brand)] lg:w-[0.9rem]"
                        }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label={data.previousLabel}
                  className="grid size-7 place-items-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-bg-card)] text-[var(--color-ink)] transition-colors hover:border-[var(--color-brand)] hover:bg-[var(--color-brand)] hover:text-[var(--color-white)] sm:size-8 lg:size-[3.2rem]"
                >
                  <Icon name="PiArrowLeftBold" className="size-3 sm:size-3.5 lg:size-[1.2rem]" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label={data.nextLabel}
                  className="grid size-7 place-items-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-bg-card)] text-[var(--color-ink)] transition-colors hover:border-[var(--color-brand)] hover:bg-[var(--color-brand)] hover:text-[var(--color-white)] sm:size-8 lg:size-[3.2rem]"
                >
                  <Icon name="PiArrowRightBold" className="size-3 sm:size-3.5 lg:size-[1.2rem]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
