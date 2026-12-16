"use client";

import type { CompanyData, ContactPageData } from "@/types/templates.types";
import { SelectField, TextField, TextareaField } from "@/components/ui/FormField";
import { FormSuccess } from "@/components/ui/FormSuccess";
import { SubmitButton } from "@/components/ui/SubmitButton";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cardClass, container, sectionSpace, toneClass } from "@/components/ui/classes";
import { useFormSubmit } from "@/components/ui/useFormSubmit";

type Props = {
  data?: ContactPageData;
  company: CompanyData;
  tone?: "main" | "tint";
};

export const Contact = ({ data, company, tone = "main" }: Props) => {
  const { submitting, submitted, onSubmit, reset } = useFormSubmit();
  if (!data) return null;

  return (
    <section className={`${toneClass(tone)} ${sectionSpace}`}>
      <div className={`${container} grid gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:items-stretch lg:gap-[4rem]`}>
        <div className="flex min-w-0 flex-col">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />

          <ul className="mt-4 grid flex-1 gap-2.5 sm:grid-cols-2 lg:mt-[1.6rem] lg:grid-cols-1 lg:grid-rows-4 lg:gap-[0.85rem]">
            {company.contactItems.map((item) => (
              <li key={item.id} className={`${cardClass} flex items-center gap-3.5 p-3.5 lg:px-[1.4rem] lg:py-[1rem]`}>
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--color-brand-soft)] text-[var(--color-brand)] lg:size-[3.5rem]">
                  <Icon name={item.icon} className="size-4 lg:size-[1.6rem]" />
                </span>
                <div className="min-w-0">
                  <p className="font-sans text-[0.8rem] font-bold uppercase tracking-[0.12em] text-[var(--color-text-muted)] lg:text-[0.94rem]">
                    {item.title}
                  </p>
                  {item.url ? (
                    <a href={item.url} className="mt-0.5 block whitespace-pre-line font-display text-[1.06rem] font-semibold leading-snug text-[var(--color-ink)] transition-colors duration-200 hover:text-[var(--color-brand)] lg:text-[1.28rem] lg:leading-[1.35]">
                      {item.lines.join("\n")}
                    </a>
                  ) : (
                    <p className="mt-0.5 whitespace-pre-line font-display text-[1.06rem] font-semibold leading-snug text-[var(--color-ink)] lg:text-[1.28rem] lg:leading-[1.35]">
                      {item.lines.join("\n")}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className={`${cardClass} min-w-0 p-5 sm:p-7 lg:p-[2.8rem]`}>
          <h3 className="font-display text-[1.22rem] font-semibold text-[var(--color-ink)] sm:text-[1.45rem] lg:text-[2.32rem]">{data.formTitle}</h3>
          <p className="mt-1 font-sans text-[0.9rem] text-[var(--color-text-soft)] sm:text-[0.96rem] lg:text-[1.2rem]">{data.formSubtitle}</p>

          <div className="mt-5 lg:mt-[2rem]">
            {submitted ? (
              <FormSuccess title={data.successTitle} text={data.successText} buttonText={data.anotherText} onReset={reset} />
            ) : (
              <form onSubmit={onSubmit} className="space-y-4 lg:space-y-[1.4rem]">
                <div className="grid gap-4 sm:grid-cols-2 lg:gap-[1.4rem]">
                  <TextField id="contact-name" label={data.fields.nameLabel} placeholder={data.fields.namePlaceholder} />
                  <TextField id="contact-email" label={data.fields.emailLabel} type="email" placeholder={data.fields.emailPlaceholder} />
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:gap-[1.4rem]">
                  <TextField id="contact-phone" label={data.fields.phoneLabel} type="tel" placeholder={data.fields.phonePlaceholder} />
                  <TextField id="contact-pet" label={data.fields.petLabel} placeholder={data.fields.petPlaceholder} />
                </div>
                <SelectField id="contact-service" label={data.fields.serviceLabel} options={data.fields.serviceOptions} />
                <TextareaField id="contact-message" label={data.fields.messageLabel} placeholder={data.fields.messagePlaceholder} />
                <SubmitButton text={data.submitText} loadingText={data.sendingText} loading={submitting} />
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
