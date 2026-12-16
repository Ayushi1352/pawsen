import Image from "next/image";
import Link from "next/link";
import type { CtaData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonSize, container, coralButtonClass, outlineButtonClass, radius, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: CtaData;
  tone?: "main" | "tint";
};

export const Cta = ({ data, tone = "tint" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass(tone)} ${sectionSpace}`}>
      <div className={container}>
        <div className={`relative isolate grid items-center gap-6 overflow-hidden bg-[var(--color-brand)] p-6 sm:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-x-[4rem] lg:gap-y-[2.2rem] lg:p-[3.8rem] ${radius}`}>
          <div className="min-w-0 lg:col-start-1 lg:row-start-1 lg:self-end">
            <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} dark />
          </div>

          <div className="order-3 flex flex-wrap justify-center gap-3 lg:order-none lg:col-start-1 lg:row-start-2 lg:justify-start lg:self-start lg:gap-[1.1rem]">
            <Link href={data.primaryButton.url} className={`${coralButtonClass} ${buttonSize} max-[400px]:w-full`}>
              {data.primaryButton.text}
              <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.3rem]`} />
            </Link>
            <Link href={data.secondaryButton.url} className={`${outlineButtonClass} ${buttonSize} max-[400px]:w-full`}>
              {data.secondaryButton.text}
            </Link>
          </div>

          <div className={`order-2 relative aspect-[4/3] w-full overflow-hidden shadow-[0_14px_36px_rgba(0,0,0,0.22)] lg:order-none lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:self-center ${radius}`}>
            <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 36vw, 90vw" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
};
