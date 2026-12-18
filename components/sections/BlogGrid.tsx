"use client";

import type { BlogsData } from "@/types/templates.types";
import { BlogCard } from "@/components/ui/BlogCard";
import { FilterPills } from "@/components/ui/FilterPills";
import { Pagination } from "@/components/ui/Pagination";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { container, sectionSpace, toneClass } from "@/components/ui/classes";
import { usePagedFilter } from "@/components/ui/usePagedFilter";

type Props = {
  data?: BlogsData;
  tone?: "main" | "tint";
};

export const BlogGrid = ({ data, tone = "main" }: Props) => {
  const { category, setCategory, page, setPage, totalPages, paged } = usePagedFilter(data?.items ?? [], 6);
  if (!data) return null;

  return (
    <section className={`${toneClass(tone)} ${sectionSpace}`}>
      <div className={container}>
        <SectionHeading label={data.label} title={data.title} titleHighlight={data.titleHighlight} text={data.text} align="center" />

        <div className="mt-6 lg:mt-[2.4rem]">
          <FilterPills options={data.categories} allLabel={data.allLabel} selected={category} onSelect={setCategory} centered />
        </div>

        <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:mt-[2.8rem] lg:grid-cols-3 lg:gap-[2rem]">
          {paged.map((post) => (
            <li key={post.id} className="min-w-0">
              <BlogCard post={post} readMoreLabel={data.readMoreLabel} />
            </li>
          ))}
        </ul>

        <Pagination data={data.pagination} page={page} totalPages={totalPages} onChange={setPage} />
      </div>
    </section>
  );
};
