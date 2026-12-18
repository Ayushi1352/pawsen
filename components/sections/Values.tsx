import type { ValuesData } from "@/types/templates.types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, radius, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: ValuesData;
  tone?: "main" | "tint";
};

/** One dark panel split into three promises by thin dividers */
export const Values = ({ data, tone = "main" }: Props) => {
  if (!data) return null;

  return (
    <section className={`${toneClass(tone)} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
        <ul className={`mt-7 grid divide-y divide-[var(--color-chalk-14)] bg-[var(--color-ink)] px-5 lg:mt-[2.8rem] lg:grid-cols-3 lg:divide-x lg:divide-y-0 lg:px-0 lg:py-[3rem] ${radius}`}>
          {data.items.map((item) => (
            <li key={item.id} className="min-w-0 py-6 lg:px-[3rem] lg:py-[0.4rem]">
              <h3 className="font-display text-[1.14rem] font-semibold text-[var(--color-white)] sm:text-[1.24rem] lg:text-[1.72rem]">{item.title}</h3>
              <p className="mt-2 font-sans text-[0.9rem] leading-[1.6] text-[var(--color-chalk-75)] sm:text-[0.96rem] lg:mt-[0.9rem] lg:text-[1.18rem] lg:leading-[1.8rem]">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
