import type { ProcessData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cardClass, container, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: ProcessData;
  tone?: "main" | "tint";
};

export const Process = ({ data, tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass(tone)} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />

        <ol className="mt-7 grid gap-4 sm:grid-cols-2 lg:mt-[2.8rem] lg:grid-cols-4 lg:gap-[1.8rem]">
          {data.steps.map((step, index) => (
            <li key={step.id} data-reveal data-reveal-delay={index * 70} className={`${cardClass} relative flex min-w-0 flex-col p-5 lg:p-[2rem]`}>
              <div className="flex items-center justify-between gap-3">
                <span className="grid size-11 place-items-center rounded-xl bg-[var(--color-brand-soft)] text-[var(--color-brand)] lg:size-[4.2rem]">
                  <Icon name={step.icon} className="size-5 lg:size-[2rem]" />
                </span>
                <span className="font-display text-[1.6rem] font-bold text-[var(--color-coral)] lg:text-[2.4rem]">{step.step}</span>
              </div>
              <h3 className="mt-4 font-display text-[1.18rem] font-semibold text-[var(--color-ink)] lg:mt-[1.4rem] lg:text-[1.58rem]">
                {step.title}
              </h3>
              <p className="mt-1.5 font-sans text-[0.88rem] leading-[1.6] text-[var(--color-text-soft)] lg:mt-[0.6rem] lg:text-[1.08rem] lg:leading-[1.65rem]">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
