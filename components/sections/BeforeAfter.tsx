import type { BeforeAfterData } from "@/types/templates.types";
import { CompareSlider } from "@/components/ui/CompareSlider";
import { SectionHeading } from "@/components/ui/SectionHeading";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { buttonArrow, buttonClass, buttonSize, container, sectionSpace, toneClass } from "@/components/ui/classes";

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
          <figure className="mt-6 border-l-2 border-[var(--color-coral)] pl-4 lg:mt-[2.2rem] lg:pl-[1.6rem]">
            <blockquote className="font-display text-[1.02rem] leading-[1.5] text-[var(--color-ink)] sm:text-[1.12rem] lg:text-[1.5rem]">“{data.quote}”</blockquote>
            <figcaption className="mt-2 font-sans text-[0.88rem] text-[var(--color-text-muted)] lg:mt-[0.8rem] lg:text-[1.12rem]">{data.quoteAuthor}</figcaption>
          </figure>
          <p className="mt-4 font-sans text-[0.94rem] text-[var(--color-text-muted)] lg:mt-[1.4rem] lg:text-[1.16rem]">{data.caption}</p>
          <Link href={data.buttonUrl} className={`${buttonClass} ${buttonSize} mt-6 lg:mt-[2rem]`}>
            {data.buttonText}
            <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.3rem]`} />
          </Link>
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
