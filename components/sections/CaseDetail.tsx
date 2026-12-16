import Image from "next/image";
import Link from "next/link";
import type { CaseItem, CasesData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { buttonArrow, buttonClass, buttonSize, cardClass, container, radius, sectionSpace } from "@/components/ui/classes";

type Props = {
  item: CaseItem;
  labels: CasesData["detailLabels"];
};

export const CaseDetail = ({ item, labels }: Props) => (
  <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
    <div className={`${container} grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-start lg:gap-[4rem]`}>
      <div className="min-w-0">
        <div className={`relative aspect-[4/3] w-full overflow-hidden shadow-[0_14px_36px_var(--color-shadow)] ${radius}`}>
          <Image src={item.image} alt={item.imageAlt} fill priority sizes="(min-width: 1024px) 50vw, 94vw" className="object-cover" />
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3 lg:mt-[2.2rem] lg:gap-[1.4rem]">
          <div className={`${cardClass} p-4 lg:p-[1.5rem]`}>
            <p className="font-sans text-[0.82rem] font-bold uppercase tracking-[0.12em] text-[var(--color-text-muted)] lg:text-[1rem]">{labels.patientLabel}</p>
            <p className="mt-1 font-display text-[1.24rem] font-semibold text-[var(--color-ink)] lg:text-[1.62rem]">{item.patientName}</p>
          </div>
          <div className={`${cardClass} p-4 lg:p-[1.5rem]`}>
            <p className="font-sans text-[0.82rem] font-bold uppercase tracking-[0.12em] text-[var(--color-text-muted)] lg:text-[1rem]">{labels.speciesLabel}</p>
            <p className="mt-1 font-display text-[1.24rem] font-semibold text-[var(--color-ink)] lg:text-[1.62rem]">{item.species}</p>
          </div>
          <div className={`${cardClass} p-4 lg:p-[1.5rem]`}>
            <p className="font-sans text-[0.82rem] font-bold uppercase tracking-[0.12em] text-[var(--color-text-muted)] lg:text-[1rem]">{labels.timelineLabel}</p>
            <p className="mt-1 font-display text-[1.24rem] font-semibold text-[var(--color-brand)] lg:text-[1.62rem]">{item.duration}</p>
          </div>
        </div>
      </div>

      <div className={`${cardClass} p-5 sm:p-7 lg:p-[2.6rem]`}>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-ok-soft)] px-3 py-1 font-sans text-[0.84rem] font-bold text-[var(--color-ok)] lg:px-[1.1rem] lg:text-[1.06rem]">
          <Icon name="PiCheckCircleFill" className="size-4 lg:size-[1.25rem]" />
          {item.outcome}
        </span>

        <h2 className="mt-3 font-display text-[clamp(1.4rem,4.9vw,1.7rem)] font-semibold text-[var(--color-ink)] sm:text-[2.05rem] lg:mt-[1.2rem] lg:text-[2.65rem]">{item.title}</h2>

        <div className="mt-4 space-y-4 font-sans text-[0.94rem] leading-[1.68] text-[var(--color-text-soft)] sm:text-[1rem] lg:mt-[1.6rem] lg:text-[1.26rem] lg:leading-[1.96rem]">
          <div>
            <h3 className="font-display text-[1.12rem] font-semibold text-[var(--color-ink)] sm:text-[1.24rem] lg:text-[1.52rem]">{labels.assessmentTitle}</h3>
            <p className="mt-1">{item.challenge}</p>
          </div>
          <div>
            <h3 className="font-display text-[1.12rem] font-semibold text-[var(--color-ink)] sm:text-[1.24rem] lg:text-[1.52rem]">{labels.treatmentTitle}</h3>
            <p className="mt-1">{item.treatment}</p>
          </div>
          <div>
            <h3 className="font-display text-[1.12rem] font-semibold text-[var(--color-ink)] sm:text-[1.24rem] lg:text-[1.52rem]">{labels.outcomeTitle}</h3>
            <p className="mt-1">{item.result}</p>
          </div>
        </div>

        <ul className="mt-5 space-y-2 border-t border-[var(--color-border)] pt-4 lg:mt-[1.8rem] lg:pt-[1.4rem]">
          {item.highlights.map((h) => (
            <li key={h} className="flex items-start gap-2 font-sans text-[0.98rem] font-semibold text-[var(--color-ink)] lg:text-[1.2rem]">
              <Icon name="PiCheckBold" className="mt-1 size-4 shrink-0 text-[var(--color-brand)]" />
              {h}
            </li>
          ))}
        </ul>

        <Link href={labels.buttonUrl} className={`${buttonClass} ${buttonSize} mt-6 w-full lg:mt-[2rem]`}>
          {labels.buttonText}
          <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.3rem]`} />
        </Link>
      </div>
    </div>
  </section>
);
