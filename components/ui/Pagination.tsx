import type { PaginationData } from "@/types/templates.types";
import { Icon } from "@/components/ui/Icon";

type Props = {
  data: PaginationData;
  page: number;
  totalPages: number;
  onChange: (next: number) => void;
};

export const Pagination = ({ data, page, totalPages, onChange }: Props) => {
  if (totalPages <= 1) return null;

  return (
    <nav aria-label={data.label} className="mt-8 flex items-center justify-center gap-2 lg:mt-[3.2rem] lg:gap-[0.8rem]">
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
        aria-label={data.previousLabel}
        className="grid size-10 place-items-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-bg-card)] text-[var(--color-ink)] transition-colors hover:border-[var(--color-brand)] hover:bg-[var(--color-brand)] hover:text-[var(--color-white)] disabled:cursor-not-allowed disabled:opacity-40 lg:size-[4.2rem]"
      >
        <Icon name="PiArrowLeftBold" className="size-4 lg:size-[1.5rem]" />
      </button>
      {Array.from({ length: totalPages }).map((_, idx) => {
        const num = idx + 1;
        const active = num === page;
        return (
          <button
            key={num}
            type="button"
            onClick={() => onChange(num)}
            aria-current={active ? "page" : undefined}
            className={`grid size-10 place-items-center rounded-full font-sans text-[0.98rem] font-semibold transition-colors lg:size-[4.2rem] lg:text-[1.25rem] ${
              active
                ? "bg-[var(--color-brand)] text-[var(--color-white)]"
                : "border border-[var(--color-border-strong)] bg-[var(--color-bg-card)] text-[var(--color-ink)] hover:border-[var(--color-brand)] hover:bg-[var(--color-brand)] hover:text-[var(--color-white)]"
            }`}
          >
            {num}
          </button>
        );
      })}
      <button
        type="button"
        disabled={page >= totalPages}
        onClick={() => onChange(page + 1)}
        aria-label={data.nextLabel}
        className="grid size-10 place-items-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-bg-card)] text-[var(--color-ink)] transition-colors hover:border-[var(--color-brand)] hover:bg-[var(--color-brand)] hover:text-[var(--color-white)] disabled:cursor-not-allowed disabled:opacity-40 lg:size-[4.2rem]"
      >
        <Icon name="PiArrowRightBold" className="size-4 lg:size-[1.5rem]" />
      </button>
    </nav>
  );
};
