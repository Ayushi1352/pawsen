"use client";

import type { ServicesData } from "@/types/templates.types";
import { FilterPills } from "@/components/ui/FilterPills";
import { Pagination } from "@/components/ui/Pagination";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { usePagedFilter } from "@/components/ui/usePagedFilter";

type Props = {
  data: ServicesData;
};

export const ServicesFilter = ({ data }: Props) => {
  const { category, setCategory, page, setPage, totalPages, paged } = usePagedFilter(data.items, 6);

  return (
    <div className="mt-7 lg:mt-[2.8rem]">
      <FilterPills options={data.categories} allLabel={data.allLabel} selected={category} onSelect={setCategory} centered />
      <ul className="mt-7 grid gap-5 sm:grid-cols-2 lg:mt-[2.8rem] lg:grid-cols-3 lg:gap-[2rem]">
        {paged.map((item) => (
          <li key={item.id} className="min-w-0">
            <ServiceCard item={item} detailsText={data.detailsText} />
          </li>
        ))}
      </ul>
      <Pagination data={data.pagination} page={page} totalPages={totalPages} onChange={setPage} />
    </div>
  );
};
