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
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />

        <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:mt-[2.8rem] lg:grid-cols-3 lg:gap-[2rem]">
          {items.map((item, index) => (
            <li key={item.id} data-reveal data-reveal-delay={(index % 3) * 80} className={`${cardClass} flex min-w-0 flex-col p-5 lg:p-[2.2rem]`}>
              <div className="flex items-center justify-between gap-2">
                <Stars rating={item.rating} />
                <Icon name="PiQuotesFill" className="size-6 text-[var(--color-brand-soft)] lg:size-[2.4rem]" />
              </div>

              <blockquote className="mt-3.5 flex-1 font-sans text-[0.92rem] leading-[1.6] text-[var(--color-text)] sm:text-[0.98rem] lg:mt-[1.4rem] lg:text-[1.28rem] lg:leading-[1.98rem]">
                “{item.quote}”
              </blockquote>

              <div className="mt-4 flex items-center justify-between gap-3 border-t border-[var(--color-border)] pt-3.5 lg:mt-[1.6rem] lg:pt-[1.2rem]">
                <div className="min-w-0">
                  <p className="font-display text-[1.04rem] font-semibold text-[var(--color-ink)] sm:text-[1.12rem] lg:text-[1.46rem]">{item.name}</p>
                  <p className="font-sans text-[0.82rem] text-[var(--color-text-muted)] sm:text-[0.88rem] lg:text-[1.1rem]">{item.petInfo}</p>
                </div>
                <span className="shrink-0 whitespace-nowrap rounded-full bg-[var(--color-brand-soft)] px-2.5 py-1 font-sans text-[0.8rem] font-bold text-[var(--color-brand)] lg:px-[1rem] lg:py-[0.35rem] lg:text-[1.02rem]">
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
