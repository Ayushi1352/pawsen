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
    <div className={`${container} grid items-center gap-8 lg:grid-cols-2 lg:gap-[4rem]`}>
      <div>
        <span className="inline-flex items-center gap-2 rounded-full bg-[var(--color-coral-soft)] px-3.5 py-1 font-sans text-[0.76rem] font-bold uppercase tracking-[0.14em] text-[var(--color-coral-deep)] lg:text-[0.98rem]">
          {data.label}
        </span>
        <p className="mt-3 font-display text-[3.5rem] font-bold leading-none text-[var(--color-brand)] lg:text-[6.5rem]">{data.code}</p>
        <h1 className="mt-2 font-display text-[1.9rem] font-semibold text-[var(--color-ink)] lg:text-[3.4rem]">{data.title}</h1>
        <p className="mt-3 max-w-[34rem] font-sans text-[0.96rem] leading-[1.65] text-[var(--color-text-soft)] lg:text-[1.18rem]">{data.text}</p>
        <Link href={data.buttonUrl} className={`${buttonClass} ${buttonSize} mt-6 lg:mt-[2rem]`}>
          {data.buttonText}
          <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.3rem]`} />
        </Link>
      </div>
      <div className={`relative aspect-[4/3] overflow-hidden shadow-[0_14px_36px_var(--color-shadow)] ${radius}`}>
        <Image src={data.image} alt={data.imageAlt} fill sizes="(min-width: 1024px) 46vw, 92vw" className="object-cover" />
      </div>
    </div>
  </section>
);
