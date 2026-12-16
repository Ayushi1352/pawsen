"use client";

import { useMemo, useState } from "react";
import type { FaqData } from "@/types/templates.types";
import { FilterPills } from "@/components/ui/FilterPills";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cardClass, container, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: FaqData;
  tone?: "main" | "tint";
  filterable?: boolean;
  limit?: number;
};

export const Faq = ({ data, tone = "main", filterable = false, limit }: Props) => {
  const [category, setCategory] = useState("all");
  const [openId, setOpenId] = useState<string | null>(data?.items[0]?.id ?? null);

  const items = useMemo(() => {
    if (!data) return [];
    const list = filterable && category !== "all" ? data.items.filter((i) => i.category === category) : data.items;
    return limit ? list.slice(0, limit) : list;
  }, [data, filterable, category, limit]);

  if (!data) return null;

  return (
    <section className={`${toneClass(tone)} ${sectionSpace}`}>
      <div className={`${container} grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-[4.4rem]`}>
        <div className="min-w-0 lg:sticky lg:top-[8rem]">
          <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} />
          {filterable && (
            <div className="mt-5 lg:mt-[2rem]">
              <FilterPills options={data.categories} allLabel={data.allLabel} selected={category} onSelect={setCategory} />
            </div>
          )}
        </div>

        <ul className="min-w-0 space-y-3 lg:space-y-[1.1rem]">
          {items.map((item) => {
            const open = openId === item.id;
            return (
              <li key={item.id} className={`${cardClass} overflow-hidden transition-colors`}>
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenId(open ? null : item.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left lg:px-[2rem] lg:py-[1.5rem]"
                >
                  <span className="font-display text-[1.06rem] font-semibold leading-snug text-[var(--color-ink)] sm:text-[1.18rem] lg:text-[1.58rem]">
                    {item.question}
                  </span>
                  <span
                    className={`grid size-8 shrink-0 place-items-center rounded-full transition-transform duration-200 lg:size-[2.8rem] ${
                      open ? "rotate-45 bg-[var(--color-brand)] text-[var(--color-white)]" : "bg-[var(--color-bg-tint)] text-[var(--color-ink)]"
                    }`}
                  >
                    <Icon name="PiPlusBold" className="size-4 lg:size-[1.25rem]" />
                  </span>
                </button>
                {open && (
                  <div className="border-t border-[var(--color-border)] px-5 pb-4 pt-3 font-sans text-[0.9rem] leading-[1.6] text-[var(--color-text-soft)] sm:text-[0.96rem] lg:px-[2rem] lg:pb-[1.6rem] lg:pt-[1.1rem] lg:text-[1.24rem] lg:leading-[1.92rem]">
                    {item.answer}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};
