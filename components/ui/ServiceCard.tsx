import Image from "next/image";
import Link from "next/link";
import type { ServiceItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { buttonArrow, cardClass } from "@/components/ui/classes";

type Props = {
  item: ServiceItem;
  detailsText: string;
};

export const ServiceCard = ({ item, detailsText }: Props) => (
  <article className={`${cardClass} group flex h-full flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-1`}>
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--color-bg-tint)]">
      <Image
        src={item.image}
        alt={item.imageAlt}
        fill
        sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 92vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--color-glass)] px-3 py-1 font-sans text-[0.72rem] font-bold text-[var(--color-ink)] backdrop-blur-sm lg:left-[1.2rem] lg:top-[1.2rem] lg:px-[1.1rem] lg:py-[0.4rem] lg:text-[0.95rem]">
        <Icon name={item.icon} className="size-3.5 text-[var(--color-brand)] lg:size-[1.25rem]" />
        {item.duration}
      </span>
    </div>

    <div className="flex flex-1 flex-col p-5 lg:p-[2rem]">
      <div className="flex items-center justify-between gap-2 text-[0.78rem] font-semibold uppercase tracking-[0.1em] text-[var(--color-coral-deep)] lg:text-[0.95rem]">
        <span>{item.species.join(" · ")}</span>
        <span className="text-[var(--color-brand)]">{item.priceRange}</span>
      </div>
      <h3 className="mt-2 font-display text-[1.25rem] font-semibold leading-snug text-[var(--color-ink)] lg:mt-[0.7rem] lg:text-[1.75rem]">
        {item.title}
      </h3>
      <p className="mt-2 flex-1 font-sans text-[0.9rem] leading-[1.6] text-[var(--color-text-soft)] lg:mt-[0.7rem] lg:text-[1.12rem] lg:leading-[1.75rem]">
        {item.summary}
      </p>
      <Link
        href={item.url}
        className="mt-4 inline-flex items-center gap-1.5 font-sans text-[0.88rem] font-bold text-[var(--color-brand)] transition-colors hover:text-[var(--color-ink)] lg:mt-[1.4rem] lg:gap-[0.6rem] lg:text-[1.12rem]"
      >
        {detailsText}
        <Icon name="PiArrowRightBold" className={`${buttonArrow} size-3.5 lg:size-[1.2rem]`} />
      </Link>
    </div>
  </article>
);
