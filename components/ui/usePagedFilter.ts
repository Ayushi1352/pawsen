"use client";

import { useMemo, useState } from "react";

export const usePagedFilter = <T extends { category: string }>(items: T[], perPage = 6) => {
  const [category, setCategory] = useState("all");
  const [page, setPage] = useState(1);

  const filtered = useMemo(
    () => (category === "all" ? items : items.filter((item) => item.category === category)),
    [items, category],
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const safePage = Math.min(page, totalPages);
  const paged = filtered.slice((safePage - 1) * perPage, safePage * perPage);

  const selectCategory = (next: string) => {
    setCategory(next);
    setPage(1);
  };

  return {
    category,
    setCategory: selectCategory,
    page: safePage,
    setPage,
    totalPages,
    paged,
    filtered,
  };
};
