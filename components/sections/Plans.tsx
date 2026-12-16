"use client";

import Link from "next/link";
import { useState } from "react";
import type { PlansData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonSize, container, darkButtonClass, darkSurfaceButtonClass, radius, sectionSpace, toneClass } from "@/components/ui/classes";
import { formatNumber } from "@/components/ui/text";

type Props = {
  data?: PlansData;
  tone?: "main" | "tint";
};

export const Plans = ({ data, tone = "tint" }: Props) => {
  const [yearly, setYearly] = useState(false);
  if (!data) return null;

  return (
    <section className={`${toneClass(tone)} ${sectionSpace}`}>
      <div className={container}>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />

          <div className="inline-flex w-fit shrink-0 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-bg-card)] p-1 lg:border-[0.0625rem] lg:p-[0.4rem]">
            {[
              { value: false, label: data.monthlyLabel },
              { value: true, label: data.yearlyLabel },
            ].map((opt) => (
              <button
                key={opt.label}
                type="button"
                aria-pressed={yearly === opt.value}
                onClick={() => setYearly(opt.value)}
                className={`flex items-center gap-2 rounded-full px-4 py-2 font-sans text-[0.94rem] font-semibold transition-colors lg:gap-[0.6rem] lg:px-[2rem] lg:py-[0.9rem] lg:text-[1.22rem] ${
                  yearly === opt.value ? "bg-[var(--color-brand)] text-[var(--color-white)]" : "text-[var(--color-text-soft)] hover:bg-[var(--color-brand-soft)] hover:text-[var(--color-brand)]"
                }`}
              >
                {opt.label}
                {opt.value && (
                  <span className="rounded-full bg-[var(--color-ink)] px-2 py-0.5 text-[0.76rem] font-bold text-[var(--color-white)] lg:px-[0.7rem] lg:text-[0.96rem]">
                    {data.saveLabel}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        <ul className="mx-auto mt-7 grid max-w-[34rem] gap-6 sm:max-w-none sm:grid-cols-2 lg:mt-[2.8rem] lg:grid-cols-3 lg:gap-[2rem]">
          {data.plans.map((plan, index) => {
            const featured = Boolean(plan.popular);
            return (
              <li
                key={plan.id}
                data-reveal
                data-reveal-delay={index * 90}
                className={`relative flex min-w-0 flex-col p-5 sm:p-6 lg:p-[2.4rem] ${radius} ${
                  featured
                    ? "bg-[var(--color-ink)] text-[var(--color-chalk)] shadow-[0_18px_40px_var(--color-shadow)]"
                    : "border border-[var(--color-border)] bg-[var(--color-bg-card)] lg:border-[0.0625rem]"
                }`}
              >
                {featured && (
                  <span className="absolute right-5 top-4 rounded-full bg-[var(--color-coral)] px-3 py-1 font-sans text-[0.78rem] font-bold uppercase tracking-[0.12em] text-[var(--color-white)] lg:right-[2rem] lg:top-[1.6rem] lg:px-[1.1rem] lg:text-[0.96rem]">
                    {data.popularLabel}
                  </span>
                )}

                <span
                  className={`grid size-11 place-items-center rounded-xl lg:size-[4.2rem] ${
                    featured ? "bg-[var(--color-brand)] text-[var(--color-white)]" : "bg-[var(--color-brand-soft)] text-[var(--color-brand)]"
                  }`}
                >
                  <Icon name={plan.icon} className="size-5 lg:size-[2rem]" />
                </span>

                <h3 className={`mt-4 font-display text-[1.2rem] font-semibold sm:text-[1.35rem] lg:mt-[1.4rem] lg:text-[2.15rem] ${featured ? "text-[var(--color-white)]" : "text-[var(--color-ink)]"}`}>
                  {plan.name}
                </h3>
                <p className={`mt-1 font-sans text-[0.88rem] sm:text-[0.94rem] lg:text-[1.2rem] ${featured ? "text-[var(--color-chalk-75)]" : "text-[var(--color-text-soft)]"}`}>
                  {plan.text}
                </p>

                <span
                  className={`mt-3 w-fit rounded-full px-3 py-1 font-sans text-[0.82rem] font-semibold lg:mt-[1.1rem] lg:px-[1.1rem] lg:text-[1.05rem] ${
                    featured ? "bg-[var(--color-ink-card)] text-[var(--color-brand-light)]" : "bg-[var(--color-bg-tint)] text-[var(--color-ink)]"
                  }`}
                >
                  {plan.coverage}
                </span>

                <p className={`mt-4 flex items-baseline gap-1.5 border-y py-3.5 lg:mt-[1.4rem] lg:border-y-[0.0625rem] lg:py-[1.3rem] ${featured ? "border-[var(--color-ink-line)]" : "border-[var(--color-border)]"}`}>
                  <span className={`font-display text-[1.9rem] font-bold leading-none sm:text-[2.1rem] lg:text-[3.45rem] ${featured ? "text-[var(--color-brand-light)]" : "text-[var(--color-ink)]"}`}>
                    {data.currency}
                    {formatNumber(yearly ? plan.yearlyPrice : plan.monthlyPrice)}
                  </span>
                  <span className={`font-sans text-[0.88rem] sm:text-[0.94rem] lg:text-[1.24rem] ${featured ? "text-[var(--color-chalk-75)]" : "text-[var(--color-text-muted)]"}`}>
                    {yearly ? data.yearlyPeriod : data.monthlyPeriod}
                  </span>
                </p>

                <ul className="mb-5 mt-4 space-y-2.5 lg:mb-[1.8rem] lg:mt-[1.4rem] lg:space-y-[0.9rem]">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 font-sans text-[0.9rem] leading-snug sm:text-[0.96rem] lg:gap-[0.8rem] lg:text-[1.22rem]">
                      <Icon name="PiCheckCircleFill" className={`mt-0.5 size-4 shrink-0 lg:size-[1.45rem] ${featured ? "text-[var(--color-brand-light)]" : "text-[var(--color-ok)]"}`} />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <Link href={plan.buttonUrl} className={`${featured ? darkSurfaceButtonClass : darkButtonClass} ${buttonSize} mt-auto w-full`}>
                  {plan.buttonText}
                  <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.3rem]`} />
                </Link>
              </li>
            );
          })}
        </ul>
        <p className="mt-4 text-center font-sans text-[0.9rem] text-[var(--color-text-muted)] lg:mt-[1.8rem] lg:text-[1.14rem]">{data.note}</p>
      </div>
    </section>
  );
};
