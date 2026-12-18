"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import type { GalleryData } from "@/types/templates.types";
import { FilterPills } from "@/components/ui/FilterPills";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cardClass, container, sectionSpace, toneClass } from "@/components/ui/classes";

type Props = {
  data?: GalleryData;
  tone?: "main" | "tint";
};

export const Gallery = ({ data, tone = "main" }: Props) => {
  const [category, setCategory] = useState("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const items = useMemo(() => {
    if (!data) return [];
    return category === "all" ? data.items : data.items.filter((i) => i.category === category);
  }, [data, category]);

  if (!data) return null;
  const active = activeIndex !== null ? items[activeIndex] : null;

  return (
    <section className={`${toneClass(tone)} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />

        <div className="mt-6 lg:mt-[2.4rem]">
          <FilterPills
            options={data.categories}
            allLabel={data.allLabel}
            selected={category}
            onSelect={(id) => {
              setCategory(id);
              setActiveIndex(null);
            }}
            centered
          />
        </div>

        <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:mt-[2.8rem] lg:grid-cols-3 lg:gap-[2rem]">
          {items.map((item, index) => (
            <li key={item.id} className={`${cardClass} group overflow-hidden`}>
              <button type="button" onClick={() => setActiveIndex(index)} className="block w-full text-left">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--color-bg-tint)]">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 92vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-[var(--color-glass)] text-[var(--color-ink)] opacity-0 transition-opacity duration-200 group-hover:opacity-100 lg:size-[3.2rem]">
                    <Icon name="PiArrowsOutSimpleBold" className="size-4 lg:size-[1.25rem]" />
                  </span>
                </div>
                <div className="p-4 lg:p-[1.6rem]">
                  <h3 className="font-display text-[1.14rem] font-semibold text-[var(--color-ink)] sm:text-[1.24rem] lg:text-[1.65rem]">{item.title}</h3>
                  <p className="mt-1 font-sans text-[0.88rem] text-[var(--color-text-soft)] sm:text-[0.94rem] lg:text-[1.16rem]">{item.caption}</p>
                </div>
              </button>
            </li>
          ))}
        </ul>

        {active && activeIndex !== null && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-ink-deep-95)] p-4 sm:p-8"
            onClick={() => setActiveIndex(null)}
          >
            <div className="relative w-full max-w-[56rem] overflow-hidden rounded-2xl bg-[var(--color-ink)] shadow-2xl" onClick={(e) => e.stopPropagation()}>
              <div className="relative aspect-[4/3] w-full">
                <Image src={active.image} alt={active.imageAlt} fill sizes="90vw" className="object-cover" />
              </div>
              <div className="flex items-center justify-between gap-4 p-4 text-[var(--color-chalk)] sm:px-6">
                <div>
                  <p className="font-display text-[1.28rem] font-semibold lg:text-[1.78rem]">{active.title}</p>
                  <p className="font-sans text-[0.94rem] text-[var(--color-chalk-75)] lg:text-[1.16rem]">{active.caption}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={data.previousLabel}
                    onClick={() => setActiveIndex((activeIndex - 1 + items.length) % items.length)}
                    className="grid size-10 place-items-center rounded-full border border-[var(--color-chalk-30)] text-[var(--color-white)] transition-colors hover:border-[var(--color-brand)] hover:bg-[var(--color-brand)]"
                  >
                    <Icon name="PiArrowLeftBold" className="size-4" />
                  </button>
                  <button
                    type="button"
                    aria-label={data.nextLabel}
                    onClick={() => setActiveIndex((activeIndex + 1) % items.length)}
                    className="grid size-10 place-items-center rounded-full border border-[var(--color-chalk-30)] text-[var(--color-white)] transition-colors hover:border-[var(--color-brand)] hover:bg-[var(--color-brand)]"
                  >
                    <Icon name="PiArrowRightBold" className="size-4" />
                  </button>
                  <button
                    type="button"
                    aria-label={data.closeLabel}
                    onClick={() => setActiveIndex(null)}
                    className="grid size-10 place-items-center rounded-full border border-[var(--color-chalk-30)] text-[var(--color-white)] transition-colors hover:border-[var(--color-brand)] hover:bg-[var(--color-brand)]"
                  >
                    <Icon name="PiXBold" className="size-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
