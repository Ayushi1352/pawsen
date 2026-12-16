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

        <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:mt-[2.8rem] lg:grid-cols-3 lg:gap-[2rem]">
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
              </div>
              <div className="flex flex-1 flex-col p-5 lg:p-[1.8rem]">
                <h3 className="font-display text-[1.15rem] font-semibold text-[var(--color-ink)] sm:text-[1.26rem] lg:text-[1.78rem]">{member.name}</h3>
                <p className="mt-0.5 font-sans text-[0.86rem] font-semibold text-[var(--color-brand)] sm:text-[0.92rem] lg:text-[1.15rem]">{member.role}</p>
                <p className="mt-2 font-sans text-[0.9rem] leading-[1.58] text-[var(--color-text-soft)] sm:text-[0.95rem] lg:mt-[0.8rem] lg:text-[1.16rem] lg:leading-[1.75rem]">
                  {member.bio}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
