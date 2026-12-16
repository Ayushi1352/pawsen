import type { BeforeAfterData } from "@/types/templates.types";
import { CompareSlider } from "@/components/ui/CompareSlider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: BeforeAfterData;
  tone?: "main" | "tint";
};

export const BeforeAfter = ({ data, tone = "tint" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass(tone)} ${sectionSpace}`}>
      <div className={`${container} grid items-center gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-[4.8rem]`}>
        <div className="min-w-0">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          <dl className="mt-6 grid grid-cols-3 gap-2.5 sm:gap-3 lg:mt-[2.2rem] lg:gap-[1.2rem]">
            {data.metrics.map((metric) => (
              <div
                key={metric.id}
                className="min-w-0 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-2.5 sm:p-3.5 lg:rounded-[1rem] lg:border-[0.0625rem] lg:p-[1.3rem]"
              >
                <dt className="whitespace-nowrap font-display text-[1.02rem] font-bold text-[var(--color-brand)] sm:text-[1.35rem] lg:text-[2.15rem]">{metric.value}</dt>
                <dd className="mt-0.5 font-sans text-[0.76rem] font-semibold leading-snug text-[var(--color-text-soft)] sm:text-[0.86rem] lg:text-[1.1rem]">
                  {metric.label}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 font-sans text-[0.94rem] text-[var(--color-text-muted)] lg:mt-[1.4rem] lg:text-[1.16rem]">{data.caption}</p>
        </div>

        <div data-reveal className="min-w-0">
          <CompareSlider
            beforeImage={data.beforeImage}
            beforeImageAlt={data.beforeImageAlt}
            afterImage={data.afterImage}
            afterImageAlt={data.afterImageAlt}
            beforeLabel={data.beforeLabel}
            afterLabel={data.afterLabel}
            sliderLabel={data.sliderLabel}
          />
        </div>
      </div>
    </section>
  );
};
