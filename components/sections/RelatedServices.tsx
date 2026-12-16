import type { ServicesData } from "@/types/templates.types";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { container, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data: ServicesData;
  currentId: string;
  tone?: "main" | "tint";
};

export const RelatedServices = ({ data, currentId, tone = "tint" }: Props) => {
  const related = data.items.filter((item) => item.id !== currentId).slice(0, 3);
  if (!related.length) return null;

  return (
    <section className={`${toneClass(tone)} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.relatedLabel} title={data.relatedTitle} titleHighlight={data.relatedTitleHighlight} />
        <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:mt-[2.4rem] lg:grid-cols-3 lg:gap-[2rem]">
          {related.map((item) => (
            <li key={item.id} className="min-w-0">
              <ServiceCard item={item} detailsText={data.detailsText} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
