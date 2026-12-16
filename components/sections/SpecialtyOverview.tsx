import Image from "next/image";
import Link from "next/link";
import type { FeaturePageSectionData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonClass, buttonSize, cardClass, container, lightOutlineButtonClass, radius, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: FeaturePageSectionData;
  tone?: "main" | "tint";
  reverse?: boolean;
};

export const SpecialtyOverview = ({ data, tone = "main", reverse = false }: Props) => {
  if (!data) return null;

  const actionButtons = (
    <>
      <Link href={data.primaryButton.url} className={`${buttonClass} ${buttonSize} max-[400px]:w-full`}>
        {data.primaryButton.text}
        <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.3rem]`} />
      </Link>
      {data.secondaryButton && (
        <Link href={data.secondaryButton.url} className={`${lightOutlineButtonClass} ${buttonSize} max-[400px]:w-full`}>
          {data.secondaryButton.text}
        </Link>
      )}
    </>
  );

  return (
    <section className={`${toneClass(tone)} ${sectionSpace}`}>
      <div className={container}>
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-[4.2rem]">
          <div className={`min-w-0 ${reverse ? "lg:order-2" : ""}`}>
            <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />

            <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:mt-[2rem] lg:gap-[1.2rem]">
              {data.facts.map((fact) => (
                <div key={fact.id} className={`${cardClass} p-3.5 lg:p-[1.25rem]`}>
                  <dt className="flex items-center gap-1.5 font-sans text-[0.82rem] font-bold uppercase tracking-[0.08em] text-[var(--color-text-muted)] lg:text-[1rem]">
                    <Icon name={fact.icon} className="size-3.5 text-[var(--color-brand)] lg:size-[1.2rem]" />
                    {fact.label}
                  </dt>
                  <dd className="mt-1 font-display text-[1.28rem] font-bold text-[var(--color-ink)] lg:text-[1.72rem]">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <div className="hidden lg:mt-[2.2rem] lg:flex lg:flex-wrap lg:gap-3">{actionButtons}</div>
          </div>

          <div className={`min-w-0 ${reverse ? "lg:order-1" : ""}`}>
            <div className={`relative aspect-[4/3] overflow-hidden shadow-[0_14px_36px_var(--color-shadow)] ${radius}`}>
              <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 45vw, 94vw" className="object-cover" />
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-5 lg:mt-[2.8rem] lg:grid-cols-[1.2fr_0.8fr] lg:gap-[2.4rem]">
          <ul className="grid gap-4 sm:grid-cols-2 lg:gap-[1.4rem]">
            {data.highlights.map((item) => (
              <li key={item.id} className={`${cardClass} flex min-w-0 gap-3.5 p-4 lg:p-[1.6rem]`}>
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--color-brand-soft)] text-[var(--color-brand)] lg:size-[3.6rem]">
                  <Icon name={item.icon} className="size-5 lg:size-[1.7rem]" />
                </span>
                <div>
                  <h3 className="font-display text-[1.08rem] font-semibold text-[var(--color-ink)] sm:text-[1.16rem] lg:text-[1.54rem]">{item.title}</h3>
                  <p className="mt-1 font-sans text-[0.9rem] leading-[1.58] text-[var(--color-text-soft)] sm:text-[0.95rem] lg:text-[1.16rem]">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className={`${cardClass} p-5 lg:p-[2rem]`}>
            <h3 className="font-display text-[1.16rem] font-semibold text-[var(--color-ink)] sm:text-[1.28rem] lg:text-[1.78rem]">{data.checklistTitle}</h3>
            <ul className="mt-3 space-y-2.5 lg:mt-[1.2rem]">
              {data.checklist.map((line) => (
                <li key={line} className="flex items-start gap-2.5 font-sans text-[0.9rem] leading-snug text-[var(--color-text-soft)] sm:text-[0.96rem] lg:text-[1.2rem]">
                  <Icon name="PiCheckCircleFill" className="mt-0.5 size-4 shrink-0 text-[var(--color-ok)] lg:size-[1.35rem]" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap justify-center gap-3 lg:hidden">{actionButtons}</div>
      </div>
    </section>
  );
};
