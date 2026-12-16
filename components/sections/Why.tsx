import Image from "next/image";
import type { WhyData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, radius, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: WhyData;
  tone?: "main" | "tint";
};

export const Why = ({ data, tone = "tint" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass(tone)} ${sectionSpace}`}>
      <div className={`${container} grid items-stretch gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-[4.4rem]`}>
        <div className="min-w-0">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />

          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:mt-[2.2rem] lg:gap-[1.4rem]">
            {data.items.map((item, index) => (
              <li
                key={item.id}
                data-reveal
                data-reveal-delay={(index % 2) * 70}
                className="flex min-w-0 gap-3.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-4 lg:rounded-[1.1rem] lg:border-[0.0625rem] lg:p-[1.5rem]"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[var(--color-coral-soft)] text-[var(--color-coral-deep)] lg:size-[3.6rem]">
                  <Icon name={item.icon} className="size-5 lg:size-[1.75rem]" />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-[1.05rem] font-semibold text-[var(--color-ink)] sm:text-[1.14rem] lg:text-[1.5rem]">{item.title}</span>
                  <span className="mt-0.5 block font-sans text-[0.88rem] leading-[1.55] text-[var(--color-text-soft)] sm:text-[0.94rem] lg:text-[1.16rem] lg:leading-[1.72rem]">
                    {item.text}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div data-reveal className="relative mx-auto w-full max-w-[28rem] max-lg:order-first lg:max-w-none">
          <div className={`relative aspect-[3/4] h-full min-h-[22rem] w-full overflow-hidden shadow-[0_14px_36px_var(--color-shadow)] lg:aspect-auto ${radius}`}>
            <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 34vw, 90vw" className="object-cover" />
            <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-[var(--color-brand)] px-2.5 py-1 font-sans text-[0.72rem] font-bold text-[var(--color-white)] sm:right-3 sm:top-3 sm:gap-1.5 sm:px-3 sm:text-[0.78rem] lg:right-[1.4rem] lg:top-[1.4rem] lg:px-[1.2rem] lg:py-[0.55rem] lg:text-[1.05rem]">
              <Icon name="PiSealCheck" className="size-3.5 lg:size-[1.3rem]" />
              {data.chip}
            </span>
            <div className="absolute bottom-2.5 left-2.5 max-w-[13.5rem] rounded-lg bg-[var(--color-ink-92)] px-3 py-2 text-[var(--color-chalk)] backdrop-blur-md sm:bottom-3 sm:left-3 sm:max-w-[16rem] sm:rounded-xl sm:px-3.5 sm:py-2.5 lg:bottom-[1.6rem] lg:left-[1.6rem] lg:right-[1.6rem] lg:max-w-none lg:rounded-[1.1rem] lg:p-[1.6rem]">
              <span className="block font-display text-[1.2rem] font-bold leading-none text-[var(--color-brand-light)] sm:text-[1.4rem] lg:text-[3.1rem]">
                {data.badge.value}
              </span>
              <span className="mt-0.5 block font-sans text-[0.72rem] leading-snug text-[var(--color-chalk-75)] sm:text-[0.78rem] lg:mt-1 lg:text-[1.16rem] lg:leading-normal">
                {data.badge.label}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
