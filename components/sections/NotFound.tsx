import Image from "next/image";
import Link from "next/link";
import type { NotFoundData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { buttonArrow, buttonClass, buttonSize, container, radius } from "@/components/ui/classes";

type Props = {
  data: NotFoundData;
};

export const NotFound = ({ data }: Props) => (
  <section className={`bg-[var(--color-bg-main)] pt-28 pb-[var(--section-gap)] lg:pt-[12rem]`}>
    <div className={`${container} grid items-center gap-8 lg:grid-cols-2 lg:gap-x-[4rem] lg:gap-y-[2rem]`}>
      <div className="min-w-0 lg:col-start-1 lg:row-start-1 lg:self-end">
        <span className="inline-flex items-center gap-2 rounded-full bg-[var(--color-coral-soft)] px-3.5 py-1 font-sans text-[0.84rem] font-bold uppercase tracking-[0.14em] text-[var(--color-coral-deep)] lg:text-[1.08rem]">
          {data.label}
        </span>
        <p className="mt-3 font-display text-[3.2rem] font-bold leading-none text-[var(--color-brand)] sm:text-[3.8rem] lg:text-[7rem]">{data.code}</p>
        <h1 className="mt-2 font-display text-[clamp(1.45rem,5.2vw,1.75rem)] font-semibold text-[var(--color-ink)] sm:text-[2.15rem] lg:text-[3.8rem]">{data.title}</h1>
        <p className="mt-3 max-w-[34rem] font-sans text-[0.94rem] leading-[1.6] text-[var(--color-text-soft)] sm:text-[1.02rem] lg:text-[1.32rem]">{data.text}</p>
      </div>
      <div className="order-3 flex justify-center lg:order-none lg:col-start-1 lg:row-start-2 lg:justify-start lg:self-start">
        <Link href={data.buttonUrl} className={`${buttonClass} ${buttonSize}`}>
          {data.buttonText}
          <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.3rem]`} />
        </Link>
      </div>
      <div className={`order-2 relative aspect-[4/3] w-full overflow-hidden shadow-[0_14px_36px_var(--color-shadow)] lg:order-none lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:self-center ${radius}`}>
        <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 46vw, 92vw" className="object-cover" />
      </div>
    </div>
  </section>
);
