import Image from "next/image";
import Link from "next/link";
import type { CaseItem } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { buttonArrow, cardClass } from "@/components/ui/classes";

type Props = {
  item: CaseItem;
  readMoreLabel: string;
};

export const CaseCard = ({ item, readMoreLabel }: Props) => (
  <article className={`${cardClass} group flex h-full flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-1`}>
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-bg-tint)]">
      <Image
        src={item.image}
        alt={item.imageAlt}
        fill
        sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 92vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <span className="absolute bottom-3 left-3 rounded-full bg-[var(--color-ink-92)] px-3 py-1 font-sans text-[0.72rem] font-semibold text-[var(--color-chalk)] backdrop-blur-sm lg:bottom-[1.2rem] lg:left-[1.2rem] lg:px-[1.1rem] lg:py-[0.4rem] lg:text-[0.95rem]">
        {item.species} • {item.patientName}
      </span>
    </div>

    <div className="flex flex-1 flex-col p-5 lg:p-[2rem]">
      <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[var(--color-ok-soft)] px-2.5 py-1 font-sans text-[0.74rem] font-bold text-[var(--color-ok)] lg:px-[1rem] lg:py-[0.35rem] lg:text-[0.95rem]">
        <Icon name="PiCheckCircleFill" className="size-3.5 lg:size-[1.15rem]" />
        {item.outcome}
      </span>
      <h3 className="mt-2.5 font-display text-[1.22rem] font-semibold leading-snug text-[var(--color-ink)] lg:mt-[0.9rem] lg:text-[1.7rem]">
        {item.title}
      </h3>
      <p className="mt-2 flex-1 font-sans text-[0.9rem] leading-[1.6] text-[var(--color-text-soft)] lg:mt-[0.7rem] lg:text-[1.12rem] lg:leading-[1.75rem]">
        {item.summary}
      </p>
      <Link
        href={item.url}
        className="mt-4 inline-flex items-center gap-1.5 font-sans text-[0.88rem] font-bold text-[var(--color-brand)] transition-colors hover:text-[var(--color-ink)] lg:mt-[1.4rem] lg:gap-[0.6rem] lg:text-[1.12rem]"
      >
        {readMoreLabel}
        <Icon name="PiArrowRightBold" className={`${buttonArrow} size-3.5 lg:size-[1.2rem]`} />
      </Link>
    </div>
  </article>
);
