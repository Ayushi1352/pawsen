import type { LegalPageData } from "@/types/templates.types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: LegalPageData;
};

export const LegalContent = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={container}>
        <div className="mx-auto max-w-[52rem] lg:max-w-[68rem]">
          <div className="border-b border-[var(--color-border)] pb-6 text-center lg:pb-[2.4rem]">
            <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />
          </div>

          <ul className="divide-y divide-[var(--color-border)]">
            {data.sections.map((sec) => (
              <li key={sec.id} className="py-6 lg:py-[2.6rem]">
                <h2 className="font-display text-[1.28rem] font-semibold text-[var(--color-ink)] sm:text-[1.55rem] lg:text-[2.1rem]">{sec.title}</h2>
                <div className="mt-3 space-y-3 font-sans text-[0.94rem] leading-[1.68] text-[var(--color-text-soft)] sm:text-[1rem] lg:mt-[1.1rem] lg:space-y-[1rem] lg:text-[1.24rem] lg:leading-[2rem]">
                  {sec.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
