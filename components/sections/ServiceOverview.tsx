import Image from "next/image";
import Link from "next/link";
import type { ServiceItem, ServicesData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { buttonArrow, buttonClass, buttonSize, cardClass, container, radius, sectionSpace } from "@/components/ui/classes";

type Props = {
  service: ServiceItem;
  data: ServicesData;
};

export const ServiceOverview = ({ service, data }: Props) => (
  <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
    <div className={`${container} grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-[4rem]`}>
      <div className="min-w-0">
        <div className={`relative aspect-[16/10] w-full overflow-hidden shadow-[0_14px_36px_var(--color-shadow)] ${radius}`}>
          <Image src={service.image} alt={service.imageAlt} fill priority sizes="(min-width: 1024px) 55vw, 94vw" className="object-cover" />
        </div>

        <h2 className="mt-6 font-display text-[clamp(1.4rem,4.9vw,1.7rem)] font-semibold text-[var(--color-ink)] sm:text-[2.05rem] lg:mt-[2.4rem] lg:text-[3.1rem]">
          {service.title}
        </h2>
        <div className="mt-3 space-y-3 font-sans text-[0.94rem] leading-[1.68] text-[var(--color-text-soft)] sm:text-[1rem] lg:mt-[1.2rem] lg:space-y-[1.1rem] lg:text-[1.32rem] lg:leading-[2.05rem]">
          {service.overview.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <h3 className="mt-6 font-display text-[1.18rem] font-semibold text-[var(--color-ink)] sm:text-[1.32rem] lg:mt-[2.2rem] lg:text-[2rem]">
          {data.inclusionsTitle}
        </h3>
        <ul className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:mt-[1.2rem] lg:gap-[1rem]">
          {service.inclusions.map((inc) => (
            <li key={inc} className="flex items-start gap-2.5 font-sans text-[0.9rem] font-medium text-[var(--color-ink)] sm:text-[0.96rem] lg:text-[1.22rem]">
              <Icon name="PiCheckCircleFill" className="mt-0.5 size-4 shrink-0 text-[var(--color-ok)] lg:size-[1.4rem]" />
              <span>{inc}</span>
            </li>
          ))}
        </ul>
      </div>

      <aside className={`${cardClass} p-5 sm:p-6 lg:sticky lg:top-[8rem] lg:p-[2.4rem]`}>
        <span className="inline-flex items-center gap-2 rounded-full bg-[var(--color-brand-soft)] px-3 py-1 font-sans text-[0.84rem] font-bold uppercase tracking-[0.12em] text-[var(--color-brand)] lg:px-[1.1rem] lg:text-[1.06rem]">
          <Icon name={service.icon} className="size-4 lg:size-[1.3rem]" />
          {data.summaryTitle}
        </span>

        <dl className="mt-4 divide-y divide-[var(--color-border)] border-y border-[var(--color-border)] lg:mt-[1.6rem]">
          <div className="flex justify-between gap-3 py-3 lg:py-[1.1rem]">
            <dt className="font-sans text-[0.96rem] text-[var(--color-text-muted)] lg:text-[1.2rem]">{data.durationLabel}</dt>
            <dd className="font-sans text-[0.98rem] font-semibold text-[var(--color-ink)] lg:text-[1.22rem]">{service.duration}</dd>
          </div>
          <div className="flex justify-between gap-3 py-3 lg:py-[1.1rem]">
            <dt className="font-sans text-[0.96rem] text-[var(--color-text-muted)] lg:text-[1.2rem]">{data.feeLabel}</dt>
            <dd className="font-sans text-[0.98rem] font-semibold text-[var(--color-brand)] lg:text-[1.22rem]">{service.priceRange}</dd>
          </div>
          <div className="flex justify-between gap-3 py-3 lg:py-[1.1rem]">
            <dt className="font-sans text-[0.96rem] text-[var(--color-text-muted)] lg:text-[1.2rem]">{data.speciesLabel}</dt>
            <dd className="text-right font-sans text-[0.98rem] font-semibold text-[var(--color-ink)] lg:text-[1.22rem]">{service.species.join(", ")}</dd>
          </div>
        </dl>

        <Link href={data.bookUrl} className={`${buttonClass} ${buttonSize} mt-5 w-full lg:mt-[2rem]`}>
          {data.bookText}
          <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.3rem]`} />
        </Link>
      </aside>
    </div>
  </section>
);
