import Link from "next/link";
import type { SitemapData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cardClass, container, sectionSpace } from "@/components/ui/classes";

type Props = {
  data?: SitemapData;
};

export const Sitemap = ({ data }: Props) => {
  if (!data) return null;

  return (
    <section className={`bg-[var(--color-bg-main)] ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />

        <ul className={`mt-7 grid gap-5 sm:grid-cols-2 lg:mt-[2.8rem] lg:gap-[2rem] ${data.groups.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {data.groups.map((group) => (
            <li key={group.id} className={`${cardClass} min-w-0 p-5 sm:p-6 lg:p-[2.2rem]`}>
              <div className="flex items-center gap-3 border-b border-[var(--color-border)] pb-3.5 lg:gap-[1.2rem] lg:pb-[1.4rem]">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[var(--color-brand)] text-[var(--color-white)] lg:size-[4rem]">
                  <Icon name={group.icon} className="size-5 lg:size-[1.8rem]" />
                </span>
                <h2 className="font-display text-[1.2rem] font-semibold text-[var(--color-ink)] sm:text-[1.35rem] lg:text-[1.95rem]">{group.title}</h2>
              </div>
              <ul className="mt-3 space-y-1 lg:mt-[1.2rem]">
                {group.links.map((link) => (
                  <li key={link.id}>
                    <Link
                      href={link.url}
                      className="group flex items-center gap-2 py-1.5 font-sans text-[0.92rem] font-semibold text-[var(--color-ink)] transition-colors hover:text-[var(--color-brand)] sm:text-[0.98rem] lg:py-[0.55rem] lg:text-[1.24rem]"
                    >
                      <Icon name="PiArrowUpRightBold" className="size-3.5 text-[var(--color-coral)] transition-all duration-200 group-hover:rotate-45 group-hover:text-[var(--color-brand)] lg:size-[1.2rem]" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
