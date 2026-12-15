import type { ValuesData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cardClass, container, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: ValuesData;
  tone?: "main" | "tint";
};

export const Values = ({ data, tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass(tone)} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
        <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:mt-[2.8rem] lg:grid-cols-4 lg:gap-[1.8rem]">
          {data.items.map((item, index) => (
            <li key={item.id} data-reveal data-reveal-delay={index * 70} className={`${cardClass} flex min-w-0 flex-col p-5 lg:p-[2rem]`}>
              <div className="flex items-center justify-between gap-2">
                <span className="grid size-11 place-items-center rounded-xl bg-[var(--color-coral-soft)] text-[var(--color-coral-deep)] lg:size-[4rem]">
                  <Icon name={item.icon} className="size-5 lg:size-[1.9rem]" />
                </span>
                <span className="font-display text-[1.4rem] font-bold text-[var(--color-border-strong)] lg:text-[2rem]">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-4 font-display text-[1.16rem] font-semibold text-[var(--color-ink)] lg:mt-[1.4rem] lg:text-[1.54rem]">
                {item.title}
              </h3>
              <p className="mt-1.5 font-sans text-[0.88rem] leading-[1.6] text-[var(--color-text-soft)] lg:mt-[0.6rem] lg:text-[1.06rem] lg:leading-[1.65rem]">
                {item.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
