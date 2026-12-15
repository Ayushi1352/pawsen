import type { TestimonialsData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stars } from "@/components/ui/Stars";
import { cardClass, container, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: TestimonialsData;
  tone?: "main" | "tint";
  limit?: number;
};

export const Testimonials = ({ data, tone = "main", limit }: Props) => {
  if (!data) return null;
  const items = limit ? data.items.slice(0, limit) : data.items;

  return (
    <section className={`${toneClass(tone)} ${sectionSpace}`}>
      <div className={container}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-card)] px-4 py-2 font-sans text-[0.85rem] font-semibold text-[var(--color-ink)] lg:px-[1.6rem] lg:py-[0.8rem] lg:text-[1.08rem]">
            <Icon name="PiStarFill" className="size-4 text-[var(--color-gold)] lg:size-[1.4rem]" />
            {data.ratingSummary}
          </p>
        </div>

        <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:mt-[2.8rem] lg:grid-cols-3 lg:gap-[2rem]">
          {items.map((item, index) => (
            <li key={item.id} data-reveal data-reveal-delay={(index % 3) * 80} className={`${cardClass} flex min-w-0 flex-col p-5 lg:p-[2.2rem]`}>
              <div className="flex items-center justify-between gap-2">
                <Stars rating={item.rating} />
                <Icon name="PiQuotesFill" className="size-6 text-[var(--color-brand-soft)] lg:size-[2.4rem]" />
              </div>

              <blockquote className="mt-3.5 flex-1 font-sans text-[0.94rem] leading-[1.65] text-[var(--color-text)] lg:mt-[1.4rem] lg:text-[1.15rem] lg:leading-[1.82rem]">
                “{item.quote}”
              </blockquote>

              <div className="mt-4 flex items-center justify-between gap-3 border-t border-[var(--color-border)] pt-3.5 lg:mt-[1.6rem] lg:pt-[1.2rem]">
                <div>
                  <p className="font-display text-[1rem] font-semibold text-[var(--color-ink)] lg:text-[1.32rem]">{item.name}</p>
                  <p className="font-sans text-[0.8rem] text-[var(--color-text-muted)] lg:text-[0.98rem]">{item.petInfo}</p>
                </div>
                <span className="rounded-full bg-[var(--color-brand-soft)] px-2.5 py-1 font-sans text-[0.72rem] font-bold text-[var(--color-brand)] lg:px-[1rem] lg:py-[0.35rem] lg:text-[0.92rem]">
                  {item.service}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
