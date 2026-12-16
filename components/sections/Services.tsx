import Link from "next/link";
import type { ServicesData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { ServicesFilter } from "@/components/ui/ServicesFilter";
import { buttonArrow, container, lightOutlineButtonClass, buttonSize, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: ServicesData;
  tone?: "main" | "tint";
  filterable?: boolean;
  limit?: number;
  viewAllUrl?: string;
  viewAllText?: string;
};

export const Services = ({ data, tone = "main", filterable = false, limit, viewAllUrl, viewAllText }: Props) => {
  if (!data) return null;
  const items = limit ? data.items.slice(0, limit) : data.items;
  const viewAllButton = !filterable && viewAllUrl && viewAllText ? (
    <Link href={viewAllUrl} className={`${lightOutlineButtonClass} ${buttonSize} shrink-0`}>
      {viewAllText}
      <Icon name="PiArrowRightBold" className={`${buttonArrow} size-4 lg:size-[1.25rem]`} />
    </Link>
  ) : null;

  return (
    <section id={data.id} className={`${toneClass(tone)} ${sectionSpace}`}>
      <div className={container}>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align={filterable ? "center" : "left"} />
          {viewAllButton && <div className="hidden lg:block lg:self-end">{viewAllButton}</div>}
        </div>

        {filterable ? (
          <ServicesFilter data={data} />
        ) : (
          <>
            <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:mt-[2.8rem] lg:grid-cols-3 lg:gap-[2rem]">
              {items.map((item, index) => (
                <li key={item.id} data-reveal data-reveal-delay={(index % 3) * 80} className="min-w-0">
                  <ServiceCard item={item} detailsText={data.detailsText} />
                </li>
              ))}
            </ul>
            {viewAllButton && <div className="mt-6 flex justify-center lg:hidden">{viewAllButton}</div>}
          </>
        )}
      </div>
    </section>
  );
};
