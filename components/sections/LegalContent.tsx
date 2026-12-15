import type { LegalPageData } from "@/types/templates.types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cardClass, container, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: LegalPageData;
};

export const LegalContent = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={container}>
        <div className="flex flex-col gap-3 border-b border-[var(--color-border)] pb-6 lg:flex-row lg:items-end lg:justify-between lg:pb-[2.4rem]">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          <p className="font-sans text-[0.85rem] font-semibold text-[var(--color-text-muted)] lg:text-[1.05rem]">
            {data.updatedLabel}: <span className="text-[var(--color-ink)]">{data.updatedDate}</span>
          </p>
        </div>

        <ul className="mt-6 grid gap-5 lg:mt-[2.4rem] lg:grid-cols-2 lg:gap-[2rem]">
          {data.sections.map((sec) => (
            <li key={sec.id} className={`${cardClass} p-5 lg:p-[2.2rem]`}>
              <h2 className="font-display text-[1.25rem] font-semibold text-[var(--color-ink)] lg:text-[1.7rem]">{sec.title}</h2>
              <div className="mt-3 space-y-2.5 font-sans text-[0.92rem] leading-[1.68] text-[var(--color-text-soft)] lg:mt-[1rem] lg:text-[1.1rem] lg:leading-[1.78rem]">
                {sec.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
