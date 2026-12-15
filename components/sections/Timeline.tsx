import type { TimelineData } from "@/types/templates.types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cardClass, container, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: TimelineData;
  tone?: "main" | "tint";
};

export const Timeline = ({ data, tone = "tint" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass(tone)} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
        <ol className="mt-7 grid gap-4 sm:grid-cols-2 lg:mt-[2.8rem] lg:grid-cols-4 lg:gap-[1.8rem]">
          {data.items.map((item, index) => (
            <li key={item.id} data-reveal data-reveal-delay={index * 70} className={`${cardClass} min-w-0 p-5 lg:p-[2rem]`}>
              <span className="inline-block rounded-full bg-[var(--color-brand-soft)] px-3 py-1 font-display text-[0.95rem] font-bold text-[var(--color-brand)] lg:px-[1.1rem] lg:text-[1.25rem]">
                {item.year}
              </span>
              <h3 className="mt-3 font-display text-[1.16rem] font-semibold text-[var(--color-ink)] lg:mt-[1.2rem] lg:text-[1.52rem]">
                {item.title}
              </h3>
              <p className="mt-1.5 font-sans text-[0.88rem] leading-[1.6] text-[var(--color-text-soft)] lg:mt-[0.6rem] lg:text-[1.06rem] lg:leading-[1.65rem]">
                {item.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
