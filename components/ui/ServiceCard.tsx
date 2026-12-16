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
  <article className={`${cardClass} group h-full overflow-hidden transition-transform duration-300 hover:-translate-y-1`}>
    <Link href={item.url} className="flex h-full flex-col">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--color-bg-tint)]">
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 92vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-5 lg:p-[2rem]">
        <h3 className="font-display text-[1.15rem] font-semibold leading-snug text-[var(--color-ink)] transition-colors duration-200 group-hover:text-[var(--color-brand)] sm:text-[1.28rem] lg:text-[1.95rem]">
          {item.title}
        </h3>
        <p className="mt-2 flex-1 font-sans text-[0.9rem] leading-[1.6] text-[var(--color-text-soft)] sm:text-[0.96rem] lg:mt-[0.7rem] lg:text-[1.24rem] lg:leading-[1.9rem]">
          {item.summary}
        </p>
        <span className="mt-4 inline-flex items-center gap-1.5 font-sans text-[0.88rem] font-bold text-[var(--color-brand)] transition-colors group-hover:text-[var(--color-ink)] sm:text-[0.94rem] lg:mt-[1.4rem] lg:gap-[0.6rem] lg:text-[1.24rem]">
          {detailsText}
          <Icon name="PiArrowRightBold" className={`${buttonArrow} size-3.5 lg:size-[1.2rem]`} />
        </span>
      </div>
    </Link>
  </article>
);
