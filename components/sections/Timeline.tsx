import type { TimelineData } from "@/types/templates.types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: TimelineData;
  tone?: "main" | "tint";
};

/** Milestones hung on one connecting line: horizontal on desktop, vertical on phones */
export const Timeline = ({ data, tone = "tint" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass(tone)} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
        <ol className="relative mt-8 grid gap-8 pl-7 lg:mt-[3.6rem] lg:grid-cols-3 lg:gap-[4rem] lg:pl-0 lg:pt-[3rem]">
          <span aria-hidden="true" className="absolute bottom-2 left-[0.45rem] top-2 w-px bg-[var(--color-border-strong)] lg:inset-x-0 lg:bottom-auto lg:top-[0.6rem] lg:h-px lg:w-auto" />
          {data.items.map((item) => (
            <li key={item.id} className="relative min-w-0">
              <span aria-hidden="true" className="absolute -left-7 top-1.5 size-[0.95rem] rounded-full border-[3px] border-[var(--color-coral)] bg-[var(--color-bg-tint)] lg:-top-[3rem] lg:left-0 lg:size-[1.25rem] lg:border-[0.25rem]" />
              <span className="block font-display text-[1.9rem] font-semibold leading-none text-[var(--color-coral)] lg:text-[3.6rem]">{item.year}</span>
              <h3 className="mt-3 font-display text-[1.14rem] font-semibold text-[var(--color-ink)] sm:text-[1.24rem] lg:mt-[1.4rem] lg:text-[1.7rem]">{item.title}</h3>
              <p className="mt-1.5 max-w-[34rem] font-sans text-[0.9rem] leading-[1.6] text-[var(--color-text-soft)] sm:text-[0.96rem] lg:mt-[0.6rem] lg:text-[1.18rem] lg:leading-[1.8rem]">
                {item.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
