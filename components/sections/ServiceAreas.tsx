import type { ServiceAreasData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cardClass, container, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: ServiceAreasData;
  tone?: "main" | "tint";
};

export const ServiceAreas = ({ data, tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass(tone)} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />

        <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:mt-[2.8rem] lg:grid-cols-3 lg:gap-[2rem]">
          {data.areas.map((area) => (
            <li key={area.id} className={`${cardClass} p-5 lg:p-[2.2rem]`}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-display text-[1.24rem] font-semibold text-[var(--color-ink)] lg:text-[1.68rem]">{area.zone}</h3>
                  <p className="mt-0.5 font-sans text-[0.84rem] font-semibold text-[var(--color-brand)] lg:text-[1.02rem]">{area.responseTime}</p>
                </div>
                {area.mobileVet && (
                  <span className="rounded-full bg-[var(--color-ok-soft)] px-2.5 py-1 font-sans text-[0.72rem] font-bold text-[var(--color-ok)] lg:text-[0.88rem]">
                    {data.mobileBadge}
                  </span>
                )}
              </div>
              <ul className="mt-4 space-y-1.5 border-t border-[var(--color-border)] pt-3.5 lg:mt-[1.4rem] lg:pt-[1.2rem]">
                {area.neighborhoods.map((n) => (
                  <li key={n} className="flex items-center gap-2 font-sans text-[0.9rem] text-[var(--color-text-soft)] lg:text-[1.06rem]">
                    <Icon name="PiMapPin" className="size-3.5 shrink-0 text-[var(--color-coral)]" />
                    {n}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
