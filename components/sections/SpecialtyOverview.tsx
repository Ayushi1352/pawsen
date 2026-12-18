import Image from "next/image";
import Link from "next/link";
import type { FeaturePageSectionData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonClass, buttonSize, container, radius, sectionSpace, toneClass } from "@/components/ui/classes";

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
    </>
  );

  return (
    <section className={`${toneClass(tone)} ${sectionSpace}`}>
      <div className={container}>
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-[4.2rem]">
          <div className={`min-w-0 ${reverse ? "lg:order-2" : ""}`}>
            <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />

            <p className="mt-6 max-w-[36rem] border-l-2 border-[var(--color-coral)] pl-4 font-sans text-[0.94rem] leading-[1.6] text-[var(--color-text-soft)] lg:mt-[2.2rem] lg:max-w-[46rem] lg:pl-[1.6rem] lg:text-[1.22rem] lg:leading-[1.9rem]">
              {data.note}
            </p>

            <div className="hidden lg:mt-[2.2rem] lg:flex lg:flex-wrap lg:gap-3">{actionButtons}</div>
          </div>

          <div className={`min-w-0 ${reverse ? "lg:order-1" : ""}`}>
            <div className={`relative aspect-[4/3] overflow-hidden shadow-[0_14px_36px_var(--color-shadow)] ${radius}`}>
              <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 45vw, 94vw" className="object-cover" />
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-5 lg:mt-[2.8rem] lg:grid-cols-[1.2fr_0.8fr] lg:gap-[3rem]">
          <ul className="grid gap-6 sm:grid-cols-2 lg:gap-[3rem]">
            {data.highlights.map((item) => (
              <li key={item.id} className="min-w-0 border-t-2 border-[var(--color-ink)] pt-4 lg:pt-[1.6rem]">
                <h3 className="font-display text-[1.08rem] font-semibold text-[var(--color-ink)] sm:text-[1.16rem] lg:text-[1.54rem]">{item.title}</h3>
                <p className="mt-1.5 font-sans text-[0.9rem] leading-[1.58] text-[var(--color-text-soft)] sm:text-[0.95rem] lg:mt-[0.6rem] lg:text-[1.16rem] lg:leading-[1.75rem]">{item.text}</p>
              </li>
            ))}
          </ul>

          <div className="min-w-0 border-t-2 border-[var(--color-ink)] pt-4 lg:pt-[1.6rem]">
            <h3 className="font-display text-[1.08rem] font-semibold text-[var(--color-ink)] sm:text-[1.16rem] lg:text-[1.54rem]">{data.checklistTitle}</h3>
            <ol className="mt-2 space-y-2 lg:mt-[0.8rem] lg:space-y-[0.7rem]">
              {data.checklist.map((line, index) => (
                <li key={line} className="flex items-baseline gap-2 font-sans text-[0.9rem] leading-[1.58] text-[var(--color-text-soft)] sm:text-[0.95rem] lg:gap-[0.6rem] lg:text-[1.16rem]">
                  <span className="w-5 shrink-0 font-sans font-semibold tabular-nums text-[var(--color-coral)] lg:w-[1.6rem]">{index + 1}.</span>
                  <span>{line}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap justify-center gap-3 lg:hidden">{actionButtons}</div>
      </div>
    </section>
  );
};
