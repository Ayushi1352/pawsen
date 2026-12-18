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

      <div className={`${container} grid items-center gap-6 lg:grid-cols-[0.96fr_1.04fr] lg:gap-x-[4.4rem] lg:gap-y-[2.6rem]`}>
        <div key={slide.id} aria-live="polite" className="min-w-0 transition-[opacity,transform] duration-500 starting:translate-y-3 starting:opacity-0 lg:col-start-1 lg:row-start-1">
          <h1 className="break-words font-display text-[clamp(1.55rem,5.6vw,1.9rem)] font-semibold leading-[1.18] tracking-[-0.025em] text-[var(--color-ink)] [text-wrap:balance] sm:text-[2.35rem] lg:text-[4.9rem] lg:leading-[1.14]">
            {slide.title}{" "}
            <span className="block">{slide.titleHighlight}</span>
          </h1>

          <p className="mt-5 max-w-[36rem] font-sans text-[0.94rem] leading-[1.75] text-[var(--color-text-soft)] sm:text-[1.04rem] lg:mt-[2.4rem] lg:max-w-[54rem] lg:text-[1.38rem] lg:leading-[2.4rem]">
            {slide.text}
          </p>

          <div className="mt-8 flex flex-wrap gap-3 lg:mt-[3.4rem] lg:gap-[1.1rem]">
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

        <div className="order-2 mx-auto w-full max-w-[34rem] min-w-0 lg:order-none lg:col-start-2 lg:row-start-1 lg:max-w-none lg:self-center">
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

            <div className="absolute bottom-2.5 right-2.5 flex items-center gap-2 sm:bottom-3 sm:right-3 sm:gap-3 lg:bottom-[1.6rem] lg:right-[1.6rem]">

              <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 lg:gap-[0.8rem]">
                <div className="hidden gap-1.5 sm:flex lg:gap-[0.5rem]">
                  {data.slides.map((item, slideIndex) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setIndex(slideIndex)}
                      aria-label={fill(data.showLabel, { number: slideIndex + 1 })}
                      aria-current={slideIndex === index ? "true" : undefined}
                      className={`h-1.5 rounded-full transition-[width,background-color] duration-300 lg:h-[0.4rem] ${slideIndex === index ? "w-7 bg-[var(--color-brand)] lg:w-[2.6rem]" : "w-2.5 bg-[var(--color-white)] hover:bg-[var(--color-brand)] lg:w-[0.9rem]"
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
