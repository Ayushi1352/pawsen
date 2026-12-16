"use client";

import type { BookingPageData } from "@/types/templates.types";
import { SelectField, TextField, TextareaField } from "@/components/ui/FormField";
import { FormSuccess } from "@/components/ui/FormSuccess";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cardClass, container, sectionSpace, toneClass } from "@/components/ui/classes";
import { useFormSubmit } from "@/components/ui/useFormSubmit";

type Props = {
  data?: BookingPageData;
  tone?: "main" | "tint";
};

export const BookingForm = ({ data, tone = "main" }: Props) => {
  const { submitting, submitted, onSubmit, reset } = useFormSubmit();
  if (!data) return null;

  return (
    <section className={`${toneClass(tone)} ${sectionSpace}`}>
      <div className={`${container} grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-stretch lg:gap-[4rem]`}>
        <div className="flex min-w-0 flex-col">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />

          <ul className="mt-5 grid flex-1 gap-3 lg:mt-[1.8rem] lg:auto-rows-fr lg:gap-[1rem]">
            {data.highlights.map((item) => (
              <li key={item.id} className={`${cardClass} flex min-w-0 items-center gap-3.5 p-4 lg:p-[1.5rem]`}>
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--color-brand-soft)] text-[var(--color-brand)] lg:size-[3.8rem]">
                  <Icon name={item.icon} className="size-5 lg:size-[1.75rem]" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-[1.06rem] font-semibold text-[var(--color-ink)] sm:text-[1.14rem] lg:text-[1.5rem]">{item.title}</h3>
                  <p className="mt-0.5 font-sans text-[0.88rem] leading-[1.55] text-[var(--color-text-soft)] sm:text-[0.94rem] lg:text-[1.16rem]">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className={`${cardClass} min-w-0 p-5 sm:p-7 lg:p-[2.8rem]`}>
          {submitted ? (
            <FormSuccess title={data.successTitle} text={data.successText} buttonText={data.anotherText} onReset={reset} />
          ) : (
            <form onSubmit={onSubmit} className="space-y-4 lg:space-y-[1.4rem]">
              <div className="grid gap-4 sm:grid-cols-2 lg:gap-[1.4rem]">
                <TextField id="book-owner" label={data.fields.ownerNameLabel} placeholder={data.fields.ownerNamePlaceholder} />
                <TextField id="book-phone" label={data.fields.phoneLabel} type="tel" placeholder={data.fields.phonePlaceholder} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:gap-[1.4rem]">
                <TextField id="book-email" label={data.fields.emailLabel} type="email" placeholder={data.fields.emailPlaceholder} />
                <TextField id="book-pet" label={data.fields.petNameLabel} placeholder={data.fields.petNamePlaceholder} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:gap-[1.4rem]">
                <SelectField id="book-species" label={data.fields.speciesLabel} options={data.fields.speciesOptions} />
                <SelectField id="book-service" label={data.fields.serviceLabel} options={data.fields.serviceOptions} />
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:gap-[1.4rem]">
                <TextField id="book-date" label={data.fields.dateLabel} type="date" />
                <SelectField id="book-slot" label={data.fields.slotLabel} options={data.fields.slotOptions} />
              </div>
              <TextareaField id="book-notes" label={data.fields.notesLabel} placeholder={data.fields.notesPlaceholder} />
              <SubmitButton text={data.submitText} loadingText={data.sendingText} loading={submitting} />
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
