type Props = {
  label: string;
  dark?: boolean;
};

export const SectionLabel = ({ label, dark = false }: Props) => (
  <p
    data-reveal
    className={`inline-flex max-w-full items-center gap-1.5 whitespace-nowrap font-sans text-[0.68rem] font-bold uppercase tracking-[0.09em] sm:gap-2 sm:text-[0.84rem] sm:tracking-[0.16em] lg:gap-[0.75rem] lg:text-[1.16rem] ${
      dark ? "text-[var(--color-brand-light)]" : "text-[var(--color-brand)]"
    }`}
  >
    <span aria-hidden="true" className={`h-[2px] w-4 shrink-0 rounded-full sm:w-5 lg:w-[2.2rem] ${dark ? "bg-[var(--color-coral)]" : "bg-[var(--color-coral)]"}`} />
    {label}
  </p>
);
