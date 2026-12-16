import Link from "next/link";
import type { CareersData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { buttonArrow, buttonClass, buttonSize, cardClass, container, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: CareersData;
  tone?: "main" | "tint";
};

export const Careers = ({ data, tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass(tone)} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />

        <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:mt-[2.8rem] lg:gap-[2rem]">
          {data.roles.map((role) => (
            <li key={role.id} className={`${cardClass} flex flex-col justify-between p-5 lg:p-[2.2rem]`}>
              <div>
                <div className="flex flex-wrap items-center gap-2 font-sans text-[0.82rem] font-bold uppercase tracking-[0.1em] lg:text-[1.02rem]">
                  <span className="rounded-full bg-[var(--color-brand-soft)] px-3 py-1 text-[var(--color-brand)]">{role.department}</span>
                  <span className="rounded-full bg-[var(--color-bg-tint)] px-3 py-1 text-[var(--color-ink)]">{role.type}</span>
                </div>
                <h3 className="mt-3 font-display text-[1.18rem] font-semibold text-[var(--color-ink)] sm:text-[1.32rem] lg:text-[1.95rem]">{role.title}</h3>
                <p className="mt-1 flex items-center gap-1.5 font-sans text-[0.86rem] text-[var(--color-text-muted)] sm:text-[0.92rem] lg:text-[1.14rem]">
                  <Icon name="PiMapPin" className="size-4 text-[var(--color-coral)]" />
                  {role.location}
                </p>
                <p className="mt-2.5 font-sans text-[0.9rem] leading-[1.6] text-[var(--color-text-soft)] sm:text-[0.96rem] lg:text-[1.22rem]">{role.summary}</p>
              </div>
              <Link href={data.applyUrl} className={`${buttonClass} ${buttonSize} mt-5 w-fit`}>
                {data.applyText}
                <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4`} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
