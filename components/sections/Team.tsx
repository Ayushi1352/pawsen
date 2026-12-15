import Image from "next/image";
import type { TeamData } from "@/types/templates.types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cardClass, container, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: TeamData;
  tone?: "main" | "tint";
};

export const Team = ({ data, tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass(tone)} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />

        <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:mt-[2.8rem] lg:grid-cols-4 lg:gap-[2rem]">
          {data.items.map((member, index) => (
            <li key={member.id} data-reveal data-reveal-delay={index * 75} className={`${cardClass} flex min-w-0 flex-col overflow-hidden`}>
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[var(--color-bg-tint)]">
                <Image
                  src={member.image}
                  alt={member.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw"
                  className="object-cover"
                />
                <span className="absolute bottom-3 left-3 rounded-full bg-[var(--color-ink-92)] px-3 py-1 font-sans text-[0.72rem] font-semibold text-[var(--color-brand-light)] lg:bottom-[1.2rem] lg:left-[1.2rem] lg:px-[1rem] lg:py-[0.35rem] lg:text-[0.92rem]">
                  {member.credentials}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5 lg:p-[1.8rem]">
                <h3 className="font-display text-[1.2rem] font-semibold text-[var(--color-ink)] lg:text-[1.6rem]">{member.name}</h3>
                <p className="mt-0.5 font-sans text-[0.84rem] font-semibold text-[var(--color-brand)] lg:text-[1.04rem]">{member.role}</p>
                <p className="mt-2 font-sans text-[0.84rem] leading-[1.55] text-[var(--color-text-soft)] lg:mt-[0.8rem] lg:text-[1.04rem] lg:leading-[1.6rem]">
                  {member.bio}
                </p>
                <p className="mt-3 border-t border-[var(--color-border)] pt-2.5 font-sans text-[0.76rem] font-bold uppercase tracking-[0.08em] text-[var(--color-coral-deep)] lg:mt-auto lg:pt-[1rem] lg:text-[0.9rem]">
                  {member.specialty}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
