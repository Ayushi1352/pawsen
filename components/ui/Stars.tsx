import { Icon } from "@/components/ui/Icon";

type Props = {
  rating: number;
};

export const Stars = ({ rating }: Props) => (
  <div className="flex items-center gap-0.5 text-[var(--color-gold)] lg:gap-[0.3rem]" aria-label={`${rating} out of 5 stars`}>
    {Array.from({ length: 5 }).map((_, index) => (
      <Icon
        key={index}
        name="PiStarFill"
        className={`size-4 lg:size-[1.45rem] ${index < rating ? "opacity-100" : "opacity-25"}`}
      />
    ))}
  </div>
);
