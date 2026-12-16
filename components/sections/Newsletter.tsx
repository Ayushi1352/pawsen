"use client";

import { useId } from "react";
import type { NewsletterData } from "@/types/templates.types";
import { FormSuccess } from "@/components/ui/FormSuccess";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { cardClass, container, fieldClass, sectionSpace, toneClass } from "@/components/ui/classes";
import { useFormSubmit } from "@/components/ui/useFormSubmit";

type Props = {
  data?: NewsletterData;
  tone?: "main" | "tint";
};

export const Newsletter = ({ data, tone = "tint" }: Props) => {
  const id = useId();
  const { submitting, submitted, onSubmit, reset } = useFormSubmit();
  if (!data) return null;

  return (
    <section className={`${toneClass(tone)} ${sectionSpace}`}>
      <div className={container}>
        <div className={`${cardClass} grid items-center gap-6 p-6 sm:p-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-[4rem] lg:p-[3.2rem]`}>
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />

          <div className="min-w-0">
            {submitted ? (
              <FormSuccess title={data.successTitle} text={data.successText} buttonText={data.resetText} onReset={reset} />
            ) : (
              <form onSubmit={onSubmit} className="flex flex-col gap-3 sm:flex-row lg:gap-[1rem]">
                <label htmlFor={`${id}-email`} className="sr-only">
                  {data.emailLabel}
                </label>
                <input
                  id={`${id}-email`}
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder={data.placeholder}
                  className={`${fieldClass} sm:flex-1`}
                />
                <SubmitButton text={data.buttonText} loadingText={data.sendingText} loading={submitting} full={false} />
              </form>
            )}
            <p className="mt-3 flex items-center gap-2 font-sans text-[0.88rem] text-[var(--color-text-muted)] lg:mt-[1.1rem] lg:text-[1.12rem]">
              <Icon name="PiShieldCheck" className="size-4 shrink-0 text-[var(--color-brand)] lg:size-[1.35rem]" />
              {data.note}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
