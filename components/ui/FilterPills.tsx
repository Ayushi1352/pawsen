import type { OptionItem } from "@/types/templates.types";
import { pillClass, pillRow } from "@/components/ui/classes";

type Props = {
  options: OptionItem[];
  allLabel: string;
  selected: string;
  onSelect: (id: string) => void;
  centered?: boolean;
};

export const FilterPills = ({ options, allLabel, selected, onSelect, centered = false }: Props) => (
  <div role="tablist" className={`${pillRow} ${centered ? "sm:justify-center" : ""}`}>
    <button
      type="button"
      role="tab"
      aria-selected={selected === "all"}
      onClick={() => onSelect("all")}
      className={pillClass(selected === "all")}
    >
      {allLabel}
    </button>
    {options.map((opt) => (
      <button
        key={opt.id}
        type="button"
        role="tab"
        aria-selected={selected === opt.id}
        onClick={() => onSelect(opt.id)}
        className={pillClass(selected === opt.id)}
      >
        {opt.label}
      </button>
    ))}
  </div>
);
