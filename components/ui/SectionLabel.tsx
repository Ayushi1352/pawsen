type Props = {
  label: string;
  dark?: boolean;
};

export const SectionLabel = ({ label, dark = false }: Props) => (
  <p
    data-reveal
    className={`inline-flex items-center gap-2 font-sans text-[0.74rem] font-bold uppercase tracking-[0.16em] lg:gap-[0.75rem] lg:text-[1.02rem] ${
      dark ? "text-[var(--color-brand-light)]" : "text-[var(--color-brand)]"
    }`}
  >
    <span aria-hidden="true" className={`h-[2px] w-5 rounded-full lg:w-[2.2rem] ${dark ? "bg-[var(--color-coral)]" : "bg-[var(--color-coral)]"}`} />
    {label}
  </p>
);
